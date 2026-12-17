// Offline actual-scrollport regressions. HA diagnostics come from real config reads.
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
  const fresh=async({width=510,height=null,issues=8}={})=>{
    const page=await browser.newPage({viewport:{width:1250,height:1200},hasTouch:true,reducedMotion:'reduce'}),errors=[];
    page.setDefaultTimeout(15000);page.on('pageerror',error=>errors.push(error.stack));
    await page.addInitScript(()=>{
      customElements.define('ha-card',class extends HTMLElement {
        constructor(){super();this.attachShadow({mode:'open'});}
        connectedCallback(){queueMicrotask(()=>{if(this.isConnected)this.shadowRoot.innerHTML='<slot></slot>';});}
      });
    });
    await page.goto(address);
    const card=page.locator('#card');await card.locator('.room').first().waitFor();
    await page.evaluate(async({width,height,issues})=>{
      const base=structuredClone(demo.orders[0]);
      demo.orders=Array.from({length:15},(_,index)=>({...structuredClone(base),schedule_id:300+index,time:`${String(6+index).padStart(2,'0')}:00`}));
      demo.updateSchedules();
      document.querySelector('.preview-stage').style.cssText=`width:${width}px;transition:none${height===null?'':`;height:${height}px`}`;
      demo.card.setConfig({...demo.card.config,theme:'modern',language:'en',show_camera:false,
        ...(height===null?{}:{grid_options:{columns:12,rows:11}})});
      demo.card.hass={...demo.hass};await demo.card.loadRegistry();
      window.ownerIssueIds=[];
      window.setOwnerIssues=async count=>{
        for(const id of ownerIssueIds) {demo.automations.delete(id);delete demo.hass.states[`automation.${id}`];}
        ownerIssueIds=[];
        for(let index=0;index<count;index++) {
          const id='dyson_planner_zone_'+String(index+1).padStart(32,'0');
          const name=`Persistent owner diagnostic ${index+1}`;
          ownerIssueIds.push(id);
          // A genuine card-shaped automation identity with unsupported config.
          // The production reader must keep explaining it after every repaint.
          demo.automations.set(id,{id,alias:name,description:'A user-edited automation without planner metadata',actions:[]});
          demo.hass.states[`automation.${id}`]={state:'on',attributes:{id,friendly_name:name},last_updated:String(index+1)};
        }
        demo.card.hass={...demo.hass};await demo.card.refreshHaZoneSchedules(true);
      };
      window.physicalScheduleOwners=()=>{
        const root=demo.card.shadowRoot,section=root.querySelector('.schedules'),list=root.querySelector('.schedule-list');
        return [root.querySelector('.planner-content'),section,list].filter(node=>node&&node.clientHeight>0
          && /^(auto|scroll)$/.test(getComputedStyle(node).overflowY)&&node.scrollHeight>node.clientHeight+1);
      };
      window.physicalScheduleOwner=()=>physicalScheduleOwners()[0]??null;
      await setOwnerIssues(issues);
    },{width,height,issues});
    await page.waitForFunction(count=>!demo.card._haZoneRead&&demo.card._haZoneIssues?.length===count,issues);
    await card.locator('[data-action="schedules"]').click();await frames(page);
    return {page,card,errors};
  };
  const owner=page=>page.evaluate(()=>{
    const node=physicalScheduleOwner(),root=demo.card.shadowRoot;
    return {count:physicalScheduleOwners().length,kind:!node?'dashboard':node===root.querySelector('.schedule-list')?'list':node===root.querySelector('.schedules')?'section':'content',
      top:node?.scrollTop??0};
  });
  const scroll=async(page,top)=>{await page.evaluate(top=>{physicalScheduleOwner().scrollTop=top;},top);await frames(page);return (await owner(page)).top;};
  let passed=0;
  const run=async(title,options,test)=>{
    if(process.env.SCHEDULE_OWNER_CASE&&!title.includes(process.env.SCHEDULE_OWNER_CASE))return;
    const context=await fresh(options);
    try {await test(context);assert.deepEqual(context.errors,[],`${title}: no browser errors`);passed++;}
    finally {await context.page.close();}
  };
  const persistentIssues=async({card},count=8)=>{
    assert.equal(await card.locator('.ha-schedule-issues li').count(),count,'unsupported HA configurations remain rendered after paint');
  };

  await run('Wide fallback keeps its actual offset through HA updates',{},async({page,card})=>{
    assert.deepEqual(await owner(page),{count:1,kind:'section',top:0});await persistentIssues({card});
    const top=await scroll(page,173);near(top,173,'the diagnostic section starts at a real offset');
    const unchanged=await card.evaluate(card=>{const html=card._html;card.hass={...demo.hass};return html===card._html;});
    assert.equal(unchanged,true,'unchanged HA data exercises the no-paint path');await frames(page);
    near((await owner(page)).top,top,'identical telemetry preserves the active section');
    const changed=await card.evaluate(card=>{
      const html=card._html;demo.hass.states[demo.entity].attributes.friendly_name='Owner test telemetry';card.hass={...demo.hass};return html!==card._html;
    });assert.equal(changed,true,'the header update really paints new HTML');await frames(page);
    await persistentIssues({card});near((await owner(page)).top,top,'a changed-HTML paint restores the actual section rather than its inactive list');
  });

  await run('Wide fallback keeps its offset through a real schedule toggle',{},async({page,card})=>{
    const row=card.locator('[data-schedule-id="305"]');
    await row.evaluate(node=>node.scrollIntoView({block:'center',inline:'nearest'}));await frames(page);
    const top=(await owner(page)).top;assert.ok(top>173,'the toggle is exercised deep below the diagnostics');
    const checkbox=row.locator('[data-schedule-toggle]'),before=await checkbox.isChecked();
    await row.locator('.schedule-toggle-target').click();await page.waitForFunction(()=>!demo.card.scheduleSending);await frames(page);
    assert.equal(await checkbox.isChecked(),!before,'the actual fixture service confirms the toggle');
    assert.equal(await page.evaluate(()=>demo.calls.filter(call=>call.service==='set_schedule').length),1,'one toggle sends one native action');
    await persistentIssues({card});near((await owner(page)).top,top,'pending and confirmed toggle renders preserve section scroll');
  });

  await run('Wide fallback preserves menu and dialog return position',{},async({page,card})=>{
    const row=card.locator('[data-schedule-id="305"]');
    await row.evaluate(node=>node.scrollIntoView({block:'center',inline:'nearest'}));await frames(page);
    const top=(await owner(page)).top;assert.ok(top>0);
    await row.locator('.schedule-menu-trigger').click();await frames(page);
    assert.equal(await card.locator('.schedule-menu-panel').isVisible(),true);
    near((await owner(page)).top,top,'opening a menu preserves its active section');
    await card.locator('[data-schedule-edit="305"]').click();await card.locator('.schedule-dialog').waitFor();await frames(page);
    near((await owner(page)).top,top,'opening a native editor leaves base content at its return position');
    await page.keyboard.press('Escape');await card.locator('.schedule-dialog').waitFor({state:'detached'});await frames(page);
    near((await owner(page)).top,top,'closing the editor restores the same actual scroll owner');await persistentIssues({card});
  });

  await run('Wide fallback clips menus to the real section scrollport',{},async({page,card})=>{
    const row=card.locator('[data-schedule-id="300"]');
    await row.evaluate(node=>node.scrollIntoView({block:'center',inline:'nearest'}));await frames(page);
    await row.locator('.schedule-menu-trigger').click();await frames(page);
    assert.equal(await card.locator('.schedule-menu-panel').isVisible(),true,'a menu is open before its anchor leaves');
    await page.evaluate(()=>{const scroller=physicalScheduleOwner();scroller.scrollTop=scroller.scrollHeight;});await frames(page);
    assert.equal(await card.locator('.schedule-menu-panel').count(),0,'scrolling the anchor out of its section closes the menu');
  });

  await run('Diagnostics transfer list and section offsets and respect zero',{issues:0},async({page,card})=>{
    assert.equal((await owner(page)).kind,'list');await scroll(page,111);
    await page.evaluate(()=>setOwnerIssues(8));await page.waitForFunction(()=>!demo.card._haZoneRead&&demo.card._haZoneIssues?.length===8);await frames(page);
    assert.deepEqual(await owner(page),{count:1,kind:'section',top:111},'adding persistent diagnostics transfers the actual list offset');
    await page.evaluate(()=>setOwnerIssues(0));await page.waitForFunction(()=>!demo.card._haZoneRead&&demo.card._haZoneIssues?.length===0);await frames(page);
    assert.deepEqual(await owner(page),{count:1,kind:'list',top:111},'removing diagnostics transfers the actual section offset');
    await page.evaluate(()=>setOwnerIssues(8));await page.waitForFunction(()=>!demo.card._haZoneRead&&demo.card._haZoneIssues?.length===8);await frames(page);
    await scroll(page,0);
    await card.evaluate(card=>{demo.hass.states[demo.entity].attributes.friendly_name='Intentional scroll to top';card.hass={...demo.hass};});await frames(page);
    near((await owner(page)).top,0,'a user-selected zero replaces the older nonzero saved offset');await persistentIssues({card});
  });

  await run('Width-only fallback handovers preserve the representable offset',{width:900},async({page,card})=>{
    assert.equal((await owner(page)).kind,'list','wide diagnostics leave room for a natural row');await scroll(page,173);
    for(const [width,kind]of [[510,'section'],[900,'list'],[510,'section']]) {
      const expected=await page.evaluate(width=>{
        const old=physicalScheduleOwner();document.querySelector('.preview-stage').style.width=`${width}px`;return old.scrollTop;
      },width);await frames(page);
      const state=await owner(page);assert.equal(state.count,1);assert.equal(state.kind,kind,'the changed width selects the expected physical owner');
      near(state.top,expected,'a layout-only ownership handover keeps the old viewport offset');
    }
    await persistentIssues({card});
  });

  await run('A newer Wide section gesture wins over deferred restoration',{},async({page,card})=>{
    await scroll(page,173);
    await card.evaluate(card=>{
      demo.hass.states[demo.entity].attributes.friendly_name='Gesture after changed HTML';card.hass={...demo.hass};
      physicalScheduleOwner().scrollTop=223;
    });await frames(page);
    near((await owner(page)).top,223,'a newer movement in the same task must survive the next frame');
  });

  for(const height of [600,120])await run(`Manual ${height}px keeps its existing physical owner`,{height},async({page,card})=>{
    assert.equal((await owner(page)).kind,height===120?'content':'section');await scroll(page,173);
    await card.evaluate(card=>{demo.hass.states[demo.entity].attributes.friendly_name='Manual owner update';card.hass={...demo.hass};});await frames(page);
    assert.deepEqual(await owner(page),{count:1,kind:height===120?'content':'section',top:173},'manual main and outer fallback remain independent of matched list behavior');
    await scroll(page,0);await card.evaluate(card=>{card.hass={...demo.hass};});await frames(page);near((await owner(page)).top,0,'manual zero remains intentional');
  });

  await run('Natural Mobile keeps dashboard and nested gesture ownership',{width:355},async({page,card})=>{
    assert.equal((await owner(page)).kind,'dashboard','natural Mobile has no internal schedule scroller');
    await page.evaluate(()=>{
      const stage=document.querySelector('.preview-stage'),wrap=document.createElement('div');wrap.id='owner-dashboard';
      wrap.style.cssText='height:500px;overflow:auto;width:355px';stage.before(wrap);wrap.append(stage);document.body.style.minHeight='9000px';
      window.scrollTo(0,123);wrap.scrollTop=500;
    });await frames(page);
    for(const changed of [false,true]) {
      await card.evaluate((card,changed)=>{
        if(changed)demo.hass.states[demo.entity].attributes.friendly_name='Mobile changed HTML gesture';
        card.hass={...demo.hass};window.scrollTo(0,173);document.querySelector('#owner-dashboard').scrollTop=550;
      },changed);await frames(page);
      assert.deepEqual(await page.evaluate(()=>({page:scrollY,nested:document.querySelector('#owner-dashboard').scrollTop})),{page:173,nested:550},'newer page and nested movement remains authoritative');
    }
    assert.equal((await owner(page)).kind,'dashboard');await persistentIssues({card});
  });
  console.log(`Schedule owners: ${passed} offline browser cases passed.`);
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
