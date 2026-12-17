// Offline Modern Mobile acceptance. No Home Assistant instance or robot is used.
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
import {mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {previewServer} from '../scripts/preview.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const server=previewServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const near=(a,b,message,tolerance=1)=>assert.ok(Math.abs(a-b)<tolerance,`${message}: ${a} / ${b}`);
const vectorNear=(a,b,message)=>a.forEach((v,i)=>near(v,b[i],message,1e-8));
let browser;
try {
  browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'}),errors=[];
  page.setDefaultTimeout(15000);page.on('pageerror',error=>errors.push(error.stack));
  await page.addInitScript(()=>{
    customElements.define('ha-card',class extends HTMLElement {
      constructor(){super();this.attachShadow({mode:'open'});}
      connectedCallback(){queueMicrotask(()=>{if(this.isConnected)this.shadowRoot.innerHTML='<slot></slot>';});}
    });
  });
  const address=`http://127.0.0.1:${server.address().port}/preview/index.html`;
  await mkdir('artifacts/mobile-height',{recursive:true});
  await page.goto(address);
  const card=page.locator('#card');await card.locator('.room').first().waitFor();
  const frames=()=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))));
  const settledDashboard=()=>page.evaluate(async()=>{
    let last=scrollY,stable=0;
    for(let i=0;i<180;i++) {await new Promise(resolve=>requestAnimationFrame(resolve));stable=Math.abs(scrollY-last)<.5?stable+1:0;last=scrollY;if(stable>=6)return;}
    throw new Error('Dashboard scrolling did not settle');
  });
  const slot=async(height,width=355)=>{
    await page.evaluate(({height,width})=>{
      const stage=document.querySelector('.preview-stage');stage.style.width=`${width}px`;stage.style.transition='none';
      if(height===null)stage.style.removeProperty('height');else stage.style.height=`${height}px`;
    },{height,width});await frames();
  };
  const tab=async name=>{await card.locator(`[data-action="${name}"]`).evaluate(n=>n.click());await frames();};
  const box=()=>card.locator('ha-card').evaluate(n=>{const r=n.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,bottom:r.bottom};});
  const scrollers=()=>card.evaluate(c=>{
    const excluded='[hidden],[inert],[role="dialog"],.room-height-reference,.room-tile-reference,.consumables-overlay,.settings-overlay,.schedule-overlay,.saved-zones-overlay,.schedule-menu-panel,.header-notice,.header-fault';
    const parent=n=>n.parentElement||n.getRootNode()?.host;
    const visible=n=>{for(let a=n;a;a=parent(a)){const css=getComputedStyle(a);if(a.matches?.(excluded)||css.display==='none'||css.visibility==='hidden')return false;}return n.getBoundingClientRect().height>0;};
    const result=[];
    const visit=root=>{for(const n of root.children??[]){
      if(visible(n)&&/^(auto|scroll)$/.test(getComputedStyle(n).overflowY)&&n.scrollHeight>n.clientHeight+1)result.push(n.className?.baseVal??n.className);
      visit(n);if(n.shadowRoot)visit(n.shadowRoot);
    }};visit(c.shadowRoot);return result;
  });
  const audit=async(height,label)=>{
    near((await box()).h,height,`${label}: actual HA slot wins`);
    const state=await card.evaluate(c=>{const f=c.shadowRoot.querySelector('ha-card');return {manual:f.classList.contains('manual-height'),fallback:f.classList.contains('manual-height-overflow')};});
    assert.ok(state.manual,`${label}: manual mode applies to Mobile`);
    const active=await scrollers();assert.ok(active.length<=1,`${label}: at most one physical vertical scroller ${JSON.stringify(active)}`);
    if(active.length)assert.ok(active[0].split(/\s/).includes(state.fallback?'planner-content':'manual-main'),`${label}: shared workspace owns scrolling`);
    return state;
  };
  const reachable=async(locator,label)=>{
    await locator.evaluate(n=>n.scrollIntoView({block:'end',inline:'nearest'}));await frames();
    const bounds=await locator.boundingBox(),frame=await box();assert.ok(bounds,`${label}: exists`);
    assert.ok(bounds.y+bounds.height>=frame.y-1&&bounds.y+bounds.height<=frame.bottom+1,`${label}: bottom is reachable in the card`);
    if(bounds.height>frame.h-2){await locator.evaluate(n=>n.scrollIntoView({block:'start',inline:'nearest'}));await frames();const start=await locator.boundingBox(),f=await box();assert.ok(start.y>=f.y-1&&start.y<f.bottom,`${label}: top is reachable`);}
    else assert.ok(bounds.y>=frame.y-1,`${label}: entire control is reachable`);
  };
  if(!process.env.MOBILE_DIALOGS_ONLY) {
  await page.evaluate(async()=>{
    const {roomLayoutFixture}=await import('/tests/room-layout-fixture.mjs');window.rooms=roomLayoutFixture();
    for(const fields of Object.values(rooms.fields))rooms.hass.states[fields.cleaning_mode].state='Vacuum and Mop';
    demo.card.setConfig({...rooms.config,theme:'modern',language:'en'});demo.card.hass={...rooms.hass};await demo.card.loadRegistry();
  });
  const configureRooms=async(count,manual)=>{
    await card.evaluate((c,{count,manual})=>{
      c.zoneView=false;c.schedulesView=false;c.expanded.clear();
      c.setConfig({...rooms.config,theme:'modern',language:'en',excluded_rooms:rooms.ids.slice(count),...(manual?{grid_options:{columns:12,rows:11}}:{})});
      c.hass={...rooms.hass};
    },{count,manual});await frames();
  };
  const rows=()=>card.locator('.planner-rooms .room-head').evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().height));
  for(const count of [1,2,5,10]) {
    await slot(null);await configureRooms(count,false);
    const closed=await box(),naturalRows=await rows();assert.equal(naturalRows.length,count);
    assert.equal(await card.locator('.planner-rooms').evaluate(n=>n.classList.contains('wide-room-layout')),false);
    assert.deepEqual(await scrollers(),[],'automatic Mobile leaves vertical scrolling to the dashboard');
    await card.locator('[data-expand]').first().click();await frames();
    assert.ok((await box()).h>closed.h+100,'inline settings naturally grow the card');
    const firstPanel=card.locator('.planner-rooms .room>.fields:not([hidden])');assert.equal(await firstPanel.count(),1);
    assert.ok(await firstPanel.evaluate(n=>n.parentElement.matches('.room')),'settings remain in their room');
    const mode=firstPanel.locator('[data-setting="cleaning_mode"]');
    let fullSettingsHeight;
    for(const value of ['Vacuum and Mop','Vacuum','Mop','Vacuum then Mop']) {
      await mode.selectOption(value);await frames();
      const h=(await box()).h;if(value==='Vacuum and Mop')fullSettingsHeight=h;
      if(value==='Vacuum'||value==='Mop')assert.ok(h<fullSettingsHeight,'omitted settings reduce the natural card height');
      assert.deepEqual(await scrollers(),[],'automatic settings never create a room-list scrollport');
    }
    if(count>1) {
      await card.locator('[data-expand]').first().click();await frames();
      const before=(await card.locator('.planner-rooms .room-head').nth(1).boundingBox()).y-(await box()).y;
      await card.locator('[data-expand]').first().evaluate(n=>n.click());await frames();
      await card.locator('[data-expand]').nth(1).evaluate(n=>n.click());await frames();
      const after=(await card.locator('.planner-rooms .room-head').nth(1).boundingBox()).y-(await box()).y;
      near(after,before,'changing expanded room does not artificially compensate its natural position');
    }
    await configureRooms(count,true);
    for(const height of [1500,673,420,120]) {
      await slot(height);const initial=await audit(height,`rooms ${count}/${height}`);
      const r=await rows();r.forEach((h,i)=>near(h,naturalRows[i],'manual Mobile does not stretch natural tiles'));
      assert.equal(await card.locator('.room-panels').count(),0,'no Wide settings columns');
      await card.locator('[data-expand]').last().evaluate(n=>{if(n.getAttribute('aria-expanded')!=='true')n.click();});await frames();
      await audit(height,'opened inline room settings');
      const panel=card.locator('.planner-rooms .room>.fields:not([hidden])');
      assert.ok(await panel.evaluate(n=>n.parentElement.matches('.room')));
      await reachable(panel.locator('.modern-control:not(.mode-spacer)').last(),'last inline room control');
      await reachable(card.locator('footer .actions'),'fixed room actions');
      if(height===120)assert.ok(initial.fallback,'tiny card uses whole-content fallback');
      await card.locator('[data-expand]').last().evaluate(n=>n.click());await frames();
    }
  }
  // A deep Mobile scroller survives rendering without a Wide room measurement tree.
  await configureRooms(10,true);await slot(620);
  await card.locator('[data-expand]').last().evaluate(n=>n.click());await frames();
  const lastMode=card.locator('.planner-rooms .room>.fields:not([hidden]) [data-setting="cleaning_mode"]');
  await lastMode.selectOption('Mop');await frames();
  await card.evaluate(c=>{c.manualHeightScroller().scrollTop=220;});await frames();
  const savedTop=await card.evaluate(c=>c.manualHeightScroller().scrollTop);assert.ok(savedTop>0);
  await card.evaluate(c=>{rooms.hass.states[rooms.entity].attributes.friendly_name='Mobile telemetry update';c.hass={...rooms.hass};});await frames();
  near(await card.evaluate(c=>c.manualHeightScroller().scrollTop),savedTop,'telemetry preserves Mobile workspace scroll');
  assert.equal(await lastMode.inputValue(),'Mop');assert.equal(await card.locator('[data-expand]').last().getAttribute('aria-expanded'),'true');
  await card.locator('[data-room]').first().evaluate(n=>n.click());await frames();
  const draft=await card.evaluate(c=>({selected:[...c.selected],settings:structuredClone(c.settingDraft),expanded:[...c.expanded]}));
  for(const width of [479,480,481,482,510,355]) {
    await slot(620,width);await audit(620,`breakpoint ${width}`);
    const actual=await card.evaluate(c=>{const f=c.shadowRoot.querySelector('ha-card');return f.clientWidth-parseFloat(getComputedStyle(f).paddingLeft)-parseFloat(getComputedStyle(f).paddingRight);});
    assert.equal(await card.locator('.planner-rooms').evaluate(n=>n.classList.contains('wide-room-layout')),actual>=480,'room presentation follows actual container breakpoint');
    assert.deepEqual(await card.evaluate(c=>({selected:[...c.selected],settings:structuredClone(c.settingDraft),expanded:[...c.expanded]})),draft,'width-only changes preserve edits and selection');
  }
  for(const manual of [false,true,false,true]) {
    await card.evaluate((c,manual)=>{const config={...c.config};if(manual)config.grid_options={columns:12,rows:11};else delete config.grid_options;c.setConfig(config);},manual);
    await slot(manual?620:null);assert.deepEqual(await card.evaluate(c=>({selected:[...c.selected],settings:structuredClone(c.settingDraft),expanded:[...c.expanded]})),draft,'HA height-only changes preserve edits');
  }
  for(const style of ['menu','chips']) {
    await card.evaluate((c,style)=>c.setConfig({...c.config,map_selector_style:style}),style);await frames();
    assert.deepEqual(await card.evaluate(c=>({selected:[...c.selected],settings:structuredClone(c.settingDraft),expanded:[...c.expanded]})),draft,'map-selector presentation changes preserve room edits');
  }
  assert.equal(await page.evaluate(()=>rooms.calls.length),0,'room layout tests send no integration commands');

  // Native schedules: count matrix, natural rows and one manual main scroller.
  await page.evaluate(async()=>{
    const {spotSchedulesFixture}=await import('/tests/spot-schedules-fixture.mjs');window.plans=spotSchedulesFixture();window.baseOrder=structuredClone(plans.hass.states[plans.sensor].attributes.schedules[0]);
    window.setCount=count=>{
      const state=plans.hass.states[plans.sensor],a=state.attributes;
      a.schedules=Array.from({length:count},(_,i)=>({...structuredClone(baseOrder),schedule_id:201+i,time:`${String(6+i).padStart(2,'0')}:00`,days:i%2?['mon']:['mon','tue','wed','thu','fri','sat','sun'],room_ids:Array.from({length:i%5+1},(_,n)=>String(10+n)),rooms:plans.names.slice(0,i%5+1)}));
      a.known=count;a.on=count;a.unknown=0;state.state=String(count);demo.card.hass={...plans.hass};
    };
    demo.card.setConfig({...plans.config,theme:'modern',language:'en'});demo.card.hass={...plans.hass};await demo.card.loadRegistry();
  });
  for(const count of [0,1,4,5,10,15]) {
    await card.evaluate(c=>{const config={...c.config};delete config.grid_options;c.setConfig(config);});await slot(null);await page.evaluate(n=>setCount(n),count);await tab('schedules');
    const list=card.locator('.schedule-list');assert.equal(await card.locator('.schedule-row').count(),count);
    assert.ok(await list.evaluate(n=>{const s=getComputedStyle(n);return n.scrollHeight<=n.clientHeight+1&&n.style.maxHeight===''&&s.scrollbarGutter==='auto'&&s.overscrollBehaviorY==='auto';}),'automatic schedule list has no cap, scroll trap or reserved gutter');
    assert.deepEqual(await scrollers(),[]);const natural=await card.locator('.schedule-row').evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().height));
    const automaticHeight=(await box()).h;
    await card.evaluate(c=>c.setConfig({...c.config,grid_options:{columns:12,rows:11}}));
    for(const height of [1800,673,420,120]) {
      await slot(height);await tab('schedules');await audit(height,`schedules ${count}/${height}`);
      const current=await card.locator('.schedule-row').evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().height));
      current.forEach((h,i)=>near(h,natural[i],'schedule row keeps natural height'));
      if(count)await reachable(card.locator('.schedule-row').last(),'last manual schedule');
    }
    await card.evaluate(c=>{const config={...c.config};delete config.grid_options;c.setConfig(config);});await slot(null);await tab('schedules');near((await box()).h,automaticHeight,'manual to automatic restores natural schedule height');
  }
  assert.equal(await page.evaluate(()=>plans.calls.length),0,'schedule layout matrix sends no integration commands');
  }

  // The actual offline demo supplies calibrated images and HA automation CRUD.
  await page.reload();await card.locator('.room').first().waitFor();await slot(null);
  await card.evaluate(c=>c.setConfig({...c.config,theme:'modern',language:'en'}));
  const nativeCount=await page.evaluate(()=>{
    const base=structuredClone(demo.orders[0]);demo.orders=Array.from({length:15},(_,i)=>({...structuredClone(base),schedule_id:300+i,time:`${String(6+i).padStart(2,'0')}:00`}));demo.updateSchedules();demo.card.hass={...demo.hass};return demo.orders.length;
  });assert.equal(nativeCount,15);await tab('schedules');
  const viewportContains=async(locator,label)=>{
    const r=await locator.boundingBox(),v=page.viewportSize();assert.ok(r&&r.x>=-1&&r.y>=-1&&r.x+r.width<=v.width+1&&r.y+r.height<=v.height+1,`${label}: visible screen contains ${JSON.stringify(r)}`);
  };
  const testLastDialogs=async(source)=>{
    const row=card.locator(`.schedule-row[data-schedule-source="${source}"]`).last();await row.waitFor();
    await row.evaluate(n=>window.scrollTo(0,n.getBoundingClientRect().bottom+scrollY-innerHeight+28));await frames();await settledDashboard();
    const position=await page.evaluate(()=>scrollY);assert.ok(position>300,'last entry is tested deep in the dashboard');
    for(const action of ['edit','delete']) {
      const positions={source,action,before:await page.evaluate(()=>scrollY)};
      await row.locator('.schedule-menu-trigger').click();await viewportContains(card.locator('.schedule-menu-panel'),`${source} context menu`);
      positions.menu=await page.evaluate(()=>({y:scrollY,returnY:demo.card._mobileScheduleReturn?.y}));
      await card.locator(`[data-schedule-${action}]`).click();await frames();
      positions.open=await page.evaluate(()=>({y:scrollY,returnY:demo.card._mobileScheduleReturn?.y}));
      const panel=card.locator('.schedule-dialog');await panel.waitFor();
      await viewportContains(card.locator('.schedule-overlay'),`${source} ${action} dialog viewport`);
      await viewportContains(panel.locator(':scope>header'),`${source} ${action} dialog header`);
      const save=panel.locator('[data-schedule-action="confirm"]');await save.evaluate(n=>n.scrollIntoView({block:'nearest'}));await frames();await viewportContains(save,`${source} dialog action`);
      positions.save=await page.evaluate(()=>({y:scrollY,returnY:demo.card._mobileScheduleReturn?.y}));
      await page.keyboard.press('Escape');await panel.waitFor({state:'detached'});await frames();positions.closed=await page.evaluate(()=>scrollY);
      if(process.env.MOBILE_DEBUG)console.log(positions);
      near(positions.closed,position,'closing a deep dialog restores dashboard position',2);
    }
  };
  if(!process.env.MOBILE_SKIP_DIALOGS)await testLastDialogs('dyson');
  await card.screenshot({path:'artifacts/mobile-height/schedules-natural.png'});
  // Dashboard wheel/touch scroll chaining is observable without an internal list scroller.
  await card.locator('.schedule-row').nth(8).evaluate(n=>n.scrollIntoView({block:'center'}));await frames();
  const scrollBefore=await page.evaluate(()=>scrollY),anchor=await card.locator('.schedule-row').nth(8).boundingBox();
  await page.mouse.move(anchor.x+anchor.width/2,anchor.y+anchor.height/2);await page.mouse.wheel(0,100);await page.waitForTimeout(100);
  assert.ok(await page.evaluate(y=>scrollY>y,scrollBefore),'wheel over the natural list scrolls the dashboard');
  await card.locator('.schedule-row').nth(8).evaluate(n=>n.scrollIntoView({block:'center'}));await frames();
  const touchBefore=await page.evaluate(()=>scrollY),touchBox=await card.locator('.schedule-row').nth(8).boundingBox();
  const cdp=await page.context().newCDPSession(page),tx=touchBox.x+touchBox.width/2,ty=touchBox.y+touchBox.height/2;
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:tx,y:ty,id:1}]});
  for(const delta of [30,60,90]){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:tx,y:ty-delta,id:1}]});await page.waitForTimeout(20);}
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await cdp.detach();await page.waitForTimeout(120);
  assert.ok(await page.evaluate(y=>scrollY>y+30,touchBefore),'finger swipe over the natural list scrolls the dashboard');
  await settledDashboard();
  await tab('zones');const zone=card.locator('dyson-planner-zone#planning-panel-zones');
  const readyZone=()=>page.waitForFunction(()=>{const z=demo.card.zonePlanner();return z?.objectUrl&&!z.controller&&z.exportReady();});await readyZone();
  const known=await zone.evaluate(z=>z.scheduleZonePlan().rectangle);
  await page.evaluate(async()=>{
    const {haZoneAutomation}=await import('/src/ha-zone-schedules.js'),z=demo.card.zonePlanner(),plan=z.scheduleZonePlan();
    demo.orders=[];demo.updateSchedules();
    for(let i=0;i<15;i++) {
      const id='dyson_planner_zone_'+String(i+1).padStart(32,'0');
      const raw=haZoneAutomation(id,{vacuum:demo.entity,mapId:plan.mapId,name:`Mobile schedule ${i+1}`,days:['mon'],time:`${String(6+i).padStart(2,'0')}:30`,rectangle:plan.rectangle,settings:plan.settings});
      demo.automations.set(id,raw);demo.hass.states[`automation.mobile_${i}`]={state:'on',attributes:{id,friendly_name:raw.alias}};
    }
    demo.card.hass={...demo.hass};await demo.card.refreshHaZoneSchedules(true);
  });await tab('schedules');await card.locator('.schedule-row[data-schedule-source="ha"]').last().waitFor();assert.equal(await card.locator('.schedule-row[data-schedule-source="ha"]').count(),15);if(!process.env.MOBILE_SKIP_DIALOGS)await testLastDialogs('ha');

  await tab('zones');await readyZone();
  await zone.locator('.area').focus();await page.keyboard.press('ArrowRight');await frames();
  const editedTarget=await zone.evaluate(z=>({metric:z.scheduleZonePlan().rectangle,url:z.objectUrl}));
  for(const manual of [true,false,true,false]) {
    await card.evaluate((c,manual)=>{const config={...c.config};if(manual)config.grid_options={columns:12,rows:11};else delete config.grid_options;c.setConfig(config);},manual);
    await slot(manual?620:null);await readyZone();
    vectorNear(await zone.evaluate(z=>z.scheduleZonePlan().rectangle),editedTarget.metric,'HA height-only changes preserve edited Zone coordinates');
    assert.equal(await zone.evaluate(z=>z.objectUrl),editedTarget.url,'HA height-only changes retain the calibrated image');
  }
  await card.evaluate(c=>c.setConfig({...c.config,grid_options:{columns:12,rows:11}}));await slot(620);
  for(const count of [1,2,1,2]) {
    await page.evaluate(count=>{const state=demo.hass.states[demo.mapSelect];state.attributes.maps=demo.maps.slice(0,count);state.attributes.options=state.attributes.maps.map(m=>m.option);demo.card.hass={...demo.hass};},count);await frames();
    await audit(620,`map chips ${count}`);vectorNear(await zone.evaluate(z=>z.scheduleZonePlan().rectangle),editedTarget.metric,'map-chip visibility preserves the Zone draft');
    assert.equal(await zone.evaluate(z=>z.objectUrl),editedTarget.url,'map-chip layout does not reload the image');
  }
  for(const presentation of [{map_selector_style:'menu'},{map_selector_style:'chips',excluded_maps:['1795646759']},{excluded_maps:[],map_order:['1795646759','1784483068']}]) {
    await card.evaluate((c,presentation)=>c.setConfig({...c.config,...presentation}),presentation);await frames();await readyZone();
    await audit(620,'map selector configuration changes');vectorNear(await zone.evaluate(z=>z.scheduleZonePlan().rectangle),editedTarget.metric,'map-selector configuration preserves the Zone draft');
    assert.equal(await zone.evaluate(z=>z.objectUrl),editedTarget.url,'map-selector configuration retains the image');
  }

  // Auto maps retain width-driven sizing; manual maps use the existing minimum/containment.
  for(const manual of [false,true])for(const rotation of [0,90,180,270]) {
    await card.evaluate((c,{manual,rotation})=>{const config={...c.config,camera_rotation:rotation,map_rotations:{[demo.currentMap]:rotation}};if(manual)config.grid_options={columns:12,rows:11};else delete config.grid_options;c.setConfig(config);c.zoneView=true;c.render();},{manual,rotation});
    await slot(manual?620:null);await readyZone();
    await zone.evaluate((z,target)=>z.loadSavedPlan({mapId:String(z.calibration.map_id),rectangle:target,settings:z.adapter.zoneSettingsPayload(z.mode,z.strategy,z.water,z.passes)}),known);
    vectorNear(await zone.evaluate(z=>z.scheduleZonePlan().rectangle),known,'all Zone rotations preserve real target');
    if(manual) {
      for(const height of [1200,620,340,120]) {await slot(height);await audit(height,`Zone ${rotation}/${height}`);await reachable(zone.locator('.actions'),'Zone actions');vectorNear(await zone.evaluate(z=>z.scheduleZonePlan().rectangle),known,'manual resizing preserves target');}
      await card.evaluate(c=>{const scroller=c.manualHeightScroller();scroller.scrollTop=Math.min(190,scroller.scrollHeight-scroller.clientHeight);});await frames();
      const zoneScroll=await card.evaluate(c=>c.manualHeightScroller().scrollTop);assert.ok(zoneScroll>0);
      await zone.locator('.zone-fullscreen-open').evaluate(n=>n.click());await page.waitForFunction(()=>!!demo.card._zoneFullscreen);
      await zone.locator('.zone-fullscreen-exit').click();await frames();near(await card.evaluate(c=>c.manualHeightScroller().scrollTop),zoneScroll,'tiny Zone fullscreen restores internal card scroll');
      await slot(620);
    }else assert.deepEqual(await scrollers(),[],'natural Zone map does not add a scrollport');
    const before=await box(),url=await zone.evaluate(z=>z.objectUrl);
    await zone.locator('.zone-fullscreen-open').click();await page.waitForFunction(()=>!!demo.card._zoneFullscreen);
    await zone.locator('.zone-fullscreen-exit').click();await frames();near((await box()).h,before.h,'Zone fullscreen restores Mobile height');assert.equal(await zone.evaluate(z=>z.objectUrl),url);
  }
  // Width-bounded minimums also work with unusually narrow/long source images.
  const shapes=[[200,1400],[1400,200]],images=(await page.evaluate(shapes=>shapes.map(([w,h])=>{
    const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const context=canvas.getContext('2d');context.fillStyle='#182a36';context.fillRect(0,0,w,h);context.fillStyle='#55bbaa';context.fillRect(w*.1,h*.1,w*.8,h*.8);return canvas.toDataURL('image/png').split(',')[1];
  }),shapes)).map(s=>Buffer.from(s,'base64'));
  let shapeIndex=0;await page.route('**/test/mobile-map.png*',route=>route.fulfill({contentType:'image/png',body:images[shapeIndex]}));
  for(let index=0;index<shapes.length;index++)for(const rotation of [0,90,180,270]) {
    shapeIndex=index;const [width,height]=shapes[index];
    await page.evaluate(({width,height,rotation,hash})=>{
      demo.hass.hassUrl=path=>path.startsWith('/api/')?`${location.origin}/test/mobile-map.png`:path;
      demo.hass.states[demo.camera].attributes.map_calibration={version:1,units:'m',map_id:demo.currentMap,image_width:width,image_height:height,pixels_per_metre:80,padding:0,min_x:0,max_y:height/80,image_sha256:hash};
      demo.card.setConfig({...demo.card.config,grid_options:{columns:12,rows:11},camera_rotation:rotation,map_rotations:{[demo.currentMap]:rotation}});demo.card.zoneView=true;demo.card.hass={...demo.hass};demo.card.render();
    },{width,height,rotation,hash:createHash('sha256').update(images[index]).digest('hex')});await readyZone();
    const metric=await zone.evaluate(z=>z.scheduleZonePlan().rectangle);
    for(const assigned of [1200,620,340,120]) {
      await slot(assigned);await audit(assigned,`long/narrow map ${width}/${height}/${rotation}/${assigned}`);await reachable(zone.locator('.actions'),'long-map Zone actions');
      vectorNear(await zone.evaluate(z=>z.scheduleZonePlan().rectangle),metric,'long/narrow minimum scaling keeps real coordinates');
      // These Spot fixtures use the full image viewport. Measure the rendered
      // image, including its SVG rotation, rather than calculating ideal fitting.
      const displayed=await zone.evaluate(z=>{
        const image=z.image.getBoundingClientRect(),svg=z.svg.getBoundingClientRect();
        return {w:image.width,h:image.height,x:image.x,y:image.y,right:image.right,bottom:image.bottom,
          viewport:{x:svg.x,y:svg.y,right:svg.right,bottom:svg.bottom,w:svg.width}};
      });
      const expectedRatio=rotation%180?height/width:width/height;
      near(displayed.w,displayed.h*expectedRatio,'long/narrow rendered image aspect preserved',.1);
      assert.ok(displayed.x>=displayed.viewport.x-1&&displayed.y>=displayed.viewport.y-1
        &&displayed.right<=displayed.viewport.right+1&&displayed.bottom<=displayed.viewport.bottom+1,'complete rendered image fits its viewport');
      const preferred=Math.min(120,displayed.viewport.w/Math.max(1,expectedRatio));
      assert.ok(Math.min(displayed.w,displayed.h)>=preferred-1,'rendered short-side minimum is capped by actual width');
    }
  }
  await card.evaluate(c=>{const config={...c.config};delete config.grid_options;c.setConfig(config);});await slot(null);
  await page.evaluate(()=>demo.setScenario('vacuuming'));
  const live=card.locator('dyson-planner-map');await page.waitForFunction(()=>!!demo.card.shadowRoot.querySelector('dyson-planner-map')?.objectUrl);await frames();
  assert.equal(await card.locator('.session').isVisible(),false,`automatic Mobile reserves no empty room/countdown strip: ${JSON.stringify(await card.evaluate(c=>({request:c.requestedPlan,estimate:!!c._cleaningEstimate,html:c.shadowRoot.querySelector('.session').outerHTML,mobile:c.matchesMobilePlanningLayout(),fixed:c.hasAttribute('fixed-height'),width:c.planningCardWidth(),container:getComputedStyle(c.shadowRoot.querySelector('ha-card')).containerType,display:getComputedStyle(c.shadowRoot.querySelector('.session')).display})))}`);
  for(const rotation of [0,90,180,270]) {
    await card.evaluate((c,rotation)=>{c.config.map_rotations={[demo.currentMap]:rotation};c.render();},rotation);await frames();
    const before=await box(),url=await live.evaluate(m=>m.objectUrl);
    await live.locator('.session-fullscreen-open').click();await page.waitForFunction(()=>demo.card._zoneFullscreen?.mode==='session');
    await card.locator('.session-fullscreen-exit').click();await frames();near((await box()).h,before.h,'Live fullscreen restores natural Mobile height');assert.equal(await live.evaluate(m=>m.objectUrl),url);
  }
  await card.evaluate(c=>c.setConfig({...c.config,grid_options:{columns:12,rows:11}}));
  for(const height of [1200,620,340,120]) {await slot(height);await audit(height,`Live ${height}`);await reachable(card.locator('.session-footer'),'Live actions');}
  await card.evaluate(c=>{const scroller=c.manualHeightScroller();scroller.scrollTop=Math.min(195,scroller.scrollHeight-scroller.clientHeight);});await frames();
  const liveScroll=await card.evaluate(c=>c.manualHeightScroller().scrollTop);assert.ok(liveScroll>0);
  await live.locator('.session-fullscreen-open').evaluate(n=>n.click());await page.waitForFunction(()=>demo.card._zoneFullscreen?.mode==='session');
  await card.locator('.session-fullscreen-exit').click();await frames();near(await card.evaluate(c=>c.manualHeightScroller().scrollTop),liveScroll,'tiny Live fullscreen restores internal card scroll');
  await slot(620);const liveFixed=await box();await live.locator('.session-fullscreen-open').click();await card.locator('.session-fullscreen-exit').click();await frames();near((await box()).h,liveFixed.h,'Live fullscreen restores fixed Mobile height');
  await mkdir('artifacts/mobile-height',{recursive:true});await card.screenshot({path:'artifacts/mobile-height/live-fixed.png'});
  await page.evaluate(()=>demo.setScenario('ready'));await tab('rooms');await card.screenshot({path:'artifacts/mobile-height/rooms-fixed.png'});
  await card.evaluate(c=>c.setConfig({...c.config,theme:'classic'}));await frames();assert.equal(await card.locator('ha-card').evaluate(n=>n.classList.contains('manual-height')),false,'Classic remains outside Modern manual layout');
  assert.deepEqual(errors,[]);
  console.log('Modern Mobile passed: natural/assigned heights, room counts and inline settings, schedules0–15, deep native/HA menus/dialogs, one scroller, telemetry/drafts, breakpoint/mode cleanup, map rotations and fullscreen restoration.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
