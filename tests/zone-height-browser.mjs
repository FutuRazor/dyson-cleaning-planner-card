import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
import {mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {previewServer} from '../scripts/preview.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const server=previewServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const near=(a,b,message,tolerance=1e-4)=>a.forEach((value,i)=>assert.ok(Math.abs(value-b[i])<tolerance,`${message}: ${a} / ${b}`));
let browser;
try {
  browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
  const page=await browser.newPage({viewport:{width:1300,height:1400},hasTouch:true}),errors=[];
  page.on('pageerror',error=>errors.push(error.stack));
  await page.addInitScript(()=>{
    customElements.define('ha-card',class extends HTMLElement {
      constructor(){super();this.attachShadow({mode:'open'});}
      connectedCallback(){queueMicrotask(()=>{if(this.isConnected)this.shadowRoot.innerHTML='<slot></slot>';});}
    });
  });
  await page.goto(`http://127.0.0.1:${server.address().port}/preview/index.html`);
  await page.waitForFunction(()=>!!window.demo?.card.shadowRoot.querySelector('.room-list'));
  const shapes=[[800,800],[1200,400],[400,1200],[1600,800]];
  const images=await page.evaluate(shapes=>shapes.map(([width,height])=>{
    const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
    const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,width,height);
    ctx.fillStyle='#325a6c';ctx.fillRect(width*.12,height*.12,width*.76,height*.76);
    ctx.strokeStyle='#8cd8e8';ctx.lineWidth=5;ctx.strokeRect(width*.2,height*.2,width*.6,height*.6);
    ctx.beginPath();ctx.moveTo(width*.5,height*.2);ctx.lineTo(width*.5,height*.8);ctx.stroke();
    return canvas.toDataURL('image/png').split(',')[1];
  }),shapes);
  const pngs=images.map(data=>Buffer.from(data,'base64')),hashes=pngs.map(bytes=>createHash('sha256').update(bytes).digest('hex'));
  let activeImage=0,requests=0;
  const imageRoute=async route=>{requests++;await new Promise(resolve=>setTimeout(resolve,35));await route.fulfill({contentType:'image/png',body:pngs[activeImage]});};
  await page.route('**/api/camera_proxy/**',imageRoute);await page.route('**/api/image_proxy/**',imageRoute);
  const card=page.locator('#card'),zone=card.locator('#planning-panel-zones');
  const frames=()=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  const height=()=>card.locator('ha-card').evaluate(node=>node.getBoundingClientRect().height);
  const ready=()=>page.waitForFunction(()=>{const z=demo.card.shadowRoot.querySelector('#planning-panel-zones');return z?.objectUrl&&!z.controller&&z.exportReady();});
  const snapshot=()=>zone.evaluate(z=>{
    const r=z.svg.getBoundingClientRect(),v=z.svg.viewBox.baseVal;
    const scale=Math.min(r.width/v.width,r.height/v.height),left=r.x+(r.width-v.width*scale)/2,top=r.y+(r.height-v.height*scale)/2;
    return {svg:{x:r.x,y:r.y,w:r.width,h:r.height},image:{x:left,y:top,w:v.width*scale,h:v.height*scale},scale,
      view:[...z.viewport],rect:[...z.rect],width:z.width,height:z.height,metric:z.scheduleZonePlan().rectangle,
      grip:z.handleVisual.getBoundingClientRect().width,hit:z.handle.getBoundingClientRect().width,url:z.objectUrl,
      calibration:JSON.stringify(z.calibration),fit:z.hasAttribute('fit-height')};
  });
  for(const adapter of ['dyson_spot_scrub','hass_dyson']) {
    await page.evaluate(async adapter=>{
      if(adapter==='dyson_spot_scrub') {
        const {spotSchedulesFixture}=await import('/tests/spot-schedules-fixture.mjs');window.f=spotSchedulesFixture();f.floor=f.camera;
        f.hass.services.dyson_spot_scrub.clean_zone={};f.hass.states[f.entity].attributes.ready_to_start=true;
      } else {
        const {hassZonesFixture}=await import('/tests/hass-zones-fixture.mjs');window.f=hassZonesFixture();
        const {schedulesFixture}=await import('/tests/schedules-fixture.mjs');const schedules=schedulesFixture();
        f.registry.push(schedules.registry.find(row=>row.entity_id===schedules.sensor));f.hass.states[schedules.sensor]=schedules.hass.states[schedules.sensor];
        f.hass.services.hass_dyson.set_robot_schedule={};f.hass.services.hass_dyson.delete_robot_schedule={};
      }
      f.hass.hassUrl=path=>location.origin+path;
      document.querySelector('.preview-stage').style.cssText='width:510px;transition:none';
      demo.card.setConfig({...f.config,theme:'modern',language:'en',title:'A longer room planning title that must determine the reference height'});
      demo.card.hass={...f.hass};await demo.card.loadRegistry();
    },adapter);
    const expected={};
    for(const width of [482,510,760]) {await page.evaluate(width=>document.querySelector('.preview-stage').style.width=`${width}px`,width);await frames();expected[width]=await height();}
    await page.evaluate(()=>document.querySelector('.preview-stage').style.width='510px');await frames();
    for(let index=0;index<shapes.length;index++)for(const rotation of [0,90,180,270]) {
      activeImage=index;const [width,imageHeight]=shapes[index];
      const initial=await page.evaluate(({width,height,hash,rotation,adapter})=>{
        const attributes=f.hass.states[f.floor].attributes;
        if(adapter==='dyson_spot_scrub')attributes.map_calibration={version:1,units:'m',map_id:'123',image_width:width,image_height:height,
          pixels_per_metre:80,padding:40,min_x:-1,max_y:2,image_sha256:hash};
        else {delete attributes.map_calibration;attributes.map_transform={version:1,units:'m',map_id:'123',image_width:width,image_height:height,
          world_to_image:[80,0,40,0,-80,height-40],image_sha256:hash,orientation:0};}
        demo.card.config.map_rotations={'123':rotation};demo.card.zoneView=true;demo.card.schedulesView=false;demo.card.render();
        return demo.card.shadowRoot.querySelector('ha-card').getBoundingClientRect().height;
      },{width,height:imageHeight,hash:hashes[index],rotation,adapter});
      near([initial],[expected[510]],'loading/rotation keeps the reference height',1);
      await ready();near([await height()],[expected[510]],'loaded card height',1);
      const known=adapter==='dyson_spot_scrub'
        ?[-1+(.35*width-40)/80,2-(.55*imageHeight-40)/80,-1+(.55*width-40)/80,2-(.35*imageHeight-40)/80]
        :[(.35*width-40)/80,(imageHeight-40-.55*imageHeight)/80,(.55*width-40)/80,(imageHeight-40-.35*imageHeight)/80];
      await zone.evaluate(async(z,rectangle)=>{await z.loadSavedPlan({mapId:'123',rectangle,settings:z.adapter.zoneSettingsPayload('vacuum','auto','low',1)});},known);
      const before=await snapshot();near(before.metric,known,'known saved metric target');assert.ok(before.fit);
      const bytes=await zone.evaluate(async z=>[...new Uint8Array(await(await fetch(z.objectUrl)).arrayBuffer())]);
      assert.equal(createHash('sha256').update(Buffer.from(bytes)).digest('hex'),hashes[index],'original verified image bytes are retained');
      const resizeRequests=requests;
      for(const size of [482,760,510]) {
        await page.evaluate(size=>document.querySelector('.preview-stage').style.width=`${size}px`,size);await frames();
        const fitted=await snapshot();near([await height()],[expected[size]],'resized reference height',1);
        near(fitted.metric,known,'resize preserves real target');assert.equal(fitted.url,before.url);assert.equal(fitted.calibration,before.calibration);
        near([fitted.grip,fitted.hit],[26,40],'handles retain screen sizes',.1);
        const point=await zone.evaluate((z,image)=>z.point({clientX:image.x+.4*image.w,clientY:image.y+.6*image.h}),fitted.image);
        near(point,[fitted.view[0]+.4*(fitted.view[2]-fitted.view[0]),fitted.view[1]+.6*(fitted.view[3]-fitted.view[1])],'letterbox offsets are included',1e-6);
      }
      assert.equal(requests,resizeRequests,'resizing does not fetch another image');
      const start=await snapshot();await zone.locator('.area').scrollIntoViewIfNeeded();
      const area=await zone.locator('.area').boundingBox();
      await page.mouse.move(area.x+area.width/2,area.y+area.height/2);await page.mouse.down();
      await page.mouse.move(area.x+area.width/2+10,area.y+area.height/2+8);await page.mouse.up();
      const moved=await snapshot();near(moved.rect,start.rect.map((value,i)=>value+(i%2?8/start.scale/start.height:10/start.scale/start.width)),'drag uses rendered scale',1e-6);
      const handle=await zone.locator('.handle-hit').boundingBox();
      await page.mouse.move(handle.x+handle.width/2,handle.y+handle.height/2);await page.mouse.down();
      await page.mouse.move(handle.x+handle.width/2+6,handle.y+handle.height/2+6);await page.mouse.up();
      const resized=await snapshot();near(resized.rect,[moved.rect[0],moved.rect[1],moved.rect[2]+6/start.scale/start.width,moved.rect[3]+6/start.scale/start.height],'resize uses rendered scale',1e-6);
      if(start.image.x-start.svg.x>2)await page.mouse.click(start.svg.x+1,start.svg.y+start.svg.h/2);
      else if(start.image.y-start.svg.y>2)await page.mouse.click(start.svg.x+start.svg.w/2,start.svg.y+1);
      near((await snapshot()).metric,resized.metric,'clicking blank margins cannot create a target');
      assert.deepEqual((await snapshot()).view,start.view,'interactions do not change the viewport');
      if(index===2 && rotation===0) {
        const client=await page.context().newCDPSession(page),beforeTouch=await snapshot(),target=await zone.locator('.area').boundingBox();
        const x=target.x+target.width/2,y=target.y+target.height/2;
        await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]});
        await client.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+8,y:y+6,id:1}]});
        await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
        near((await snapshot()).rect,beforeTouch.rect.map((value,i)=>value+(i%2?6/start.scale/start.height:8/start.scale/start.width)),'touch uses the same fitted coordinates',1e-6);
        await client.detach();
      }
      const steady=await zone.evaluate(async z=>{
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));let changes=0;
        const observer=new MutationObserver(rows=>{changes+=rows.length;});observer.observe(z.svg,{attributes:true,childList:true,subtree:true,characterData:true});
        for(let i=0;i<3;i++){demo.card.hass={...f.hass};await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));}
        observer.disconnect();return changes;
      });
      assert.equal(steady,0,'telemetry preserves the frozen SVG');
      if(index===0 && rotation===0) {
        const edge=await zone.evaluate(z=>{
          const [x,y]=z.viewport,w=z.rect[2]-z.rect[0],h=z.rect[3]-z.rect[1];
          z.rect=[x,y,x+w,y+h];z.draw();return [...z.rect];
        });
        const edgeBox=await zone.locator('.area').boundingBox();
        await page.mouse.move(edgeBox.x+edgeBox.width/2,edgeBox.y+edgeBox.height/2);await page.mouse.down();
        await page.mouse.move(edgeBox.x+edgeBox.width/2-80,edgeBox.y+edgeBox.height/2-80);await page.mouse.up();
        near((await snapshot()).rect,edge,'dragging beyond the image edge is bounded');
        near([await height()],[expected[510]],'edge selection does not resize the card',1);
      }
    }
    await zone.evaluate(z=>{z.clear();z.loadFailed=true;z.note='A calibrated map is required. Reload the map.';z.draw();});await frames();
    near([await height()],[expected[510]],'unavailable image keeps reserved height',1);
    assert.ok(await zone.locator('[data-do="refresh"]').isVisible());assert.ok(await zone.locator('[data-do="start"]').isDisabled());
    await zone.evaluate(async z=>{await z.load();});await ready();
    // Breakpoint changes restore the legacy SVG sizing without replacing the image.
    const url=(await snapshot()).url,breakpointRequests=requests;
    await page.evaluate(()=>document.querySelector('.preview-stage').style.width='355px');await frames();
    assert.equal(await zone.evaluate(z=>z.hasAttribute('fit-height')),false);
    await page.evaluate(()=>document.querySelector('.preview-stage').style.width='510px');await frames();
    assert.equal((await snapshot()).url,url);assert.equal(requests,breakpointRequests);assert.ok((await snapshot()).fit);
    for(const name of ['rooms','schedules','zones']) {
      const value=await card.evaluate((card,name)=>{const frame=card.shadowRoot.querySelector('ha-card');frame.querySelector(`[data-action="${name}"]`).click();return {height:frame.getBoundingClientRect().height,same:frame===card.shadowRoot.querySelector('ha-card')};},name);
      assert.ok(value.same);near([value.height],[expected[510]],'all three tabs share one height synchronously',1);
    }
    await ready();assert.equal(await page.evaluate(()=>f.calls.length),0,'no integration commands');
  }
  // The actual demo's two saved maps have different image proportions and room counts.
  await page.reload();await page.waitForFunction(()=>!!window.demo?.card.shadowRoot.querySelector('.room-list'));
  await page.evaluate(()=>document.querySelector('.preview-stage').style.cssText='width:510px;transition:none');await frames();
  const roomHeight=await height();await card.locator('[data-action="zones"]').click();near([await height()],[roomHeight],'initial loading height',1);await ready();
  await page.evaluate(()=>demo.setMap(demo.maps[1].map_id));await ready();
  const newHeight=await height();await card.locator('[data-action="rooms"]').click();near([await height()],[newHeight],'changed map uses the corresponding room reference',1);
  await card.locator('[data-action="zones"]').click();await ready();
  // A fresh directly opened zone view has no previous room height to cache.
  const direct=await page.evaluate(()=>{
    const fresh=document.createElement('dyson-cleaning-planner-card');fresh.id='direct-zone';fresh.setConfig({...demo.card.config});
    fresh._hass=demo.hass;fresh.registry=demo.registry;fresh.devices=demo.card.devices;fresh.zoneView=true;
    const render=fresh.roomPlannerContent;fresh.roomPlannerContent=function(reference){if(!reference)throw new Error('Visible room planner rendered first');return render.call(this,reference);};
    const stage=document.createElement('div');stage.style.width='510px';document.querySelector('main').append(stage);stage.append(fresh);
    return fresh.shadowRoot.querySelector('ha-card').getBoundingClientRect().height;
  });
  near([direct],[newHeight],'direct Zone reference before loading',1);
  await page.locator('#direct-zone').evaluate(card=>card.remove());
  await page.evaluate(()=>{demo.card.setConfig({...demo.card.config,grid_options:{columns:12,rows:11}});document.querySelector('.preview-stage').style.height='500px';demo.card.zoneView=true;demo.card.render();});
  await ready();near([await height()],[500],'fixed HA height remains authoritative',1);assert.equal(await zone.evaluate(z=>z.hasAttribute('fit-height')),false);
  assert.equal(await page.evaluate(()=>{const editor=document.createElement('dyson-planner-zone');editor.editorOnly=true;editor.setFitHeight(true);return editor.hasAttribute('fit-height');}),false,'schedule editors cannot opt into fitted sizing');
  await page.evaluate(()=>{document.querySelector('.preview-stage').style.removeProperty('height');const config={...demo.card.config};delete config.grid_options;demo.card.setConfig(config);demo.card.zoneView=true;demo.card.render();});await ready();
  await mkdir('artifacts/zone-height',{recursive:true});
  for(const rotation of [0,90]) {
    await page.evaluate(rotation=>{demo.card.config.camera_rotation=rotation;demo.card.render();},rotation);await ready();
    await card.screenshot({path:`artifacts/zone-height/zone-${rotation}.png`});
  }
  assert.deepEqual(errors,[]);
  console.log('Fitted Zone passed: both adapters, four image shapes/resolutions, all rotations, known targets, pointer movement/resize, blank margins, viewport/hash preservation, resize without reload, loading/errors, direct view, maps, three tabs, fixed HA and editor isolation.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
