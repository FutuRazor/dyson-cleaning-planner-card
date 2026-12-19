import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {previewServer} from '../scripts/preview.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const server=previewServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try {
  browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
  await mkdir('artifacts/ha-schedule-display',{recursive:true});
  for(const adapter of ['dyson_spot_scrub','hass_dyson'])for(const theme of ['modern','classic'])for(const width of [320,900])for(const fixed of [false,true]){
    const page=await browser.newPage({viewport:{width:Math.max(width,375),height:1300}}),errors=[];
    page.on('pageerror',error=>errors.push(error.stack));page.setDefaultTimeout(15000);
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    await page.locator('#card .room').first().waitFor();
    await page.evaluate(async({adapter,theme,width,fixed})=>{
      const {haScheduleDisplayFixture}=await import('/tests/ha-schedule-display-fixture.mjs');
      window.shared=haScheduleDisplayFixture(adapter);window.adminCard=demo.card;
      const config={...shared.base.config,theme,language:'en',room_color_mode:'cleaning_mode'};
      document.querySelector('.preview-stage').style.setProperty('--preview-width',`${width}px`);
      adminCard.setConfig(config);shared.admin.onChange=()=>{adminCard.hass={...shared.admin.hass};};
      shared.admin.onChange();await adminCard.loadRegistry();
      window.wallCard=document.createElement('dyson-cleaning-planner-card');wallCard.id='wall-card';
      wallCard.style.cssText=`display:block;width:${width}px;max-width:100%;${fixed?'height:680px;':''}`;
      wallCard.setConfig({...config,...(fixed?{grid_options:{columns:12,rows:8}}:{})});
      shared.wall.onChange=()=>{wallCard.hass={...shared.wall.hass};};shared.wall.onChange();
      document.querySelector('.preview-stage').append(wallCard);await wallCard.loadRegistry();
      await wallCard.refreshHaZoneSchedules();wallCard.schedulesView=true;wallCard.render();
    },{adapter,theme,width,fixed});
    const wall=page.locator('#wall-card');
    await page.waitForFunction(()=>wallCard._registryLoaded && !wallCard._loadingRegistry && wallCard.model?.rooms.length);
    await wall.locator('[data-action="schedules"]').click();
    await wall.locator('.schedule-list').waitFor().catch(async error=>{
      console.log(await page.evaluate(()=>({adapter:wallCard.adapter.id,model:wallCard.model,state:wallCard.getScheduleState(),
        zone:wallCard.supportsZone,registry:wallCard.registry,devices:wallCard.devices,view:wallCard.view,html:wallCard.shadowRoot.innerHTML.slice(-1200)})),errors);
      throw error;
    });
    assert.equal(await wall.locator('[data-schedule-source="ha"]').count(),0);
    const before=await page.evaluate(()=>wallCard.getScheduleState().enabledCount);
    await page.evaluate(async()=>{
      const {haZoneAutomation}=await import('/src/ha-zone-schedules.js');
      const {haRoomAutomation}=await import('/src/ha-room-schedules.js');
      window.roomId='dyson_planner_rooms_'+'a'.repeat(32);window.zoneId='dyson_planner_zone_'+'b'.repeat(32);
      for(const [id,kind,build]of [[roomId,'rooms',haRoomAutomation],[zoneId,'zone',haZoneAutomation]]){
        await shared.admin.hass.callApi('POST',`config/automation/config/${id}`,build(id,shared.plan(kind)));
      }
      await adminCard.refreshHaZoneSchedules(true);
    });
    const room=wall.locator('[data-schedule-source="ha"]').filter({has:page.locator('.schedule-room-chip', {hasText:'Bedroom'})});
    const zone=wall.locator('[data-schedule-source="ha"]').filter({hasText:'180 × 120 cm'});
    await room.waitFor();await zone.waitFor();
    assert.equal(await room.locator('.schedule-room-chip').count(),2);
    assert.equal(await zone.locator('.cleaning-phase-dots i').count(),adapter==='dyson_spot_scrub'?2:0);
    assert.equal(await room.locator('.cleaning-phase-dots i').count(),adapter==='dyson_spot_scrub'?2:0);
    assert.equal(await wall.locator('[data-schedule-source="ha"] [data-schedule-menu]').count(),0);
    assert.equal(await wall.locator('[data-schedule-source="ha"] .schedule-menu-trigger svg').count(),0);
    assert.equal(await room.locator('.schedule-readonly').evaluate(el=>getComputedStyle(el).opacity),'1');
    assert.equal(await page.evaluate(()=>wallCard.getScheduleState().enabledCount),before+2);
    await page.evaluate(()=>{
      window.originalWallService=shared.wall.hass.callService;
      shared.wall.hass.callService=async(...args)=>{await new Promise(resolve=>{window.releaseWallSwitch=resolve;});return originalWallService(...args);};
      shared.wall.onChange();
    });
    await room.locator('.schedule-toggle-target').click();
    await room.locator('.schedule-toggle-spinner').waitFor();
    assert.equal(await room.locator('input[data-schedule-toggle]').isDisabled(),true);
    await page.evaluate(()=>{shared.wall.hass.callService=originalWallService;releaseWallSwitch();});
    await page.waitForFunction(()=>!wallCard.scheduleSending);
    assert.equal(await room.locator('input[data-schedule-toggle]').isChecked(),false);
    assert.equal(await page.evaluate(()=>wallCard.getScheduleState().enabledCount),before+1);
    await page.evaluate(()=>{shared.wall.flags.denyControl=true;});
    const callsBeforeRejection=await page.evaluate(()=>shared.wall.serviceCalls.length);
    // A denied switch deliberately remains unchecked; check() would retry it.
    await room.locator('.schedule-toggle-target').click();await page.waitForFunction(()=>!wallCard.scheduleSending);
    assert.equal(await room.locator('input[data-schedule-toggle]').isChecked(),false);
    assert.equal(await page.evaluate(()=>wallCard.error),true);
    assert.equal(await page.evaluate(()=>shared.wall.serviceCalls.length),callsBeforeRejection+1);
    await page.evaluate(()=>{shared.wall.flags.denyControl=false;});
    await room.locator('input[data-schedule-toggle]').check();await page.waitForFunction(()=>!wallCard.scheduleSending);
    assert.equal(await page.evaluate(()=>wallCard.error),false);
    await page.evaluate(async()=>{
      const {haZoneAutomation}=await import('/src/ha-zone-schedules.js');
      const {haRoomAutomation}=await import('/src/ha-room-schedules.js');
      await shared.admin.hass.callApi('POST',`config/automation/config/${roomId}`,haRoomAutomation(roomId,
        {...shared.plan('rooms'),time:'12:45',rooms:['Bedroom <West>','Living room']}));
      await shared.admin.hass.callApi('POST',`config/automation/config/${zoneId}`,haZoneAutomation(zoneId,
        {...shared.plan('zone'),naming:{nameMode:'manual',zoneLabelMode:'manual',zoneLabel:'Esstisch'}}));
      await adminCard.refreshHaZoneSchedules(true);
    });
    const changedRoom=wall.locator(`[data-schedule-id="dyson_planner_rooms_${'a'.repeat(32)}"]`);
    await changedRoom.getByText('Bedroom <West>',{exact:true}).waitFor();
    assert.equal(await changedRoom.locator('time').innerText(),'12:45');
    await wall.getByText('Esstisch',{exact:true}).waitFor();
    assert.equal(await wall.locator('west').count(),0,'dynamic chip text stays escaped');
    const overflow=await wall.locator('.schedule-readonly').evaluateAll(elements=>elements.some(el=>el.scrollWidth>el.clientWidth+1));
    assert.equal(overflow,false,`${adapter}/${theme}/${width}/${fixed} has no horizontal row overflow`);
    await wall.screenshot({path:`artifacts/ha-schedule-display/${adapter}-${theme}-${width}-${fixed?'fixed':'natural'}.png`});
    const writes=await page.evaluate(()=>shared.writes().length);
    await page.evaluate(async()=>{await adminCard.refreshHaZoneSchedules(true);await adminCard.refreshHaZoneSchedules(true);});
    assert.equal(await page.evaluate(()=>shared.writes().length),writes);
    await page.evaluate(async()=>{
      shared.admin.flags.apiReadError=new Error('Temporary outage');await adminCard.refreshHaZoneSchedules(true);
    });
    assert.equal(await wall.locator('[data-schedule-source="ha"]').count(),2);
    await page.evaluate(async()=>{
      delete shared.admin.flags.apiReadError;
      shared.base.automations.get(roomId).actions.push({action:'light.turn_on',target:{entity_id:'light.other'}});
      await adminCard.refreshHaZoneSchedules(true);
    });
    await changedRoom.waitFor({state:'detached'});
    await page.evaluate(()=>{shared.admin.hass.user={id:'former-admin',is_admin:false};shared.admin.onChange();});
    assert.equal(await page.evaluate(()=>adminCard._haZoneConfigs.size),0,'production setter discards raw admin data immediately');
    await page.evaluate(()=>{shared.admin.onChange=null;adminCard.remove();shared.wall.hass.connected=false;shared.wall.onChange();});
    assert.equal(await wall.locator('[data-schedule-source="ha"]').count(),0);
    await page.evaluate(()=>{shared.wall.hass.connected=true;shared.wall.onChange();});
    const persisted=wall.getByText('Esstisch',{exact:true});await persisted.waitFor();
    await wall.locator(`[data-schedule-id="dyson_planner_zone_${'b'.repeat(32)}"] input`).uncheck();
    await page.waitForFunction(()=>!wallCard.scheduleSending);
    assert.equal(await page.evaluate(()=>shared.wall.apiCalls.length),0);
    assert.equal(await page.evaluate(()=>shared.wall.wsCalls.filter(call=>call.type==='frontend/set_system_data').length),0);
    assert.equal(await page.evaluate(()=>[...shared.values.values()].some(value=>JSON.stringify(value).includes('rectangle'))),false);
    assert.deepEqual(errors,[]);
    console.log(`PASS shared HA schedules: ${adapter}, ${theme}, ${width}px, ${fixed?'fixed':'natural'} height`);
    await page.close();
  }
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
