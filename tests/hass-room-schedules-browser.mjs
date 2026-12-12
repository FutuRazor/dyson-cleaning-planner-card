// Offline HA configuration/dispatch simulation; no real robot or HA scheduler.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {previewServer} from '../scripts/preview.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const server=previewServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try {
  browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
  await mkdir('artifacts/hass-room-schedules',{recursive:true});
  for(const theme of ['modern','classic'])for(const width of [375,900]) {
    const page=await browser.newPage({viewport:{width,height:1200}}),errors=[];
    page.on('pageerror',error=>errors.push(error.stack));page.setDefaultTimeout(15000);
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    const card=page.locator('#card');await card.locator('.room').first().waitFor();
    await page.evaluate(async({theme,width})=>{
      const {hassRoomSchedulesFixture}=await import('/tests/hass-room-schedules-fixture.mjs');
      window.hd=hassRoomSchedulesFixture({multiMap:false});
      hd.onChange=()=>{demo.card.hass={...hd.hass};};
      document.querySelector('.preview-stage').style.setProperty('--preview-width',`${width}px`);
      demo.card.setConfig({...hd.config,theme,language:'en'});hd.onChange();await demo.card.loadRegistry();
    },{theme,width});
    assert.equal(await card.locator('[data-action="zones"]').count(),0,'room schedules need neither zone actions nor calibration');
    await card.locator('input[data-room]').nth(0).check();await card.locator('input[data-room]').nth(1).check();
    const markers=theme==='modern'?card.locator('.rooms .room-head .selection-circle'):card.locator('.rooms .room-head .name .status');
    const orderText=theme==='modern'?['1','2']:['(1)','(2)'];
    assert.deepEqual(await markers.allTextContents(),orderText);
    await card.locator('input[data-room]').nth(0).uncheck();await card.locator('input[data-room]').nth(0).check();
    assert.deepEqual(await markers.allTextContents(),[...orderText].reverse());
    await card.locator('input[data-room]').nth(1).uncheck();await card.locator('input[data-room]').nth(1).check();
    assert.deepEqual(await markers.allTextContents(),orderText);
    await card.locator('[data-action="schedule-create"]').click();
    const dialog=card.locator('.schedule-overlay .schedule-dialog');await dialog.waitFor();
    assert.equal(await dialog.locator('[data-schedule-source="dyson"]').getAttribute('aria-pressed'),'true');
    assert.match(await dialog.innerText(),/stored room selection/);
    assert.equal(await dialog.locator('[data-schedule-room-toggle]').count(),0,'native schedules retain their existing selection limitation');
    await dialog.locator('[data-schedule-source="ha"]').click();
    assert.equal(await dialog.locator('[data-schedule-room-toggle]').count(),2);
    assert.doesNotMatch(await dialog.innerText(),/stored room selection/);
    assert.deepEqual(await dialog.locator('.schedule-room-list .selection-circle').allTextContents(),['1','2'],'confirmed Spot+Scrub room order is numbered');
    await dialog.locator('[data-schedule-room-toggle="12"]').uncheck();await dialog.locator('[data-schedule-room-toggle="12"]').check();
    assert.deepEqual(await dialog.locator('.schedule-room-list .selection-circle').allTextContents(),['2','1']);
    await dialog.locator('[data-schedule-room-toggle="10"]').uncheck();await dialog.locator('[data-schedule-room-toggle="10"]').check();
    await dialog.locator('[data-schedule-name]').fill('Morning rooms');
    await dialog.locator('[data-schedule-day="mon"]').check();
    await dialog.locator('[data-schedule-time]').click();
    await dialog.locator('[data-schedule-time-part="hour"][data-schedule-time-value="9"]').click();
    await dialog.locator('[data-schedule-time-part="minute"][data-schedule-time-value="15"]').click();
    await dialog.locator('[data-schedule-action="time-apply"]').click();
    const choose=async(id,key,value)=>{
      const select=dialog.locator(`select[data-schedule-room="${id}"][data-schedule-room-setting="${key}"]`);
      if(await select.count())await select.selectOption(value);
      else await dialog.locator(`button[data-schedule-room="${id}"][data-schedule-room-setting="${key}"][data-option="${value}"]`).click();
    };
    await dialog.locator('[data-schedule-room-action="expand"][data-schedule-room="12"]').click();
    await choose('12','cleaning_mode','Mop');await choose('12','water_level','High');await choose('12','mop_repetitions','Two Passes');
    const snapshot=await page.evaluate(()=>demo.card.haRoomPlanFromDialog());
    await dialog.locator('[data-schedule-source="dyson"]').click();
    assert.equal(await dialog.locator('[data-schedule-room-toggle]').count(),0);
    await dialog.locator('[data-schedule-source="ha"]').click();
    assert.deepEqual(await page.evaluate(()=>demo.card.haRoomPlanFromDialog()),snapshot);
    assert.equal(await page.evaluate(()=>hd.calls.length),0);
    await card.screenshot({path:`artifacts/hass-room-schedules/create-${theme}-${width}.png`});
    await dialog.locator('[data-schedule-room-action="expand"][data-schedule-room="12"]').scrollIntoViewIfNeeded();
    await card.screenshot({path:`artifacts/hass-room-schedules/rooms-${theme}-${width}.png`});
    await dialog.locator('[data-schedule-action="confirm"]').click();await dialog.waitFor({state:'detached'});
    await page.waitForFunction(()=>!demo.card.scheduleSending);
    const id=await page.evaluate(()=>[...hd.automations.keys()][0]);
    assert.equal(await page.evaluate(()=>hd.calls.length),0,'creating a plan writes only the HA automation');
    assert.equal(await page.evaluate(()=>hd.hass.states[hd.sensor].attributes.schedules.length),1);
    assert.equal(await page.evaluate(id=>hd.automations.get(id).actions[1].action,id),'hass_dyson.set_room_cleaning_modes');
    assert.deepEqual(await page.evaluate(id=>hd.automations.get(id).actions[3].data.zones,id),['12','10']);
    await card.locator('[data-action="schedules"]').click();
    const row=card.locator(`[data-schedule-id="${id}"]`);await row.waitFor();
    assert.equal(await row.locator('.schedule-source').innerText(),'HA');assert.equal(await row.locator('.schedule-room-chip').count(),2);
    await row.locator('input[data-schedule-toggle]').uncheck();await page.waitForFunction(()=>!demo.card.scheduleSending);
    assert.equal(await row.locator('input[data-schedule-toggle]').isChecked(),false);
    await row.locator('[data-schedule-menu]').click();await card.locator(`[data-schedule-edit="${id}"]`).click();
    assert.equal(await dialog.locator('[data-schedule-source]').count(),0);
    await dialog.locator('[data-schedule-name]').fill('Evening rooms');
    await dialog.locator('[data-schedule-room-action="expand"][data-schedule-room="12"]').click();
    await choose('12','water_level','Medium');
    await dialog.locator('[data-schedule-action="confirm"]').click();await dialog.waitFor({state:'detached'});
    await page.waitForFunction(()=>!demo.card.scheduleSending);
    assert.equal(await page.evaluate(id=>hd.automations.get(id).alias,id),'Evening rooms');
    assert.equal(await row.locator('input[data-schedule-toggle]').isChecked(),false,'editing retains the enabled state');
    assert.equal(await page.evaluate(id=>hd.automations.get(id).actions[1].data.room_modes['12'].hydration,id),'medium');
    await page.evaluate(async()=>{
      const {hassMapB}=await import('/tests/hass-maps-fixture.mjs');
      hd.registry.push(...hd.otherMapEntries);hd.hass.entities=Object.fromEntries(hd.registry.map(row=>[row.entity_id,row]));
      await demo.card.loadRegistry();hd.report(hassMapB);hd.onChange();
    });
    await row.waitFor({state:'detached'});
    await page.evaluate(async()=>{const {hassMapA}=await import('/tests/hass-maps-fixture.mjs');hd.report(hassMapA);hd.onChange();});
    await row.waitFor();
    await card.screenshot({path:`artifacts/hass-room-schedules/list-${theme}-${width}.png`});
    // Lack of native schedule actions must not disable HA-only room creation.
    await page.evaluate(()=>{delete hd.hass.services.hass_dyson.set_robot_schedule;hd.onChange();});
    await card.locator('[data-action="rooms"]').click();
    await card.locator('input[data-room]').first().check();await card.locator('[data-action="schedule-create"]').click();
    assert.equal(await dialog.locator('[data-schedule-source="ha"]').getAttribute('aria-pressed'),'true');
    assert.equal(await dialog.locator('[data-schedule-source="dyson"]').isDisabled(),true);
    await dialog.locator('[data-schedule-action="close"]').first().click();
    await card.locator('[data-action="schedules"]').click();await row.waitFor();
    const calls=await page.evaluate(()=>hd.calls.length);
    // Dispatch the persisted sequential service steps against fixture telemetry.
    await page.evaluate(async id=>{
      const {hassDysonAdapter:adapter}=await import('/src/adapters/hass-dyson.js');
      const raw=hd.automations.get(id);
      for(const action of raw.actions) {
        if(action.condition) {if(adapter.startBlockReason(hd.hass,hd.entity,hd.registry))break;}
        else {const [domain,service]=action.action.split('.');await hd.hass.callService(domain,service,action.data);}
      }
    },id);
    assert.deepEqual(await page.evaluate(calls=>hd.calls.slice(calls).map(row=>row.service),calls),['set_room_cleaning_modes','start_zone_clean']);
    await row.locator('[data-schedule-menu]').click();await card.locator(`[data-schedule-delete="${id}"]`).click();
    await dialog.locator('[data-schedule-action="confirm"]').click();await dialog.waitFor({state:'detached'});
    await page.waitForFunction(()=>!demo.card.scheduleSending);
    assert.equal(await page.evaluate(()=>hd.automations.size),0);assert.equal(await page.evaluate(()=>hd.hass.states[hd.sensor].attributes.schedules.length),1);
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('hass-dyson HA room schedules passed: both themes, mobile/desktop, source choice, snapshot, CRUD, map scope and sequential dispatch.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
