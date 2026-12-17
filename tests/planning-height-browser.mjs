import {createRequire} from 'node:module';
import {mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {previewServer} from '../scripts/preview.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const server=previewServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try {
  browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
  const page=await browser.newPage({viewport:{width:1100,height:1200}}),errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.addInitScript(()=>{
    customElements.define('ha-card',class extends HTMLElement {
      constructor(){super();this.attachShadow({mode:'open'});}
      connectedCallback(){queueMicrotask(()=>{if(this.isConnected)this.shadowRoot.innerHTML='<slot></slot>';});}
    });
  });
  await page.goto(`http://127.0.0.1:${server.address().port}/preview/index.html`);
  const card=page.locator('#card');await card.locator('.room-list').waitFor();await page.waitForFunction(()=>!!window.demo);
  await page.evaluate(async()=>{
    const {spotSchedulesFixture}=await import('/tests/spot-schedules-fixture.mjs');window.f=spotSchedulesFixture();
    window.baseOrder=structuredClone(f.hass.states[f.sensor].attributes.schedules[0]);
    document.querySelector('.preview-stage').style.transition='none';
    demo.card.setConfig({...f.config,theme:'modern',language:'en'});demo.card.hass={...f.hass};await demo.card.loadRegistry();
    window.setCount=count=>{
      const state=f.hass.states[f.sensor],attrs=state.attributes;
      attrs.schedules=Array.from({length:count},(_,i)=>({...structuredClone(baseOrder),schedule_id:201+i,
        time:`${String(6+i).padStart(2,'0')}:00`,room_ids:Array.from({length:i%3+1},(_,n)=>String(10+n)),rooms:f.names.slice(0,i%3+1)}));
      attrs.known=count;attrs.on=count;attrs.unknown=0;state.state=String(count);demo.card.hass={...f.hass};
    };
  });
  const frames=()=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  const configure=(width,extra={})=>page.evaluate(({width,extra})=>{
    document.querySelector('.preview-stage').style.width=`${width}px`;
    demo.card.scheduleScrollTop=0;
    demo.card.setConfig({...f.config,theme:'modern',language:'en',...extra});demo.card.hass={...f.hass};
  },{width,extra});
  const geometry=()=>card.evaluate(card=>{
    const root=card.shadowRoot,frame=root.querySelector('ha-card'),content=root.querySelector('.planner-content'),list=root.querySelector('.schedule-list');
    const box=node=>{const r=node.getBoundingClientRect();return {y:r.y,bottom:r.bottom,h:r.height,w:r.width};};
    return {card:box(frame),matched:frame.classList.contains('planning-height-matched'),fallback:frame.classList.contains('planning-height-overflow'),
      tabs:box(root.querySelector('.planning-tabs')),list:list?box(list):null,rows:[...root.querySelectorAll('.schedule-row')].map(box),
      top:list?.scrollTop,scroll:list?.scrollHeight,client:list?.clientHeight,max:list?.style.maxHeight,
      outerScroll:content.scrollHeight>content.clientHeight+1,reference:!!card._planningReference};
  });
  const near=(a,b,message)=>assert.ok(Math.abs(a-b)<1,`${message}: ${a} / ${b}`);
  const tab=async name=>{
    const value=await card.evaluate((card,name)=>{
      const frame=card.shadowRoot.querySelector('ha-card');card.shadowRoot.querySelector(`[data-action="${name}"]`).click();
      return {height:frame.getBoundingClientRect().height,same:frame===card.shadowRoot.querySelector('ha-card')};
    },name);
    assert.ok(value.same,'wide planning tabs retain the mounted HA frame');return value.height;
  };
  for(const width of [482,510,760])for(const count of [0,1,3,4,5,10,15]) {
    await configure(width);await page.evaluate(count=>setCount(count),count);
    const planner=(await geometry()).card.h;
    near(await tab('schedules'),planner,`${width}/${count}: synchronous tab height`);
    await frames();const schedules=await geometry();
    near(schedules.card.h,planner,'settled height matches room planner');assert.ok(schedules.matched);assert.equal(schedules.rows.length,count);
    assert.equal(schedules.max,'');assert.equal(schedules.outerScroll,false,'no outer card scrollbar');
    if(count) assert.ok(schedules.list.h>0,'populated lists receive the remaining space');
    assert.equal(schedules.rows.length? schedules.rows[0].y>=schedules.list.y-1:true,true);
    const natural=await card.evaluate(card=>{
      card.shadowRoot.querySelector('ha-card').classList.remove('planning-height-matched');
      const heights=[...card.shadowRoot.querySelectorAll('.schedule-row')].map(row=>row.getBoundingClientRect().height);
      card.updateScheduleListLayout();return heights;
    });
    natural.forEach((height,i)=>near(height,schedules.rows[i].h,'row height is unchanged by the constraint'));
    if(count<=1)assert.ok(schedules.scroll<=schedules.client+1,'short lists leave blank space');
    if(count>=10) {
      assert.ok(schedules.scroll>schedules.client,'long list scrolls');
      await card.locator('.schedule-list').evaluate(list=>{list.scrollTop=list.scrollHeight;});
      const scrolled=await geometry();near(scrolled.tabs.y,schedules.tabs.y,'tabs remain fixed');
      assert.ok(scrolled.top>0);near(scrolled.rows.at(-1).bottom,scrolled.list.bottom,'last row is fully reachable');
      const top=scrolled.top;await page.evaluate(()=>{demo.card.hass={...f.hass};});await frames();
      near((await geometry()).top,top,'telemetry preserves scroll position');
      await card.locator('[data-schedule-menu]').last().click();
      const menu=await card.locator('.schedule-menu-panel').boundingBox();assert.ok(menu);
      near((await geometry()).card.h,planner,'opening a schedule menu preserves height');await page.keyboard.press('Escape');
    }
    for(let i=0;i<2;i++) {near(await tab('rooms'),planner,'returning to rooms has no height jump');near(await tab('schedules'),planner,'repeated schedule switch has no height jump');}
    await tab('rooms');
  }
  // Counts change while schedules are open; the reference body stays mounted.
  await configure(510);await tab('schedules');
  const target=(await geometry()).card.h;
  await card.evaluate(card=>{window.savedReference=card._planningReference.body.firstElementChild;});
  for(const count of [0,1,5,15,0]) {
    await page.evaluate(count=>setCount(count),count);near((await geometry()).card.h,target,'adding/removing schedules does not change card height');
    assert.ok(await card.evaluate(card=>savedReference===card._planningReference.body.firstElementChild),'unchanged planner reference is reused');
  }
  await page.evaluate(()=>setCount(15));
  for(const width of [760,482,355,510]) {
    await page.evaluate(width=>document.querySelector('.preview-stage').style.width=`${width}px`,width);await frames();
    const measured=await geometry();
    if(width<482) {assert.equal(measured.matched,false);assert.equal(measured.reference,false);assert.equal(measured.max,'','narrow automatic view displays every schedule');assert.ok(measured.scroll<=measured.client+1,'narrow automatic list leaves scrolling to the dashboard');}
    else {const expected=await tab('rooms');near(await tab('schedules'),expected,'resize while schedules are open updates reference');}
  }
  for(const extra of [{language:'de'},{language:'fr'},{language:'nl'},{language:'cs'},{}]) {
    await configure(510,extra);const expected=(await geometry()).card.h;near(await tab('schedules'),expected,'translated planner reference');
  }
  await card.evaluate(card=>{card.style.fontFamily='Georgia';card.style.fontSize='18px';card.style.lineHeight='1.7';card.style.setProperty('--dp-padding','28px');});await frames();
  const themed=(await geometry()).card.h;near(await tab('rooms'),themed,'font and spacing changes update reference while schedules are open');near(await tab('schedules'),themed,'themed round trip');
  await card.evaluate(card=>{for(const key of ['font-family','font-size','line-height','--dp-padding'])card.style.removeProperty(key);});await frames();
  // No visible room planner or cached room height is needed on first mounting.
  await configure(510);const initial=(await geometry()).card.h;
  const direct=await page.evaluate(()=>{
    const fresh=document.createElement('dyson-cleaning-planner-card');fresh.id='direct-schedules';fresh.setConfig({...f.config,theme:'modern',language:'en'});
    fresh._hass=f.hass;fresh.registry=f.registry;fresh.schedulesView=true;
    const original=fresh.roomPlannerContent;fresh.roomPlannerContent=function(reference){if(!reference)throw new Error('Visible room planner rendered before schedules');return original.call(this,reference);};
    const stage=document.createElement('div');stage.style.width='510px';document.querySelector('main').append(stage);stage.append(fresh);
    return fresh.shadowRoot.querySelector('ha-card').getBoundingClientRect().height;
  });
  near(direct,initial,'direct schedules have their reference synchronously');await frames();
  near(await page.locator('#direct-schedules ha-card').evaluate(node=>node.getBoundingClientRect().height),initial,'direct schedules remain stable');
  await page.evaluate(()=>document.querySelector('#direct-schedules').parentElement.remove());
  // Explicit HA layout sizes and Classic keep their previous behavior.
  await configure(510,{grid_options:{columns:12,rows:11}});
  await page.evaluate(()=>document.querySelector('.preview-stage').style.height='500px');
  await card.locator('[data-action="schedules"]').click();near((await geometry()).card.h,500,'fixed HA height wins');assert.equal((await geometry()).matched,false);
  await page.evaluate(()=>document.querySelector('.preview-stage').style.removeProperty('height'));
  await configure(510,{theme:'classic'});await card.locator('[data-action="schedules"]').click();assert.equal((await geometry()).matched,false);assert.ok((await geometry()).max);
  // Unbounded HA diagnostics use one section scroller rather than clipping text.
  await configure(510);await tab('schedules');
  await card.evaluate(card=>{
    const warning=document.createElement('p');warning.className='schedule-note';warning.textContent='A diagnostic that must remain readable. '.repeat(100);
    card.shadowRoot.querySelector('.schedules').prepend(warning);card.updateScheduleListLayout();
  });
  const diagnostic=await geometry();assert.ok(diagnostic.fallback);assert.equal(diagnostic.outerScroll,false);
  near(diagnostic.card.h,(await card.evaluate(card=>card._planningReference.box.getBoundingClientRect().height)),'diagnostics preserve outer reference height');
  // Saved-map chips and a different room catalogue use a fresh reference while Schedules stays open.
  await page.evaluate(async()=>{
    const {createDemoProfile}=await import('/preview/simulation.js');window.mapsProfile=createDemoProfile('dyson_spot_scrub');
    demo.card.setConfig({...mapsProfile.config,theme:'modern',language:'en',map_selector_style:'chips'});
    demo.card.hass={...mapsProfile.hass};await demo.card.loadRegistry();
  });
  const chips=(await geometry()).card.h;near(await tab('schedules'),chips,'saved-map chips are included in the reference');
  await card.evaluate(card=>{window.mapReference=card._planningReference.body.firstElementChild;});
  await page.evaluate(()=>{mapsProfile.setMap(mapsProfile.maps[1].map_id);demo.card.hass={...mapsProfile.hass};});await frames();
  const changedMap=(await geometry()).card.h;
  assert.ok(await card.evaluate(card=>mapReference!==card._planningReference.body.firstElementChild),'new room catalogue invalidates the reference');
  near(await tab('rooms'),changedMap,'map changed while Schedules was open');near(await tab('schedules'),changedMap,'new-map round trip');
  // Adapter-specific room layouts are reused by the same reference provider.
  await page.evaluate(async()=>{
    const {schedulesFixture}=await import('/tests/schedules-fixture.mjs');window.hd=schedulesFixture();
    demo.card.setConfig({...hd.config,theme:'modern',language:'en'});demo.card.hass={...hd.hass};await demo.card.loadRegistry();
  });
  const hdHeight=(await geometry()).card.h;near(await tab('schedules'),hdHeight,'hass-dyson reference');
  await mkdir('artifacts/planning-height',{recursive:true});
  await card.screenshot({path:'artifacts/planning-height/hass-dyson.png'});
  for(const count of [0,1,5,15]) {
    await configure(510);await page.evaluate(count=>setCount(count),count);await tab('schedules');
    await card.screenshot({path:`artifacts/planning-height/schedules-${count}.png`});
  }
  assert.deepEqual(errors,[]);
  assert.equal(await page.evaluate(()=>f.calls.length+hd.calls.length+mapsProfile.calls.length),0,'layout checks dispatch no integration actions');
  console.log('Planning heights passed: empty/short/long/variable rows, synchronous/repeated/direct tabs, resize, languages, themes, scroll/menu, fixed HA/Classic, diagnostics and both Dyson adapters.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
