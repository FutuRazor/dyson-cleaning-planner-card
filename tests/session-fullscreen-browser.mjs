// Offline fullscreen acceptance: all robot state and service calls are simulated.
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
import {mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {previewServer} from '../scripts/preview.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const server=previewServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const near=(a,b,message,tolerance=1)=>assert.ok(Math.abs(a-b)<tolerance,`${message}: ${a} / ${b}`);
let browser;
try {
  browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
  const page=await browser.newPage({viewport:{width:1250,height:1000},hasTouch:true,reducedMotion:'reduce'}),errors=[];
  page.setDefaultTimeout(15000);page.on('pageerror',error=>errors.push(error.stack));
  await page.clock.install();
  await page.addInitScript(()=>{
    customElements.define('ha-card',class extends HTMLElement {
      constructor(){super();this.attachShadow({mode:'open'});}
      connectedCallback(){queueMicrotask(()=>{if(this.isConnected)this.shadowRoot.innerHTML='<slot></slot>';});}
    });
  });
  const address=`http://127.0.0.1:${server.address().port}/preview/index.html`;
  await page.goto(address);
  const card=page.locator('#card'),map=card.locator('dyson-planner-map'),zone=card.locator('dyson-planner-zone#planning-panel-zones');
  const modal=card.locator('.zone-fullscreen-dialog');
  await card.locator('.room-list').waitFor();
  const frames=()=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  const isOpen=()=>page.evaluate(()=>!!demo.card.shadowRoot.querySelector('.zone-fullscreen-dialog')?.open);
  const mapReady=()=>page.waitForFunction(()=>{const m=demo.card.shadowRoot.querySelector('dyson-planner-map');return m?.objectUrl&&!m.abortController;});
  const zoneReady=()=>page.waitForFunction(()=>{const z=demo.card.shadowRoot.querySelector('dyson-planner-zone#planning-panel-zones');return z?.objectUrl&&!z.controller&&z.exportReady();});
  const open=async()=>{await map.locator('.session-fullscreen-open').click();await page.waitForFunction(()=>!!demo.card.shadowRoot.querySelector('.zone-fullscreen-dialog')?.open);await frames();};
  const close=async()=>{await modal.locator('.session-fullscreen-exit').click();await page.waitForFunction(()=>!demo.card.shadowRoot.querySelector('.zone-fullscreen-dialog')?.open);await frames();};
  const scenario=async key=>{await page.evaluate(key=>demo.setScenario(key),key);await frames();};
  const cardBox=()=>card.locator('ha-card').evaluate(node=>({w:node.getBoundingClientRect().width,h:node.getBoundingClientRect().height}));
  const snapshot=()=>map.evaluate(m=>{
    const box=n=>{const r=n.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom};};
    return {image:box(m.img),viewport:box(m.viewport),url:m.objectUrl,w:m.imageWidth,h:m.imageHeight,rotation:m.rotation,
      full:m.hasAttribute('fullscreen'),entity:m.entity,live:m.live};
  });
  const shapes=[[800,800],[1200,400],[400,1200]];
  const pngs=(await page.evaluate(shapes=>shapes.map(([w,h])=>{
    const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
    const ctx=canvas.getContext('2d');ctx.fillStyle='#182a36';ctx.fillRect(0,0,w,h);
    ctx.strokeStyle='#8cd8e8';ctx.lineWidth=4;ctx.strokeRect(4,4,w-8,h-8);
    ctx.fillStyle='#31b27c';ctx.fillRect(w*.1,h*.2,w*.6,h*.5);
    return canvas.toDataURL('image/png').split(',')[1];
  }),shapes)).map(data=>Buffer.from(data,'base64'));
  let shape=0,failImage=false,delay=15,requests=0,imageGate=null;
  await page.route('**/test/live-map.png*',async route=>{
    requests++;const gate=imageGate;if(gate){gate.started();await gate.wait;}
    await new Promise(resolve=>setTimeout(resolve,delay));
    await route.fulfill(failImage?{status:503,body:'Unavailable'}:{contentType:'image/png',body:pngs[shape]});
  });
  const holdImage=()=>{
    let markStarted,release;
    const entered=new Promise(resolve=>{markStarted=resolve;});
    const gate={wait:new Promise(resolve=>{release=resolve;}),started:markStarted};imageGate=gate;
    return {
      async waitStarted(){
        let timeout;
        try {await Promise.race([entered,new Promise((_,reject)=>{timeout=setTimeout(()=>reject(new Error('The gated live image request did not start')),15000);})]);}
        finally {clearTimeout(timeout);}
      },
      release(){if(imageGate===gate)imageGate=null;release();},
    };
  };
  for(const adapter of ['dyson_spot_scrub','hass_dyson']) {
    await page.selectOption('#adapter',adapter);await page.waitForFunction(adapter=>demo?.adapter===adapter&&demo.card.model?.rooms.length>0,adapter);
    await page.evaluate(()=>{
      document.querySelector('.preview-stage').style.cssText='width:510px;transition:none';
      demo.card.setConfig({...demo.card.config,theme:'modern',language:'en'});
      window.normalHassUrl=demo.hass.hassUrl;
      demo.hass.hassUrl=path=>path.startsWith('/api/')?`${location.origin}/test/live-map.png`:path;
    });
    await scenario('vacuuming');await mapReady();assert.equal(await isOpen(),false,'external start never opens fullscreen');
    const base=await cardBox();
    for(let i=0;i<shapes.length;i++)for(const rotation of [0,90,180,270]) {
      shape=i;
      await card.evaluate((c,rotation)=>{c.config.map_rotations={[demo.currentMap]:rotation};c.render();},rotation);
      await map.evaluate(async m=>{clearTimeout(m.timer);await m.refresh();});await mapReady();
      const before=await snapshot(),count=requests;
      assert.equal(before.entity,await card.evaluate(c=>c.model.cameraEntity),'regular Live chooses its own adapter source');
      assert.equal(before.rotation,rotation,'regular Live rotation is used');
      await map.evaluate(m=>{window.originalMap=m;window.originalImage=m.img;window.originalTimer=m.timer;});
      await open();const full=await snapshot();
      assert.ok(await map.evaluate(m=>m===originalMap&&m.img===originalImage),'same live map and image elements');
      assert.equal(full.url,before.url,'opening retains the received image');assert.ok(full.full);
      const bounds=await modal.boundingBox();near(bounds.x,0,'fullscreen left');near(bounds.y,0,'fullscreen top');
      near(bounds.width,1250,'fullscreen width');near(bounds.height,1000,'fullscreen height');
      const [w,h]=rotation%180?[...shapes[i]].reverse():shapes[i],scale=Math.min(full.viewport.w/w,full.viewport.h/h);
      near(full.image.w,w*scale,'proportional image width');near(full.image.h,h*scale,'proportional image height');
      near(full.image.x+full.image.w/2,full.viewport.x+full.viewport.w/2,'horizontal center');
      near(full.image.y+full.image.h/2,full.viewport.y+full.viewport.h/2,'vertical center');
      assert.ok(full.image.x>=full.viewport.x-1&&full.image.y>=full.viewport.y-1&&full.image.right<=full.viewport.right+1&&full.image.bottom<=full.viewport.bottom+1,'whole image stays in viewport');
      const footer=await modal.locator('.session-footer').boundingBox();assert.ok(footer.width<=621,'desktop actions have a bounded natural width');
      near(footer.x+footer.width/2,1250/2,'action bar is horizontally centered');
      assert.ok(await modal.locator('.session-footer').evaluate(node=>[...node.querySelectorAll('button')].every(button=>button.getBoundingClientRect().height>=43.5)),'fullscreen action touch targets are at least44px');
      assert.equal(await modal.locator('.fullscreen-session>.session').isVisible(),false,'no empty requested-room/countdown strip');
      const during=await cardBox();near(during.h,base.h,'background card height');near(during.w,base.w,'background card width');
      await card.evaluate(c=>{c.hass={...demo.hass};c.hass={...demo.hass};});await frames();
      assert.ok(await isOpen(),'telemetry does not dismiss fullscreen');assert.equal((await snapshot()).url,before.url);
      await close();const returned=await cardBox();near(returned.h,base.h,'restored card height');near(returned.w,base.w,'restored card width');
      assert.equal((await snapshot()).url,before.url);assert.equal(requests,count,'open/close never adds image requests');
    }
    // Narrow, automatically sized and explicit HA slots share the same full viewport.
    for(const layout of [{w:355,h:null},{w:510,h:420},{w:760,h:1100}]) {
      await card.evaluate((c,{w,h})=>{
        const config={...c.config};if(h===null)delete config.grid_options;else config.grid_options={columns:12,rows:11};
        const stage=document.querySelector('.preview-stage');stage.style.width=`${w}px`;stage.style.height=h===null?'':`${h}px`;
        c.setConfig(config);
      },layout);await mapReady();await frames();const before=await cardBox();await open();
      for(const size of [{width:390,height:844},{width:844,height:390},{width:1250,height:1000}]) {
        await page.setViewportSize(size);await frames();const box=await modal.boundingBox();near(box.width,size.width,'resized fullscreen width');near(box.height,size.height,'resized fullscreen height');
        const actions=await modal.locator('.session-footer').boundingBox();assert.ok(actions.y+actions.height<=size.height+1,'actions remain reachable');
      }
      await close();const after=await cardBox();near(after.h,before.h,'slot height restored');near(after.w,before.w,'slot width restored');
    }
    await card.evaluate(c=>{const config={...c.config};delete config.grid_options;c.setConfig(config);document.querySelector('.preview-stage').style.cssText='width:510px;transition:none';});await mapReady();
    await open();
    await map.evaluate(m=>{window.phaseMap=m;});
    for(const phase of ['paused','mopping','returning','fault','offline','vacuuming']) {
      await scenario(phase);assert.ok(await isOpen(),`${phase} follows the regular active-view logic`);
      assert.ok(await map.evaluate(m=>m===phaseMap),'fullscreen retains the same map across ordinary state changes');
    }
    await mapReady();
    // Reparenting during a fetch must retain ownership of that exact request.
    const imageHold=holdImage();
    try {
      await map.evaluate(m=>{clearTimeout(m.timer);window.pendingFetch=m.refresh();window.pendingController=m.abortController;window.pendingMap=m;window.pendingImage=m.img;window.pendingImageUrl=m.objectUrl;});
      assert.ok(await map.evaluate(m=>!!m.abortController&&!m.abortController.signal.aborted),'presentation test starts an active image request');
      await imageHold.waitStarted();
      await close();await open();
      assert.ok(await map.evaluate(m=>m===pendingMap&&m.img===pendingImage&&m.abortController===pendingController
        &&!!m.abortController&&!m.abortController.signal.aborted&&m.objectUrl===pendingImageUrl),'in-flight request survives presentation changes');
    } finally {imageHold.release();}
    await page.evaluate(()=>pendingFetch);await mapReady();
    assert.ok(await map.evaluate(m=>m.objectUrl!==pendingImageUrl&&m.img.src===m.objectUrl),'released presentation request replaces the displayed image');
    const lastUrl=(await snapshot()).url;failImage=true;
    await map.evaluate(async m=>{clearTimeout(m.timer);await m.refresh();});await frames();
    assert.equal((await snapshot()).url,lastUrl,'temporary update failure keeps last good image');assert.match(await modal.innerText(),/Map update unavailable|last received image/);
    failImage=false;await map.evaluate(async m=>{clearTimeout(m.timer);await m.refresh();});await mapReady();
    // Freeze only this interval. A completed refresh establishes the five-second
    // boundary, and the response gate exposes duplicate requests before decoding.
    await page.clock.pauseAt(await page.evaluate(()=>Date.now()+1000));
    let polls;
    try {
      await map.evaluate(async m=>{clearTimeout(m.timer);window.pollAnchorUrl=m.objectUrl;await m.refresh();});
      assert.ok(await map.evaluate(m=>m.objectUrl!==pollAnchorUrl),'poll interval starts after a completed image refresh');
      polls=requests;await map.evaluate(m=>{window.pollImageUrl=m.objectUrl;});
      const pollHold=holdImage();
      try {
        await page.clock.runFor(4999);assert.equal(requests,polls,'no image poll before the five-second boundary');
        await page.clock.runFor(1);await pollHold.waitStarted();
        assert.ok(await map.evaluate(m=>!!m.abortController&&!m.abortController.signal.aborted),'scheduled poll is in flight while its response is held');
        assert.equal(requests,polls+1,'exactly one five-second poll owner before image completion');
      } finally {pollHold.release();}
    } finally {await page.clock.resume();}
    await mapReady();
    assert.ok(await map.evaluate(m=>m.objectUrl!==pollImageUrl&&m.img.src===m.objectUrl),'scheduled poll delivers a new displayed image');
    assert.equal(requests,polls+1,'poll completion does not introduce another refresh owner');
    // Current general navigation decides when the job has ended.
    await scenario('ready');assert.equal(await isOpen(),false,'normal return to planning closes fullscreen');
    await scenario('vacuuming');await mapReady();assert.equal(await isOpen(),false,'later activity never reopens a manually/automatically closed fullscreen');
    const fresh=await card.evaluate(c=>{
      const fresh=document.createElement('dyson-cleaning-planner-card');fresh.id='fresh-live';fresh.setConfig(c.config);fresh._hass=demo.hass;fresh.registry=c.registry;fresh.devices=c.devices;
      const stage=document.createElement('div');stage.style.width='510px';document.querySelector('main').append(stage);stage.append(fresh);
      return !!fresh.shadowRoot.querySelector('.zone-fullscreen-dialog')?.open;
    });assert.equal(fresh,false,'mounting during a job never opens fullscreen');await page.locator('#fresh-live').evaluate(c=>c.parentElement.remove());
    assert.equal(await page.evaluate(()=>demo.calls.length),0,'manual display checks issue no robot commands');
  }
  // hass-dyson has a calibrated floor-plan image and a distinct Live coverage image.
  // Deliberately use different resolutions/aspects so reusing the Zone source fails.
  await page.route('**/test/floor-map.png*',route=>route.fulfill({contentType:'image/png',body:pngs[0]}));shape=2;
  await page.evaluate(async hash=>{
    const {hassZonesFixture}=await import('/tests/hass-zones-fixture.mjs');window.distinct=hassZonesFixture();
    distinct.hass.states[distinct.floor].attributes.map_calibration={version:1,units:'m',map_id:'123',image_width:800,image_height:800,
      pixels_per_metre:80,padding:40,min_x:-1,max_y:2,image_sha256:hash};
    distinct.hass.hassUrl=path=>`${location.origin}/test/${path.includes(distinct.floor)?'floor-map':'live-map'}.png`;
    demo.card.setConfig({...distinct.config,theme:'modern',language:'en',map_rotations:{'123':90}});
    demo.card.hass={...distinct.hass};await demo.card.loadRegistry();demo.card.zoneView=true;demo.card.render();
  },createHash('sha256').update(pngs[0]).digest('hex'));
  await zoneReady();await zone.locator('.zone-fullscreen-open').click();
  const floorUrl=await zone.evaluate(z=>z.objectUrl);await zone.locator('[data-do="start"]').click();
  await page.waitForFunction(()=>!demo.card.shadowRoot.querySelector('dyson-planner-zone#planning-panel-zones').sending);
  assert.ok(await isOpen(),'different-source transition remains pending after service resolution');
  await page.evaluate(()=>{
    distinct.hass.states[distinct.entity].state='cleaning';distinct.hass.states[distinct.entity].attributes.raw_state='FULL_CLEAN_RUNNING';
    demo.card.hass={...distinct.hass};
  });await mapReady();
  const distinctLive=await snapshot();assert.equal(distinctLive.entity,await page.evaluate(()=>distinct.image));
  assert.notEqual(distinctLive.entity,await page.evaluate(()=>distinct.floor));assert.notEqual(distinctLive.url,floorUrl);
  assert.deepEqual([distinctLive.w,distinctLive.h],[400,1200],'Live loads its own image resolution');assert.equal(distinctLive.rotation,90);
  assert.ok(await isOpen());await close();
  assert.equal(await page.evaluate(()=>distinct.calls.filter(call=>call.service==='start_target_clean').length),1);
  // Use the ordinary offline demo for real UI actions and the calibrated zone image.
  await page.reload();await card.locator('.room-list').waitFor();
  await card.evaluate(c=>{c.setConfig({...c.config,theme:'modern',language:'en'});document.querySelector('.preview-stage').style.cssText='width:510px;transition:none';});
  await scenario('vacuuming');await mapReady();await open();
  await modal.locator('.session-toggle').click();await page.waitForFunction(()=>demo.hass.states[demo.entity].state==='paused');
  assert.ok(await isOpen());assert.match(await modal.locator('.session-toggle').innerText(),/Resume/);
  await modal.locator('.session-toggle').click();await page.waitForFunction(()=>demo.hass.states[demo.entity].state==='cleaning');
  await modal.locator('[data-control="return_to_base"]').click();await page.waitForFunction(()=>demo.hass.states[demo.entity].state==='returning');assert.ok(await isOpen());
  assert.deepEqual(await page.evaluate(()=>demo.calls.map(c=>c.service)),['pause','start','return_to_base'],'buttons keep their existing one-call actions');
  await scenario('vacuuming');
  await page.evaluate(()=>{
    window.skipOriginalService=demo.hass.callService;
    demo.hass.callService=async(domain,service,data)=>{
      if(service==='skip_current_room'){demo.calls.push({domain,service,data});return;}
      return skipOriginalService(domain,service,data);
    };demo.card.hass={...demo.hass};
  });
  await modal.locator('[data-control="skip_current_room"]').click();await page.waitForFunction(()=>!demo.card.controlBusy);
  assert.equal(await page.evaluate(()=>demo.calls.filter(c=>c.service==='skip_current_room').length),1,'fullscreen Skip uses the existing single action');assert.ok(await isOpen());
  await page.evaluate(()=>{demo.hass.callService=skipOriginalService;demo.card.hass={...demo.hass};});
  await scenario('ready');await card.locator('[data-action="zones"]').click();await zoneReady();
  const openZone=async()=>{await zone.locator('.zone-fullscreen-open').click();await page.waitForFunction(()=>!!demo.card.shadowRoot.querySelector('.zone-fullscreen-dialog')?.open);await frames();};
  const closeZone=async()=>{await zone.locator('.zone-fullscreen-exit').click();await page.waitForFunction(()=>!demo.card.shadowRoot.querySelector('.zone-fullscreen-dialog')?.open);await frames();};
  const zonePlan=()=>zone.evaluate(z=>({rect:[...z.rect],metric:z.scheduleZonePlan().rectangle,url:z.objectUrl}));
  await openZone();const plan=await zonePlan();
  await page.evaluate(()=>{
    window.realCallService=demo.hass.callService;
    demo.hass.callService=async(domain,service,data)=>{if(service==='clean_zone'){demo.calls.push({domain,service,data});return;}return realCallService(domain,service,data);};demo.card.hass={...demo.hass};
    window.transitionDialog=demo.card.shadowRoot.querySelector('.zone-fullscreen-dialog');
  });
  await zone.locator('[data-do="start"]').click();await page.waitForFunction(()=>!demo.card.shadowRoot.querySelector('dyson-planner-zone#planning-panel-zones')?.sending);
  assert.ok(await isOpen(),'service resolution alone keeps the existing fullscreen');assert.ok(await zone.locator('.area').isVisible(),'zone remains visible before robot confirmation');
  assert.ok(await zone.locator('[data-do="start"]').isDisabled(),'pending confirmation prevents duplicate starts');
  for(const phase of ['fault','returning']) {
    await scenario(phase);assert.ok(await isOpen(),`${phase} does not dismiss an armed pending start`);
    assert.ok(await zone.locator('.area').isVisible(),`${phase} cannot confirm a new cleaning start`);
  }
  await scenario('vacuuming');await mapReady();
  assert.ok(await isOpen(),'positive robot telemetry enters live fullscreen');
  assert.ok(await modal.evaluate(d=>d===transitionDialog),'same native modal across the automatic transition');
  assert.equal(await modal.locator('dyson-planner-zone').count(),0,'plan geometry is absent from live fullscreen');
  await close();await scenario('paused');assert.equal(await isOpen(),false,'manual close never reopens later in the same job');
  await scenario('ready');await card.evaluate(c=>{c.zoneView=true;c.render();});await zoneReady();await openZone();
  // Close while service success is still waiting for a real state confirmation.
  await zone.evaluate(z=>{
    const pixels=z.calibration.pixels_per_metre;
    z.rect=[.15,.15,.15+3*pixels/z.width,.15+2*pixels/z.height];z.draw();
  });
  await zone.locator('[data-do="start"]').click();await page.waitForFunction(()=>!demo.card.shadowRoot.querySelector('dyson-planner-zone#planning-panel-zones')?.sending);
  await closeZone();await scenario('vacuuming');await mapReady();assert.equal(await isOpen(),false,'late confirmation never reopens manually closed fullscreen');
  assert.match(await card.locator('.requested').innerText(),/300\s*×\s*200\s*cm/,'confirmation within the deadline retains the requested zone after closing');
  await scenario('ready');await card.evaluate(c=>{c.zoneView=true;c.render();});await zoneReady();await openZone();
  const rejectedPlan=await zonePlan();
  await page.evaluate(()=>{demo.hass.callService=async(domain,service,data)=>{if(service==='clean_zone')throw new Error('Rejected fullscreen start');return realCallService(domain,service,data);};demo.card.hass={...demo.hass};});
  await zone.locator('[data-do="start"]').click();await page.waitForFunction(()=>!demo.card.shadowRoot.querySelector('dyson-planner-zone#planning-panel-zones').sending);
  assert.ok(await isOpen());assert.match(await zone.locator('.fullscreen-message').innerText(),/Rejected fullscreen start/);assert.deepEqual(await zonePlan(),rejectedPlan,'rejection preserves draft');
  await scenario('vacuuming');await mapReady();assert.equal(await isOpen(),false,'external activity after rejection is not an armed fullscreen transition');
  await scenario('ready');await card.evaluate(c=>{c.zoneView=true;c.render();});await zoneReady();await openZone();
  await scenario('vacuuming');await mapReady();assert.equal(await isOpen(),false,'external start while zone fullscreen is open returns to normal Live');
  // Integration state may update before the original service promise resolves.
  await scenario('ready');await card.evaluate(c=>{c.zoneView=true;c.render();});await zoneReady();await openZone();
  await page.evaluate(()=>{
    window.earlyTransitionDialog=demo.card.shadowRoot.querySelector('.zone-fullscreen-dialog');
    demo.hass.callService=async(domain,service,data)=>{
      if(service==='clean_zone'){demo.setScenario('vacuuming');await new Promise(resolve=>{window.finishEarlyStart=resolve;});return;}
      return realCallService(domain,service,data);
    };demo.card.hass={...demo.hass};
  });
  await zone.locator('[data-do="start"]').click();await page.waitForFunction(()=>typeof finishEarlyStart==='function');
  assert.ok(await isOpen(),'early robot telemetry does not close the armed modal');
  await page.evaluate(()=>finishEarlyStart());await mapReady();
  assert.ok(await modal.evaluate(d=>d===earlyTransitionDialog),'early telemetry transition retains its modal');
  assert.ok(await isOpen());await close();
  // An early active state can end before the service returns. That completed
  // attempt must not consume an unrelated later cleaning confirmation.
  await scenario('ready');await card.evaluate(c=>{c.zoneView=true;c.render();});await zoneReady();await openZone();
  await page.evaluate(()=>{
    demo.hass.callService=async(domain,service,data)=>{
      if(service==='clean_zone'){demo.setScenario('vacuuming');await new Promise(resolve=>{window.finishObsoleteStart=resolve;});return;}
      return realCallService(domain,service,data);
    };demo.card.hass={...demo.hass};
  });
  await zone.locator('[data-do="start"]').click();await page.waitForFunction(()=>typeof finishObsoleteStart==='function');
  await scenario('ready');assert.ok(await isOpen(),'ended early attempt leaves the zone workspace available');
  await page.evaluate(()=>finishObsoleteStart());await page.waitForFunction(()=>!demo.card.shadowRoot.querySelector('dyson-planner-zone#planning-panel-zones').sending);
  assert.ok(await isOpen());assert.ok(await zone.locator('.area').isVisible(),'late service reply cannot revive the ended attempt');
  assert.doesNotMatch(await zone.locator('.fullscreen-message').innerText(),/Sending zone start/,'ended attempt does not leave a stale progress message');
  await scenario('vacuuming');await mapReady();assert.equal(await isOpen(),false,'a later job cannot reuse the obsolete start intent');
  // Starting a saved zone from its library uses the same intentional transition,
  // including state updates emitted before the script service promise resolves.
  await scenario('ready');await card.evaluate(c=>{c.zoneView=true;c.render();});await zoneReady();await openZone();
  await page.evaluate(()=>{demo.hass.callService=realCallService;demo.card.hass={...demo.hass};window.scriptTransitionDialog=demo.card.shadowRoot.querySelector('.zone-fullscreen-dialog');});
  await zone.locator('[data-do="settings"]').click();await zone.locator('[data-do="create-ha-schedule"]').click();
  const savedEditor=card.locator('.schedule-overlay .schedule-dialog');
  await savedEditor.locator('[data-schedule-zone]').locator('.area').waitFor({state:'visible'});
  await savedEditor.locator('[data-zone-kind="saved"]').click();await savedEditor.locator('[data-schedule-name]').fill('Live fullscreen script start');
  await page.waitForFunction(()=>demo.card.scheduleDialog?.zoneReady);await savedEditor.locator('[data-schedule-action="confirm"]').click();
  await savedEditor.waitFor({state:'detached'});await page.waitForFunction(()=>!demo.card.scheduleSending);
  const library=modal.locator('.saved-zones-overlay');await library.waitFor();
  await library.locator('[data-saved-zone-start]').first().click();await mapReady();
  assert.ok(await isOpen(),'saved-zone start enters Live fullscreen');
  assert.ok(await modal.evaluate(d=>d===scriptTransitionDialog),'saved-zone start reuses the native modal');
  assert.equal(await page.evaluate(()=>demo.calls.filter(call=>call.domain==='script'&&call.service==='turn_on').length),1,'exactly one saved script start');
  await close();
  // Timeout uses the existing thirty-second start confirmation window.
  await scenario('ready');await card.evaluate(c=>{c.zoneView=true;c.render();});await zoneReady();await openZone();
  await page.evaluate(()=>{demo.hass.callService=async(domain,service,data)=>{if(service==='clean_zone')return;return realCallService(domain,service,data);};demo.card.hass={...demo.hass};});
  const timeoutPlan=await zonePlan();await zone.locator('[data-do="start"]').click();
  await page.clock.fastForward(31000);await frames();
  assert.ok(await isOpen(),'unconfirmed timeout retains zone fullscreen');assert.deepEqual(await zonePlan(),timeoutPlan,'timeout retains draft');
  assert.match(await zone.locator('.fullscreen-message').innerText(),/not reported|not confirmed|start/i);
  await scenario('vacuuming');await mapReady();assert.equal(await isOpen(),false,'late post-timeout activity cannot reuse the old transition intent');
  await open();await page.keyboard.press('Escape');await frames();assert.equal(await isOpen(),false,'Escape leaves Live fullscreen');
  await open();await card.evaluate(c=>c.setConfig({...c.config,show_camera:false}));await frames();assert.equal(await isOpen(),false);assert.equal(await map.count(),0,'camera-disabled view has no fullscreen launcher');
  await card.evaluate(c=>c.setConfig({...c.config,show_camera:true,theme:'classic'}));await mapReady();assert.equal(await map.locator('.session-fullscreen-open').isVisible(),false,'Classic is unchanged');
  await page.selectOption('#adapter','ha_rooms');await page.waitForFunction(()=>demo.adapter==='ha_rooms'&&demo.card.model?.rooms.length>0);await scenario('vacuuming');
  assert.equal(await map.count(),0,'room-only adapter has no unsupported fullscreen map');
  await page.selectOption('#adapter','dyson_spot_scrub');await page.waitForFunction(()=>demo.adapter==='dyson_spot_scrub'&&!!demo.card.shadowRoot.querySelector('.room-list'));
  await card.evaluate(c=>{c.setConfig({...c.config,theme:'modern',language:'en'});document.body.style.minHeight='2600px';window.scrollTo(0,350);});
  await scenario('vacuuming');await mapReady();await map.locator('.session-fullscreen-open').scrollIntoViewIfNeeded();
  const beforeScroll=await page.evaluate(()=>({y:scrollY,body:document.body.style.cssText,html:document.documentElement.style.cssText}));
  const beforeCalls=await page.evaluate(()=>demo.calls.length);await open();await close();
  assert.deepEqual(await page.evaluate(()=>({y:scrollY,body:document.body.style.cssText,html:document.documentElement.style.cssText})),beforeScroll,'closing restores dashboard styles and scroll position');
  assert.equal(await page.evaluate(()=>demo.calls.length),beforeCalls,'closing never sends a robot command');
  assert.ok(await map.locator('.session-fullscreen-open').evaluate(button=>button===button.getRootNode().activeElement),'focus returns to Live opener');
  await open();await card.evaluate(c=>{window.removedParent=c.parentNode;c.remove();});
  assert.equal(await isOpen(),false,'removal closes native modal');
  assert.deepEqual(await page.evaluate(()=>({y:scrollY,body:document.body.style.cssText,html:document.documentElement.style.cssText})),beforeScroll,'removal releases dashboard lock');
  await page.evaluate(()=>removedParent.append(demo.card));await mapReady();await open();
  await mkdir('artifacts/session-fullscreen',{recursive:true});
  for(const size of [{width:1250,height:1000},{width:390,height:844},{width:844,height:390}]) {
    await page.setViewportSize(size);await frames();await page.screenshot({path:`artifacts/session-fullscreen/live-${size.width}x${size.height}.png`});
  }
  await close();assert.deepEqual(errors,[]);
  console.log('Live fullscreen passed: shared modal/map/poll owner, both adapters, shapes/rotations, viewport/HA sizes, controls, errors, start confirmation/failure/timeout/manual cancellation, general view end logic, no external/reload reopening, focus/scroll and cleanup.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
