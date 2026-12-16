import {createRequire} from 'node:module';
import {mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {previewServer} from '../scripts/preview.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const server=previewServer();
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try {
  browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
  const page=await browser.newPage({viewport:{width:1100,height:1200}});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.addInitScript(()=>{
    customElements.define('ha-card',class extends HTMLElement {
      constructor(){super();this.attachShadow({mode:'open'});}
      connectedCallback(){queueMicrotask(()=>{if(this.isConnected)this.shadowRoot.innerHTML='<slot></slot>';});}
    });
  });
  await page.goto(`http://127.0.0.1:${server.address().port}/preview/index.html`);
  const card=page.locator('#card');await card.locator('.room').first().waitFor();
  await page.evaluate(async()=>{
    const {roomLayoutFixture}=await import('/tests/room-layout-fixture.mjs');
    window.roomFixture=roomLayoutFixture();
    const stage=document.querySelector('.preview-stage');stage.style.transition='none';
    demo.card.setConfig({...roomFixture.config,theme:'modern',language:'en'});
    demo.card.hass={...roomFixture.hass};await demo.card.loadRegistry();
  });
  const configure=(width,count,extra={})=>page.evaluate(({width,count,extra})=>{
    document.querySelector('.preview-stage').style.width=`${width}px`;
    demo.card.expanded.clear();
    demo.card.setConfig({...roomFixture.config,theme:'modern',language:'en',excluded_rooms:roomFixture.ids.slice(count),...extra});
    demo.card.hass={...roomFixture.hass};
  },{width,count,extra});
  const geometry=()=>card.evaluate(card=>{
    const root=card.shadowRoot,area=root.querySelector('.planner-rooms'),list=area?.querySelector('.room-list');
    const panel=area?.querySelector('.room-panels>.fields:not([hidden])');
    const box=node=>{const r=node.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,bottom:r.bottom,right:r.right};};
    const heads=[...root.querySelectorAll('.room-head')];
    return {card:box(card),area:box(area),list:list?box(list):null,panel:panel?box(panel):null,
      rows:heads.map(box),scroll:list?.scrollTop??0,scrollHeight:list?.scrollHeight,clientHeight:list?.clientHeight,
      footer:box(root.querySelector('footer')),outerScroll:root.querySelector('.planner-content').scrollTop,
      reference:area?.querySelector('.room-height-reference')?.getBoundingClientRect().height,
      overflow:root.querySelector('.planner-content').scrollWidth>card.clientWidth+1};
  });
  const near=(a,b,message)=>assert.ok(Math.abs(a-b)<1,`${message}: ${a} / ${b}`);
  const open=index=>card.locator('[data-expand]').nth(index).click();
  const mode=value=>card.locator('.room-panels>.fields:not([hidden]) [data-setting="cleaning_mode"]').selectOption(value);
  for (const width of [482,560,760]) for (const count of [1,2,3,4,5,6,10]) {
    await configure(width,count);
    const closed=await geometry();assert.equal(closed.rows.length,count);assert.ok(closed.list,'initial closed view has its workspace');
    await open(0);const opened=await geometry();
    near(opened.card.h,closed.card.h,`${width}/${count}: opening does not resize the card`);
    near(opened.rows[0].h,closed.rows[0].h,'opening does not resize tiles');
    near(opened.panel.h,opened.area.h,'settings fill the workspace');
    near(opened.rows[0].y,opened.panel.y,'top edges align');
    assert.ok(closed.rows[0].w>opened.rows[0].w,'closed rooms use the full width');
    const visible=Math.min(5,Math.max(3,count)),height=(opened.area.h-(visible-1)*10)/visible;
    for (let i=0;i<count;i++) {
      near(opened.rows[i].h,height,'uniform calculated tile heights');
      if(i)near(opened.rows[i].y-opened.rows[i-1].bottom,10,'room gaps remain unchanged');
    }
    if(count<=2)assert.ok(opened.rows.at(-1).bottom<opened.panel.bottom-10,'unused rows leave space below');
    else near(opened.rows[Math.min(count,5)-1].bottom,opened.panel.bottom,'last visible room aligns with settings');
    assert.equal(opened.scrollHeight>opened.clientHeight+1,count>5,'only long room lists overflow');
    for (const value of ['Vacuum and Mop','Mop','Vacuum then Mop','Vacuum']) {
      await mode(value);const changed=await geometry();near(changed.card.h,closed.card.h,'mode changes keep card height');
    }
    if(count>1) {
      await open(1);near((await geometry()).card.h,closed.card.h,'switching rooms keeps card height');
    }
    if(count>5) {
      await card.locator('.room-list').evaluate(list=>{list.scrollTop=list.scrollHeight;});
      const scrolled=await geometry();assert.ok(scrolled.scroll>0);
      near(scrolled.panel.y,opened.panel.y,'settings do not scroll');near(scrolled.footer.y,opened.footer.y,'footer does not scroll');
      assert.equal(scrolled.outerScroll,0,'outer planner does not scroll');
      const top=scrolled.scroll;
      await page.evaluate(()=>{demo.card.hass={...roomFixture.hass};});
      await page.evaluate(()=>new Promise(requestAnimationFrame));
      near((await geometry()).scroll,top,`${width}/${count}: HA updates retain list scroll`);
      await open(count-1);near((await geometry()).scroll,top,'opening a scrolled room retains list position');
      await mode('Vacuum and Mop');near((await geometry()).scroll,top,'editing a scrolled room retains list position');
      const immediate=await page.evaluate(()=>{
        const list=demo.card.shadowRoot.querySelector('.room-list');list.scrollTop=0;list.scrollTop=list.scrollHeight;
        const top=list.scrollTop;demo.card.hass={...roomFixture.hass};return top;
      });
      near((await geometry()).scroll,immediate,'telemetry before the native scroll event does not restore stale state');
    }
    assert.equal((await geometry()).overflow,false,'no horizontal overflow');
  }
  // Width changes reflow the existing controls and restore the original inline DOM.
  await configure(760,10);await open(0);
  await page.evaluate(()=>document.querySelector('.preview-stage').style.width='355px');
  await page.waitForFunction(()=>!demo.card.shadowRoot.querySelector('.room-list'));
  assert.equal(await card.locator('.room.open>.fields').count(),1,'mobile settings return to their room');
  const inline=await card.locator('.room.open>.fields').boundingBox();
  await card.locator('.room.open>.fields [data-setting="cleaning_mode"]').selectOption('Vacuum and Mop');
  const full=await card.locator('.room.open>.fields').boundingBox();assert.ok(full.height>inline.height,'mobile settings retain natural mode-dependent height');
  await page.evaluate(()=>document.querySelector('.preview-stage').style.width='620px');
  await page.waitForFunction(()=>!!demo.card.shadowRoot.querySelector('.room-list'));
  assert.ok((await geometry()).panel);
  await open(0);const beforeResize=await geometry();
  await page.evaluate(()=>document.querySelector('.preview-stage').style.width='482px');
  await page.evaluate(()=>new Promise(requestAnimationFrame));
  const resized=await geometry();assert.ok(resized.reference>0);await open(0);near((await geometry()).card.h,resized.card.h,'closed reference follows resize');
  assert.ok(beforeResize.card.h>0);
  // A fixed wide HA slot uses its shared workspace, with one outer fallback.
  await configure(620,10,{grid_options:{columns:12,rows:11}});
  await page.evaluate(()=>{const stage=document.querySelector('.preview-stage');stage.style.height='400px';});
  near((await geometry()).card.h,400,'explicit HA height wins');assert.equal(await card.locator('.room-list').count(),1);
  await card.locator('.room-head').last().scrollIntoViewIfNeeded();
  assert.ok(await card.evaluate(c=>c.manualHeightScroller().scrollTop>0),'the last room is reachable in the single active scroller');
  await page.evaluate(()=>document.querySelector('.preview-stage').style.removeProperty('height'));
  await configure(760,5,{theme:'classic'});assert.equal(await card.locator('.room-list').count(),0,'Classic is unchanged');
  // Long names are measured at the narrower settings-open width, even when closed.
  await configure(482,10);
  await page.evaluate(()=>{
    const discover=demo.card.getModel.bind(demo.card);
    demo.card.getModel=()=>{const model=discover();return {...model,rooms:model.rooms.map(room=>({...room,name:`${room.name} with a longer room name over several lines`}))};};
    demo.card.update();
  });
  const longClosed=await geometry();await open(0);const longOpen=await geometry();
  near(longClosed.card.h,longOpen.card.h,'long names reserve space before opening');
  assert.ok(await card.locator('.room-list .room-head').evaluateAll(heads=>heads.every(head=>head.scrollHeight<=head.clientHeight+1)),'long room names fit their tiles');
  assert.equal(await card.locator('.room-height-reference [id],.room-height-reference [for],.room-height-reference [data-setting],.room-tile-reference [data-room]').count(),0,'references have no duplicate identities or action bindings');
  await page.evaluate(()=>{delete demo.card.getModel;});
  for (const language of ['de','nl','fr','cs']) {
    await configure(482,5,{language});const initial=await geometry();await open(0);
    for (const value of ['Vacuum and Mop','Mop','Vacuum then Mop','Vacuum']) {
      await mode(value);near((await geometry()).card.h,initial.card.h,`${language}: translated summaries do not resize the workspace`);
    }
  }
  // Both Dyson adapters use their real controls; the basic HA adapter has no reference.
  await page.evaluate(async()=>{
    const {hassDysonFixture}=await import('/tests/hass-dyson-fixture.mjs');window.otherFixture=hassDysonFixture();
    demo.card.setConfig({...otherFixture.config,theme:'modern',language:'en'});demo.card.hass={...otherFixture.hass};await demo.card.loadRegistry();
  });
  const hassClosed=await geometry();await open(0);near((await geometry()).card.h,hassClosed.card.h,'hass-dyson has a stable closed reference');
  await page.evaluate(async()=>{
    const {haRoomsFixture}=await import('/tests/ha-rooms-fixture.mjs');const f=haRoomsFixture();
    demo.card.setConfig({...f.config,theme:'modern'});demo.card.hass={...f.hass};await demo.card.loadRegistry();
  });
  assert.equal(await card.locator('.room-list').count(),0,'adapter without room settings retains its natural layout');
  // An external saved-map change rebuilds the reference from the new room catalogue.
  await page.evaluate(async()=>{
    const {mapSelectionFixture}=await import('/tests/map-selection-fixture.mjs');window.mapFixture=mapSelectionFixture();
    document.querySelector('.preview-stage').style.width='620px';
    demo.card.setConfig({...mapFixture.config,theme:'modern',language:'en'});demo.card.hass={...mapFixture.hass};await demo.card.loadRegistry();
  });
  assert.equal((await geometry()).rows.length,5);
  await page.evaluate(()=>{mapFixture.applyMap(mapFixture.maps[1].map_id);demo.card.hass={...mapFixture.hass};});
  const mapClosed=await geometry();assert.equal(mapClosed.rows.length,1);await open(0);near((await geometry()).card.h,mapClosed.card.h,'new map has its reference before opening');
  // Discovered settings can arrive after the initial closed planner.
  await page.evaluate(()=>{demo.card.registry=[];demo.card.lastRooms=[];demo.card.update();});
  assert.equal(await card.locator('.room-list').count(),0);
  await page.evaluate(async()=>{await demo.card.loadRegistry();});
  const late=await geometry();assert.ok(late.reference>0);await open(0);near((await geometry()).card.h,late.card.h,'late settings establish the closed reference');
  await page.evaluate(()=>{demo.card.hass={...roomFixture.hass};});
  // Save review images only under the ignored artifact directory.
  await mkdir('artifacts/room-layout',{recursive:true});
  for (const count of [1,3,5,10]) {
    await configure(620,count);await open(0);
    await card.screenshot({path:`artifacts/room-layout/wide-${count}.png`});
  }
  assert.deepEqual(errors,[]);
  assert.equal(await page.evaluate(()=>roomFixture.calls.length),0,'layout checks dispatch no integration actions');
  console.log('Wide room layout passed: 1/2/3/4/5/6/10 rooms, closed/open/modes, widths, list-only scrolling, scroll retention, inline restoration, Classic and fixed HA height.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
