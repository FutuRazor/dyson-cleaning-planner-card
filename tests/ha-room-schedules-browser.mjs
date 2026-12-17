import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {previewServer} from '../scripts/preview.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const server=previewServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try{
  browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
  await mkdir('artifacts/ha-room-schedules',{recursive:true});
  for(const theme of ['modern','classic'])for(const width of [320,900]){
    const page=await browser.newPage({viewport:{width,height:1200}}),errors=[];
    page.on('pageerror',error=>errors.push(error.stack));page.setDefaultTimeout(15000);
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    const card=page.locator('#card');await card.locator('.room').first().waitFor();
    await page.evaluate(({theme,width})=>{document.querySelector('.preview-stage').style.setProperty('--preview-width',`${width}px`);demo.card.setConfig({...demo.card.config,theme,language:'en',room_color_mode:'cleaning_mode'});},{theme,width});
    const initial=await page.evaluate(()=>({calls:demo.calls.length,native:demo.card.nativeScheduleState().schedules.length,count:demo.card.getScheduleState().enabledCount,
      prefs:demo.card.roomScheduleSettingsSnapshot()}));
    await card.locator('input[data-room]').nth(1).check();await card.locator('input[data-room]').nth(0).check();
    await card.locator('[data-action="schedule-create"]').click();
    const dialog=card.locator('.schedule-overlay .schedule-dialog');await dialog.waitFor();
    const roomIds=await page.evaluate(()=>[...demo.card.scheduleDialog.roomPlan.roomIds]);
    assert.equal(roomIds.length,2);assert.equal(await dialog.locator('[data-schedule-source="dyson"]').getAttribute('aria-pressed'),'true');
    assert.equal(await dialog.locator('[data-schedule-name]').count(),0);
    await dialog.locator('[data-schedule-source="ha"]').click();
    assert.equal(await dialog.locator('[data-schedule-zone]').count(),0);assert.equal(await dialog.locator('[data-schedule-action="confirm"]').isDisabled(),true);
    await dialog.locator('[data-schedule-name]').fill('Morning rooms');await dialog.locator('[data-schedule-day="mon"]').check();
    await dialog.locator('[data-schedule-time]').click();await dialog.locator('[data-schedule-time-part="hour"][data-schedule-time-value="9"]').click();
    await dialog.locator('[data-schedule-time-part="minute"][data-schedule-time-value="15"]').click();await dialog.locator('[data-schedule-action="time-apply"]').click();
    const choose=async(id,key,value)=>{
      const select=dialog.locator(`select[data-schedule-room="${id}"][data-schedule-room-setting="${key}"]`);
      if(await select.count())await select.selectOption(value);
      else await dialog.locator(`button[data-schedule-room="${id}"][data-schedule-room-setting="${key}"][data-option="${value}"]`).click();
    };
    await dialog.locator(`[data-schedule-room-action="expand"][data-schedule-room="${roomIds[0]}"]`).click();
    await choose(roomIds[0],'cleaning_mode','Vacuum then Mop');await choose(roomIds[0],'cleaning_strategy','Quiet');
    await choose(roomIds[0],'water_level','High');await choose(roomIds[0],'mop_repetitions','Two Passes');
    const snapshot=await page.evaluate(()=>demo.card.haRoomPlanFromDialog());
    await dialog.locator('[data-schedule-source="dyson"]').click();await dialog.locator('[data-schedule-source="ha"]').click();
    assert.deepEqual(await page.evaluate(()=>demo.card.haRoomPlanFromDialog()),snapshot);
    assert.equal(await page.evaluate(()=>demo.automations.size),0,'source selection has no write side effects');
    assert.equal(await dialog.evaluate(el=>el.scrollWidth>el.clientWidth),false);
    await card.screenshot({path:`artifacts/ha-room-schedules/create-${theme}-${width}.png`});
    await dialog.locator('[data-schedule-action="confirm"]').click();await dialog.waitFor({state:'detached'});await page.waitForFunction(()=>!demo.card.scheduleSending);
    const id=await page.evaluate(()=>[...demo.automations.keys()][0]);assert.match(id,/^dyson_planner_rooms_/);
    assert.equal(await page.evaluate(()=>demo.calls.length),initial.calls,'saving does not start cleaning or change native settings');
    assert.equal(await page.evaluate(()=>demo.card.nativeScheduleState().schedules.length),initial.native);
    assert.deepEqual(await page.evaluate(()=>demo.card.roomScheduleSettingsSnapshot()),initial.prefs);
    assert.deepEqual(await page.evaluate(id=>demo.automations.get(id).actions[1].data.room_settings,id),snapshot.roomSettings);
    await card.locator('[data-action="schedules"]').click();
    const row=card.locator(`[data-schedule-id="${id}"]`);await row.waitFor();
    assert.equal(await row.locator('.schedule-source').innerText(),'HA');assert.equal(await row.locator('.schedule-room-chip').count(),2);
    assert.equal(await row.locator('.cleaning-phase-dots i').count(),2);
    assert.equal(await page.evaluate(()=>demo.card.getScheduleState().enabledCount),initial.count+1);
    await card.screenshot({path:`artifacts/ha-room-schedules/list-${theme}-${width}.png`});
    await row.locator('input[data-schedule-toggle]').uncheck();await page.waitForFunction(()=>!demo.card.scheduleSending);
    const entity=await page.evaluate(id=>demo.card.scheduleByToken(id).entity,id);
    assert.equal(await page.evaluate(entity=>demo.hass.states[entity].state,entity),'off');
    await page.evaluate(entity=>demo.hass.callService('automation','turn_on',{entity_id:entity}),entity);await row.locator('input[data-schedule-toggle]').waitFor();
    assert.equal(await row.locator('input[data-schedule-toggle]').isChecked(),true);
    await page.evaluate(async id=>{const raw=structuredClone(demo.automations.get(id));raw.alias='Renamed in HA';await demo.hass.callApi('POST',`config/automation/config/${id}`,raw);},id);
    await page.waitForFunction(id=>demo.card.scheduleByToken(id)?.name==='Renamed in HA',id);
    // General preferences changed after saving: the HA editor must retain its snapshot.
    await page.evaluate(id=>{const room=demo.card.model.rooms.find(room=>room.roomId===id);demo.hass.states[room.settings.cleaning_strategy.entity].state='Boost';demo.card.hass={...demo.hass};},roomIds[0]);
    await row.locator('[data-schedule-menu]').click();await card.locator(`[data-schedule-edit="${id}"]`).click();
    assert.equal(await dialog.locator('[data-schedule-source]').count(),0,'editing keeps the original storage type');
    assert.equal(await dialog.locator('[data-schedule-name]').inputValue(),'Renamed in HA');
    await dialog.locator(`[data-schedule-room-action="expand"][data-schedule-room="${roomIds[0]}"]`).click();
    assert.equal(await page.evaluate(()=>demo.card.haRoomPlanFromDialog().roomSettings[demo.card.scheduleDialog.roomPlan.roomIds[0]].cleaning_strategy),'Quiet');
    await choose(roomIds[0],'cleaning_strategy','Quick');await dialog.locator('[data-schedule-name]').fill('Evening rooms');
    await dialog.locator(`[data-schedule-room-toggle="${roomIds[0]}"]`).uncheck();await dialog.locator(`[data-schedule-room-toggle="${roomIds[0]}"]`).check();
    await dialog.locator('[data-schedule-action="confirm"]').click();await dialog.waitFor({state:'detached'});await page.waitForFunction(()=>!demo.card.scheduleSending);
    assert.equal(await page.evaluate(id=>demo.automations.get(id).alias,id),'Evening rooms');
    assert.deepEqual(await page.evaluate(id=>demo.automations.get(id).actions[1].data.room_ids,id),[...roomIds].reverse());
    assert.equal(await page.evaluate(({id,room})=>demo.automations.get(id).actions[1].data.room_settings[room].cleaning_strategy,{id,room:roomIds[0]}),'Quick');
    await page.evaluate(()=>demo.setMap(demo.maps[1].map_id));await row.waitFor({state:'detached'});
    await page.evaluate(()=>demo.setMap(demo.maps[0].map_id));await row.waitFor();
    if(theme==='modern' && width===320){
      await page.evaluate(()=>{const card=demo.card,parent=card.parentNode;card.remove();parent.append(card);});await row.waitFor();
      await row.locator('[data-schedule-menu]').click();await card.locator(`[data-schedule-edit="${id}"]`).click();
      await dialog.locator('[data-schedule-name]').fill('Discarded map change');await page.evaluate(()=>demo.setMap(demo.maps[1].map_id));await dialog.waitFor({state:'detached'});
      assert.equal(await page.evaluate(id=>demo.automations.get(id).alias,id),'Evening rooms');await page.evaluate(()=>demo.setMap(demo.maps[0].map_id));await row.waitFor();
      await page.evaluate(()=>{window.roomApi=demo.hass.callApi;demo.hass.callApi=async(method,path,...args)=>{if(method==='DELETE')throw new Error('Rejected room deletion');return roomApi(method,path,...args);};demo.card.hass={...demo.hass};});
      await row.locator('[data-schedule-menu]').click();await card.locator(`[data-schedule-delete="${id}"]`).click();
      await dialog.locator('[data-schedule-action="confirm"]').click();await dialog.locator('.schedule-dialog-message').filter({hasText:'Rejected room deletion'}).waitFor();
      assert.equal(await page.evaluate(()=>demo.automations.size),1);await page.evaluate(()=>{demo.hass.callApi=roomApi;demo.card.hass={...demo.hass};});
      await dialog.locator('[data-schedule-action="close"]').first().click();
      // Simulate HA dispatching the persisted room action. This does not execute
      // HA's time/Jinja engine; actual timed execution remains a live check.
      await page.evaluate(async id=>{const action=demo.automations.get(id).actions[1],parts=action.action.split('.');await demo.hass.callService(parts[0],parts[1],action.data);},id);
      await card.locator('.session-footer').waitFor();
      assert.deepEqual(await card.evaluate(c=>({view:c._paintedView,state:c._hass.states[c.config.entity]?.state,
        active:c.adapter.cleaningView(c._hass,c.config.entity,false,c.registry).active,plan:c.requestedPlan})),
      {view:'session',state:'cleaning',active:true,plan:null},'external HA dispatch enters cleaning without inventing a local requested plan');
      assert.equal(await card.locator('.session').isVisible(),false,'Modern Mobile hides the empty external-session information strip');
      assert.equal(await page.evaluate(()=>demo.calls.filter(call=>call.service==='start_rooms_with_settings').length),1);
      await page.evaluate(()=>{demo.setScenario('ready');demo.card.clearPendingStart();demo.card.clearSessionEnd();demo.card.sessionObserved=false;demo.card.update();});
      await card.locator('[data-action="schedules"]').click();await row.waitFor();
    }
    await row.locator('[data-schedule-menu]').click();await card.locator(`[data-schedule-delete="${id}"]`).click();
    assert.match(await dialog.innerText(),/automation from Home Assistant/);
    await dialog.locator('[data-schedule-action="confirm"]').click();await dialog.waitFor({state:'detached'});await page.waitForFunction(()=>!demo.card.scheduleSending);
    assert.equal(await page.evaluate(()=>demo.automations.size),0);assert.equal(await page.evaluate(entity=>!!demo.hass.states[entity],entity),false);
    await card.locator('[data-action="rooms"]').click();await card.locator('[data-action="schedule-create"]').click();
    assert.equal(await dialog.locator('[data-schedule-source="dyson"]').getAttribute('aria-pressed'),'true');await dialog.locator('[data-schedule-action="close"]').first().click();
    await page.evaluate(()=>{demo.hass.user={id:'viewer',is_admin:false};demo.card.hass={...demo.hass};});
    await card.locator('[data-action="schedule-create"]').click();assert.equal(await dialog.locator('[data-schedule-source="ha"]').isDisabled(),true);
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('HA room schedule browser checks passed: Modern/Classic at 320/900 px, storage choice, snapshot settings, chips, toggle/edit/delete, map scope, remount, rejected writes and simulated action dispatch.');
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
