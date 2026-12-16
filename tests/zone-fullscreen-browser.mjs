// Offline fullscreen acceptance. These fixtures never connect to HA or a robot.
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
import {mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {previewServer} from '../scripts/preview.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const server=previewServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const near=(a,b,message,tolerance=1)=>assert.ok(Math.abs(a-b)<tolerance,`${message}: ${a} / ${b}`);
const vectorNear=(a,b,message)=>a.forEach((value,i)=>near(value,b[i],message,1e-8));
let browser;
try {
  browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
  const page=await browser.newPage({viewport:{width:1300,height:1000},hasTouch:true,reducedMotion:'reduce'}),errors=[];
  page.setDefaultTimeout(15000);page.on('pageerror',error=>errors.push(error.stack));
  await page.addInitScript(()=>{
    customElements.define('ha-card',class extends HTMLElement {
      constructor(){super();this.attachShadow({mode:'open'});}
      connectedCallback(){queueMicrotask(()=>{if(this.isConnected)this.shadowRoot.innerHTML='<slot></slot>';});}
    });
  });
  const address=`http://127.0.0.1:${server.address().port}/preview/index.html`;
  const card=page.locator('#card'),zone=card.locator('#planning-panel-zones'),modal=card.locator('.zone-fullscreen-dialog');
  const frames=()=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))));
  const ready=async()=>{
    try {await page.waitForFunction(()=>{const z=demo.card.shadowRoot.querySelector('#planning-panel-zones');return z?.objectUrl&&!z.controller&&z.exportReady();});}
    catch(error) {
      console.log(await page.evaluate(()=>{const z=demo.card.shadowRoot.querySelector('#planning-panel-zones');return {paint:demo.card._paintedView,zoneView:demo.card.zoneView,config:demo.card.config,active:demo.card.view,note:z?.note,calibration:z?.calibration,camera:z?.camera,rect:z?.rect,controller:!!z?.controller,supported:z?.supported,trusted:z?.trusted,capabilities:z?.capabilities};}),errors);throw error;
    }
  };
  const dimensions=()=>card.locator('ha-card').evaluate(node=>({w:node.getBoundingClientRect().width,h:node.getBoundingClientRect().height}));
  const snapshot=()=>zone.evaluate(z=>{
    const r=z.svg.getBoundingClientRect(),v=z.svg.viewBox.baseVal,scale=Math.min(r.width/v.width,r.height/v.height);
    const box=n=>{const r=n.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom};};
    return {rect:[...z.rect],metric:z.scheduleZonePlan().rectangle,calibration:JSON.stringify(z.calibration),url:z.objectUrl,
      image:{x:r.x+(r.width-v.width*scale)/2,y:r.y+(r.height-v.height*scale)/2,w:v.width*scale,h:v.height*scale},
      svg:box(z.svg),frame:box(z.shadowRoot.querySelector('.map-frame')),actions:box(z.shadowRoot.querySelector('.actions')),
      grip:box(z.handleVisual),hit:box(z.handle),pill:box(z.shadowRoot.querySelector('.zone-size')),
      width:z.width,height:z.height,view:[...z.viewport],scale,full:z.hasAttribute('fullscreen')};
  });
  const sameTarget=(before,after,label)=>{
    vectorNear(after.metric,before.metric,`${label}: real target preserved`);
    vectorNear(after.rect,before.rect,`${label}: display-independent coordinates preserved`);
    assert.equal(after.url,before.url,`${label}: frozen image URL preserved`);
    assert.equal(after.calibration,before.calibration,`${label}: calibration preserved`);
  };
  const open=async()=>{await zone.locator('.zone-fullscreen-open').click();await page.waitForFunction(()=>demo.card.shadowRoot.querySelector('.zone-fullscreen-dialog')?.open);await frames();};
  const close=async()=>{await zone.locator('.zone-fullscreen-exit').click();await page.waitForFunction(()=>!demo.card.shadowRoot.querySelector('.zone-fullscreen-dialog')?.open);await frames();};
  const isOpen=()=>page.evaluate(()=>!!demo.card.shadowRoot.querySelector('.zone-fullscreen-dialog')?.open);
  await page.goto(address);await card.locator('.room-list').waitFor();
  const shapes=[[800,800],[1200,400],[400,1200],[1600,100]];
  const imageData=await page.evaluate(shapes=>shapes.map(([width,height])=>{
    const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
    const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,width,height);
    ctx.fillStyle='#325a6c';ctx.fillRect(width*.12,height*.12,width*.76,height*.76);
    ctx.strokeStyle='#8cd8e8';ctx.lineWidth=4;ctx.strokeRect(width*.2,height*.2,width*.6,height*.6);
    return canvas.toDataURL('image/png').split(',')[1];
  }),shapes);
  const images=imageData.map(data=>Buffer.from(data,'base64')),hashes=images.map(bytes=>createHash('sha256').update(bytes).digest('hex'));
  let activeImage=0,requests=0;
  const route=async route=>{requests++;await route.fulfill({contentType:'image/png',body:images[activeImage]});};
  await page.route('**/api/camera_proxy/**',route);await page.route('**/api/image_proxy/**',route);
  if(!process.env.FULLSCREEN_DIALOGS_ONLY)for(const adapter of ['dyson_spot_scrub','hass_dyson']) {
    await page.evaluate(async adapter=>{
      if(adapter==='dyson_spot_scrub') {
        const {spotSchedulesFixture}=await import('/tests/spot-schedules-fixture.mjs');window.f=spotSchedulesFixture();f.floor=f.camera;
        f.hass.services.dyson_spot_scrub.clean_zone={};f.hass.states[f.entity].attributes.ready_to_start=true;
      } else {
        const {hassZonesFixture}=await import('/tests/hass-zones-fixture.mjs');window.f=hassZonesFixture();
      }
      f.hass.hassUrl=path=>location.origin+path;
      document.querySelector('.preview-stage').style.cssText='width:510px;transition:none';
      demo.card.setConfig({...f.config,theme:'modern',language:'en'});demo.card.hass={...f.hass};await demo.card.loadRegistry();
    },adapter);
    for(let shape=0;shape<shapes.length;shape++)for(const rotation of [0,90,180,270]) {
      activeImage=shape;const [width,height]=shapes[shape];
      await page.evaluate(({adapter,width,height,hash,rotation})=>{
        const attrs=f.hass.states[f.floor].attributes;
        if(adapter==='dyson_spot_scrub')attrs.map_calibration={version:1,units:'m',map_id:'123',image_width:width,image_height:height,
          pixels_per_metre:80,padding:40,min_x:-1,max_y:2,image_sha256:hash};
        else {delete attrs.map_calibration;attrs.map_transform={version:1,units:'m',map_id:'123',image_width:width,image_height:height,
          world_to_image:[80,0,40,0,-80,height-40],image_sha256:hash,orientation:0};}
        demo.card.config.map_rotations={'123':rotation};demo.card.zoneView=true;demo.card.schedulesView=false;demo.card.render();
      },{adapter,width,height,hash:hashes[shape],rotation});
      await ready();
      const known=adapter==='dyson_spot_scrub'
        ?[-1+(.25*width-40)/80,2-(.75*height-40)/80,-1+(.75*width-40)/80,2-(.25*height-40)/80]
        :[(.25*width-40)/80,(height-40-.75*height)/80,(.75*width-40)/80,(height-40-.25*height)/80];
      await zone.evaluate((z,rectangle)=>z.loadSavedPlan({mapId:'123',rectangle,settings:z.adapter.zoneSettingsPayload('vacuum','auto','low',1)}),known);
      const before=await snapshot(),normal=await dimensions(),initialRequests=requests;
      vectorNear(before.metric,known,'known real target');
      await zone.evaluate(z=>{window.originalFullscreenZone=z;});
      for(let repeat=0;repeat<3;repeat++) {
        await open();const full=await snapshot();sameTarget(before,full,'opening fullscreen');
        assert.ok(full.full);assert.ok(await zone.evaluate(z=>z===window.originalFullscreenZone),'same editor instance');
        const bounds=await modal.boundingBox();near(bounds.x,0,'fullscreen left');near(bounds.y,0,'fullscreen top');
        near(bounds.width,1300,'viewport width');near(bounds.height,1000,'viewport height');
        assert.ok(full.actions.bottom<=1000.5,'actions stay inside viewport');
        near(full.hit.w,40,'screen-space touch target',.1);near(full.grip.w,26,'screen-space visible handle',.1);
        assert.ok(full.image.x>=-.5&&full.image.y>=-.5&&full.image.x+full.image.w<=1300.5&&full.image.y+full.image.h<=1000.5,'whole proportional image visible');
        near(full.image.w/full.image.h,(full.view[2]-full.view[0])*full.width/((full.view[3]-full.view[1])*full.height),'image aspect ratio',1e-6);
        const placeholder=await dimensions();near(placeholder.w,normal.w,'background card width');near(placeholder.h,normal.h,'background card height');
        if(repeat===1) {
          await page.evaluate(()=>{demo.card.hass={...f.hass};demo.card.hass={...f.hass};});await frames();
          assert.ok(await isOpen(),'ordinary telemetry leaves fullscreen open');sameTarget(before,await snapshot(),'fullscreen telemetry');
        }
        await close();sameTarget(before,await snapshot(),'closing fullscreen');
        const returned=await dimensions();near(returned.w,normal.w,'restored width');near(returned.h,normal.h,'restored height');
      }
      assert.equal(requests,initialRequests,'presentation changes never fetch a new image');
      if(shape===0&&rotation===0) {
        await page.evaluate(()=>{document.querySelector('.preview-stage').style.overflow='hidden';document.querySelector('.preview-stage').style.transform='translateZ(0)';});
        await open();
        for(const viewport of [{width:390,height:844},{width:844,height:390},{width:1300,height:1000}]) {
          await page.setViewportSize(viewport);await frames();const resized=await snapshot();sameTarget(before,resized,'orientation/viewport resize');
          const box=await modal.boundingBox();near(box.width,viewport.width,'resized fullscreen width');near(box.height,viewport.height,'resized fullscreen height');
          assert.ok(resized.actions.bottom<=viewport.height+.5,'actions reachable after orientation change');
        }
        // Use the actually displayed SVG matrix for mouse and touch editing.
        let current=await snapshot(),area=await zone.locator('.area').boundingBox();
        await page.mouse.move(area.x+area.width/2,area.y+area.height/2);await page.mouse.down();
        await page.mouse.move(area.x+area.width/2+12,area.y+area.height/2+10);await page.mouse.up();
        vectorNear((await snapshot()).rect,current.rect.map((v,i)=>v+(i%2?10/current.scale/current.height:12/current.scale/current.width)),'fullscreen mouse movement');
        current=await snapshot();let handle=await zone.locator('.handle-hit').boundingBox();
        await page.mouse.move(handle.x+handle.width/2,handle.y+handle.height/2);await page.mouse.down();
        await page.mouse.move(handle.x+handle.width/2+8,handle.y+handle.height/2+6);await page.mouse.up();
        vectorNear((await snapshot()).rect,[current.rect[0],current.rect[1],current.rect[2]+8/current.scale/current.width,current.rect[3]+6/current.scale/current.height],'fullscreen resizing');
        current=await snapshot();area=await zone.locator('.area').boundingBox();
        const cdp=await page.context().newCDPSession(page),x=area.x+area.width/2,y=area.y+area.height/2;
        await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]});
        await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+7,y:y+5,id:1}]});
        await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await cdp.detach();
        vectorNear((await snapshot()).rect,current.rect.map((v,i)=>v+(i%2?5/current.scale/current.height:7/current.scale/current.width)),'fullscreen touch movement');
        const edited=await snapshot();await close();sameTarget(edited,await snapshot(),'edited target returns to card');
        await page.evaluate(()=>{document.querySelector('.preview-stage').style.removeProperty('overflow');document.querySelector('.preview-stage').style.removeProperty('transform');});
        await open();await zone.locator('[data-do="settings"]').click();
        await page.keyboard.press('Escape');assert.ok(await modal.evaluate(d=>d.open),'first Escape closes settings only');
        assert.equal(await zone.locator('.settings-overlay').isVisible(),false);
        await page.keyboard.press('Escape');await frames();assert.equal(await isOpen(),false,'next Escape closes fullscreen');
      }
    }
  }
  if(!process.env.FULLSCREEN_DIALOGS_ONLY)assert.equal(await page.evaluate(()=>f.calls.length),0,'geometry acceptance makes no integration calls');
  // Real demo config provides offline HA automation/script CRUD and image fixtures.
  await page.unroute('**/api/camera_proxy/**',route);await page.unroute('**/api/image_proxy/**',route);
  await page.reload();await card.locator('.room-list').waitFor();
  await page.evaluate(()=>{document.querySelector('.preview-stage').style.cssText='width:510px;transition:none';demo.card.setConfig({...demo.card.config,theme:'modern',language:'en'});});
  await card.locator('[data-action="zones"]').click();await ready();
  // Automatic, manually constrained, and narrow cards all use the same fullscreen viewport.
  for(const settings of [{width:510,height:null},{width:510,height:420},{width:355,height:null}]) {
    await page.evaluate(({width,height})=>{
      const config={...demo.card.config};if(height===null)delete config.grid_options;else config.grid_options={columns:12,rows:7};
      const stage=document.querySelector('.preview-stage');stage.style.width=`${width}px`;stage.style.height=height===null?'':`${height}px`;
      demo.card.setConfig(config);demo.card.zoneView=true;demo.card.render();
    },settings);await ready();await frames();
    const normal=await dimensions(),before=await snapshot();await open();sameTarget(before,await snapshot(),'all card layouts');await close();
    const returned=await dimensions();near(returned.w,normal.w,'layout width restored');near(returned.h,normal.h,'layout height restored');
  }
  await page.evaluate(()=>{
    const stage=document.querySelector('.preview-stage');stage.style.cssText='width:510px;transition:none';
    const config={...demo.card.config};delete config.grid_options;demo.card.setConfig(config);demo.card.zoneView=true;demo.card.render();
    document.body.style.minHeight='2600px';window.scrollTo(0,450);
  });await ready();await frames();
  await zone.locator('.zone-fullscreen-open').scrollIntoViewIfNeeded();
  const scrollBefore=await page.evaluate(()=>({x:scrollX,y:scrollY,body:document.body.style.overflow,html:document.documentElement.style.overflow}));
  const targetBefore=await snapshot();await open();
  await card.evaluate(c=>{c.message='Old fullscreen notice';c.updateHeaderNotice();});
  assert.match(await zone.locator('.fullscreen-message').innerText(),/Old fullscreen notice/);
  await close();await card.evaluate(c=>{c.message='';c.updateHeaderNotice();
    c.shadowRoot.querySelector('ha-card').style.setProperty('--dp-bg','#102030');
    c.shadowRoot.querySelector('ha-card').style.setProperty('--dp-accent','#83d9ec');});
  await open();assert.doesNotMatch(await zone.locator('.fullscreen-message').innerText(),/Old fullscreen notice/,'reopening clears stale notice');
  assert.equal(await modal.evaluate(d=>getComputedStyle(d).backgroundColor),'rgb(16, 32, 48)','card-scoped dark background survives presentation change');
  assert.equal((await modal.evaluate(d=>getComputedStyle(d).getPropertyValue('--dp-accent'))).trim(),'#83d9ec','card-scoped accent survives presentation change');
  const locked=await page.evaluate(()=>({body:getComputedStyle(document.body).overflow,html:getComputedStyle(document.documentElement).overflow}));
  assert.ok([locked.body,locked.html].some(v=>['hidden','clip'].includes(v)),'dashboard scrolling locked');
  const modalHeight=(await snapshot()).frame.h;
  await zone.evaluate(z=>{z.note='An intentionally long error message that must wrap on small screens without hiding the zone size or its controls.';z.draw();});await frames();
  assert.ok(await zone.locator('.fullscreen-message').isVisible(),'status/error displayed in fullscreen');
  assert.ok((await snapshot()).frame.h<modalHeight,'message consumes additional space only while visible');
  sameTarget(targetBefore,await snapshot(),'message does not change real target');
  await zone.evaluate(z=>{z.note='';z.draw();});await frames();near((await snapshot()).frame.h,modalHeight,'message clearance released');
  // Place the zone on both image edges to test space for the label and handle.
  await zone.evaluate(z=>{z.rect=[...z.viewport];z.draw();});await frames();
  const edges=await snapshot();assert.ok(edges.pill.y>=-.5,'upper-edge label remains in viewport');
  assert.ok(edges.hit.bottom<=edges.actions.y+.5,'lower-edge handle does not overlap actions');
  await page.setViewportSize({width:1000,height:756});await frames();
  await zone.evaluate(z=>{const [x,y,x2,y2]=z.viewport;z.rect=[x2-.12*(x2-x),y,x2,y+.25*(y2-y)];z.draw();});await frames();
  const topRight=await snapshot(),exit=await zone.locator('.zone-fullscreen-exit').boundingBox();
  const overlap=Math.max(0,Math.min(topRight.pill.right,exit.x+exit.width)-Math.max(topRight.pill.x,exit.x))
    *Math.max(0,Math.min(topRight.pill.bottom,exit.y+exit.height)-Math.max(topRight.pill.y,exit.y));
  assert.ok(overlap<.5,'upper-right size label does not overlap the exit button');
  await page.setViewportSize({width:1300,height:1000});await frames();
  await zone.evaluate((z,rect)=>{z.rect=rect;z.draw();},targetBefore.rect);
  const plan=await snapshot();
  await zone.locator('[data-do="saved-zones"]').click();const library=card.locator('.saved-zones-overlay');await library.waitFor();
  assert.ok(await library.evaluate(el=>!!el.closest('.zone-fullscreen-dialog')),'saved library belongs to fullscreen top layer');
  await page.keyboard.press('Escape');await library.waitFor({state:'detached'});assert.ok(await modal.evaluate(d=>d.open));
  await zone.locator('[data-do="settings"]').click();await zone.locator('[data-do="create-ha-schedule"]').click();
  const dialog=card.locator('.schedule-overlay .schedule-dialog'),editor=dialog.locator('[data-schedule-zone]');
  await editor.locator('.area').waitFor({state:'visible'});
  assert.ok(await dialog.evaluate(el=>!!el.closest('.zone-fullscreen-dialog')),'schedule editor belongs to fullscreen top layer');
  await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});assert.ok(await modal.evaluate(d=>d.open),'cancel returns to fullscreen');
  sameTarget(plan,await snapshot(),'cancel preserves the active zone');
  // Save a script through the unchanged editor and return to the still-open fullscreen.
  await zone.locator('[data-do="settings"]').click();await zone.locator('[data-do="create-ha-schedule"]').click();
  await editor.locator('.area').waitFor({state:'visible'});await dialog.locator('[data-zone-kind="saved"]').click();
  await dialog.locator('[data-schedule-name]').fill('Fullscreen saved zone');await page.waitForFunction(()=>demo.card.scheduleDialog?.zoneReady);
  await dialog.locator('[data-schedule-action="confirm"]').click();await dialog.waitFor({state:'detached'});await page.waitForFunction(()=>!demo.card.scheduleSending);
  assert.equal(await page.evaluate(()=>demo.scripts.size),1);assert.ok(await modal.evaluate(d=>d.open),'saving does not close fullscreen');
  await library.waitFor();await library.locator('[data-saved-zone-close]').click();await library.waitFor({state:'detached'});
  sameTarget(plan,await snapshot(),'saving preserves active target');
  await zone.locator('[data-do="settings"]').click();await zone.locator('[data-do="create-ha-schedule"]').click();
  await editor.locator('.area').waitFor({state:'visible'});await dialog.locator('[data-schedule-name]').fill('Fullscreen scheduled zone');
  await dialog.locator('.schedule-days label').first().click();await dialog.locator('[data-schedule-action="time-open"]').click();
  await dialog.locator('[data-schedule-time-part="hour"][data-schedule-time-value="10"]').click();
  await dialog.locator('[data-schedule-time-part="minute"][data-schedule-time-value="15"]').click();
  await dialog.locator('[data-schedule-action="time-apply"]').click();await page.waitForFunction(()=>demo.card.scheduleDialog?.zoneReady);
  await dialog.locator('[data-schedule-action="confirm"]').click();await dialog.waitFor({state:'detached'});await page.waitForFunction(()=>!demo.card.scheduleSending);
  assert.equal(await page.evaluate(()=>demo.automations.size),1);assert.ok(await isOpen(),'schedule save returns to fullscreen');
  sameTarget(plan,await snapshot(),'schedule saving preserves active target');
  // Service rejection keeps the draft; a confirmed local start shares the Live modal.
  await page.evaluate(()=>{window.originalZoneService=demo.hass.callService;demo.hass.callService=async(domain,service,...args)=>{if(service==='clean_zone')throw new Error('Simulated zone rejection');return originalZoneService(domain,service,...args);};demo.card.hass={...demo.hass};});
  await zone.locator('[data-do="start"]').click();await page.waitForFunction(()=>!demo.card.shadowRoot.querySelector('#planning-panel-zones').sending);
  assert.ok(await modal.evaluate(d=>d.open));assert.match(await zone.locator('.fullscreen-message').innerText(),/Simulated zone rejection/);
  sameTarget(plan,await snapshot(),'rejected start');await close();
  const scrollAfter=await page.evaluate(()=>({x:scrollX,y:scrollY,body:document.body.style.overflow,html:document.documentElement.style.overflow}));
  assert.deepEqual(scrollAfter,scrollBefore,'dashboard scrolling and styles restored');
  await card.evaluate(c=>{const frame=c.shadowRoot.querySelector('ha-card');frame.style.removeProperty('--dp-bg');frame.style.removeProperty('--dp-accent');});
  assert.ok(await zone.locator('.zone-fullscreen-open').evaluate(button=>button===button.getRootNode().activeElement),'focus returns to opener');
  await page.evaluate(()=>{demo.hass.callService=originalZoneService;demo.card.hass={...demo.hass};});await open();
  await zone.locator('[data-do="start"]').click();await card.locator('.session').waitFor();
  await modal.locator('dyson-planner-map').waitFor();assert.equal(await isOpen(),true,'confirmed start enters shared Live fullscreen');
  assert.equal(await page.evaluate(()=>demo.calls.filter(c=>c.service==='clean_zone').length),1,'exactly one successful start');
  await modal.locator('.session-fullscreen-exit').click();await page.waitForFunction(()=>!demo.card.shadowRoot.querySelector('.zone-fullscreen-dialog')?.open);
  // A fresh editor without a rectangle can still enter/leave fullscreen.
  await page.evaluate(()=>{demo.setScenario('ready');demo.card.zoneView=true;demo.card.render();});await ready();
  const rectangle=await zone.evaluate(z=>{const rect=z.rect;z.rect=null;z.draw();return rect;});
  await open();assert.equal(await zone.locator('.area').isVisible(),false);await close();
  await zone.evaluate((z,rect)=>{z.rect=rect;z.draw();},rectangle);
  // Lifecycle cleanup releases modal/scroll ownership even if HA removes the card.
  await open();await card.evaluate(c=>{window.fullscreenRemovedParent=c.parentNode;c.remove();});
  assert.equal(await page.evaluate(()=>!!demo.card.shadowRoot.querySelector('.zone-fullscreen-dialog')?.open),false,'removed card closes its modal');
  assert.deepEqual(await page.evaluate(()=>({body:document.body.style.overflow,html:document.documentElement.style.overflow})),
    {body:scrollBefore.body,html:scrollBefore.html},'removed card restores original scroll styles');
  await page.evaluate(()=>fullscreenRemovedParent.append(demo.card));await ready();
  await open();
  await page.evaluate(()=>{demo.card.setConfig({...demo.card.config,theme:'classic'});demo.card.zoneView=true;demo.card.render();});await ready();
  assert.equal(await isOpen(),false,'leaving Modern closes the modal');
  assert.equal(await zone.locator('.zone-fullscreen-open').isVisible(),false,'Classic design unchanged');
  await mkdir('artifacts/zone-fullscreen',{recursive:true});
  await page.evaluate(()=>{demo.card.setConfig({...demo.card.config,theme:'modern'});demo.card.zoneView=true;demo.card.render();});await ready();
  // Two cards can own separate native modal layers. Closing the lower one must
  // retain the shared dashboard lock until the last owner releases it.
  const lockBaseline=await page.evaluate(()=>{
    window.fullscreenOriginalBodyStyle=document.body.style.cssText;
    Object.assign(document.body.style,{position:'relative',top:'3px',left:'2px',width:'calc(100% - 24px)',overflow:'auto'});
    window.scrollTo(0,320);
    const fresh=document.createElement('dyson-cleaning-planner-card');fresh.id='fullscreen-second';fresh.setConfig({...demo.card.config});
    fresh._hass=demo.hass;fresh.registry=demo.registry;fresh.devices=demo.card.devices;fresh.zoneView=true;
    const stage=document.createElement('div');stage.id='fullscreen-second-stage';stage.style.width='510px';
    document.querySelector('main').append(stage);stage.append(fresh);window.secondFullscreenCard=fresh;
    return {body:document.body.style.cssText,html:document.documentElement.style.cssText,x:scrollX,y:scrollY};
  });
  assert.ok(lockBaseline.y>0,'multiple-owner test starts with a scrolled dashboard');
  await page.waitForFunction(()=>secondFullscreenCard.zonePlanner()?.exportReady());
  await page.evaluate(()=>{demo.card.openZoneFullscreen();secondFullscreenCard.openZoneFullscreen();});await frames();
  assert.equal(await page.evaluate(()=>[demo.card,secondFullscreenCard].filter(c=>c._zoneFullscreen?.dialog.open).length),2,'both cards hold fullscreen ownership');
  await page.evaluate(()=>demo.card.closeZoneFullscreen({focus:false}));await frames();
  assert.equal(await page.evaluate(()=>document.body.style.position),'fixed','first close retains dashboard scroll lock');
  assert.equal(await page.evaluate(()=>!!secondFullscreenCard._zoneFullscreen?.dialog.open),true,'upper modal remains open');
  await page.evaluate(()=>secondFullscreenCard.closeZoneFullscreen({focus:false}));await frames();
  assert.deepEqual(await page.evaluate(()=>({body:document.body.style.cssText,html:document.documentElement.style.cssText,x:scrollX,y:scrollY})),lockBaseline,'last close restores original inline styles and window scroll');
  await page.evaluate(()=>{document.querySelector('#fullscreen-second-stage').remove();document.body.style.cssText=fullscreenOriginalBodyStyle;});
  await open();
  for(const viewport of [{width:1300,height:1000},{width:390,height:844},{width:844,height:390}]) {
    await page.setViewportSize(viewport);await frames();await page.screenshot({path:`artifacts/zone-fullscreen/fullscreen-${viewport.width}x${viewport.height}.png`});
  }
  await close();assert.deepEqual(errors,[]);
  console.log(process.env.FULLSCREEN_DIALOGS_ONLY
    ? 'Fullscreen Zone focused regressions passed: HA heights, nested schedule/script dialogs, notices, scoped theme, service failure/success, scroll/focus, lifecycle and multiple-card modal ownership.'
    : 'Fullscreen Zone passed: both adapters, four image shapes, all rotations, shared target/image, mouse/touch, repeated transitions, viewport/orientation changes, HA heights, nested dialogs/script save, notices, scoped theme, service failure/success, scroll/focus, lifecycle and multiple-card modal ownership.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
