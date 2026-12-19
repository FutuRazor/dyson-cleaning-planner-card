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
      if(!demo.hass.callApi) {
        const {addHaZoneSchedules}=await import('/tests/ha-zone-schedules-fixture.mjs');
        addHaZoneSchedules(demo);demo.card.hass={...demo.hass};
      }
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
    assert.ok(await page.evaluate(()=>!!demo.card._zoneStart),'saved-zone read has an armed attempt');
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
  const normalZone=async({page,zone})=>{
    await zone.locator('.zone-fullscreen-exit').click();
    await page.waitForFunction(()=>!demo.card._zoneFullscreen);await zoneReady(page);
  };
  const interceptStart=async({page},options={})=>{
    await page.evaluate(({gate=false,reject=false}={})=>{
      window.stabilityZone=demo.card.zonePlanner();
      if(stabilityZone) {
        const lines=stabilityZone.adapter.zoneAutomationYaml(stabilityZone.zoneRequest()).split('\n');
        const [domain,service]=lines[0].slice('action: '.length).split('.');
        window.expectedStabilityAction={domain,service,data:Object.fromEntries(lines.slice(2).map(line=>{
          const index=line.indexOf(':');return [line.slice(2,index),JSON.parse(line.slice(index+1))];
        }))};
      }
      const call=demo.hass.callService;let count=0;
      const wrapper=async(domain,service,data,...args)=>{
        if(['clean_zone','start_target_clean','start_rooms_with_settings','start_zone_clean'].includes(service)
            || (domain==='script'&&service==='turn_on')) {
          demo.calls.push({domain,service,data:structuredClone(data)});count++;
          if(gate&&count===1)await new Promise(resolve=>{window.finishStabilityStart=resolve;});
          if(reject&&count===1)throw new Error('Rejected stability start');
          return;
        }
        return call(domain,service,data,...args);
      };
      demo.hass.callService=wrapper;demo.card._hass.callService=wrapper;
    },options);
  };
  const startNormal=async context=>{
    await context.zone.locator('[data-do="start"]').click();
    await context.page.waitForFunction(()=>!stabilityZone.sending);
  };
  const assertSingleZoneAction=async page=>{
    const actions=await page.evaluate(()=>demo.calls.filter(call=>['clean_zone','start_target_clean'].includes(call.service)));
    assert.equal(actions.length,1,'the UI sends exactly one native Zone action');
    assert.deepEqual(actions[0],await page.evaluate(()=>expectedStabilityAction),'lifecycle changes preserve the exported action and its complete payload');
  };
  const charging=page=>page.evaluate(()=>{
    const vacuum=demo.hass.states[demo.entity];vacuum.state='docked';
    Object.assign(vacuum.attributes,{raw_state:'FULL_CLEAN_CHARGING',ready_to_start:false,dock_state:'IDLE',full_clean_action:'NONE'});
    demo.card.hass={...demo.hass};
  });
  const savedPhaseActions=page=>page.evaluate(()=>demo.calls.filter(call=>
    (call.domain==='script'&&call.service==='turn_on')||['clean_zone','start_target_clean'].includes(call.service)));
  const assertSavedPhaseActions=async page=>{
    const actions=await savedPhaseActions(page),expected=await page.evaluate(async()=>{
      const {readHaZoneScript,haSavedZoneStartTarget}=await import('/src/ha-zone-scripts.js');
      const action=demo.scripts.get(lifecycleScriptId).sequence[1],[domain,service]=action.action.split('.');
      const plan=readHaZoneScript(lifecycleScriptId,demo.scripts.get(lifecycleScriptId));
      return [{domain:'script',service:'turn_on',data:{entity_id:`script.${lifecycleScriptId}`,
        variables:{dyson_planner_target:haSavedZoneStartTarget(lifecycleScriptId,plan)}}},
        {domain,service,data:action.data}];
    });
    assert.deepEqual(actions,expected,'one saved-script invocation issues one unchanged native Zone payload');
  };
  const gateSavedAcknowledgement=async(context,reject=false)=>{
    const {page}=context;
    await page.evaluate(reject=>{
      window.savedPhaseAttempt=demo.card._zoneStart;
      const call=demo.hass.callService;
      const wrapper=async(domain,service,data,...args)=>{
        if(domain==='script'&&service==='turn_on') {
          demo.calls.push({domain,service,data:structuredClone(data)});
          const action=demo.scripts.get(lifecycleScriptId).sequence[1],[nativeDomain,nativeService]=action.action.split('.');
          demo.calls.push({domain:nativeDomain,service:nativeService,data:structuredClone(action.data)});
          // A real robot can publish activity synchronously with dispatch, before
          // the script service's transport promise resolves to the card.
          demo.setScenario('vacuuming','zone');
          await new Promise(resolve=>{window.releaseSavedPhaseAck=resolve;});
          if(reject)throw new Error('Rejected saved phase acknowledgement');
          return;
        }
        return call(domain,service,data,...args);
      };
      demo.hass.callService=wrapper;demo.card._hass.callService=wrapper;
    },reject);
    await page.evaluate(()=>releaseLifecycleRead());
    await page.waitForFunction(()=>typeof releaseSavedPhaseAck==='function');
  };
  const perturbSavedTelemetry=(page,kind)=>page.evaluate(kind=>{
    window.savedPhaseTelemetry={connected:demo.hass.connected,map:demo.adapter==='hass_dyson'
      ? structuredClone(demo.hass.states[demo.mapSensor]) : demo.hass.states[demo.entity].attributes.map_id};
    if(kind==='offline')demo.hass.connected=false;
    else if(demo.adapter==='hass_dyson')demo.hass.states[demo.mapSensor]={state:'unavailable',attributes:{}};
    else delete demo.hass.states[demo.entity].attributes.map_id;
    demo.card.hass={...demo.hass};
  },kind);
  const restoreSavedTelemetry=page=>page.evaluate(()=>{
    demo.hass.connected=savedPhaseTelemetry.connected;
    if(demo.adapter==='hass_dyson')demo.hass.states[demo.mapSensor]=savedPhaseTelemetry.map;
    else demo.hass.states[demo.entity].attributes.map_id=savedPhaseTelemetry.map;
    demo.card.hass={...demo.hass};
  });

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

  for(const mode of ['room','normal Zone','fullscreen Zone','saved fullscreen Zone'])for(const timing of ['before','after']) {
    await run(`adapter charging: ${mode} confirms ${timing} service response`,async context=>{
      const {page,zone,card}=context;
      if(mode==='room'||mode==='normal Zone')await normalZone(context);
      await dimensions(zone);
      if(mode==='room') {
        await card.locator('[data-action="rooms"]').click();
        await card.locator('[data-room]').first().check();
      } else if(mode==='saved fullscreen Zone')await createSavedZone(context);
      await interceptStart(context,{gate:true});
      if(mode==='saved fullscreen Zone')await page.evaluate(()=>releaseLifecycleRead());
      else if(mode==='room')await card.locator('[data-action="start"]').click();
      else await zone.locator('[data-do="start"]').click();
      await page.waitForFunction(()=>typeof finishStabilityStart==='function');
      if(timing==='before')await charging(page);
      await page.evaluate(()=>finishStabilityStart());
      if(mode==='saved fullscreen Zone')await page.evaluate(()=>lifecycleSavedStart);
      await page.waitForFunction(()=>!demo.card.busy&&!stabilityZone?.sending);
      if(timing==='after')await charging(page);
      await frames(page);
      if(mode==='room')assert.ok(await page.evaluate(()=>demo.card.requestedPlan?.rooms?.length>0),'confirmed room charging keeps the submitted room selection');
      else await assertRequestedDimensions(page,'adapter-confirmed mid-job charging retains the submitted Zone');
      assert.equal(await page.evaluate(()=>demo.card.pendingStart),false,'mid-job charging is positive adapter confirmation');
      if(mode.includes('fullscreen'))assert.equal(await page.evaluate(()=>demo.card._zoneFullscreen?.mode),'session','the original modal can hand off on adapter-confirmed charging');
      await page.clock.fastForward(31000);await frames(page);
      if(mode==='room')assert.ok(await page.evaluate(()=>demo.card.requestedPlan?.rooms?.length>0),'confirmed mid-job charging cannot expire as an unstarted room job');
      else await assertRequestedDimensions(page,'confirmed mid-job charging cannot expire as an unstarted Zone');
      assert.doesNotMatch(await card.locator('.header-notice-copy').innerText(),/not reported|not confirmed/,'confirmed adapter activity receives no thirty-second failure');
      if(mode==='normal Zone'||mode==='fullscreen Zone')await assertSingleZoneAction(page);
      else assert.equal(await page.evaluate(()=>demo.calls.filter(call=>['start_zone_clean','turn_on'].includes(call.service)).length),1,'confirmation never duplicates the original action');
    },'hass_dyson');
  }

  for(const adapter of ['dyson_spot_scrub','hass_dyson']) {
    for(const invalidation of ['different map','map round trip','external activity round trip','newer owner'])await run(`saved preflight phase: ${invalidation} cannot revive dispatch (${adapter})`,async context=>{
      const {page,card}=context;
      await createSavedZone(context);
      await page.evaluate(invalidation=>{
        window.retiredSavedPhaseAttempt=demo.card._zoneStart;
        if(invalidation==='newer owner') {
          demo.card.zoneStarted({widthCm:450,heightCm:250});
          window.protectedSavedPhasePlan=demo.card.requestedPlan;
          demo.card.message='Newer saved phase feedback';demo.card.error=false;
        } else if(invalidation==='external activity round trip') {
          demo.setScenario('vacuuming');demo.setScenario('ready');
        } else {
          const map=demo.currentMap;demo.setMap(demo.maps[1].map_id);
          if(invalidation==='map round trip')demo.setMap(map);
        }
      },invalidation);await frames(page);
      assert.equal(await page.evaluate(()=>retiredSavedPhaseAttempt.invalidated),true,'preflight lost its original request permission');
      await page.evaluate(async()=>{releaseLifecycleRead();await lifecycleSavedStart;});await frames(page);
      assert.deepEqual(await savedPhaseActions(page),[],'a retired preflight must send neither script.turn_on nor a native robot action');
      if(invalidation==='newer owner') {
        assert.equal(await page.evaluate(()=>demo.card.requestedPlan===protectedSavedPhasePlan),true,'old preflight cleanup preserves the newer exact plan');
        assert.equal(await page.evaluate(()=>demo.card.message),'Newer saved phase feedback');
        assert.equal(await page.evaluate(()=>demo.card.error),false);
      }
    },adapter);

    await run(`saved preflight phase: unchanged owner dispatches once (${adapter})`,async context=>{
      const {page}=context;
      await createSavedZone(context);await gateSavedAcknowledgement(context);
      await page.evaluate(async()=>{releaseSavedPhaseAck();await lifecycleSavedStart;});await frames(page);
      await assertSavedPhaseActions(page);
      assert.ok(await page.evaluate(()=>!!demo.card.requestedPlan?.zone),'a valid unchanged saved request retains its local dimensions');
    },adapter);

    for(const presentation of ['normal','fullscreen'])for(const telemetry of ['unknown map','offline'])for(const outcome of ['accept','reject'])await run(`saved acknowledgement phase: ${telemetry} ${outcome} (${adapter}/${presentation})`,async context=>{
      const {page,zone,card}=context;
      if(presentation==='normal')await normalZone(context);
      await dimensions(zone);await createSavedZone(context);await gateSavedAcknowledgement(context,outcome==='reject');
      await perturbSavedTelemetry(page,telemetry);await frames(page);
      await page.evaluate(async()=>{releaseSavedPhaseAck();await lifecycleSavedStart;});await frames(page);
      await assertSavedPhaseActions(page);
      if(outcome==='accept') {
        await assertRequestedDimensions(page,'temporary post-dispatch telemetry loss does not discard the accepted acknowledgement');
        assert.equal(await page.evaluate(()=>demo.card._zoneStart===savedPhaseAttempt),true,'acknowledgement keeps the exact dispatched owner');
        if(presentation==='fullscreen')assert.equal(await page.evaluate(()=>demo.card._zoneFullscreen?.mode),'zone','unknown/offline telemetry cannot cause an automatic fullscreen handoff');
        await page.clock.fastForward(10000);await restoreSavedTelemetry(page);await mapReady(page);
        await assertRequestedDimensions(page,'timely same-map recovery retains the accepted saved Zone');
        await page.clock.fastForward(22000);await frames(page);
        await assertRequestedDimensions(page,'the old thirty-second deadline cannot retire recovered genuine activity');
        assert.doesNotMatch(await card.locator('.header-notice-copy').innerText(),/not reported|not confirmed/);
        assert.equal(await page.evaluate(()=>!!demo.card._zoneFullscreen),presentation==='fullscreen','recovery uses only the original presentation permission');
      } else {
        assert.equal(await page.evaluate(()=>demo.card.error),true,'a real dispatched rejection remains visible during telemetry loss');
        const error=await page.evaluate(()=>{
          const c=demo.card;return String(c.savedZoneError?.message??c.savedZoneError??'')+' '+c.t(c.message);
        });
        assert.match(error,/Rejected saved phase acknowledgement/,'telemetry loss cannot hide the actual service rejection');
        assert.equal(await page.evaluate(()=>demo.card.requestedPlan),null,'a rejected acknowledgement cannot invent accepted dimensions');
        await restoreSavedTelemetry(page);await frames(page);
      }
      await assertSavedPhaseActions(page);
    },adapter);

    for(const outcome of ['accept','reject'])for(const invalidation of ['newer owner','different map round trip','config','detach'])await run(`saved acknowledgement phase: stale ${outcome} after ${invalidation} is isolated (${adapter})`,async context=>{
      const {page,card}=context;
      await normalZone(context);await createSavedZone(context);await gateSavedAcknowledgement(context,outcome==='reject');
      await card.evaluate((card,invalidation)=>{
        if(invalidation==='newer owner')card.zoneStarted({widthCm:450,heightCm:250});
        else if(invalidation==='different map round trip') {
          const id=demo.currentMap,other=demo.maps[1].map_id;
          for(const mapId of [other,id]) {
            if(demo.adapter==='hass_dyson')demo.hass.states[demo.mapSensor].attributes.map_id=mapId;
            else demo.hass.states[demo.entity].attributes.map_id=mapId;
            card.hass={...demo.hass};
          }
        } else if(invalidation==='config')card.setConfig({...card.config,title:'New saved acknowledgement context'});
        else {const parent=card.parentNode;card.remove();parent.append(card);}
        window.protectedAckPhasePlan=card.requestedPlan;card.message='Protected acknowledgement feedback';card.error=false;card.render();
      },invalidation);await frames(page);
      await page.evaluate(async()=>{releaseSavedPhaseAck();await lifecycleSavedStart;});await frames(page);
      assert.equal(await page.evaluate(()=>demo.card.requestedPlan===protectedAckPhasePlan),true,'stale acknowledgement cannot replace current attribution');
      assert.equal(await page.evaluate(()=>demo.card.message),'Protected acknowledgement feedback','stale acknowledgement cannot overwrite current feedback');
      assert.equal(await page.evaluate(()=>demo.card.error),false,'stale rejection cannot change current feedback severity');
      await assertSavedPhaseActions(page);
    },adapter);

    for(const outcome of ['accept','reject'])await run(`normal stability: detached editor ${outcome} remains card-owned (${adapter})`,async context=>{
      const {page,zone,card}=context;
      await normalZone(context);await dimensions(zone);await interceptStart(context,{gate:true,reject:outcome==='reject'});
      await zone.locator('[data-do="start"]').click();await page.waitForFunction(()=>typeof finishStabilityStart==='function');
      await page.evaluate(()=>demo.setScenario('returning'));await frames(page);
      assert.equal(await page.evaluate(()=>stabilityZone.isConnected),false,'legitimate return activity replaces the normal editor while the service is pending');
      assert.equal(await card.locator('.session-title').count(),1,'return travel still uses the ordinary cleaning presentation');
      await page.evaluate(()=>finishStabilityStart());await page.waitForFunction(()=>!stabilityZone.sending);await frames(page);
      if(outcome==='accept') {
        await assertRequestedDimensions(page,'a sent action remains tracked after its editor is replaced');
        await page.evaluate(()=>demo.setScenario('vacuuming'));await mapReady(page);
        await assertRequestedDimensions(page,'timely genuine activity confirms the accepted request');
      } else {
        assert.match(await card.locator('.header-notice-copy').innerText(),/Rejected stability start/,'a rejected request reports through the mounted card');
        assert.equal(await page.evaluate(()=>demo.card.requestedPlan),null,'a rejected request owns no cleaning dimensions');
      }
      await assertSingleZoneAction(page);
    },adapter);

    await run(`normal stability: timeout retires owned Zone and warning (${adapter})`,async context=>{
      const {page,zone,card}=context;
      await normalZone(context);await dimensions(zone);await interceptStart(context);await startNormal(context);
      assert.equal(await page.evaluate(()=>demo.card.pendingStart),true);
      await page.clock.fastForward(31000);await frames(page);
      assert.equal(await page.evaluate(()=>demo.card.requestedPlan),null,'an unconfirmed normal Zone deadline retires its own dimensions');
      assert.match(await card.locator('.header-notice-copy').innerText(),/not reported|not confirmed/,'a real confirmation timeout remains visible');
      await page.evaluate(()=>demo.setScenario('vacuuming'));await mapReady(page);
      assert.equal(await card.locator('.requested li').count(),0,'later external cleaning does not inherit expired normal Zone dimensions');
      assert.doesNotMatch(await card.locator('.header-notice-copy').innerText(),/not reported|not confirmed/,'later genuine cleaning retires only the old timeout warning');
      await assertSingleZoneAction(page);
    },adapter);

    await run(`normal stability: expired warning cannot erase unrelated feedback (${adapter})`,async context=>{
      const {page,zone}=context;
      await normalZone(context);await dimensions(zone);await interceptStart(context);await startNormal(context);
      await page.clock.fastForward(31000);await frames(page);
      await page.evaluate(()=>{
        demo.card.message='Unrelated operation error';demo.card.error=true;demo.setScenario('vacuuming');
      });await mapReady(page);
      assert.equal(await page.evaluate(()=>demo.card.requestedPlan),null,'later feedback does not keep expired dimensions');
      assert.equal(await page.evaluate(()=>demo.card.message),'Unrelated operation error','normal timeout cleanup owns only its own warning');
      assert.equal(await page.evaluate(()=>demo.card.error),true,'unrelated feedback keeps its severity');
      await assertSingleZoneAction(page);
    },adapter);

    await run(`normal stability: confirmed attribution survives temporary unknown map (${adapter})`,async context=>{
      const {page,zone,card}=context;
      await normalZone(context);await dimensions(zone);await interceptStart(context);await startNormal(context);
      await page.evaluate(()=>demo.setScenario('vacuuming'));await mapReady(page);
      await page.evaluate(()=>{
        window.confirmedStabilityPlan=demo.card.requestedPlan;
        if(demo.adapter==='hass_dyson') {
          window.confirmedStabilityMap=structuredClone(demo.hass.states[demo.mapSensor]);
          demo.hass.states[demo.mapSensor]={state:'unavailable',attributes:{}};
        } else {
          window.confirmedStabilityMap=demo.hass.states[demo.entity].attributes.map_id;
          delete demo.hass.states[demo.entity].attributes.map_id;
        }
        demo.card.hass={...demo.hass};
      });await frames(page);await page.clock.fastForward(31000);await frames(page);
      assert.equal(await page.evaluate(()=>demo.card.requestedPlan===confirmedStabilityPlan),true,'temporary discovery changes cannot replace confirmed local attribution');
      await assertRequestedDimensions(page,'confirmed local dimensions survive inconclusive map telemetry');
      await page.evaluate(()=>{
        if(demo.adapter==='hass_dyson')demo.hass.states[demo.mapSensor]=confirmedStabilityMap;
        else demo.hass.states[demo.entity].attributes.map_id=confirmedStabilityMap;
        demo.card.hass={...demo.hass};
      });await frames(page);
      assert.equal(await page.evaluate(()=>demo.card.requestedPlan===confirmedStabilityPlan),true,'same-map recovery retains the exact confirmed plan');
      assert.doesNotMatch(await card.locator('.header-notice-copy').innerText(),/not reported|not confirmed/,'a confirmed request has no expired confirmation deadline');
      assert.equal(await page.evaluate(()=>!!demo.card._zoneFullscreen),false,'map recovery cannot reopen fullscreen');
      await assertSingleZoneAction(page);
    },adapter);

    for(const staleResult of ['accept','reject'])for(const change of ['newer request','map','config','detach'])await run(`normal stability: stale response after ${change} is isolated (${adapter}/${staleResult})`,async context=>{
      const {page,zone,card}=context;
      await normalZone(context);await dimensions(zone);await interceptStart(context,{gate:true,reject:staleResult==='reject'});
      await zone.locator('[data-do="start"]').click();await page.waitForFunction(()=>typeof finishStabilityStart==='function');
      await page.evaluate(change=>{
        const card=demo.card;
        if(change==='newer request')card.zoneStarted({widthCm:450,heightCm:250});
        else if(change==='map')demo.setMap(demo.maps[1].map_id);
        else if(change==='config')card.setConfig({...card.config,title:'New stable card context'});
        else {const parent=card.parentNode;card.remove();parent.append(card);}
        window.protectedStabilityPlan=card.requestedPlan;
        card.message='Unrelated operation error';card.error=true;card.render();
      },change);await frames(page);
      await page.evaluate(()=>finishStabilityStart());await page.waitForFunction(()=>!stabilityZone.sending);await frames(page);
      assert.equal(await page.evaluate(()=>demo.card.requestedPlan===protectedStabilityPlan),true,'an obsolete service completion cannot replace newer attribution');
      assert.equal(await page.evaluate(()=>demo.card.message),'Unrelated operation error','an obsolete service completion cannot clear unrelated feedback');
      assert.equal(await page.evaluate(()=>demo.card.error),true,'unrelated feedback keeps its severity');
      await assertSingleZoneAction(page);
    },adapter);

    await run(`saved stability: stale script rejection preserves newer Zone feedback (${adapter})`,async context=>{
      const {page,card}=context;
      await normalZone(context);await createSavedZone(context);await interceptStart(context,{gate:true,reject:true});
      await page.evaluate(()=>releaseLifecycleRead());await page.waitForFunction(()=>typeof finishStabilityStart==='function');
      await card.evaluate(card=>{
        card.zoneStarted({widthCm:450,heightCm:250});
        // The native backend serializes actions, so model the already accepted
        // newer request without sending a second command during the script gate.
        window.protectedSavedStabilityPlan=card.requestedPlan;
        card.zoneView=true;card.message='Newer normal Zone feedback';card.error=false;
        card.savedZoneError='Protected newer library feedback';card.render();
      });
      await page.evaluate(async()=>{finishStabilityStart();await lifecycleSavedStart;});await frames(page);
      assert.equal(await page.evaluate(()=>demo.card.requestedPlan===protectedSavedStabilityPlan),true,'old script rejection cannot replace the exact newer Zone plan');
      assert.equal(await page.evaluate(()=>demo.card.message),'Newer normal Zone feedback','old script rejection cannot overwrite newer request feedback');
      assert.equal(await page.evaluate(()=>demo.card.error),false,'old script rejection cannot change newer feedback into an error');
      assert.equal(await page.evaluate(()=>demo.card.savedZoneError),'Protected newer library feedback','old script rejection cannot replace newer saved-zone feedback');
      assert.equal(await page.evaluate(()=>demo.calls.filter(call=>call.domain==='script'&&call.service==='turn_on').length),1,'the held script was sent exactly once');
    },adapter);

    await run(`station continuity: resumed cleaning renews brief-idle grace (${adapter})`,async context=>{
      const {page,zone}=context;
      await normalZone(context);await dimensions(zone);await interceptStart(context);await startNormal(context);
      await page.evaluate(()=>demo.setScenario('vacuuming'));await mapReady(page);
      await page.evaluate(()=>{window.stationContinuityPlan=demo.card.requestedPlan;demo.setScenario('returning');});await frames(page);
      assert.equal(await page.evaluate(()=>demo.card._zoneStart?.returnObserved),true,'the first return is observed for the local cleaning');
      await page.evaluate(()=>demo.setScenario('washing'));await frames(page);
      assert.equal(await page.evaluate(()=>demo.card.requestedPlan===stationContinuityPlan),true,'station processing retains the exact local Zone');
      await page.evaluate(()=>demo.setScenario('vacuuming'));await mapReady(page);
      assert.equal(await page.evaluate(()=>demo.card._zoneStart?.returnObserved),false,'actual resumed cleaning retires the historical return boundary');
      await page.evaluate(()=>demo.setScenario('ready'));await frames(page);
      assert.equal(await page.evaluate(()=>demo.card.requestedPlan===stationContinuityPlan),true,'terminal-like brief idle facts without another return keep continuity grace');
      await page.clock.fastForward(1000);await page.evaluate(()=>demo.setScenario('vacuuming'));await mapReady(page);
      assert.equal(await page.evaluate(()=>demo.card.requestedPlan===stationContinuityPlan),true,'cleaning resumed within the existing five-second grace retains its original Zone');
      await assertRequestedDimensions(page,'the continuing job still owns its submitted dimensions');
      assert.equal(await page.evaluate(()=>!!demo.card._zoneFullscreen),false,'station continuity does not create another fullscreen session');
      await assertSingleZoneAction(page);
    },adapter);

    for(const completion of ['explicit completed return','brief unexplained idle'])await run(`normal stability: ${completion} scopes confirmed Zone attribution (${adapter})`,async context=>{
      const {page,zone,card}=context;
      await normalZone(context);await dimensions(zone);await interceptStart(context);await startNormal(context);
      await page.evaluate(()=>demo.setScenario('vacuuming'));await mapReady(page);
      await assertRequestedDimensions(page,'the local confirmed Zone has its own dimensions');
      if(completion==='explicit completed return') {
        await page.evaluate(()=>{
          demo.setScenario('returning');
          const attributes=demo.hass.states[demo.entity].attributes;
          attributes.start_block_reason='returning_or_finishing';attributes.raw_state='FULL_CLEAN_FINISHED';
          demo.card.hass={...demo.hass};
        });await frames(page);await page.clock.fastForward(10000);await frames(page);
        assert.equal(await card.locator('.session-title').count(),1,'confirmed return travel retains the cleaning view until the robot is ready');
        await page.evaluate(()=>demo.setScenario('ready'));await frames(page);
      } else {
        await page.evaluate(()=>{
          const vacuum=demo.hass.states[demo.entity];vacuum.state='idle';
          Object.assign(vacuum.attributes,{ready_to_start:false,dock_state:'IDLE',raw_state:'INACTIVE_CHARGING'});
          delete vacuum.attributes.start_block_reason;demo.card.hass={...demo.hass};
        });await frames(page);
      }
      await page.clock.fastForward(1000);await page.evaluate(()=>demo.setScenario('vacuuming'));await mapReady(page);
      if(completion==='explicit completed return')assert.equal(await card.locator('.requested li').count(),0,'verified ready after return ends the old local Zone before the next external cleaning');
      else await assertRequestedDimensions(page,'an unexplained brief idle gap keeps the existing five-second continuity grace');
      assert.equal(await page.evaluate(()=>!!demo.card._zoneFullscreen),false,'attribution cleanup does not create a fullscreen session');
      await assertSingleZoneAction(page);
    },adapter);

    for(const presentation of ['normal','fullscreen'])await run(`observed unknown-map Zone: completed return retires attribution (${adapter}/${presentation})`,async context=>{
      const {page,zone,card}=context;
      if(presentation==='normal')await normalZone(context);
      await dimensions(zone);await interceptStart(context);await startNormal(context);
      await page.evaluate(()=>{
        if(demo.adapter==='hass_dyson') {
          window.observedZoneMap=structuredClone(demo.hass.states[demo.mapSensor]);
          demo.hass.states[demo.mapSensor]={state:'unavailable',attributes:{}};
        } else {
          window.observedZoneMap=demo.hass.states[demo.entity].attributes.map_id;
          delete demo.hass.states[demo.entity].attributes.map_id;
        }
        demo.setScenario('vacuuming');
      });await frames(page);
      assert.deepEqual(await page.evaluate(()=>({observed:demo.card._zoneStart?.activityObserved,
        confirmed:demo.card._zoneStart?.confirmed,map:demo.card.fullscreenStartMapId()})),
      {observed:true,confirmed:false,map:null},'real activity with an unknown map is observed without confirming attribution');
      await assertRequestedDimensions(page,'the submitted Zone remains available while its map identity is inconclusive');
      if(presentation==='fullscreen')assert.equal(await page.evaluate(()=>demo.card._zoneFullscreen?.mode),'zone','unknown-map activity cannot trigger an automatic fullscreen handoff');
      await page.evaluate(()=>{
        demo.setScenario('returning');
        Object.assign(demo.hass.states[demo.entity].attributes,{start_block_reason:'returning_or_finishing',raw_state:'FULL_CLEAN_FINISHED'});
        demo.card.hass={...demo.hass};
      });await page.clock.fastForward(10000);await frames(page);
      assert.equal(await page.evaluate(()=>demo.card._zoneStart?.returnObserved),true,'the same observed job records its explicit return');
      await page.evaluate(()=>demo.setScenario('ready'));await frames(page);
      assert.equal(await page.evaluate(()=>demo.card.requestedPlan),null,'verified completion retires the observed job even though map matching never confirmed it');
      await page.clock.fastForward(1000);
      await page.evaluate(()=>{
        if(demo.adapter==='hass_dyson')demo.hass.states[demo.mapSensor]=observedZoneMap;
        else demo.hass.states[demo.entity].attributes.map_id=observedZoneMap;
        demo.setScenario('vacuuming');
      });await mapReady(page);
      assert.equal(await card.locator('.requested li').count(),0,'the next external job cannot inherit the completed observed Zone');
      assert.equal(await page.evaluate(()=>!!demo.card._zoneFullscreen),false,'later activity does not acquire the expired fullscreen handoff');
      await assertSingleZoneAction(page);
    },adapter);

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
  console.log('Start lifecycle passed: adapter charging, normal/fullscreen/saved Zone ownership, detached-editor callbacks, stale responses, terminal completion, brief-idle grace, map changes, and owned timeout metadata/warnings for both map adapters.');
} finally {
  await browser?.close();
  await new Promise(resolve=>server.close(resolve));
}
