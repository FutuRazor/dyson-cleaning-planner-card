// Offline start-lifecycle regressions. All HA reads and robot actions use local fixtures.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {previewServer} from '../scripts/preview.mjs';

const {chromium}=createRequire(import.meta.url)('playwright');
const server=previewServer();
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const address=`http://127.0.0.1:${server.address().port}/preview/index.html`;
let browser;
try {
  browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
  const zoneReady=page=>page.waitForFunction(()=>{
    const zone=demo.card.zonePlanner();
    return zone?.objectUrl&&!zone.controller&&zone.exportReady();
  });
  const mapReady=page=>page.waitForFunction(()=>{
    const map=demo.card.shadowRoot.querySelector('dyson-planner-map');
    return map?.objectUrl&&!map.abortController;
  });
  const frames=page=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  const fresh=async()=>{
    const page=await browser.newPage({viewport:{width:1250,height:1000},reducedMotion:'reduce'}),errors=[];
    page.setDefaultTimeout(15000);page.on('pageerror',error=>errors.push(error.stack));
    await page.addInitScript(()=>{
      customElements.define('ha-card',class extends HTMLElement {
        constructor(){super();this.attachShadow({mode:'open'});}
        connectedCallback(){queueMicrotask(()=>{if(this.isConnected)this.shadowRoot.innerHTML='<slot></slot>';});}
      });
    });
    await page.goto(address);
    const card=page.locator('#card');await card.locator('.room').first().waitFor();
    await page.evaluate(()=>{
      document.querySelector('.preview-stage').style.cssText='width:510px;transition:none';
      demo.card.setConfig({...demo.card.config,theme:'modern',language:'en'});
    });
    await card.locator('[data-action="zones"]').click();await zoneReady(page);
    const zone=card.locator('dyson-planner-zone#planning-panel-zones');
    await zone.locator('.zone-fullscreen-open').click();
    await page.waitForFunction(()=>demo.card._zoneFullscreen?.mode==='zone');
    return {page,card,zone,errors};
  };
  const run=async(title,test)=>{
    const context=await fresh();
    try {await test(context);assert.deepEqual(context.errors,[],`${title}: no browser errors`);}
    finally {await context.page.close();}
  };
  const createSavedZone=async({page,zone,card})=>{
    await page.evaluate(async()=>{
      const {haZoneScript}=await import('/src/ha-zone-scripts.js');
      const id='dyson_planner_zone_'+'a'.repeat(32),zone=demo.card.zonePlanner();
      const raw=haZoneScript(id,{...zone.scheduleZonePlan(),vacuum:demo.entity,name:'Start lifecycle regression'});
      await demo.hass.callApi('POST',`config/script/config/${id}`,raw);
      await demo.card.refreshSavedZones(true);
      window.lifecycleScriptId=id;
    });
    await zone.locator('[data-do="saved-zones"]').click();
    await card.locator('[data-saved-zone-start]').waitFor();
    await page.waitForFunction(()=>!demo.card._savedRead&&demo.card.savedZoneById(lifecycleScriptId)?.canStart);
    await page.evaluate(()=>{
      const api=demo.hass.callApi,card=demo.card,start=card.startSavedZone.bind(card);
      let gated=false;
      const wrapper=async(method,path,...args)=>{
        if(!gated&&method==='GET'&&path===`config/script/config/${lifecycleScriptId}`) {
          gated=true;
          await new Promise(resolve=>{window.releaseLifecycleRead=resolve;});
        }
        return api(method,path,...args);
      };
      demo.hass.callApi=wrapper;card._hass.callApi=wrapper;
      card.startSavedZone=id=>{window.lifecycleSavedStart=start(id);return lifecycleSavedStart;};
    });
    await card.locator('[data-saved-zone-start]').click();
    await page.waitForFunction(()=>typeof releaseLifecycleRead==='function');
    assert.ok(await page.evaluate(()=>!!demo.card._zoneFullscreen.start),'saved-zone read has an armed attempt');
  };
  const acceptWithoutCleaning=async({page,zone})=>{
    await page.evaluate(()=>{
      const call=demo.hass.callService;
      const wrapper=async(domain,service,...args)=>{
        if(service==='clean_zone')return;
        return call(domain,service,...args);
      };
      demo.hass.callService=wrapper;demo.card._hass.callService=wrapper;
    });
    await zone.locator('[data-do="start"]').click();
    await page.waitForFunction(()=>demo.card._zoneFullscreen?.start?.accepted);
  };

  for(const invalidation of ['disconnect','map']) await run(`stale saved-zone preflight: ${invalidation}`,async context=>{
    const {page,zone,card}=context;
    await createSavedZone(context);
    await page.evaluate(invalidation=>{
      if(invalidation==='disconnect') {demo.hass.connected=false;demo.card.hass={...demo.hass};}
      else demo.setMap(demo.maps[1].map_id);
    },invalidation);
    await page.evaluate(async()=>{releaseLifecycleRead();await lifecycleSavedStart;});
    if(invalidation==='disconnect') await page.evaluate(()=>{demo.hass.connected=true;demo.card.hass={...demo.hass};});
    await zoneReady(page);
    const state=await page.evaluate(()=>({
      attempt:!!demo.card._zoneFullscreen?.start,pending:!!demo.card.zonePlanner()?.fullscreenPending,
      calls:demo.calls.filter(call=>call.domain==='script'&&call.service==='turn_on').length,
      starting:demo.card.savedZoneStarting,
    }));
    assert.deepEqual(state,{attempt:false,pending:false,calls:0,starting:null},'unaccepted read is retired without a script action');
    if(await card.locator('.saved-zones-overlay').isVisible()) await card.locator('[data-saved-zone-close]').click();
    assert.equal(await zone.locator('[data-do="start"]').isDisabled(),false,'the recovered editor can start again');
    await zone.locator('.area').focus();
    const before=await zone.evaluate(zone=>[...zone.rect]);
    await page.keyboard.press('ArrowRight');
    assert.notDeepEqual(await zone.evaluate(zone=>[...zone.rect]),before,'the recovered selection is editable');
  });

  await run('stale saved-zone completion cannot retire a newer attempt',async context=>{
    const {page,zone,card}=context;
    await createSavedZone(context);
    await card.evaluate(card=>{window.lifecycleParent=card.parentNode;card.remove();lifecycleParent.append(card);});
    await zoneReady(page);
    await zone.locator('.zone-fullscreen-open').click();
    await page.evaluate(()=>{
      const call=demo.hass.callService;
      const wrapper=async(domain,service,...args)=>{
        if(service==='clean_zone') {await new Promise(resolve=>{window.finishNewLifecycleStart=resolve;});return;}
        return call(domain,service,...args);
      };
      demo.hass.callService=wrapper;demo.card._hass.callService=wrapper;
    });
    await zone.locator('[data-do="start"]').click();
    await page.waitForFunction(()=>typeof finishNewLifecycleStart==='function');
    await page.evaluate(()=>{window.newLifecycleAttempt=demo.card._zoneFullscreen.start;});
    await page.evaluate(async()=>{releaseLifecycleRead();await lifecycleSavedStart;});
    assert.ok(await page.evaluate(()=>demo.card._zoneFullscreen.start===newLifecycleAttempt),'old read completion leaves the newer attempt intact');
    assert.ok(await zone.evaluate(zone=>zone.fullscreenPending),'newer attempt keeps its interaction lock');
    assert.equal(await page.evaluate(()=>demo.calls.filter(call=>call.domain==='script').length),0,'stale read sent no script action');
    await page.evaluate(()=>finishNewLifecycleStart());
    await page.waitForFunction(()=>demo.card._zoneFullscreen.start?.accepted);
  });

  await run('definite map change invalidates accepted fullscreen permission',async context=>{
    const {page}=context;
    await acceptWithoutCleaning(context);
    assert.ok(await page.evaluate(()=>!!demo.card.requestedPlan?.zone),'accepted start has its local plan information');
    await page.evaluate(()=>demo.setMap(demo.maps[1].map_id));await frames(page);
    assert.equal(await page.evaluate(()=>!!demo.card._zoneFullscreen?.start),false,'a different known map retires the attempt');
    assert.equal(await page.evaluate(()=>!!demo.card.requestedPlan?.zone),false,'the old map dimensions are retired');
    await page.evaluate(()=>demo.setScenario('vacuuming'));await mapReady(page);
    assert.equal(await page.evaluate(()=>!!demo.card._zoneFullscreen),false,'another map follows the normal external-start path');
    assert.equal(await page.locator('#card .requested li').count(),0,'another map does not show the old zone dimensions');
  });

  await run('temporary unknown map does not invalidate the accepted attempt',async context=>{
    const {page}=context;
    await acceptWithoutCleaning(context);
    await page.evaluate(()=>{
      window.knownLifecycleMap=demo.hass.states[demo.entity].attributes.map_id;
      window.pendingLifecycleAttempt=demo.card._zoneFullscreen.start;
      demo.hass.connected=false;delete demo.hass.states[demo.entity].attributes.map_id;
      demo.card.hass={...demo.hass};
    });await frames(page);
    assert.ok(await page.evaluate(()=>demo.card._zoneFullscreen.start===pendingLifecycleAttempt),'missing map telemetry is inconclusive');
    await page.evaluate(()=>{
      demo.hass.states[demo.entity].attributes.map_id=knownLifecycleMap;
      demo.hass.connected=true;demo.setScenario('vacuuming');
    });await mapReady(page);
    assert.equal(await page.evaluate(()=>demo.card._zoneFullscreen?.mode),'session','matching-map confirmation still enters Live fullscreen');
  });

  await run('timeout retires only its owned plan and warning',async context=>{
    const {page,zone,card}=context;
    const target=await zone.evaluate(zone=>zone.scheduleZonePlan().rectangle);
    await page.clock.install();await acceptWithoutCleaning(context);
    await page.clock.fastForward(31000);await frames(page);
    assert.equal(await page.evaluate(()=>!!demo.card._zoneFullscreen?.start),false);
    assert.deepEqual(await zone.evaluate(zone=>zone.scheduleZonePlan().rectangle),target,'timeout preserves the editable target');
    assert.equal(await page.evaluate(()=>!!demo.card.requestedPlan?.zone),false,'unconfirmed dimensions are not attributed to a future job');
    assert.match(await zone.locator('.fullscreen-message').innerText(),/not reported|not confirmed/,'timeout remains visible in the editor');
    await page.evaluate(()=>demo.setScenario('vacuuming'));await mapReady(page);
    assert.equal(await page.evaluate(()=>!!demo.card._zoneFullscreen),false,'later external cleaning does not reopen fullscreen');
    assert.equal(await card.locator('.requested li').count(),0,'later external cleaning has no expired zone chip');
    assert.doesNotMatch(await card.locator('.header-notice-copy').innerText(),/not reported|not confirmed/,'the expired warning is retired for new cleaning');
  });

  await run('new cleaning preserves unrelated feedback after an expired attempt',async context=>{
    const {page}=context;
    await page.clock.install();await acceptWithoutCleaning(context);
    await page.clock.fastForward(31000);await frames(page);
    await page.evaluate(()=>{demo.card.message='Unrelated user-visible operation error';demo.card.error=true;demo.setScenario('vacuuming');});
    await mapReady(page);
    assert.equal(await page.evaluate(()=>demo.card.message),'Unrelated user-visible operation error','retiring an old timeout does not erase another error');
  });
  console.log('Fullscreen start lifecycle passed: invalid saved-zone preflight cleanup, attempt ownership, known/unknown map changes, timeout draft/metadata and warning isolation.');
} finally {
  await browser?.close();
  await new Promise(resolve=>server.close(resolve));
}
