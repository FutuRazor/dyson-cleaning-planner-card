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
  const fresh=async(adapter='dyson_spot_scrub')=>{
    const page=await browser.newPage({viewport:{width:1250,height:1000},reducedMotion:'reduce'}),errors=[];
    page.setDefaultTimeout(15000);page.on('pageerror',error=>errors.push(error.stack));
    await page.clock.install();
    await page.addInitScript(()=>{
      customElements.define('ha-card',class extends HTMLElement {
        constructor(){super();this.attachShadow({mode:'open'});}
        connectedCallback(){queueMicrotask(()=>{if(this.isConnected)this.shadowRoot.innerHTML='<slot></slot>';});}
      });
    });
    await page.goto(address);
    const card=page.locator('#card');await card.locator('.room').first().waitFor();
    if(adapter!=='dyson_spot_scrub') {
      await page.selectOption('#adapter',adapter);
      await page.waitForFunction(adapter=>demo.adapter===adapter&&demo.card.model?.rooms.length>0,adapter);
      await page.evaluate(async()=>{
        // The general hass-dyson demo only has a coverage image. Add its optional
        // Zone capability using the same verified local floor-plan PNGs.
        const maps=await fetch('/preview/maps.json').then(response=>response.json());
        demo.floor='image.lifecycle_floor_plan';
        demo.registry.push({entity_id:demo.floor,unique_id:'HD_floor_plan',platform:'hass_dyson',device_id:'hd-device'});
        demo.hass.entities=Object.fromEntries(demo.registry.map(row=>[row.entity_id,row]));
        demo.hass.services.hass_dyson.start_target_clean={};
        const update=demo.updateMapImage;
        demo.updateMapImage=()=>{
          update();const source=demo.currentMap===demo.maps[1].map_id?maps.upper:maps.ground;
          demo.hass.states[demo.floor]={state:'2026-12-17T00:00:00Z',attributes:{
            entity_picture:`/api/image_proxy/${demo.floor}`,map_calibration:{...source.calibration,map_id:demo.currentMap}}};
        };
        demo.updateMapImage();demo.card.hass={...demo.hass};await demo.card.loadRegistry();
      });
    }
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
  const run=async(title,test,adapter)=>{
    if(process.env.START_LIFECYCLE_CASE&&!title.includes(process.env.START_LIFECYCLE_CASE))return;
    const context=await fresh(adapter);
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
        if(['clean_zone','start_target_clean'].includes(service))return;
        return call(domain,service,...args);
      };
      demo.hass.callService=wrapper;demo.card._hass.callService=wrapper;
    });
    await zone.locator('[data-do="start"]').click();
    await page.waitForFunction(()=>demo.card._zoneFullscreen?.start?.accepted);
  };
  const dimensions=async(zone,widthCm=300,heightCm=200)=>{
    await zone.evaluate((zone,{widthCm,heightCm})=>{
      const pixels=zone.calibration.pixels_per_metre;
      zone.rect=[.15,.15,.15+widthCm*pixels/100/zone.width,.15+heightCm*pixels/100/zone.height];
      zone.draw();
    },{widthCm,heightCm});
  };
  const assertRequestedDimensions=async(page,message)=>{
    const zone=await page.evaluate(()=>demo.card.requestedPlan?.zone);
    assert.ok(zone,message);
    for(const [key,value] of Object.entries({widthCm:300,heightCm:200})) {
      assert.ok(Math.abs(zone[key]-value)<.01,`${message}: ${key} is ${zone[key]}`);
    }
  };
  const closeAccepted=async({page,zone,card})=>{
    await zone.locator('.zone-fullscreen-exit').click();
    await page.waitForFunction(()=>!demo.card._zoneFullscreen);await frames(page);
    assert.equal(await card.locator('.zone-fullscreen-dialog').count(),0,'closing the accepted start releases the modal');
    assert.match(await card.locator('.requested').innerText(),/300\s*×\s*200\s*cm/,'the pending job initially owns the accepted dimensions');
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
    await acceptWithoutCleaning(context);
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
    await acceptWithoutCleaning(context);
    await page.clock.fastForward(31000);await frames(page);
    await page.evaluate(()=>{demo.card.message='Unrelated user-visible operation error';demo.card.error=true;demo.setScenario('vacuuming');});
    await mapReady(page);
    assert.equal(await page.evaluate(()=>demo.card.message),'Unrelated user-visible operation error','retiring an old timeout does not erase another error');
  });

  for(const adapter of ['dyson_spot_scrub','hass_dyson']) {
    for(const state of adapter==='dyson_spot_scrub'?['idle','docked']:['returning']) {
      await run(`room start: return travel cannot confirm a new request (${adapter}/${state})`,async context=>{
        const {page,zone,card}=context;
        await zone.locator('.zone-fullscreen-exit').click();
        await card.locator('[data-action="rooms"]').click();
        await page.evaluate(()=>{
          const call=demo.hass.callService;
          const wrapper=async(domain,service,data,...args)=>{
            if(['start_rooms_with_settings','start_zone_clean'].includes(service)) {
              demo.calls.push({domain,service,data:structuredClone(data)});return;
            }
            return call(domain,service,data,...args);
          };
          demo.hass.callService=wrapper;demo.card._hass.callService=wrapper;
        });
        await card.locator('[data-room]').first().check();
        await card.locator('[data-action="start"]').click();
        await page.waitForFunction(()=>demo.card.pendingStart&&!demo.card.busy);
        assert.ok(await page.evaluate(()=>demo.card.requestedPlan?.rooms?.length>0),'the accepted room command initially owns its selection');
        await page.evaluate(state=>{
          const vacuum=demo.hass.states[demo.entity];vacuum.state=state;
          Object.assign(vacuum.attributes,{ready_to_start:false,start_block_reason:'returning_or_finishing',
            dock_state:'IDLE',raw_state:'FULL_CLEAN_FINISHED',full_clean_action:'NONE'});
          demo.card.hass={...demo.hass};
        },state);await frames(page);
        assert.deepEqual(await card.evaluate(c=>{
          const view=c.adapter.cleaningView(c._hass,c.config.entity,false,c.registry);
          return {active:view.active,live:view.live};
        }),{active:true,live:false},'return travel keeps the cleaning view without proving that this request started');
        await page.clock.fastForward(31000);await frames(page);
        assert.equal(await page.evaluate(()=>demo.card.pendingStart),false,'the unconfirmed room request expires on its original deadline');
        assert.equal(await page.evaluate(()=>demo.card.requestedPlan),null,'return travel cannot retain an unconfirmed room selection');
        assert.equal(await page.evaluate(()=>!!demo.card._cleaningEstimate),false,'an unconfirmed room request has no running estimate');
        assert.match(await card.locator('.header-notice-copy').innerText(),/not reported|not confirmed/,'return travel does not suppress the unconfirmed-start warning');
        assert.equal(await card.locator('.session-title').count(),1,'expiry does not remove the ordinary return-travel view');
      },adapter);
    }

    await run(`reopened empty fullscreen: accepted old response keeps its own deadline (${adapter})`,async context=>{
      const {page,zone,card}=context;
      await dimensions(zone);
      await page.evaluate(()=>{
        const call=demo.hass.callService;
        const wrapper=async(domain,service,data,...args)=>{
          if(['clean_zone','start_target_clean'].includes(service)) {
            demo.calls.push({domain,service,data:structuredClone(data)});
            await new Promise(resolve=>{window.finishReopenedStart=resolve;});return;
          }
          return call(domain,service,data,...args);
        };
        demo.hass.callService=wrapper;demo.card._hass.callService=wrapper;
      });
      await zone.locator('[data-do="start"]').click();
      await page.waitForFunction(()=>typeof finishReopenedStart==='function');
      await page.evaluate(()=>{window.originalReopenedAttempt=demo.card._zoneFullscreen.start;});
      await zone.locator('.zone-fullscreen-exit').click();
      await page.waitForFunction(()=>!demo.card._zoneFullscreen);
      await zone.locator('.zone-fullscreen-open').click();
      await page.waitForFunction(()=>demo.card._zoneFullscreen?.mode==='zone');
      assert.equal(await page.evaluate(()=>!!demo.card._zoneFullscreen.start),false,'reopening alone does not arm a new request');
      await page.evaluate(()=>finishReopenedStart());
      await page.waitForFunction(()=>!demo.card.zonePlanner()?.sending);await frames(page);
      await assertRequestedDimensions(page,'an accepted response retains its submitted dimensions after an empty modal was reopened');
      assert.ok(await page.evaluate(()=>demo.card._pendingFullscreenStart===originalReopenedAttempt),'the sent request retains its own confirmation deadline');
      assert.notEqual(await page.evaluate(()=>demo.card._zoneFullscreen?.mode),'session','the old response does not acquire the new modal transition');
      assert.equal(await page.evaluate(()=>demo.card._zoneFullscreen?.start===originalReopenedAttempt),false,'the reopened modal does not own the original attempt');
      await page.clock.fastForward(31000);await frames(page);
      assert.equal(await page.evaluate(()=>demo.card.pendingStart),false,'the sent request still expires after thirty seconds');
      assert.equal(await page.evaluate(()=>demo.card.requestedPlan),null,'an unconfirmed accepted response retires only its own dimensions');
      assert.equal(await page.evaluate(()=>!!demo.card._pendingFullscreenStart),false,'expiry releases its original deadline owner');
      assert.equal(await page.evaluate(()=>demo.calls.filter(call=>['clean_zone','start_target_clean'].includes(call.service)).length),1,'closing and reopening do not issue another action');
    },adapter);

    for(const recovery of ['same map','different map','inactive'])await run(`unknown map at deadline: real cleaning retains dimensions without false inactivity (${adapter}/${recovery})`,async context=>{
      const {page,zone,card}=context;
      await dimensions(zone);await acceptWithoutCleaning(context);
      await page.evaluate(()=>{
        window.uncertainKnownMapId=demo.currentMap;
        if(demo.adapter==='hass_dyson')window.uncertainMapState=structuredClone(demo.hass.states[demo.mapSensor]);
        if(demo.adapter==='hass_dyson')demo.hass.states[demo.mapSensor]={state:'unavailable',attributes:{}};
        else delete demo.hass.states[demo.entity].attributes.map_id;
        demo.setScenario('vacuuming');
      });await frames(page);
      assert.equal(await page.evaluate(()=>demo.card.fullscreenStartMapId()),null,'the current map is inconclusive');
      assert.equal(await page.evaluate(()=>demo.card._zoneFullscreen?.mode),'zone','real cleaning alone cannot confirm a known-map fullscreen transition');
      assert.equal(await page.evaluate(()=>demo.card._zoneFullscreen?.start?.confirmed),false,'unknown map identity is not positive confirmation');
      await page.clock.fastForward(31000);await frames(page);
      await assertRequestedDimensions(page,'observed cleaning does not lose its submitted dimensions solely because map identity is delayed');
      const feedback=await card.evaluate(c=>[
        c.shadowRoot.querySelector('.header-notice-copy')?.textContent,
        c.zonePlanner()?.shadowRoot.querySelector('.fullscreen-message')?.textContent,
      ].filter(Boolean).join('\n'));
      assert.doesNotMatch(feedback,/has not reported an active session|no active session/i,'an observed cleaning session must not receive the no-activity timeout warning');
      assert.notEqual(await page.evaluate(()=>demo.card._zoneFullscreen?.mode),'session','expiry must not turn missing map identity into fullscreen confirmation');
      assert.ok(await page.evaluate(()=>!!demo.card._pendingFullscreenStart),'the card retains attribution until map telemetry becomes conclusive');
      if(recovery==='inactive') {
        await page.evaluate(()=>demo.setScenario('ready'));await page.clock.fastForward(6000);await frames(page);
        assert.equal(await page.evaluate(()=>!!demo.card._pendingFullscreenStart),false,'stable inactivity releases the retained attribution owner');
        assert.equal(await page.evaluate(()=>demo.card.requestedPlan),null,'stable inactivity retires the ended request dimensions');
      } else {
        await page.evaluate(recovery=>{
          const mapId=recovery==='same map'?uncertainKnownMapId:demo.maps[1].map_id;
          if(demo.adapter==='hass_dyson') {
            demo.hass.states[demo.mapSensor]=structuredClone(uncertainMapState);
            demo.hass.states[demo.mapSensor].attributes.map_id=mapId;
          } else demo.hass.states[demo.entity].attributes.map_id=mapId;
          demo.card.hass={...demo.hass};
        },recovery);await mapReady(page);await frames(page);
        assert.equal(await page.evaluate(()=>!!demo.card._pendingFullscreenStart),false,'conclusive map telemetry releases the retained attribution owner');
        if(recovery==='same map')await assertRequestedDimensions(page,'same-map recovery after the deadline keeps the submitted dimensions');
        else assert.equal(await page.evaluate(()=>demo.card.requestedPlan),null,'another known map retires the old dimensions');
      }
      assert.equal(await page.evaluate(()=>!!demo.card._zoneFullscreen),false,'post-deadline recovery never reopens fullscreen');
      assert.equal(await page.evaluate(()=>demo.calls.length),0,'map uncertainty never sends or retries a robot action');
    },adapter);

    await run(`closed start: timely confirmation preserves dimensions (${adapter})`,async context=>{
      const {page,zone,card}=context;
      await dimensions(zone);await acceptWithoutCleaning(context);await closeAccepted(context);
      await page.clock.fastForward(10000);await page.evaluate(()=>demo.setScenario('vacuuming'));await mapReady(page);
      assert.equal(await page.evaluate(()=>!!demo.card._zoneFullscreen),false,'timely confirmation does not reopen a manually closed fullscreen');
      assert.match(await card.locator('.requested').innerText(),/300\s*×\s*200\s*cm/,'confirmed cleaning retains its actual requested zone');
      await page.clock.fastForward(22000);await frames(page);
      assert.match(await card.locator('.requested').innerText(),/300\s*×\s*200\s*cm/,'the old deadline cannot retire a confirmed job');
      assert.doesNotMatch(await card.locator('.header-notice-copy').innerText(),/not reported|not confirmed/);
    },adapter);

    await run(`closed start: expiry cannot label later external cleaning (${adapter})`,async context=>{
      const {page,zone,card}=context;
      await dimensions(zone);await acceptWithoutCleaning(context);await closeAccepted(context);
      await page.clock.fastForward(31000);await frames(page);
      assert.equal(await page.evaluate(()=>demo.card.pendingStart),false,'the original start confirmation window has expired');
      assert.match(await card.locator('.header-notice-copy').innerText(),/not reported|not confirmed/,'an unconfirmed closed start still reports its timeout');
      await page.evaluate(()=>demo.setScenario('vacuuming'));await mapReady(page);
      assert.equal(await page.evaluate(()=>!!demo.card._zoneFullscreen),false,'external cleaning does not reopen the closed overlay');
      assert.deepEqual({chips:await card.locator('.requested li').allTextContents(),
        timeout:/not reported|not confirmed/.test(await card.locator('.header-notice-copy').innerText())},
      {chips:[],timeout:false},'external cleaning must not inherit the expired zone chip or its warning');
    },adapter);

    await run(`closed start: timeout cleanup preserves unrelated feedback (${adapter})`,async context=>{
      const {page,zone,card}=context;
      await dimensions(zone);await acceptWithoutCleaning(context);await closeAccepted(context);
      await page.clock.fastForward(31000);await frames(page);
      await page.evaluate(()=>{demo.card.message='Unrelated user-visible operation error';demo.card.error=true;demo.setScenario('vacuuming');});
      await mapReady(page);
      assert.equal(await page.evaluate(()=>demo.card.message),'Unrelated user-visible operation error','cleanup only owns the timeout message it created');
      assert.equal(await page.evaluate(()=>demo.card.error),true,'unrelated error severity remains intact');
      assert.equal(await card.locator('.requested li').count(),0,'unrelated feedback does not keep the expired dimensions alive');
    },adapter);

    await run(`closed start: an older deadline cannot retire a newer request (${adapter})`,async context=>{
      const {page,zone,card}=context;
      await dimensions(zone);await acceptWithoutCleaning(context);await closeAccepted(context);
      await page.clock.fastForward(15000);
      // Re-enter the normal editor as in the other lifecycle scenarios. The new
      // start uses its real UI and has its own thirty-second confirmation window.
      await card.evaluate(card=>{card.zoneView=true;card.render();});await zoneReady(page);
      await dimensions(zone,450,250);await zone.locator('[data-do="start"]').click();
      await page.waitForFunction(()=>demo.card.pendingStart&&!demo.card.zonePlanner()?.sending);
      await page.clock.fastForward(16000);await frames(page);
      assert.equal(await page.evaluate(()=>demo.card.pendingStart),true,'the newer request is still inside its own deadline');
      assert.match(await card.locator('.requested').innerText(),/450\s*×\s*250\s*cm/,'the older deadline cannot clear the new dimensions');
      assert.doesNotMatch(await card.locator('.header-notice-copy').innerText(),/not reported|not confirmed/,'the older deadline cannot warn about the newer request');
      await page.evaluate(()=>demo.setScenario('vacuuming'));await mapReady(page);
      assert.equal(await page.evaluate(()=>!!demo.card._zoneFullscreen),false,'normal-card confirmation does not reopen fullscreen');
      assert.match(await card.locator('.requested').innerText(),/450\s*×\s*250\s*cm/,'confirmation retains the newer request');
    },adapter);

    for(const change of ['map','config'])await run(`closed start: definite ${change} change retires attribution (${adapter})`,async context=>{
      const {page,zone,card}=context;
      await dimensions(zone);await acceptWithoutCleaning(context);await closeAccepted(context);
      await page.evaluate(change=>{
        if(change==='map')demo.setMap(demo.maps[1].map_id);
        else demo.card.setConfig({...demo.card.config,title:'Changed pending card context'});
      },change);await frames(page);
      await page.evaluate(()=>demo.setScenario('vacuuming'));await mapReady(page);
      assert.equal(await page.evaluate(()=>!!demo.card._zoneFullscreen),false,'a changed context cannot reopen the manually closed overlay');
      assert.equal(await card.locator('.requested li').count(),0,'a changed context cannot confirm the old zone dimensions');
      await page.clock.fastForward(31000);await frames(page);
      assert.doesNotMatch(await card.locator('.header-notice-copy').innerText(),/not reported|not confirmed/,'the cancelled old deadline cannot warn about another context');
    },adapter);

    await run(`closed start: missing map holds attribution until known-map recovery (${adapter})`,async context=>{
      const {page,zone,card}=context;
      await dimensions(zone);await acceptWithoutCleaning(context);await closeAccepted(context);
      await page.evaluate(()=>{
        if(demo.adapter==='hass_dyson') {
          window.closedStartMapState=structuredClone(demo.hass.states[demo.mapSensor]);
          demo.hass.states[demo.mapSensor]={state:'unavailable',attributes:{}};
        } else {
          window.closedStartMapId=demo.hass.states[demo.entity].attributes.map_id;
          delete demo.hass.states[demo.entity].attributes.map_id;
        }
        demo.hass.connected=false;demo.card.hass={...demo.hass};
      });await frames(page);await page.clock.fastForward(10000);
      assert.equal(await page.evaluate(()=>demo.card.pendingStart),true,'inconclusive reconnect telemetry retains the confirmation window');
      assert.ok(await page.evaluate(()=>!!demo.card.requestedPlan?.zone),'a temporarily unknown map does not discard its requested zone');
      await page.evaluate(()=>{
        if(demo.adapter==='hass_dyson')demo.hass.states[demo.mapSensor]=closedStartMapState;
        else demo.hass.states[demo.entity].attributes.map_id=closedStartMapId;
        demo.hass.connected=true;demo.setScenario('vacuuming');
      });await mapReady(page);
      assert.equal(await page.evaluate(()=>!!demo.card._zoneFullscreen),false,'recovery does not reopen fullscreen');
      assert.match(await card.locator('.requested').innerText(),/300\s*×\s*200\s*cm/,'same-map recovery confirms the original dimensions');
      await page.clock.fastForward(22000);await frames(page);
      assert.doesNotMatch(await card.locator('.header-notice-copy').innerText(),/not reported|not confirmed/,'confirmed recovery retires the old timeout');
    },adapter);
  }
  console.log('Fullscreen start lifecycle passed: invalid preflight cleanup, attempt ownership, map changes, timeout metadata/warnings, and closed-overlay deadlines for both map adapters.');
} finally {
  await browser?.close();
  await new Promise(resolve=>server.close(resolve));
}
