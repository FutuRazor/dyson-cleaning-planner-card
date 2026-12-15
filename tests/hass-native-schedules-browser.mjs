import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {previewServer} from '../scripts/preview.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const server=previewServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try {
  browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
  await mkdir('artifacts/hass-native-schedules',{recursive:true});
  for(const theme of ['modern','classic'])for(const width of [320,900]) {
    const page=await browser.newPage({viewport:{width,height:1200}}),errors=[];
    page.on('pageerror',error=>errors.push(error.stack));page.setDefaultTimeout(15000);
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    const card=page.locator('#card');await card.locator('.room').first().waitFor();
    const install=async(multiMap=false,mapMetadata=false)=>page.evaluate(async({theme,width,multiMap,mapMetadata})=>{
      const {hassNativeSchedulesFixture}=await import('/tests/hass-native-schedules-fixture.mjs');
      window.ns=hassNativeSchedulesFixture({multiMap,mapMetadata});
      ns.onChange=()=>{demo.card.hass={...ns.hass};};
      document.querySelector('.preview-stage').style.setProperty('--preview-width',`${width}px`);
      demo.card.setConfig({...ns.config,theme,language:'en'});ns.onChange();await demo.card.loadRegistry();
    },{theme,width,multiMap,mapMetadata});
    await install();
    const dialog=card.locator('.schedule-dialog');
    const time=async value=>{
      const [hour,minute]=value.split(':').map(Number);
      await dialog.locator('[data-schedule-time]').click();
      await dialog.locator(`[data-schedule-time-part="hour"][data-schedule-time-value="${hour}"]`).click();
      await dialog.locator(`[data-schedule-time-part="minute"][data-schedule-time-value="${minute}"]`).click();
      await dialog.locator('[data-schedule-action="time-apply"]').click();
    };
    const choose=async(id,key,value)=>{
      const select=dialog.locator(`select[data-schedule-room="${id}"][data-schedule-room-setting="${key}"]`);
      if(await select.count())await select.selectOption(value);
      else await dialog.locator(`button[data-schedule-room="${id}"][data-schedule-room-setting="${key}"][data-option="${value}"]`).click();
    };
    const assertConfirmed=async()=>{
      assert.equal(await page.evaluate(()=>demo.card._scheduleUnconfirmed==null),true,'the operation must be confirmed by HA');
      assert.equal(await card.locator('.header-notice:not([hidden])').filter({hasText:'The change has not been confirmed by Home Assistant.'}).count(),0,
        'the actual missing-confirmation notice must not be visible');
    };
    const confirm=async()=>{
      await dialog.locator('[data-schedule-action="confirm"]').click();
      await page.waitForFunction(()=>!demo.card.scheduleSending);
      await assertConfirmed();
      await dialog.waitFor({state:'detached'});
    };
    const menu=async(id,action)=>{
      await card.locator(`[data-schedule-menu="${id}"]`).click();
      await card.locator(`[data-schedule-${action}="${id}"]`).click();
    };
    await card.locator('input[data-room]').nth(1).check();await card.locator('input[data-room]').nth(0).check();
    await card.locator('[data-action="schedule-create"]').click();
    assert.equal(await dialog.locator('[data-schedule-source="dyson"]').getAttribute('aria-pressed'),'true');
    assert.equal(await dialog.locator('[data-schedule-room-toggle]').count(),2);
    assert.doesNotMatch(await dialog.innerText(),/stored room selection/);
    assert.deepEqual(await dialog.locator('.schedule-room-list .selection-circle').allTextContents(),['✓','✓'],'native schedule execution order remains unverified');
    await dialog.locator('[data-schedule-source="ha"]').click();
    assert.deepEqual(await page.evaluate(()=>demo.card.scheduleDialog.roomPlan.roomIds),['10','12']);
    await dialog.locator('[data-schedule-source="dyson"]').click();
    await dialog.locator('[data-schedule-day="mon"]').check();await time('09:15');
    await dialog.locator('[data-schedule-room-toggle="12"]').uncheck();await dialog.locator('[data-schedule-room-toggle="10"]').uncheck();
    assert.equal(await dialog.locator('[data-schedule-action="confirm"]').isDisabled(),true,'empty new plans remain blocked');
    const beforeEmptyCreate=await page.evaluate(()=>ns.calls.length);await page.evaluate(()=>demo.card.submitSchedule());
    assert.equal(await page.evaluate(()=>ns.calls.length),beforeEmptyCreate,'direct submission cannot create an empty plan');
    await dialog.locator('[data-schedule-room-toggle="10"]').check();await dialog.locator('[data-schedule-room-toggle="12"]').check();
    await dialog.locator('[data-schedule-room="12"][data-schedule-room-action="expand"]').click();
    await choose('12','cleaning_mode','Mop');await choose('12','water_level','High');
    const overflow=await dialog.evaluate(el=>el.scrollWidth>el.clientWidth+1);assert.equal(overflow,false);
    await card.screenshot({path:`artifacts/hass-native-schedules/create-${theme}-${width}.png`});
    await confirm();
    assert.deepEqual(await page.evaluate(()=>ns.calls.at(-1).data),{device_id:'hd-device',days:['mon'],time:'09:15',
      rooms:['10','12'],room_modes:{'12':{cleaning_mode:'mop_only',hydration:'high'}}});
    assert.equal(await page.evaluate(()=>ns.automations.size),0);
    assert.equal(await page.evaluate(()=>ns.hass.states[ns.fields['12'].cleaning_mode].state),'vacuum_only');
    await card.locator('[data-action="schedules"]').click();
    const row=card.locator('[data-schedule-id="102"]');await row.waitFor();
    assert.deepEqual(await row.locator('.schedule-room-chip').allTextContents(),['Schlafzimmer','Wohnzimmer']);
    await assertConfirmed();
    await menu(102,'edit');
    assert.match(await dialog.innerText(),/Some stored settings are not reported/);
    assert.equal(await page.evaluate(()=>demo.card.scheduleDialog.schedule.roomSettings),undefined);
    await time('10:30');await confirm();
    assert.deepEqual(await page.evaluate(()=>ns.calls.at(-1).data),{device_id:'hd-device',schedule_id:102,days:['mon'],time:'10:30'});
    await row.locator('input[data-schedule-toggle]').uncheck();await page.waitForFunction(()=>!demo.card.scheduleSending);
    await menu(102,'edit');
    await dialog.locator('[data-schedule-room-toggle="10"]').uncheck();
    await dialog.locator('[data-schedule-room-toggle="12"]').uncheck();
    assert.equal(await dialog.locator('[data-schedule-action="confirm"]').isDisabled(),true,'removing every selected room remains blocked');
    const beforeEmptyEdit=await page.evaluate(()=>ns.calls.length);await page.evaluate(()=>demo.card.submitSchedule());
    assert.equal(await page.evaluate(()=>ns.calls.length),beforeEmptyEdit,'direct submission cannot replace a selection with no rooms');
    await dialog.locator('[data-schedule-room-toggle="12"]').check();
    await dialog.locator('[data-schedule-room="12"][data-schedule-room-action="expand"]').click();
    await choose('12','cleaning_mode','Mop');await choose('12','water_level','Medium');await confirm();
    assert.deepEqual(await page.evaluate(()=>ns.calls.at(-1).data.rooms),['12']);
    assert.equal(await page.evaluate(()=>ns.hass.states[ns.sensor].attributes.schedules.at(-1).enabled),false);

    await menu(102,'edit');
    await dialog.locator('[data-schedule-room="12"][data-schedule-room-action="expand"]').click();
    await choose('12','cleaning_mode','Mop');await choose('12','water_level','High');
    const beforeConflict=await page.evaluate(()=>ns.calls.length);
    await page.evaluate(()=>{
      const raw=ns.hass.states[ns.sensor].attributes.schedules.find(row=>row.schedule_id===102);
      Object.assign(raw,{room_ids:[10,12],rooms:['Schlafzimmer','Wohnzimmer']});ns.plans.get(102).rooms=['10','12'];ns.onChange();
    });
    await dialog.locator('[data-schedule-action="confirm"]').click();await page.waitForFunction(()=>!demo.card.scheduleSending);
    assert.match(await dialog.innerText(),/room selection changed outside the card/);
    assert.equal(await dialog.locator('[data-schedule-action="confirm"]').isEnabled(),true);
    assert.deepEqual(await page.evaluate(()=>({calls:ns.calls.length,saved:ns.plans.get(102).rooms,
      opening:demo.card.scheduleDialog.schedule.roomIds,draft:demo.card.scheduleDialog.roomPlan.settings['12'].water_level})),
      {calls:beforeConflict,saved:['10','12'],opening:['12'],draft:'High'},'a conflict keeps the external rooms and local draft without dispatching');
    await page.evaluate(()=>ns.onChange());assert.equal(await page.evaluate(()=>ns.calls.length),beforeConflict,'HA updates do not retry the failed save');
    await card.screenshot({path:`artifacts/hass-native-schedules/conflict-${theme}-${width}.png`});
    await dialog.locator('[data-schedule-action="close"]').first().click();await menu(102,'edit');
    assert.deepEqual(await page.evaluate(()=>demo.card.scheduleDialog.schedule.roomIds),['10','12']);
    await dialog.locator('[data-schedule-room="12"][data-schedule-room-action="expand"]').click();
    await choose('12','cleaning_mode','Mop');await choose('12','water_level','High');await confirm();
    assert.deepEqual(await page.evaluate(()=>ns.calls.at(-1).data),{device_id:'hd-device',schedule_id:102,days:['mon'],time:'10:30',
      room_modes:{'12':{cleaning_mode:'mop_only',hydration:'high'}}},'settings-only recovery sends no replacement room list');
    assert.deepEqual(await page.evaluate(()=>ns.plans.get(102).rooms),['10','12']);
    assert.equal(await page.evaluate(()=>ns.hass.states[ns.sensor].attributes.schedules.at(-1).enabled),false);

    await menu(101,'edit');
    await dialog.locator('[data-schedule-room="12"][data-schedule-room-action="expand"]').click();
    await choose('12','cleaning_mode','Mop');await choose('12','water_level','High');
    const beforeLateChange=await page.evaluate(()=>ns.calls.length);
    await page.evaluate(()=>{
      const call=ns.hass.callService;
      ns.hass.callService=async(...args)=>{
        ns.hass.callService=call;
        const raw=ns.hass.states[ns.sensor].attributes.schedules.find(row=>row.schedule_id===101);
        Object.assign(raw,{room_ids:[10,12],rooms:['Schlafzimmer','Wohnzimmer']});ns.plans.get(101).rooms=['10','12'];
        return call(...args);
      };
      ns.onChange();
    });
    await confirm();
    assert.equal(await page.evaluate(()=>ns.calls.length),beforeLateChange+1,'late external rooms do not cause retries');
    assert.equal(await page.evaluate(()=>Object.hasOwn(ns.calls.at(-1).data,'rooms')),false);
    assert.deepEqual(await page.evaluate(()=>ns.plans.get(101).rooms),['10','12'],'the externally added room survives settings-only saving');
    assert.deepEqual(await page.evaluate(()=>ns.plans.get(101).settings['12']),{cleaning_mode:'mop_only',hydration:'high'});
    await menu(102,'delete');await confirm();assert.equal(await row.count(),0);
    assert.equal(await page.evaluate(()=>ns.plans.has(102)),false);

    for(const mapMetadata of [false,true]) {
      await install(mapMetadata,mapMetadata);
      await page.evaluate(()=>{
        Object.assign(ns.hass.states[ns.sensor].attributes.schedules[0],{rooms:[],room_ids:[],room_selection_complete:true,enabled:false});
        ns.plans.get(101).rooms=[];ns.onChange();
      });
      await card.locator('[data-action="schedules"]').click();await menu(101,'edit');
      assert.equal(await dialog.locator('[data-schedule-room-toggle]:checked').count(),0);
      await dialog.locator('[data-schedule-day="mon"]').uncheck();await dialog.locator('[data-schedule-day="wed"]').check();await time('11:40');
      assert.equal(await dialog.locator('[data-schedule-action="confirm"]').isEnabled(),true,'an unchanged complete empty selection permits time/day editing');
      await confirm();
      assert.deepEqual(await page.evaluate(()=>ns.calls.map(row=>row.data)),[{device_id:'hd-device',schedule_id:101,days:['wed'],time:'11:40'}]);
      assert.deepEqual(await page.evaluate(()=>ns.plans.get(101).rooms),[]);
      assert.equal(await page.evaluate(()=>ns.hass.states[ns.sensor].attributes.schedules[0].enabled),false,'time/day editing preserves activation');
    }

    await install(true);
    await card.locator('input[data-room]').nth(1).check();await card.locator('[data-action="schedule-create"]').click();
    await dialog.locator('[data-schedule-day="tue"]').check();await time('11:00');
    const callsBeforeChange=await page.evaluate(()=>ns.calls.length);
    await page.evaluate(async()=>{
      const {hassMapB}=await import('/tests/hass-maps-fixture.mjs');ns.report(hassMapB);ns.robotMap=hassMapB;ns.onChange();
    });
    assert.equal(await dialog.locator('[data-schedule-action="confirm"]').isDisabled(),true);
    await page.evaluate(()=>demo.card.submitSchedule());
    assert.equal(await page.evaluate(()=>ns.calls.length),callsBeforeChange,'a reported map change blocks the old draft');
    await dialog.locator('[data-schedule-action="close"]').first().click();
    await card.locator('input[data-room]').check();await card.locator('[data-action="schedule-create"]').click();
    assert.equal(await dialog.locator('[data-schedule-source="dyson"]').getAttribute('aria-pressed'),'true');
    assert.equal(await dialog.locator('[data-schedule-room-toggle]').count(),1);
    await dialog.locator('[data-schedule-day="tue"]').check();await time('11:00');await confirm();
    assert.equal(await page.evaluate(()=>ns.plans.get(102).mapId),await page.evaluate(()=>ns.robotMap));
    await card.locator('[data-action="schedules"]').click();await menu(102,'edit');
    assert.equal(await dialog.locator('[data-schedule-room-toggle]').count(),0,'unpublished map IDs do not unlock editing');
    await time('11:15');await confirm();
    assert.equal(await page.evaluate(()=>ns.calls.at(-1).data.rooms),undefined);

    // Reproduce the maintainer's stale-map scenario with a separate robot map.
    await card.locator('#planning-tab-rooms').click();
    await page.evaluate(async()=>{
      const {hassMapA}=await import('/tests/hass-maps-fixture.mjs');ns.report(hassMapA);ns.onChange();
    });
    await card.locator('input[data-room]').nth(0).check();await card.locator('[data-action="schedule-create"]').click();
    await dialog.locator('[data-schedule-day="fri"]').check();await time('12:00');
    await dialog.locator('[data-schedule-action="confirm"]').click();await page.waitForFunction(()=>!demo.card.scheduleSending);
    assert.match(await dialog.innerText(),/Unknown or ambiguous room selection/);
    assert.equal(await page.evaluate(()=>ns.plans.size),2,'the failed action neither creates nor retries a schedule');
    await dialog.locator('[data-schedule-room-toggle="12"]').uncheck();
    await dialog.locator('[data-schedule-room-toggle="10"]').check();await confirm();
    assert.equal(await page.evaluate(()=>[...ns.plans.values()].at(-1).mapId),await page.evaluate(()=>ns.robotMap));
    assert.equal(await page.evaluate(()=>demo.card.nativeScheduleState().schedules.at(-1).mapId),null);
    assert.deepEqual(errors,[]);await page.close();
    console.log(`hass-dyson native rooms: ${theme} ${width}px passed`);
  }
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
