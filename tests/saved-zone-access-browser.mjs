// Offline two-account saved-zone access. No real HA instance or robot is used.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {previewServer} from '../scripts/preview.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const server=previewServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try {
  browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
  await mkdir('artifacts/saved-zone-access',{recursive:true});
  for(const adapter of ['dyson_spot_scrub','hass_dyson'])for(const theme of ['modern','classic'])for(const width of [320,900])for(const fixed of [false,true]){
    const page=await browser.newPage({viewport:{width:Math.max(width,375),height:1300}}),errors=[];
    page.on('pageerror',error=>errors.push(error.stack));page.setDefaultTimeout(15000);
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    await page.locator('#card .room').first().waitFor();
    await page.evaluate(async({adapter,theme,width,fixed})=>{
      const {haScheduleDisplayFixture}=await import('/tests/ha-schedule-display-fixture.mjs');
      const {haZoneScript}=await import('/src/ha-zone-scripts.js');
      const {haSavedZoneDisplayKey}=await import('/src/saved-zone-display.js');
      window.shared=haScheduleDisplayFixture(adapter);window.adminCard=demo.card;adminCard.remove();
      shared.base.hass.states[shared.base.entity].attributes.ready_to_start=true;
      if(adapter==='dyson_spot_scrub')shared.base.hass.services.dyson_spot_scrub.clean_zone={};
      window.savedId='dyson_planner_zone_'+'e'.repeat(32);
      window.savedPlan={...shared.plan('zone'),name:'Desk <North>'};
      window.savedKey=haSavedZoneDisplayKey(savedId);window.originalMap=savedPlan.mapId;
      await shared.admin.hass.callApi('POST',`config/script/config/${savedId}`,haZoneScript(savedId,savedPlan));
      const config={...shared.base.config,theme,language:'en',room_color_mode:'cleaning_mode'};
      window.savedConfig=config;
      document.querySelector('.preview-stage').style.setProperty('--preview-width',`${width}px`);
      window.userCard=document.createElement('dyson-cleaning-planner-card');userCard.id='saved-user-card';
      userCard.style.cssText=`display:block;width:${width}px;max-width:100%;${fixed?'height:680px;':''}`;
      userCard.setConfig({...config,...(fixed?{grid_options:{columns:12,rows:8}}:{})});
      shared.wall.onChange=()=>{userCard.hass={...shared.wall.hass};};shared.sync();
      document.querySelector('.preview-stage').append(userCard);
    },{adapter,theme,width,fixed});
    const user=page.locator('#saved-user-card');
    await page.waitForFunction(()=>userCard._registryLoaded && !userCard._loadingRegistry && userCard.model?.rooms.length);
    await user.locator('[data-action="zones"]').click();
    const zone=user.locator('#planning-panel-zones'),folder=zone.locator('[data-do="saved-zones"]');
    await folder.waitFor();assert.equal(await folder.isEnabled(),true);
    assert.equal(await zone.locator('[data-do="create-ha-schedule"]').isDisabled(),true);
    await folder.click();
    const library=user.locator('.saved-zones-overlay');await library.waitFor();
    await library.getByText('Some saved-zone details are unavailable. An administrator must open this card once to publish existing saved zones.',{exact:true}).waitFor();
    assert.equal(await library.locator('.saved-zone-row').count(),0,'names alone do not reconstruct a zone');
    assert.equal(await page.evaluate(()=>shared.wall.apiCalls.length),0);
    await page.evaluate(async()=>{
      adminCard.setConfig(savedConfig);
      shared.admin.onChange=()=>{adminCard.hass={...shared.admin.hass};};shared.admin.onChange();
      document.querySelector('.preview-stage').prepend(adminCard);
    });
    await page.waitForFunction(()=>adminCard._registryLoaded && !adminCard._loadingRegistry && adminCard.model?.rooms.length);
    await page.evaluate(async()=>{await adminCard.refreshSavedZones(true);await Promise.all([...adminCard._savedDisplayTasks??[]]);});
    const row=library.locator(`[data-saved-zone-id="dyson_planner_zone_${'e'.repeat(32)}"]`);
    await row.waitFor();await row.getByText('Desk <North>',{exact:true}).waitFor();
    assert.equal(await row.locator('.cleaning-phase-dots i').count(),adapter==='dyson_spot_scrub'?2:0);
    assert.equal(await row.locator('[data-saved-zone-load], [data-saved-zone-menu], [data-saved-zone-edit], [data-saved-zone-delete]').count(),0);
    assert.equal(await row.locator('.saved-zone-load').evaluate(el=>getComputedStyle(el).opacity),'1');
    assert.equal(await library.locator('north').count(),0,'script names are escaped');
    const record=await page.evaluate(()=>shared.values.get(savedKey));
    assert.equal(record.widthCm,180);assert.equal(record.heightCm,120);
    for(const field of ['rectangle','raw','sequence','actions','description','water_level','cleaning_strategy']){
      assert.equal(JSON.stringify(record).includes('"'+field+'"'),false,field);
    }
    await page.evaluate(async()=>{
      const {haZoneScript}=await import('/src/ha-zone-scripts.js');
      savedPlan={...savedPlan,name:'Desk <West>',settings:{...savedPlan.settings,clean_type:'mop'}};
      await shared.admin.hass.callApi('POST',`config/script/config/${savedId}`,haZoneScript(savedId,savedPlan));
      await adminCard.refreshSavedZones(true);await Promise.all([...adminCard._savedDisplayTasks??[]]);
    });
    await row.getByText('Desk <West>',{exact:true}).waitFor();
    assert.equal(await row.locator('.cleaning-phase-dots i').count(),0);
    assert.equal(await page.evaluate(()=>userCard.savedZoneById(savedId).settings.clean_type),'mop');
    assert.equal(await library.evaluate(el=>el.scrollWidth>el.clientWidth+1),false);
    await user.screenshot({path:`artifacts/saved-zone-access/${adapter}-${theme}-${width}-${fixed?'fixed':'natural'}.png`});

    // Legacy templates stay visible, but only an explicit admin save installs
    // the runtime target guard needed for non-admin execution.
    await page.evaluate(async()=>{
      const {haZoneScript}=await import('/src/ha-zone-scripts.js');
      const {haZoneReadinessTemplate}=await import('/src/ha-zone-schedules.js');
      window.legacySavedRaw=haZoneScript(savedId,savedPlan);
      legacySavedRaw.description=legacySavedRaw.description.replace('saved zone v2\n','saved zone v1\n');
      legacySavedRaw.sequence[0].value_template=haZoneReadinessTemplate(savedPlan);
      await shared.admin.hass.callApi('POST',`config/script/config/${savedId}`,legacySavedRaw);
      window.legacyReadPosts=shared.admin.apiCalls.filter(([method])=>method==='POST').length;
      await adminCard.refreshSavedZones(true);await Promise.all([...adminCard._savedDisplayTasks??[]]);
    });
    const upgradeNote=library.getByText('An administrator must save older templates once in this card to enable their play buttons for non-admin accounts.',{exact:true});
    await upgradeNote.waitFor();await row.getByText('Desk <West>',{exact:true}).waitFor();
    assert.equal(await row.locator('[data-saved-zone-start]').isDisabled(),true);
    assert.equal(await page.evaluate(()=>shared.values.get(savedKey).startVersion),0);
    assert.equal(await page.evaluate(()=>shared.admin.apiCalls.filter(([method])=>method==='POST').length===legacyReadPosts),true);
    const beforeLegacyStart=await page.evaluate(()=>shared.wall.serviceCalls.length);
    await page.evaluate(async()=>{await userCard.startSavedZone(savedId);});
    assert.equal(await page.evaluate(()=>shared.wall.serviceCalls.length),beforeLegacyStart);
    await page.evaluate(async()=>{
      const {writeHaZoneScript}=await import('/src/ha-zone-scripts.js');
      await writeHaZoneScript(shared.admin.hass,{kind:'edit',id:savedId,plan:savedPlan,baseline:legacySavedRaw});
      await adminCard.refreshSavedZones(true);await Promise.all([...adminCard._savedDisplayTasks??[]]);
    });
    await page.waitForFunction(()=>userCard.savedZoneById(savedId)?.canStart);
    assert.equal(await row.locator('[data-saved-zone-start]').isEnabled(),true);
    assert.equal(await upgradeNote.count(),0);
    assert.equal(await page.evaluate(()=>shared.values.get(savedKey).startVersion),1);

    // A denied script invocation is attempted once and cannot report an accepted
    // zone start. A real cleaning confirmation remains independently necessary.
    const rejectedBefore=await page.evaluate(()=>{shared.wall.flags.denyControl=true;return shared.wall.serviceCalls.length;});
    await row.locator('[data-saved-zone-start]').click();await page.waitForFunction(()=>!userCard.savedZoneStarting);
    assert.equal(await page.evaluate(()=>shared.wall.serviceCalls.length),rejectedBefore+1);
    assert.equal(await page.evaluate(()=>userCard.error),true);
    assert.equal(await page.evaluate(()=>!!userCard.savedZoneError),true);
    assert.equal(await page.evaluate(()=>userCard.requestedPlan?.zone??null),null);
    assert.equal(await library.isVisible(),true);
    await page.evaluate(()=>{shared.wall.flags.denyControl=false;shared.admin.onChange=null;adminCard.remove();
      shared.wall.hass.connected=false;shared.wall.onChange();});
    assert.equal(await folder.isDisabled(),true);
    await page.evaluate(()=>{shared.wall.hass.connected=true;shared.wall.onChange();});
    await folder.click();await library.waitFor();await row.getByText('Desk <West>',{exact:true}).waitFor();

    // Current map, registry identity and metadata must all remain unambiguous.
    const guardedBefore=await page.evaluate(()=>shared.wall.serviceCalls.length);
    await page.evaluate(()=>{
      if(shared.adapter.id==='hass_dyson')shared.base.report('1795665600');
      else shared.base.hass.states[shared.base.entity].attributes.map_id='456';
      shared.sync();
    });
    await page.waitForFunction(()=>!userCard.savedZoneById(savedId));
    await page.evaluate(async()=>{await userCard.startSavedZone(savedId);});
    assert.equal(await page.evaluate(()=>shared.wall.serviceCalls.length),guardedBefore);
    await page.evaluate(()=>{
      if(shared.adapter.id==='hass_dyson')shared.base.report(originalMap);
      else shared.base.hass.states[shared.base.entity].attributes.map_id=originalMap;
      shared.sync();
    });
    await folder.click();await row.waitFor();
    await page.evaluate(async()=>{
      const entry=shared.base.registry.find(value=>value.platform==='script'&&value.unique_id===savedId);
      const duplicate={...entry,entity_id:'script.duplicate_saved_zone'};
      shared.base.registry.push(duplicate);
      shared.base.hass.states[duplicate.entity_id]=structuredClone(shared.base.hass.states[entry.entity_id]);
      shared.sync();await userCard.loadRegistry();await userCard.refreshSavedZones();
    });
    await page.waitForFunction(()=>!userCard.savedZoneById(savedId));
    await page.evaluate(async()=>{await userCard.startSavedZone(savedId);});
    assert.equal(await page.evaluate(()=>shared.wall.serviceCalls.length),guardedBefore);
    await page.evaluate(async()=>{
      shared.base.registry.splice(shared.base.registry.findIndex(entry=>entry.entity_id==='script.duplicate_saved_zone'),1);
      delete shared.base.hass.states['script.duplicate_saved_zone'];shared.sync();
      await userCard.loadRegistry();await userCard.refreshSavedZones();
      window.validSavedRecord=structuredClone(shared.values.get(savedKey));
      const value={...validSavedRecord,rectangle:[0,0,1,1]};shared.values.set(savedKey,value);
      for(const callback of shared.listeners.get(savedKey)??[])callback({value});
    });
    await page.waitForFunction(()=>!userCard.savedZoneById(savedId));
    await page.evaluate(async()=>{await userCard.startSavedZone(savedId);});
    assert.equal(await page.evaluate(()=>shared.wall.serviceCalls.length),guardedBefore);
    await page.evaluate(()=>{
      shared.values.set(savedKey,null);for(const callback of shared.listeners.get(savedKey)??[])callback({value:null});
    });
    assert.equal(await page.evaluate(()=>!!userCard.savedZoneById(savedId)),false);
    await page.evaluate(()=>{
      shared.values.set(savedKey,validSavedRecord);
      for(const callback of shared.listeners.get(savedKey)??[])callback({value:validSavedRecord});
    });
    await row.waitFor();

    // Entity renames are resolved from the freshly fetched registry, not a
    // stored entity ID. No rectangle or cleaning action is sent by this account.
    await page.evaluate(async()=>{
      const entry=shared.base.registry.find(value=>value.platform==='script'&&value.unique_id===savedId);
      const state=shared.base.hass.states[entry.entity_id];delete shared.base.hass.states[entry.entity_id];
      entry.entity_id='script.renamed_saved_template';shared.base.hass.states[entry.entity_id]=state;
      shared.sync();await userCard.loadRegistry();await userCard.refreshSavedZones();
    });
    await row.waitFor();
    const registryBefore=await page.evaluate(()=>shared.wall.wsCalls.filter(call=>call.type==='config/entity_registry/list').length);
    await row.locator('[data-saved-zone-start]').click();
    await page.waitForFunction(()=>!userCard.savedZoneStarting && !userCard.savedZonesOpen);
    assert.equal(await page.evaluate(()=>shared.wall.serviceCalls.length),guardedBefore+1);
    const expectedTarget=await page.evaluate(()=>({version:1,id:savedId,adapter:shared.adapter.id,
      vacuum:savedPlan.vacuum,mapId:savedPlan.mapId,...(savedPlan.backend?{backend:savedPlan.backend}:{})}));
    assert.deepEqual(await page.evaluate(()=>shared.wall.serviceCalls.at(-1)),['script','turn_on',
      {entity_id:'script.renamed_saved_template',variables:{dyson_planner_target:expectedTarget}}]);
    assert.equal(await page.evaluate(()=>shared.wall.wsCalls.filter(call=>call.type==='config/entity_registry/list').length),registryBefore+1);
    assert.equal(await page.evaluate(()=>userCard._zoneStart?.accepted),true);
    assert.equal(await page.evaluate(()=>userCard._zoneStart?.confirmed===true),false,'a completed script is not robot confirmation');
    assert.equal(await page.evaluate(()=>!!userCard._pendingFullscreenStart),true);
    assert.deepEqual(await page.evaluate(()=>userCard.requestedPlan.zone),{widthCm:180,heightCm:120});
    await page.evaluate(()=>{
      const vacuum=shared.base.hass.states[shared.base.entity];vacuum.state='cleaning';
      vacuum.attributes.ready_to_start=false;if(shared.adapter.id==='hass_dyson')vacuum.attributes.raw_state='FULL_CLEANING';
      shared.sync();
    });
    await page.waitForFunction(()=>userCard._zoneStart?.confirmed===true);
    assert.equal(await page.evaluate(()=>userCard._pendingFullscreenStart??null),null);
    assert.equal(await page.evaluate(()=>shared.wall.apiCalls.length),0);
    assert.equal(await page.evaluate(()=>shared.wall.wsCalls.filter(call=>call.type==='frontend/set_system_data').length),0);
    assert.equal(await page.evaluate(()=>shared.wall.wsCalls.some(call=>call.type==='script/config')),false);
    assert.deepEqual(errors,[]);
    console.log(`PASS saved-zone account access: ${adapter}, ${theme}, ${width}px, ${fixed?'fixed':'natural'} height`);
    await page.close();
  }
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
