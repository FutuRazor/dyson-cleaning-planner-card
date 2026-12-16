// Offline keyboard focus and physical-scroller ownership regressions.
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
  const fresh=async(width,height)=>{
    const page=await browser.newPage({viewport:{width:1100,height:1200},hasTouch:true,reducedMotion:'reduce'}),errors=[];
    page.setDefaultTimeout(15000);page.on('pageerror',error=>errors.push(error.stack));
    await page.addInitScript(()=>{
      customElements.define('ha-card',class extends HTMLElement {
        constructor(){super();this.attachShadow({mode:'open'});}
        connectedCallback(){queueMicrotask(()=>{if(this.isConnected)this.shadowRoot.innerHTML='<slot></slot>';});}
      });
    });
    await page.goto(address);
    const card=page.locator('#card');await card.locator('.room').first().waitFor();
    await page.evaluate(async({width,height})=>{
      const {roomLayoutFixture}=await import('/tests/room-layout-fixture.mjs');window.roomInputFixture=roomLayoutFixture();
      const stage=document.querySelector('.preview-stage');
      stage.style.cssText=`width:${width}px;transition:none${height===null?'':`;height:${height}px`}`;
      demo.card.setConfig({...roomInputFixture.config,theme:'modern',language:'en',
        ...(height===null?{}:{grid_options:{columns:12,rows:11}})});
      demo.card.hass={...roomInputFixture.hass};await demo.card.loadRegistry();
    },{width,height});await frames(page);
    return {page,card,errors};
  };
  let passed=0;
  const run=async(title,width,height,test)=>{
    if(process.env.ROOM_INPUT_CASE&&!title.includes(process.env.ROOM_INPUT_CASE))return;
    const context=await fresh(width,height);
    try {await test(context);assert.deepEqual(context.errors,[],`${title}: no browser errors`);passed++;}
    finally {await context.page.close();}
  };

  for(const [name,width,height]of [
    ['Wide automatic',510,null],['Wide manual',510,600],['Mobile manual',355,600],['Mobile automatic control',355,null],
  ])await run(`${name} retains keyboard focus`,width,height,async({page,card})=>{
    const target=card.locator('input[data-room]').nth(7);
    await target.evaluate(node=>node.scrollIntoView({block:'center',inline:'nearest'}));
    await target.focus();await frames(page);
    const state=()=>target.evaluate(node=>{
      const card=node.getRootNode().host;
      const scroller=card.manualHeightScroller()??card.shadowRoot.querySelector('.room-list')??document.scrollingElement;
      return {checked:node.checked,focused:node.getRootNode().activeElement===node,
        selected:card.selected.includes(node.dataset.room),top:scroller.scrollTop};
    });
    const before=await state();
    assert.equal(before.focused,true,'the actual eighth checkbox has keyboard focus before the gesture');
    assert.equal(before.checked,false);assert.equal(before.selected,false);
    if(height!==null)assert.ok(before.top>0,'the manual keyboard target is below the initial visible workspace');
    for(const checked of [true,false]) {
      await page.keyboard.press('Space');await frames(page);
      const current=await state();
      assert.equal(current.checked,checked,'each real Space press toggles the checkbox');
      assert.equal(current.selected,checked,'the room selection follows the keyboard toggle');
      assert.equal(current.focused,true,'the replacement checkbox keeps keyboard focus after layout work');
      if(height!==null||width>=480)near(current.top,before.top,'keyboard selection preserves the scrolled room position');
    }
    assert.equal(await page.evaluate(()=>roomInputFixture.calls.length),0,'keyboard selection sends no robot commands');
  });

  for(const [name,width]of [['Wide',510],['Mobile',355]])await run(`${name} has one active scroll handler`,width,600,async({page,card})=>{
    await card.locator('[data-expand]').first().evaluate(node=>node.click());await frames(page);
    for(const height of [600,250,600,250,600]) {
      await page.evaluate(height=>{document.querySelector('.preview-stage').style.height=`${height}px`;},height);await frames(page);
      const counts=await card.evaluate(card=>{
        const root=card.shadowRoot,active=card.manualHeightScroller();
        const candidates=[...new Set([root.querySelector('.manual-main'),root.querySelector('.planner-content'),root.querySelector('.room-list')].filter(Boolean))];
        const position=card.positionModernPointer;let count=0;
        card.positionModernPointer=function(...arguments_){count++;return position.apply(this,arguments_);};
        try {
          active.dispatchEvent(new Event('scroll',{bubbles:false}));
          const result={active:count,fallback:root.querySelector('ha-card').classList.contains('manual-height-overflow'),inactive:[]};
          for(const node of candidates.filter(node=>node!==active)) {
            count=0;node.dispatchEvent(new Event('scroll',{bubbles:false}));
            result.inactive.push({node:node.className,count});
          }
          return result;
        } finally {card.positionModernPointer=position;}
      });
      assert.equal(counts.fallback,height===250,`${name} ${height}px exercises the intended scroll owner`);
      assert.equal(counts.active,1,`${name} ${height}px: one non-bubbling scroll causes one pointer update`);
      for(const inactive of counts.inactive)assert.equal(inactive.count,0,`${name} ${height}px: inactive ${inactive.node} does not update the pointer`);
    }
  });
  console.log(`Room input: ${passed} offline browser cases passed.`);
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
