// Offline layout transitions and minimum usable schedule viewport regressions.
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
  const fresh=async({width=510,height=null,count=15}={})=>{
    const page=await browser.newPage({viewport:{width:1100,height:1200},reducedMotion:'reduce'}),errors=[];
    page.setDefaultTimeout(15000);page.on('pageerror',error=>errors.push(error.stack));
    await page.addInitScript(()=>{
      customElements.define('ha-card',class extends HTMLElement {
        constructor(){super();this.attachShadow({mode:'open'});}
        connectedCallback(){queueMicrotask(()=>{if(this.isConnected)this.shadowRoot.innerHTML='<slot></slot>';});}
      });
    });
    await page.goto(address);
    const card=page.locator('#card');await card.locator('.room').first().waitFor();
    await page.evaluate(async({width,height,count})=>{
      const {roomLayoutFixture}=await import('/tests/room-layout-fixture.mjs');
      const {spotSchedulesFixture}=await import('/tests/spot-schedules-fixture.mjs');
      window.layoutFixture=roomLayoutFixture();const f=layoutFixture,schedules=spotSchedulesFixture();
      f.sensor=schedules.sensor;f.registry.push(schedules.registry.find(row=>row.entity_id===f.sensor));
      f.hass.states[f.sensor]=structuredClone(schedules.hass.states[f.sensor]);
      f.hass.states[f.entity].attributes.map_id='123';
      Object.assign(f.hass.services.dyson_spot_scrub,{set_schedule:{},delete_schedule:{}});
      f.hass.entities=Object.fromEntries(f.registry.map(row=>[row.entity_id,row]));
      const state=f.hass.states[f.sensor],attributes=state.attributes,base=attributes.schedules[0];
      attributes.schedules=Array.from({length:count},(_,index)=>({...structuredClone(base),
        schedule_id:201+index,time:`${String(6+index).padStart(2,'0')}:00`}));
      attributes.known=count;attributes.on=count;attributes.unknown=0;state.state=String(count);
      document.querySelector('.preview-stage').style.cssText=`width:${width}px;transition:none${height===null?'':`;height:${height}px`}`;
      demo.card.setConfig({...f.config,theme:'modern',language:'en',show_camera:false,integration:'dyson_spot_scrub',
        ...(height===null?{}:{grid_options:{columns:12,rows:11}})});
      demo.card.hass={...f.hass};await demo.card.loadRegistry();
    },{width,height,count});await frames(page);
    return {page,card,errors};
  };
  let passed=0;
  const run=async(title,options,test)=>{
    if(process.env.LAYOUT_CASE&&!title.includes(process.env.LAYOUT_CASE))return;
    const context=await fresh(options);
    try {await test(context);assert.deepEqual(context.errors,[],`${title}: no browser errors`);passed++;}
    finally {await context.page.close();}
  };

  for(const height of [600,250])await run(`Wide automatic to manual ${height}px preserves its scroll owner`,{},async({page,card})=>{
    const original=await card.evaluate(card=>{
      const rooms=card.shadowRoot.querySelector('.planner-rooms'),list=rooms.querySelector('.room-list');
      list.scrollTop=173;window.previousRoomNode=rooms;window.previousRoomHtml=card._html;
      return list.scrollTop;
    });
    near(original,173,'the automatic room list begins at a real nonzero offset');await frames(page);
    const focused=card.locator('input[data-room]').nth(5);
    await focused.evaluate(control=>control.focus({preventScroll:true}));
    await page.evaluate(height=>{
      document.querySelector('.preview-stage').style.height=`${height}px`;
      demo.card.setConfig({...demo.card.config,grid_options:{columns:12,rows:11}});
    },height);await frames(page);
    const manual=await card.evaluate(card=>({top:card.manualHeightScroller().scrollTop,
      sameRooms:card.shadowRoot.querySelector('.planner-rooms')===previousRoomNode,sameHtml:card._html===previousRoomHtml,
      fallback:card.shadowRoot.querySelector('ha-card').classList.contains('manual-height-overflow')}));
    assert.equal(manual.sameRooms,true,'height-only changes retain the existing room layout');
    assert.equal(manual.sameHtml,true,'the transition must also work when paint is a no-op');
    assert.equal(manual.fallback,height===250,'both the main workspace and outer fallback take ownership');
    near(manual.top,original,'the new physical scroll owner inherits the automatic list position');
    assert.equal(await focused.evaluate(control=>control.getRootNode().activeElement===control),true,'wrapping the existing room layout retains keyboard focus');
    await card.evaluate(card=>{card.manualHeightScroller().scrollTop=111;});await frames(page);
    await page.evaluate(()=>{
      document.querySelector('.preview-stage').style.removeProperty('height');
      const config={...demo.card.config};delete config.grid_options;demo.card.setConfig(config);
    });await frames(page);
    near(await card.locator('.room-list').evaluate(list=>list.scrollTop),111,'returning to automatic height transfers the latest manual offset');
    assert.equal(await focused.evaluate(control=>control.getRootNode().activeElement===control),true,'unwrapping the manual workspace retains keyboard focus');
    await page.evaluate(height=>{
      document.querySelector('.preview-stage').style.height=`${height}px`;
      demo.card.setConfig({...demo.card.config,grid_options:{columns:12,rows:11}});
    },height);await frames(page);
    await card.evaluate(card=>{card.manualHeightScroller().scrollTop=0;});await frames(page);
    await page.evaluate(()=>{
      document.querySelector('.preview-stage').style.removeProperty('height');
      const config={...demo.card.config};delete config.grid_options;demo.card.setConfig(config);
    });await frames(page);
    near(await card.locator('.room-list').evaluate(list=>list.scrollTop),0,'an intentional return to the top replaces the earlier saved offset');
  });

  await run('Fresh Mobile manual to automatic needs no saved scroll',{width:355,height:600},async({page,card})=>{
    await page.evaluate(()=>{
      const previous=demo.card,fresh=document.createElement('dyson-cleaning-planner-card');fresh.id='card';
      fresh.setConfig({...previous.config});fresh._hass=previous.hass;fresh.registry=previous.registry;fresh.devices=previous.devices;
      previous.replaceWith(fresh);demo.card=fresh;
    });await frames(page);
    assert.equal(await card.evaluate(card=>card._roomPlannerScroll??null),null,'a new untouched Mobile card has no saved room scroll');
    await page.evaluate(()=>{
      document.querySelector('.preview-stage').style.removeProperty('height');
      const config={...demo.card.config};delete config.grid_options;demo.card.setConfig(config);
    });await frames(page);
    assert.equal(await card.locator('.room').count(),10,'all rooms remain present without prior interaction');
    assert.equal(await card.locator('.manual-main').count(),0,'automatic Mobile removes its manual workspace');
    assert.equal(await card.locator('ha-card').evaluate(frame=>frame.classList.contains('manual-height')),false);
    assert.equal(await card.evaluate(card=>card.manualHeightScroller()),null,'there is no stale manual scroll owner');
    assert.equal(await card.evaluate(card=>card.captureRoomPlannerScroll()),null,'automatic Mobile has no internal room scroll state to restore');
  });

  for(const height of [null,600])for(const direction of ['narrow to wide','wide to narrow']) {
    const wideFirst=direction==='wide to narrow';
    await run(`${height===null?'Automatic':'Manual'} focus survives ${direction} at 480px`,{width:wideFirst?482:481,height},async({page,card})=>{
      const target=card.locator('input[data-room]').nth(7);
      await target.evaluate(node=>node.scrollIntoView({block:'center',inline:'nearest'}));await target.focus();await frames(page);
      assert.equal(await target.evaluate(node=>node.getRootNode().activeElement===node),true);
      const before=await card.evaluate(card=>({html:card._html,wide:card.shadowRoot.querySelector('.planner-rooms').classList.contains('wide-room-layout'),width:card.planningCardWidth()}));
      assert.equal(before.wide,wideFirst,'the initial side of the actual container breakpoint is exercised');
      await page.evaluate(width=>{document.querySelector('.preview-stage').style.width=`${width}px`;},wideFirst?481:482);await frames(page);
      const after=await card.evaluate(card=>({html:card._html,wide:card.shadowRoot.querySelector('.planner-rooms').classList.contains('wide-room-layout'),width:card.planningCardWidth()}));
      assert.equal(after.wide,!wideFirst,'the width-only observer reassembles the room layout');
      assert.equal(before.html,after.html,'there is no paint-based focus restoration during this width-only transition');
      assert.equal(await target.evaluate(node=>node.getRootNode().activeElement===node),true,'reparenting retains focus on the same logical room checkbox');
      for(const checked of [true,false]) {
        await page.keyboard.press('Space');await frames(page);
        assert.equal(await target.isChecked(),checked,'the focused control still accepts consecutive keyboard actions');
        assert.equal(await target.evaluate(node=>node.getRootNode().activeElement===node),true,'keyboard rerenders retain the breakpoint-restored focus');
      }
    });
  }

  for(const space of ['zero','one pixel','half row','just below one row','just above one row']) {
    await run(`Matched schedules with ${space} available`,{},async({page,card})=>{
      await card.locator('[data-action="schedules"]').click();await frames(page);
      const initial=await card.evaluate((card,space)=>{
        const root=card.shadowRoot,frame=root.querySelector('ha-card'),list=root.querySelector('.schedule-list');
        const row=list.querySelector('.schedule-row').getBoundingClientRect().height;
        const remaining={'zero':0,'one pixel':1,'half row':row/2,'just below one row':row-2,'just above one row':row+2}[space];
        const diagnostic=document.createElement('p');diagnostic.className='schedule-note';diagnostic.id='boundary-diagnostic';
        diagnostic.textContent='A diagnostic that must remain reachable.';
        diagnostic.style.cssText=`height:${list.clientHeight-remaining}px;min-height:${list.clientHeight-remaining}px;margin:0;padding:0;border:0;flex:none`;
        const height=frame.getBoundingClientRect().height;
        root.querySelector('.schedules').prepend(diagnostic);card.updateScheduleListLayout();
        return {height,row,remaining};
      },space);await frames(page);
      const state=await card.evaluate(card=>{
        const root=card.shadowRoot,frame=root.querySelector('ha-card'),section=root.querySelector('.schedules'),list=root.querySelector('.schedule-list');
        const scrollers=[section,list,root.querySelector('.planner-content')].filter(node=>/^(auto|scroll)$/.test(getComputedStyle(node).overflowY)&&node.scrollHeight>node.clientHeight+1);
        return {height:frame.getBoundingClientRect().height,fallback:frame.classList.contains('planning-height-overflow'),
          scrollers:scrollers.map(node=>node===section?'section':node===list?'list':'card')};
      });
      const fallback=initial.remaining<initial.row;
      assert.equal(state.fallback,fallback,'less than one complete natural row uses the section fallback');
      assert.deepEqual(state.scrollers,[fallback?'section':'list'],'exactly one usable base-content scrollport is active');
      near(state.height,initial.height,'diagnostics do not change the outer reference height');
      await card.evaluate(card=>{for(let repeat=0;repeat<3;repeat++)card.updateScheduleListLayout();});await frames(page);
      assert.equal(await card.locator('ha-card').evaluate(frame=>frame.classList.contains('planning-height-overflow')),fallback,'repeated layout refreshes keep the same scroll owner');
      const last=await card.evaluate(card=>{
        const root=card.shadowRoot,section=root.querySelector('.schedules'),list=root.querySelector('.schedule-list');
        const scroller=root.querySelector('ha-card').classList.contains('planning-height-overflow')?section:list;
        scroller.scrollTop=scroller.scrollHeight;
        const row=list.lastElementChild.getBoundingClientRect(),viewport=scroller.getBoundingClientRect();
        return {top:row.top,bottom:row.bottom,viewportTop:viewport.top,viewportBottom:viewport.bottom};
      });
      assert.ok(last.top>=last.viewportTop-1&&last.bottom<=last.viewportBottom+1,'the final schedule is fully reachable without a nested scroll area');
    });
  }

  await run('Empty matched schedules require no row reservation',{count:0},async({page,card})=>{
    await card.locator('[data-action="schedules"]').click();await frames(page);
    assert.equal(await card.locator('.schedule-row').count(),0);
    assert.equal(await card.locator('ha-card').evaluate(frame=>frame.classList.contains('planning-height-overflow')),false,'an empty list does not invent a minimum row');
  });
  console.log(`CodeRabbit layout: ${passed} offline browser cases passed.`);
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
