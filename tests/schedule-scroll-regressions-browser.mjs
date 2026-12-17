// Offline schedule scrolling regressions. All HA data comes from local fixtures.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {previewServer} from '../scripts/preview.mjs';

const {chromium}=createRequire(import.meta.url)('playwright');
const server=previewServer();
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const address=`http://127.0.0.1:${server.address().port}/preview/index.html`;
const near=(actual,expected,message)=>assert.ok(Math.abs(actual-expected)<1,`${message}: ${actual} / ${expected}`);
let browser;
try {
  browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
  const frames=page=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))));
  const fresh=async()=>{
    const page=await browser.newPage({viewport:{width:1000,height:844},hasTouch:true,reducedMotion:'reduce'}),errors=[];
    page.setDefaultTimeout(15000);page.on('pageerror',error=>errors.push(error.stack));
    await page.addInitScript(()=>{
      customElements.define('ha-card',class extends HTMLElement {
        constructor(){super();this.attachShadow({mode:'open'});}
        connectedCallback(){queueMicrotask(()=>{if(this.isConnected)this.shadowRoot.innerHTML='<slot></slot>';});}
      });
    });
    await page.goto(address);
    const card=page.locator('#card');await card.locator('.room').first().waitFor();
    await page.evaluate(async()=>{
      const {roomLayoutFixture}=await import('/tests/room-layout-fixture.mjs');
      const {spotSchedulesFixture}=await import('/tests/spot-schedules-fixture.mjs');
      window.scheduleFixture=roomLayoutFixture();const schedules=spotSchedulesFixture(),f=scheduleFixture;
      f.sensor=schedules.sensor;
      f.registry.push(schedules.registry.find(entry=>entry.entity_id===f.sensor));
      f.hass.states[f.sensor]=structuredClone(schedules.hass.states[f.sensor]);
      f.hass.states[f.entity].attributes.map_id='123';
      Object.assign(f.hass.services.dyson_spot_scrub,{set_schedule:{},delete_schedule:{}});
      f.hass.entities=Object.fromEntries(f.registry.map(entry=>[entry.entity_id,entry]));
      const attributes=f.hass.states[f.sensor].attributes,base=attributes.schedules[0];
      attributes.schedules=Array.from({length:15},(_,index)=>({...structuredClone(base),
        schedule_id:201+index,time:`${String(6+index).padStart(2,'0')}:00`}));
      attributes.known=15;attributes.on=15;f.hass.states[f.sensor].state='15';
      document.querySelector('.preview-stage').style.cssText='width:355px;transition:none';
      demo.card.setConfig({...f.config,theme:'modern',language:'en',show_camera:false,integration:'dyson_spot_scrub'});
      demo.card.hass={...f.hass};await demo.card.loadRegistry();
    });await frames(page);
    return {page,card,errors};
  };
  let passed=0;
  const run=async(title,test)=>{
    if(process.env.SCHEDULE_CASE&&!title.includes(process.env.SCHEDULE_CASE))return;
    const context=await fresh();
    try {await test(context);assert.deepEqual(context.errors,[],`${title}: no browser errors`);passed++;}
    finally {await context.page.close();}
  };
  const tab=async({page,card},name)=>{await card.locator(`[data-action="${name}"]`).evaluate(node=>node.click());await frames(page);};
  const wrapDashboard=async page=>{
    await page.evaluate(()=>{
      const stage=document.querySelector('.preview-stage'),wrap=document.createElement('div');
      wrap.id='schedule-dashboard-scroll';wrap.style.cssText='height:500px;overflow:auto;width:355px';
      stage.before(wrap);wrap.append(stage);document.body.style.minHeight='6000px';
    });await frames(page);
  };
  const dashboardPositions=page=>page.evaluate(()=>({page:scrollY,nested:document.querySelector('#schedule-dashboard-scroll').scrollTop}));
  const contains=async(locator,rect,message)=>{
    const box=await locator.boundingBox();
    assert.ok(box&&box.x>=rect.left-1&&box.y>=rect.top-1&&box.x+box.width<=rect.right+1&&box.y+box.height<=rect.bottom+1,
      `${message}: ${JSON.stringify(box)} inside ${JSON.stringify(rect)}`);
  };

  for(const changedHtml of [false,true])await run(`${changedHtml?'Changed':'Unchanged'} HTML preserves a new dashboard gesture`,async context=>{
    const {page,card}=context;await tab(context,'schedules');await wrapDashboard(page);
    await page.evaluate(()=>{window.scrollTo(0,123);document.querySelector('#schedule-dashboard-scroll').scrollTop=500;});
    await frames(page);assert.deepEqual(await dashboardPositions(page),{page:123,nested:500});
    // Both movements happen in the same task as the HA update, before a queued RAF can run.
    const changed=await page.evaluate(changedHtml=>{
      const card=demo.card,html=card._html,f=scheduleFixture;
      if(changedHtml) {
        const attributes=f.hass.states[f.sensor].attributes;
        attributes.unknown=1;attributes.in_sync=false;
      }
      card.hass={...f.hass};
      const changed=html!==card._html;
      window.scrollTo(0,173);document.querySelector('#schedule-dashboard-scroll').scrollTop=550;
      return changed;
    },changedHtml);
    assert.equal(changed,changedHtml,'the case exercises the intended HTML path');
    await frames(page);
    assert.deepEqual(await dashboardPositions(page),{page:173,nested:550},'a stale restore must not undo newer page or nested movement');
    assert.equal(await card.locator('.schedule-row').count(),15);
  });

  for(const height of [600,120])await run(`Manual ${height}px tabs keep independent offsets`,async context=>{
    const {page,card}=context;
    await page.evaluate(height=>{
      document.querySelector('.preview-stage').style.height=`${height}px`;
      demo.card.setConfig({...demo.card.config,grid_options:{columns:12,rows:11}});
    },height);await frames(page);
    const initial=await card.evaluate(card=>{
      const scroller=card.manualHeightScroller();scroller.scrollTop=300;
      return {top:scroller.scrollTop,fallback:card.shadowRoot.querySelector('ha-card').classList.contains('manual-height-overflow')};
    });
    near(initial.top,300,'Rooms starts at an independently scrolled position');
    assert.equal(initial.fallback,height===120,'both main scrolling and outer fallback are exercised');
    await frames(page);await tab(context,'schedules');
    near(await card.evaluate(card=>card.manualHeightScroller().scrollTop),0,'first schedule visit starts at zero');
    await card.evaluate(card=>{card.manualHeightScroller().scrollTop=220;});await frames(page);
    await tab(context,'rooms');
    const returnedRooms=await card.evaluate(card=>card.manualHeightScroller().scrollTop);
    await card.evaluate(card=>{card.manualHeightScroller().scrollTop=340;});await frames(page);
    await tab(context,'schedules');
    near(await card.evaluate(card=>card.manualHeightScroller().scrollTop),220,'returning to Schedules restores its own offset');
    await card.evaluate(card=>{card.manualHeightScroller().scrollTop=260;});await frames(page);
    await tab(context,'rooms');
    near(await card.evaluate(card=>card.manualHeightScroller().scrollTop),340,'later schedule scrolling cannot replace the Rooms offset');
    await tab(context,'schedules');
    near(await card.evaluate(card=>card.manualHeightScroller().scrollTop),260,'each later schedule visit retains its latest offset');
    near(returnedRooms,300,'returning to Rooms restores its own offset');
  });

  await run('Document overflow does not clip a visible schedule menu',async context=>{
    const {page,card}=context;await tab(context,'schedules');
    await page.evaluate(()=>{
      document.documentElement.style.overflowY='auto';document.body.style.minHeight='9000px';
      document.querySelector('.preview-stage').style.marginTop='2000px';
    });await frames(page);await page.evaluate(()=>window.scrollTo(0,2000));await frames(page);
    const documentScroll=await page.evaluate(()=>({top:document.documentElement.getBoundingClientRect().top,
      page:scrollY,root:document.scrollingElement===document.documentElement,overflow:getComputedStyle(document.documentElement).overflowY}));
    assert.deepEqual(documentScroll,{top:-2000,page:2000,root:true,overflow:'auto'},'this is actual document scrolling rather than an emulated ancestor');
    await card.locator('[data-schedule-menu]').first().evaluate(node=>node.click());await frames(page);
    const menu=card.locator('.schedule-menu-panel');await menu.waitFor();
    await contains(menu,{left:0,top:0,right:1000,bottom:844},'visible menu remains inside the viewport');
    near(await page.evaluate(()=>scrollY),2000,'opening the menu leaves the dashboard position intact');
  });

  await run('A real nested dashboard scroller still clips schedule menus',async context=>{
    const {page,card}=context;await tab(context,'schedules');await wrapDashboard(page);
    await page.evaluate(()=>{
      const wrap=document.querySelector('#schedule-dashboard-scroll');
      window.scrollTo(0,wrap.getBoundingClientRect().top+scrollY-100);
    });await frames(page);
    await card.locator('[data-schedule-menu]').first().evaluate(node=>node.click());await frames(page);
    const menu=card.locator('.schedule-menu-panel');await menu.waitFor();
    const bounds=await page.locator('#schedule-dashboard-scroll').evaluate(node=>{
      const box=node.getBoundingClientRect();return {left:box.left+node.clientLeft,top:box.top+node.clientTop,
        right:box.left+node.clientLeft+node.clientWidth,bottom:box.top+node.clientTop+node.clientHeight};
    });
    await contains(menu,bounds,'nested menu respects the actual scrollport');
    await page.evaluate(()=>{document.querySelector('#schedule-dashboard-scroll').scrollTop=500;});await frames(page);
    assert.equal(await menu.count(),0,'scrolling the anchor out of its nested scrollport closes the menu');
  });

  await run('Deep edit and delete dialogs preserve their dashboard return position',async context=>{
    const {page,card}=context;await tab(context,'schedules');
    await page.evaluate(()=>{
      document.body.style.minHeight='9000px';
      const stage=document.querySelector('.preview-stage'),last=demo.card.shadowRoot.querySelector('.schedule-row:last-child');
      // Put the final real row in view at a deep, exact dashboard position.
      stage.style.marginTop=`${(parseFloat(getComputedStyle(stage).marginTop)||0)+2334+200-(last.getBoundingClientRect().top+scrollY)}px`;
    });await frames(page);await page.evaluate(()=>window.scrollTo(0,2334));await frames(page);
    const row=card.locator('.schedule-row').last();
    for(const action of ['edit','delete']) {
      near(await page.evaluate(()=>scrollY),2334,'deep dashboard position before opening');
      await row.locator('.schedule-menu-trigger').click();
      await card.locator(`[data-schedule-${action}]`).click();await frames(page);
      const overlay=card.locator('.schedule-overlay'),panel=card.locator('.schedule-dialog');await panel.waitFor();
      const viewport={left:0,top:0,right:1000,bottom:844};
      await contains(overlay,viewport,'deep dialog viewport');await contains(panel.locator(':scope>header'),viewport,'deep dialog header');
      const confirm=panel.locator('[data-schedule-action="confirm"]');
      await confirm.evaluate(node=>node.scrollIntoView({block:'nearest'}));await frames(page);
      await contains(confirm,viewport,'deep dialog action remains reachable');
      await page.keyboard.press('Escape');await panel.waitFor({state:'detached'});await frames(page);
      near(await page.evaluate(()=>scrollY),2334,'closing the dialog restores its original dashboard position');
    }
  });
  console.log(`Schedule scrolling: ${passed} offline browser cases passed.`);
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
