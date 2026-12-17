// Offline local-room attribution. Commands and positive completion facts use demo adapters.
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
  const frames=page=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  const fresh=async(adapter)=>{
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
    }
    await page.evaluate(async()=>{
      document.querySelector('.preview-stage').style.cssText='width:510px;transition:none';
      demo.card.setConfig({...demo.card.config,theme:'modern',language:'en',show_camera:false});
      demo.card.hass={...demo.hass};await demo.card.loadRegistry();
      const scenario=demo.setScenario;
      demo.setScenario=(...args)=>{demo.hass.states[demo.entity].last_changed=new Date().toISOString();return scenario(...args);};
      if(demo.adapter==='dyson_spot_scrub') {
        const rooms=demo.card.model.rooms;
        demo.hass.states[demo.card.model.cameraEntity].attributes.room_areas={map_id:String(demo.currentMap),unit:'m²',
          rooms:Object.fromEntries(rooms.map((room,index)=>[room.roomId,4.6+index]))};
      }
      demo.setScenario('ready');
    });await frames(page);
    return {page,card,errors,adapter,roomStarts:0,estimateKeys:new Set()};
  };
  const scenario=async({page},name)=>{await page.evaluate(name=>demo.setScenario(name),name);await frames(page);};
  const state=({page})=>page.evaluate(()=>{
    const card=demo.card;
    return {rooms:card.requestedPlan?.rooms?.map(room=>room.name)??[],estimate:!!card._cleaningEstimate,estimateKey:card._cleaningEstimateKey??null,
      stored:!!(card._cleaningEstimateKey&&sessionStorage.getItem(card._cleaningEstimateKey))};
  });
  const roomAction={dyson_spot_scrub:{domain:'dyson_spot_scrub',service:'start_rooms_with_settings'},
    hass_dyson:{domain:'hass_dyson',service:'start_zone_clean'},ha_rooms:{domain:'vacuum',service:'clean_area'}};
  const assertRoomActions=async(context)=>{
    const actions=await context.page.evaluate(()=>demo.calls
      .filter(call=>['start_rooms_with_settings','start_zone_clean','clean_area','clean_zone','start_target_clean','turn_on','start'].includes(call.service))
      .map(({domain,service})=>({domain,service})));
    assert.deepEqual(actions,Array.from({length:context.roomStarts},()=>roomAction[context.adapter]),'only the actual local room Starts dispatch commands; lifecycle updates never retry or start another clean');
  };
  const assertOriginalStorageCleared=async(context)=>{
    const values=await context.page.evaluate(keys=>keys.map(key=>sessionStorage.getItem(key)),[...context.estimateKeys]);
    assert.deepEqual(values,Array(context.estimateKeys.size).fill(null),'the originally seeded estimate keys are removed, independently of the current in-memory key');
  };
  const chooseRoom=async({card},index=0)=>{
    const inputs=card.locator('input[data-room]');
    for(let room=0;room<await inputs.count();room++)if(await inputs.nth(room).isChecked())await inputs.nth(room).uncheck();
    await inputs.nth(index).check();
  };
  const startRoom=async(context,index=0)=>{
    const {page,card,adapter}=context;
    await chooseRoom(context,index);
    await card.locator('[data-action="start"]').click();
    await page.waitForFunction(()=>!demo.card.busy&&demo.card.sessionObserved&&demo.card.requestedPlan?.rooms?.length>0);
    context.roomStarts++;await assertRoomActions(context);await frames(page);
    const current=await state(context);assert.equal(current.rooms.length,1,'a real accepted room action has one local chip');
    assert.deepEqual(await card.locator('.requested li').allTextContents(),current.rooms,'confirmed UI reflects that local room request');
    if(adapter==='dyson_spot_scrub'){
      assert.ok(await page.evaluate(()=>demo.card._cleaningEstimate?.totalMs>0),'local room areas create a real owned estimate');
      assert.ok(current.estimateKey&&current.stored,'the original real estimate key is seeded before testing its removal');
    }
    if(current.estimateKey)context.estimateKeys.add(current.estimateKey);
    return current.rooms;
  };
  const held=async(context,names,message)=>assert.deepEqual((await state(context)).rooms,names,message);
  let passed=0;
  const run=async(title,adapter,test)=>{
    if(process.env.ROOM_SESSION_CASE&&!title.includes(process.env.ROOM_SESSION_CASE))return;
    const context=await fresh(adapter);
    try {await test(context);await assertRoomActions(context);assert.deepEqual(context.errors,[],`${title}: no browser errors`);passed++;}
    finally {await context.page.close();}
  };

  for(const adapter of ['dyson_spot_scrub','hass_dyson']) {
    for(const delay of [1000,6000])await run(`Completed room run cannot label an external start after ${delay}ms (${adapter})`,adapter,async context=>{
      const {page,card}=context;await startRoom(context);
      await scenario(context,'returning');await scenario(context,'ready');
      assert.equal(await card.evaluate(card=>card.adapter.completedCleaning(demo.hass,card.config.entity,card.registry)),true,'this is positive adapter completion after an observed return');
      await assertOriginalStorageCleared(context);
      await page.clock.fastForward(delay);await scenario(context,'vacuuming');
      const current=await state(context);
      assert.deepEqual({chips:await card.locator('.requested li').allTextContents(),estimate:current.estimate,stored:current.stored},
        {chips:[],estimate:false,stored:false},'a distinct external run cannot inherit the completed local room request or countdown');
      await assertOriginalStorageCleared(context);
    });

    await run(`Brief idle without a return keeps the local room request (${adapter})`,adapter,async context=>{
      const names=await startRoom(context);
      await scenario(context,'ready');await context.page.clock.fastForward(1000);
      await held(context,names,'an unexplained idle gap retains the existing five-second grace');
      await scenario(context,'vacuuming');await context.page.clock.fastForward(6000);
      await held(context,names,'resumed cleaning cancels the grace cleanup');
      assert.deepEqual(await context.card.locator('.requested li').allTextContents(),names);
    });

    await run(`Return and station activity followed by resumed cleaning resets completion history (${adapter})`,adapter,async context=>{
      const {page,card}=context,names=await startRoom(context);
      await scenario(context,'returning');await scenario(context,'washing');
      if(adapter==='hass_dyson') {
        // The adapter explicitly treats in-job charging as a continuing job.
        await page.evaluate(()=>{demo.hass.states[demo.entity].attributes.raw_state='FULL_CLEAN_CHARGING';demo.card.hass={...demo.hass};});
      }
      assert.equal(await card.evaluate(card=>card.adapter.completedCleaning(demo.hass,card.config.entity,card.registry)),false,'station activity is not a completion fact');
      await page.clock.fastForward(6000);await held(context,names,'the local request survives a long station phase');
      await scenario(context,'vacuuming');await scenario(context,'ready');await page.clock.fastForward(1000);
      await held(context,names,'the old return observation cannot turn a later brief idle into completion');
      await scenario(context,'vacuuming');await held(context,names,'the same job retains its room chip after resuming');
    });

    await run(`Pause, disconnect and unknown robot state do not complete a room request (${adapter})`,adapter,async context=>{
      const {page,card}=context,names=await startRoom(context);
      await scenario(context,'paused');await page.clock.fastForward(6000);await held(context,names,'pause keeps the confirmed local request');
      await page.evaluate(()=>{demo.hass.connected=false;demo.card.hass={...demo.hass};});
      await page.clock.fastForward(6000);await held(context,names,'an observed connection gap preserves owned presentation');
      await page.evaluate(()=>{
        demo.hass.connected=true;const vacuum=demo.hass.states[demo.entity];vacuum.state='unknown';
        vacuum.attributes.raw_state='UNKNOWN';vacuum.attributes.ready_to_start=false;demo.card.hass={...demo.hass};
      });await page.clock.fastForward(6000);await held(context,names,'unknown robot state is not positive completion');
      await scenario(context,'vacuuming');assert.deepEqual(await card.locator('.requested li').allTextContents(),names);
    });

    await run(`A completed older room request cannot erase a newer local plan (${adapter})`,adapter,async context=>{
      const {page,card}=context,oldNames=await startRoom(context);
      await scenario(context,'returning');
      await card.evaluate(card=>{
        // Simulate another operation replacing presentation before the old
        // return is reconciled. The old token cannot own this exact object.
        window.protectedRoomPlan={rooms:[{name:'Protected newer room request'}]};card.requestedPlan=protectedRoomPlan;
      });
      await scenario(context,'ready');
      assert.equal(await card.evaluate(card=>card.requestedPlan===protectedRoomPlan),true,'terminal cleanup preserves a replacement plan already present before completion');
      await page.clock.fastForward(1000);
      const names=await startRoom(context,1);assert.notDeepEqual(names,oldNames,'the second accepted request has different room attribution');
      await page.clock.fastForward(6000);await held(context,names,'older completion cleanup cannot clear the current request');
      await scenario(context,'ready');await page.clock.fastForward(1000);await scenario(context,'vacuuming');
      assert.deepEqual(await card.locator('.requested li').allTextContents(),names,'new confirmation does not inherit the older return observation');
    });

    await run(`Positive room completion preserves unrelated feedback (${adapter})`,adapter,async context=>{
      const {page,card}=context;await startRoom(context);await scenario(context,'returning');
      await card.evaluate(card=>{card.message='Unrelated user-visible operation error';card.error=true;card.render();});
      await scenario(context,'ready');
      await assertOriginalStorageCleared(context);
      assert.equal(await card.evaluate(card=>card.message),'Unrelated user-visible operation error','retiring room attribution does not own another operation error');
      assert.equal(await card.evaluate(card=>card.error),true,'unrelated error severity remains intact');
      await page.clock.fastForward(1000);await scenario(context,'vacuuming');
      assert.equal(await card.locator('.requested li').count(),0,'unrelated feedback must not keep old room chips alive');
    });

    await run(`Return completion before room service acceptance cannot recreate the old request (${adapter})`,adapter,async context=>{
      const {page,card}=context;
      await chooseRoom(context);
      await page.evaluate(({domain,service})=>{
        const call=demo.hass.callService;
        demo.hass.callService=async(actualDomain,actualService,...args)=>{
          const result=await call(actualDomain,actualService,...args);
          if(actualDomain===domain&&actualService===service)await new Promise(resolve=>{window.releaseRoomAcceptance=resolve;});
          return result;
        };
        demo.card.hass={...demo.hass};
      },roomAction[adapter]);
      await card.locator('[data-action="start"]').click();
      try{
        await page.waitForFunction(()=>typeof releaseRoomAcceptance==='function'&&demo.card.busy&&demo.card.sessionObserved);
        context.roomStarts++;await assertRoomActions(context);
        const pending=await state(context);if(pending.estimateKey)context.estimateKeys.add(pending.estimateKey);
        await scenario(context,'returning');await scenario(context,'ready');
        assert.equal(await card.evaluate(card=>card.adapter.completedCleaning(demo.hass,card.config.entity,card.registry)),true,'the adapter reports completion before the held service response');
        await page.evaluate(()=>releaseRoomAcceptance());await page.waitForFunction(()=>!demo.card.busy);await frames(page);
        const accepted=await state(context);if(accepted.estimateKey)context.estimateKeys.add(accepted.estimateKey);
        await page.clock.fastForward(1000);await scenario(context,'vacuuming');
        assert.deepEqual(await card.locator('.requested li').allTextContents(),[],'late acknowledgement cannot restore old room chips for an external run');
        assert.equal(await card.locator('.cleaning-estimate').isVisible(),false,'late acknowledgement cannot recreate an old countdown');
        assert.equal((await state(context)).estimate,false);await assertOriginalStorageCleared(context);
      }finally{await page.evaluate(()=>window.releaseRoomAcceptance?.());}
    });
  }

  await run('hass-dyson in-job charging keeps accepted room attribution','hass_dyson',async context=>{
    const {page,card}=context,names=await startRoom(context);
    await page.evaluate(()=>{
      const vacuum=demo.hass.states[demo.entity];vacuum.state='docked';vacuum.last_changed=new Date().toISOString();
      Object.assign(vacuum.attributes,{raw_state:'FULL_CLEAN_CHARGING',ready_to_start:false,dock_state:'IDLE'});
      demo.card.hass={...demo.hass};
    });
    assert.equal(await card.evaluate(card=>card.adapter.confirmsCleaning(demo.hass,card.config.entity,card.registry)),true);
    assert.equal(await card.evaluate(card=>card.adapter.completedCleaning(demo.hass,card.config.entity,card.registry)),false);
    await page.clock.fastForward(6000);await held(context,names,'FULL_CLEAN_CHARGING is part of the same job');
    await scenario(context,'vacuuming');assert.deepEqual(await card.locator('.requested li').allTextContents(),names);
  });

  await run('hass-dyson map round trip during settings Save cannot revive a retired room Start','hass_dyson',async context=>{
    const {page,card}=context;
    await chooseRoom(context);await card.locator('[data-expand]').first().click();
    const mode=card.locator('[data-setting="cleaning_mode"]').first();
    await mode.selectOption(await mode.evaluate(select=>[...select.options].find(option=>option.value&&option.value!==select.value).value));
    await page.evaluate(()=>{
      const call=demo.hass.callService;
      demo.hass.callService=async(domain,service,...args)=>{
        const result=await call(domain,service,...args);
        if(domain==='hass_dyson'&&service==='set_room_cleaning_modes')await new Promise(resolve=>{window.releaseRoomSettings=resolve;});
        return result;
      };
      demo.card.hass={...demo.hass};
    });
    await card.locator('[data-action="start"]').click();
    try{
      await page.waitForFunction(()=>typeof releaseRoomSettings==='function'&&demo.card.busy);
      assert.equal(await page.evaluate(()=>demo.calls.filter(call=>call.service==='set_room_cleaning_modes').length),1,'the actual settings action is already dispatched');
      await assertRoomActions(context);
      await page.evaluate(()=>{const map=demo.currentMap;demo.setMap(demo.maps[1].map_id);demo.setMap(map);});
      await page.evaluate(()=>releaseRoomSettings());await page.waitForFunction(()=>!demo.card.busy);await frames(page);
      assert.equal(await page.evaluate(()=>demo.hass.states[demo.entity].state),'docked','ready telemetry returns without a new clean');
      assert.equal(await page.evaluate(()=>demo.calls.filter(call=>call.service==='set_room_cleaning_modes').length),1,'settings are not retried');
      await assertRoomActions(context);
      assert.equal(await card.locator('.requested li').count(),0,'the retired provisional request has no local room chips');
      assert.equal((await state(context)).estimate,false,'a retired preflight does not create an estimate');
    }finally{await page.evaluate(()=>window.releaseRoomSettings?.());}
  });

  await run('HA Rooms without completion telemetry keeps its existing grace behavior','ha_rooms',async context=>{
    const {page,card}=context,names=await startRoom(context);
    assert.equal(await card.evaluate(card=>typeof card.adapter.completedCleaning),'undefined','the fallback adapter has no invented completion fact');
    await scenario(context,'returning');await scenario(context,'ready');await page.clock.fastForward(1000);await scenario(context,'vacuuming');
    assert.deepEqual(await card.locator('.requested li').allTextContents(),names,'within the grace window the fallback adapter keeps its existing attribution');
    await scenario(context,'ready');await page.clock.fastForward(6000);await scenario(context,'vacuuming');
    assert.equal(await card.locator('.requested li').count(),0,'the ordinary five-second cleanup remains available for HA Rooms');
    assert.equal((await state(context)).estimate,false,'the fallback adapter does not invent an estimate');
  });
  console.log(`Room session lifecycle: ${passed} offline browser cases passed.`);
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
