import {createRequire} from 'node:module';
import {mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {previewServer} from '../scripts/preview.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const server=previewServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const near=(a,b,message)=>assert.ok(Math.abs(a-b)<1,`${message}: ${a} / ${b}`);
let browser;
try {
  browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
  const page=await browser.newPage({viewport:{width:1250,height:1500}}),errors=[];
  page.on('pageerror',error=>errors.push(error.stack));
  await page.addInitScript(()=>{
    customElements.define('ha-card',class extends HTMLElement {
      constructor(){super();this.attachShadow({mode:'open'});}
      connectedCallback(){queueMicrotask(()=>{if(this.isConnected)this.shadowRoot.innerHTML='<slot></slot>';});}
    });
  });
  await page.goto(`http://127.0.0.1:${server.address().port}/preview/index.html`);
  const card=page.locator('#card'),map=card.locator('dyson-planner-map');
  await page.waitForFunction(()=>window.demo?.card.shadowRoot.querySelector('.room-list'));
  const shapes=[[800,800],[1200,400],[400,1200],[40,20]];
  const pngs=(await page.evaluate(shapes=>shapes.map(([w,h])=>{
    const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
    const ctx=canvas.getContext('2d');ctx.fillStyle='#182a36';ctx.fillRect(0,0,w,h);
    ctx.strokeStyle='#8cd8e8';ctx.lineWidth=2;ctx.strokeRect(2,2,w-4,h-4);
    ctx.fillStyle='#31b27c';ctx.fillRect(w*.1,h*.2,w*.6,h*.5);
    return canvas.toDataURL('image/png').split(',')[1];
  }),shapes)).map(data=>Buffer.from(data,'base64'));
  let activeImage=0,failImage=false,delay=30,requests=0,imageGate=null;
  await page.route('**/test/live-map.png*',async route=>{
    requests++;
    const gate=imageGate;if(gate){gate.started();await gate.wait;}
    await new Promise(resolve=>setTimeout(resolve,delay));
    await route.fulfill(failImage?{status:503,body:'Unavailable'}:{contentType:'image/png',body:pngs[activeImage]});
  });
  const frames=()=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  const ready=()=>page.waitForFunction(()=>{const m=demo.card.shadowRoot.querySelector('dyson-planner-map');return m?.objectUrl&&!m.abortController;});
  const refresh=async()=>{await map.evaluate(async m=>{clearTimeout(m.timer);await m.refresh();});await frames();};
  const height=()=>card.locator('ha-card').evaluate(node=>node.getBoundingClientRect().height);
  const state=async key=>{
    const immediate=await card.evaluate((c,key)=>{const frame=c.shadowRoot.querySelector('ha-card');demo.setScenario(key);return {same:frame===c.shadowRoot.querySelector('ha-card'),height:c.shadowRoot.querySelector('ha-card').getBoundingClientRect().height};},key);
    assert.ok(immediate.same,'wide transitions retain the asynchronous HA frame');await frames();return immediate.height;
  };
  const rooms=async()=>{await state('ready');await card.evaluate(c=>{c.zoneView=false;c.schedulesView=false;c.clearCleaningEstimate();c.render();});await frames();};
  const snapshot=()=>card.evaluate(c=>{
    const root=c.shadowRoot,frame=root.querySelector('ha-card'),content=root.querySelector('.planner-content'),m=root.querySelector('dyson-planner-map');
    const box=n=>{const r=n.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom};};
    return {card:box(frame),footer:box(root.querySelector('.session-footer')),viewport:m?box(m.viewport):null,image:m?box(m.img):null,
      imageSize:m?[m.imageWidth,m.imageHeight]:null,fit:!!m?.hasAttribute('fit-height'),
      scroll:content.scrollHeight>content.clientHeight+1,matched:frame.classList.contains('planning-height-matched')};
  });
  for(const adapter of ['dyson_spot_scrub','hass_dyson']) {
    await page.selectOption('#adapter',adapter);await page.waitForFunction(adapter=>demo?.adapter===adapter&&demo.card.model?.rooms.length>0,adapter);
    await page.evaluate(()=>{
      document.querySelector('.preview-stage').style.cssText='width:510px;transition:none';
      window.baseConfig={...demo.card.config,language:'en',title:'A long room planning title that must remain the reference during cleaning'};
      demo.hass.hassUrl=path=>path.startsWith('/api/')?`${location.origin}/test/live-map.png`:path;
    });
    const expected={};
    for(const mode of ['chips','menu','single']) {
      await rooms();
      await page.evaluate(mode=>demo.card.setConfig({...baseConfig,map_selector_style:mode==='menu'?'menu':'chips',excluded_maps:mode==='single'?[demo.maps[1].map_id]:[]}),mode);
      expected[mode]={};
      for(const width of [482,510,760]) {
        await page.evaluate(width=>document.querySelector('.preview-stage').style.width=`${width}px`,width);await frames();
        const target=expected[mode][width]=await height();
        near(await state('vacuuming'),target,`${adapter}/${mode}/${width}: immediate session height`);
        await ready();const layout=await snapshot();near(layout.card.h,target,'loaded height');assert.ok(layout.fit);assert.equal(layout.scroll,false);
        assert.ok(layout.viewport.h>0);near(layout.viewport.x-layout.card.x,21,'horizontal inset remains unchanged');
        near(layout.footer.bottom,layout.card.bottom-1,'footer stays at the bottom');
        await page.evaluate(()=>{window.savedMap=demo.card.shadowRoot.querySelector('dyson-planner-map');window.savedImage=savedMap.img;});
        for(const phase of ['paused','mopping','returning','fault','vacuuming']) {
          near(await state(phase),target,`${phase}: reference height`);
          assert.ok(await map.evaluate(m=>m===savedMap&&m.img===savedImage),'state changes retain the live image component');
          assert.equal((await snapshot()).scroll,false);
        }
        near(await state('washing'),target,'dock self-cleaning keeps the reference height');
        await rooms();near(await height(),target,'return to Rooms');
      }
    }
    if(adapter==='dyson_spot_scrub') {
      await rooms();
      await page.evaluate(()=>{document.querySelector('.preview-stage').style.width='510px';demo.card.setConfig({...baseConfig,map_selector_style:'chips'});});await frames();
      for(const tab of ['rooms','zones','schedules']) {
        const button=card.locator(`[data-action="${tab}"]`);if(await button.count())await button.click();
        await state('vacuuming');await ready();const cleaningHeight=await height();
        await map.evaluate(m=>{window.returnMap=m;window.returnImage=m.img;});
        for(const mainState of ['idle','docked']) {
          await page.evaluate(mainState=>{
            const v=demo.hass.states[demo.entity];v.state=mainState;
            Object.assign(v.attributes,{ready_to_start:false,start_block_reason:'returning_or_finishing',dock_state:'IDLE',full_clean_action:'NONE'});
            demo.card.hass={...demo.hass};
          },mainState);await frames();
          assert.ok(await card.locator('.session-title').isVisible(),`${tab}/${mainState}: return travel retains the cleaning view`);
          assert.ok(await map.evaluate(m=>m===returnMap&&m.img===returnImage&&m.live),'the same live map keeps refreshing');
          near(await height(),cleaningHeight,'return travel keeps the card height');
          assert.equal(await card.evaluate(c=>c.view.live),false,'return travel cannot confirm a new cleaning Start');
        }
        await page.evaluate(()=>{demo.hass.states[demo.entity].attributes.dock_state='WASHING_MOP';demo.card.hass={...demo.hass};});await frames();
        assert.equal(await card.locator('.session-title').count(),0,'confirmed station activity ends the return view');
        assert.equal(await card.locator(`[data-action="${tab}"]`).getAttribute('aria-selected'),'true','the previously selected tab returns');
        await rooms();
      }
    }
    // Header visibility settings must also be reflected by the live reference.
    await rooms();
    await page.evaluate(()=>{document.querySelector('.preview-stage').style.width='510px';demo.card.setConfig({...baseConfig,show_status_bar:false});});await frames();
    const withoutStatusBar=await height();near(await state('vacuuming'),withoutStatusBar,'hidden status bar is excluded from the reference');
    await rooms();
    // Both other planning tabs also enter/leave the live view without moving the card edge.
    await page.evaluate(()=>{document.querySelector('.preview-stage').style.width='510px';demo.card.setConfig({...baseConfig,map_selector_style:'chips'});});await frames();
    const target=await height();
    for(const tab of ['zones','schedules']) {
      const button=card.locator(`[data-action="${tab}"]`);if(!await button.count())continue;
      await button.click();near(await height(),target,`${tab}: planning height`);
      near(await state('vacuuming'),target,`${tab}: session transition`);await ready();
      near(await state('ready'),target,`${tab}: completion transition`);await rooms();
    }
    // Directly mount during an active job without ever rendering visible Rooms.
    await state('vacuuming');await ready();
    const direct=await page.evaluate(()=>{
      const fresh=document.createElement('dyson-cleaning-planner-card');fresh.id='direct-session';fresh.setConfig(demo.card.config);
      fresh._hass=demo.hass;fresh.registry=demo.registry;fresh.devices=demo.card.devices;
      const render=fresh.roomPlannerContent;fresh.roomPlannerContent=function(reference){if(!reference)throw new Error('Visible Rooms rendered before session');return render.call(this,reference);};
      const stage=document.createElement('div');stage.style.width='510px';document.querySelector('main').append(stage);stage.append(fresh);
      return fresh.shadowRoot.querySelector('ha-card').getBoundingClientRect().height;
    });
    near(direct,target,'fresh session has a synchronous room reference');await page.locator('#direct-session').evaluate(c=>c.parentElement.remove());
    // Countdown and its existing spacing are absorbed by the map region.
    if(adapter==='dyson_spot_scrub') {
      const withoutCountdown=await snapshot();
      await card.evaluate(c=>{c.requestedPlan={rooms:c.model.rooms.slice(0,2).map(r=>({name:r.name,roomId:r.roomId}))};c.beginCleaningEstimate(18);c.render();});await frames();
      assert.ok(await card.locator('.cleaning-estimate').isVisible());const withCountdown=await snapshot(),countdown=await card.locator('.cleaning-estimate').boundingBox();
      near(withCountdown.card.h,target,'countdown keeps the reference');near(withCountdown.footer.y,withoutCountdown.footer.y,'countdown keeps controls in place');
      assert.ok(countdown.y+countdown.height<=withCountdown.viewport.y,'countdown remains above the image');
      await card.evaluate(c=>{c._cleaningEstimate.elapsedMs=c._cleaningEstimate.totalMs+1000;c.paintCleaningEstimate();});await frames();near(await height(),target,'overrun height');
      await card.evaluate(c=>{c.clearCleaningEstimate();c.paintCleaningEstimate();});await frames();
    }
    // Each image must be fully contained and centered, at all rotations and widths.
    for(let i=0;i<shapes.length;i++)for(const rotation of [0,90,180,270]) {
      activeImage=i;
      await card.evaluate((c,rotation)=>{c.config.map_rotations={[demo.currentMap]:rotation};c.render();},rotation);await refresh();await ready();
      const requestCount=requests;
      for(const width of [482,760,510]) {
        await page.evaluate(width=>document.querySelector('.preview-stage').style.width=`${width}px`,width);await frames();
        const v=await snapshot(),[w,h]=rotation%180?[...shapes[i]].reverse():shapes[i],scale=Math.min(v.viewport.w/w,v.viewport.h/h);
        near(v.card.h,expected.chips[width],'resize while live uses the current reference');
        near(v.image.w,w*scale,'rotated image width');near(v.image.h,h*scale,'rotated image height');
        near(v.image.x+v.image.w/2,v.viewport.x+v.viewport.w/2,'horizontal center');near(v.image.y+v.image.h/2,v.viewport.y+v.viewport.h/2,'vertical center');
        assert.ok(v.image.x>=v.viewport.x-1&&v.image.y>=v.viewport.y-1&&v.image.right<=v.viewport.right+1&&v.image.bottom<=v.viewport.bottom+1,'complete image stays within its viewport');
        assert.equal(v.scroll,false);
      }
      assert.equal(requests,requestCount,'width changes never fetch another image');
    }
    // Retain an in-flight refresh when the surrounding header has to repaint.
    let releaseImage,markImageStarted,requestTimeout;
    const imageStarted=new Promise((resolve,reject)=>{
      markImageStarted=resolve;requestTimeout=setTimeout(()=>reject(new Error('The gated header-refresh image request did not start')),15000);
    });
    imageGate={wait:new Promise(resolve=>{releaseImage=resolve;}),started:markImageStarted};
    try {
      await map.evaluate(m=>{clearTimeout(m.timer);window.pendingRefresh=m.refresh();window.pendingController=m.abortController;window.savedMap=m;window.savedImage=m.img;window.savedUrl=m.objectUrl;});
      assert.ok(await map.evaluate(m=>!!m.abortController&&!m.abortController.signal.aborted),'header-refresh request has an active controller');
      await imageStarted;clearTimeout(requestTimeout);
      await card.evaluate(c=>{demo.hass.states[demo.entity].attributes.friendly_name='Renamed robot';c.hass={...demo.hass};});
      assert.ok(await map.evaluate(m=>m===savedMap&&m.img===savedImage&&m.abortController===pendingController
        &&!!m.abortController&&!m.abortController.signal.aborted&&m.objectUrl===savedUrl),'header repaint preserves the active gated image request');
    } finally {clearTimeout(requestTimeout);releaseImage();imageGate=null;}
    await page.evaluate(()=>pendingRefresh);await ready();
    assert.ok(await map.evaluate(m=>m.objectUrl!==savedUrl&&m.img.src===m.objectUrl),'released refresh replaces the displayed image');
    const previousUrl=await map.evaluate(m=>m.objectUrl);failImage=true;await refresh();
    near(await height(),target,'failed image height');assert.equal(await map.evaluate(m=>m.objectUrl),previousUrl);assert.ok(await map.locator('img').isVisible());
    failImage=false;await refresh();assert.notEqual(await map.evaluate(m=>m.objectUrl),previousUrl);
    // The existing automatic five-second refresh still runs once, without remounting.
    const beforePoll=requests;await page.waitForTimeout(5150);assert.equal(requests,beforePoll+1,'normal refresh cadence');
    // Camera disabled, unavailable before first image, and recovery reserve the height.
    const footer=(await snapshot()).footer;
    await card.evaluate(c=>c.setConfig({...c.config,show_camera:false}));await frames();near(await height(),target,'disabled camera height');
    assert.equal(await map.count(),0);near((await snapshot()).footer.y,footer.y,'disabled camera keeps actions in place');
    failImage=true;await card.evaluate(c=>c.setConfig({...c.config,show_camera:true}));
    await page.waitForFunction(()=>demo.card.shadowRoot.querySelector('dyson-planner-map')?.messageKey==='Map update unavailable.');
    near(await height(),target,'initial image failure height');assert.ok(await map.locator('.placeholder').isVisible());
    failImage=false;await refresh();await ready();
    await card.evaluate(c=>{c.style.fontFamily='Georgia';c.style.fontSize='18px';c.style.lineHeight='1.7';});await frames();
    const themed=await height();await rooms();near(await height(),themed,'font changes during live update the actual room reference');
    await state('vacuuming');near(await height(),themed,'themed round trip');
    await card.evaluate(c=>{for(const key of ['font-family','font-size','line-height'])c.style.removeProperty(key);});await frames();
    // Breakpoint, Classic and explicit HA rows retain their existing layouts.
    await page.evaluate(()=>document.querySelector('.preview-stage').style.width='355px');await frames();assert.equal((await snapshot()).matched,false);assert.equal((await snapshot()).fit,false);
    await page.evaluate(()=>document.querySelector('.preview-stage').style.width='510px');await frames();near(await height(),target,'return to wide');
    await card.evaluate(c=>c.setConfig({...c.config,grid_options:{columns:12,rows:11}}));await page.evaluate(()=>document.querySelector('.preview-stage').style.height='500px');await frames();
    near(await height(),500,'fixed eleven-row HA slot wins');assert.equal((await snapshot()).matched,false);assert.equal((await snapshot()).fit,false);
    await page.evaluate(()=>document.querySelector('.preview-stage').style.removeProperty('height'));
    await card.evaluate(c=>{const config={...c.config,theme:'classic'};delete config.grid_options;c.setConfig(config);});await frames();assert.equal((await snapshot()).matched,false);assert.equal((await snapshot()).fit,false);
    assert.equal(await page.evaluate(()=>demo.calls.length),0,'height tests dispatch no commands');
  }
  // The room-only adapter has no map or multi-map selector, including when live.
  await page.selectOption('#adapter','ha_rooms');await page.waitForFunction(()=>demo.adapter==='ha_rooms'&&demo.card.model?.rooms.length>0);
  await page.evaluate(()=>{document.querySelector('.preview-stage').style.width='510px';demo.card.setConfig({...demo.card.config,theme:'modern',title:'A long room-only title without an Info button'});});await frames();
  const roomOnly=await height();near(await state('vacuuming'),roomOnly,'room-only adapter reference');assert.equal(await map.count(),0);assert.equal((await snapshot()).scroll,false);
  assert.equal(await page.evaluate(()=>demo.calls.length),0);
  await mkdir('artifacts/session-height',{recursive:true});
  await page.selectOption('#adapter','dyson_spot_scrub');await page.waitForFunction(()=>demo.adapter==='dyson_spot_scrub'&&!!demo.card.shadowRoot.querySelector('.room-list'));
  await page.evaluate(()=>{document.querySelector('.preview-stage').style.width='510px';demo.card.setConfig({...demo.card.config,theme:'modern',language:'en',map_selector_style:'chips'});});await frames();
  await card.screenshot({path:'artifacts/session-height/rooms.png'});await state('vacuuming');await ready();
  await card.screenshot({path:'artifacts/session-height/live.png'});
  assert.deepEqual(errors,[]);
  console.log('Session height passed: both Dyson adapters, chips/menu/single map, all planning transitions, direct live mount, countdown, image shapes/rotations, resize without fetching, in-flight refresh retention, errors/recovery, five-second polling, camera disabled, fonts, narrow/Classic/fixed HA and room-only adapter.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
