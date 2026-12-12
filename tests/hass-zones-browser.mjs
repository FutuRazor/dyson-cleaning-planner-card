// Offline UI acceptance; every action and config write goes to an in-memory HA.
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import { mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { previewServer } from '../scripts/preview.mjs';
const {chromium,webkit}=createRequire(import.meta.url)('playwright');
const server=previewServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try {
  browser=process.env.ZONE_BROWSER==='webkit'?await webkit.launch({headless:true}):await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
  await mkdir('artifacts/hass-zones',{recursive:true});
  for(const theme of ['modern','classic'])for(const width of [375,900]) {
    const page=await browser.newPage({viewport:{width,height:1100}}),errors=[],requests=[];
    page.on('pageerror',error=>errors.push(error.stack));page.setDefaultTimeout(15000);
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    const card=page.locator('#card');await card.locator('.room').first().waitFor();
    const png=await page.evaluate(()=>{
      const canvas=document.createElement('canvas');canvas.width=800;canvas.height=400;
      const ctx=canvas.getContext('2d');ctx.fillStyle='#fafafa';ctx.fillRect(0,0,800,400);
      ctx.strokeStyle='#555';ctx.lineWidth=4;ctx.strokeRect(40,40,640,280);
      ctx.beginPath();ctx.moveTo(360,40);ctx.lineTo(360,260);ctx.stroke();
      const original=canvas.toDataURL('image/png').split(',')[1];
      ctx.fillStyle='#2671b8';ctx.fillRect(100,100,8,8);
      return {original,updated:canvas.toDataURL('image/png').split(',')[1]};
    }).then(images=>({original:Buffer.from(images.original,'base64'),updated:Buffer.from(images.updated,'base64')}));
    let servedPng=png.original;
    const hash=createHash('sha256').update(servedPng).digest('hex'),updatedHash=createHash('sha256').update(png.updated).digest('hex');
    await page.route('**/api/image_proxy/**',route=>{
      const url=new URL(route.request().url());requests.push(url);
      return route.fulfill({contentType:'image/png',body:servedPng});
    });
    await page.evaluate(async({theme,width,hash})=>{
      const {hassZonesFixture}=await import('/tests/hass-zones-fixture.mjs');
      const {addHaZoneSchedules}=await import('/tests/ha-zone-schedules-fixture.mjs');
      window.hd=addHaZoneSchedules(hassZonesFixture());
      hd.hass.hassUrl=path=>location.origin+path;
      hd.calibration=structuredClone(hd.hass.states[hd.floor].attributes.map_calibration);
      hd.calibration.image_sha256=hash;
      delete hd.hass.states[hd.floor].attributes.map_calibration;
      hd.onChange=()=>{demo.card.hass={...hd.hass};};
      document.querySelector('.preview-stage').style.setProperty('--preview-width',`${width}px`);
      demo.card.setConfig({...hd.config,theme,language:'de'});demo.card.hass={...hd.hass};await demo.card.loadRegistry();
    },{theme,width,hash});
    await card.locator('[data-action="zones"]').click();
    const zone=card.locator('#planning-panel-zones');
    await page.waitForFunction(()=>demo.card.shadowRoot.querySelector('#planning-panel-zones')?.loadFailed);
    assert.match(await page.evaluate(()=>demo.card.shadowRoot.querySelector('#planning-panel-zones').headerMessage),/Kartenkalibrierung/);
    assert.equal(await zone.locator('[data-do="start"]').isDisabled(),true);
    await page.evaluate(()=>{hd.hass.states[hd.floor].attributes.map_calibration=structuredClone(hd.calibration);hd.onChange();});
    await page.waitForFunction(()=>demo.card.shadowRoot.querySelector('#planning-panel-zones')?.exportReady());
    assert.equal(await zone.evaluate(el=>el.camera),'image.renamed_floor');
    assert.equal(await page.evaluate(()=>demo.card.model.cameraEntity),'image.hass_combined_coverage');
    assert.equal(await zone.locator('[data-do="start"]').isEnabled(),true);
    assert.ok(requests.length>0);assert.ok(requests.every(url=>url.pathname.endsWith('/image.renamed_floor')&&!url.searchParams.has('width')&&!url.searchParams.has('height')));
    await page.screenshot({path:`artifacts/hass-zones/planner-${theme}-${width}.png`});
    const before=await zone.evaluate(el=>el.scheduleZonePlan());
    await page.evaluate(()=>{hd.hass.states[hd.floor].attributes.map_calibration.image_sha256='0'.repeat(64);hd.onChange();});
    assert.equal(await zone.locator('[data-do="start"]').isDisabled(),true);
    assert.equal(await zone.locator('[data-do="refresh"]').isVisible(),true,'a same-map calibration mismatch has a recovery action');
    assert.equal(await zone.locator('[data-do="export-yaml"]').isDisabled(),true);
    await page.evaluate(()=>{hd.hass.states[hd.floor].attributes.map_calibration=structuredClone(hd.calibration);hd.onChange();});
    assert.deepEqual(await zone.evaluate(el=>el.scheduleZonePlan()),before);

    const connectionBefore=await zone.evaluate(el=>{window.zoneConnection=el.hass.connection;return el.objectUrl;});
    servedPng=png.updated;
    await page.evaluate(updatedHash=>{hd.calibration.image_sha256=updatedHash;hd.hass.states[hd.floor].attributes.map_calibration=structuredClone(hd.calibration);hd.onChange();},updatedHash);
    assert.equal(await zone.locator('[data-do="start"]').isDisabled(),true);
    await zone.locator('[data-do="refresh"]').click();
    await page.waitForFunction(()=>demo.card.shadowRoot.querySelector('#planning-panel-zones')?.exportReady());
    assert.equal(await zone.evaluate(el=>el.calibration.image_sha256),updatedHash);
    assert.notEqual(await zone.evaluate(el=>el.objectUrl),connectionBefore,'reload verifies new PNG bytes');
    assert.equal(await zone.evaluate(el=>el.hass.connection===window.zoneConnection),true);
    assert.deepEqual(await zone.evaluate(el=>el.scheduleZonePlan()),before,'hash-only updates preserve the selected metric target');
    assert.equal(await zone.locator('[data-do="refresh"]').isVisible(),false);

    await zone.locator('[data-do="settings"]').click();await zone.locator('[data-do="create-ha-schedule"]').click();
    const dialog=card.locator('.schedule-overlay .schedule-dialog'),editor=dialog.locator('[data-schedule-zone]');
    const rejectStaleSave=async()=>{
      const before=await page.evaluate(()=>({scripts:hd.scripts.size,automations:hd.automations.size,calls:hd.calls.length}));
      await page.evaluate(()=>{
        const state=window.interruptedZoneWrite={call:hd.hass.callApi,entry:hd.registry.find(row=>row.entity_id===hd.dock),renamed:'sensor.dock_during_write',changed:false};
        hd.hass.callApi=async(method,...args)=>{
          if(method==='GET'&&!state.changed&&args[0].endsWith(demo.card.scheduleSending?.request?.id)){
            state.changed=true;state.entry.entity_id=state.renamed;
            hd.hass.states[state.renamed]=hd.hass.states[hd.dock];delete hd.hass.states[hd.dock];hd.onChange();
          }
          return state.call(method,...args);
        };
        hd.onChange();
      });
      await dialog.locator('[data-schedule-action="confirm"]').click();
      await page.waitForFunction(()=>window.interruptedZoneWrite.changed&&!demo.card.scheduleSending);
      assert.equal(await dialog.isVisible(),true);
      const feedback=await page.evaluate(()=>({error:demo.card.error,message:demo.card.t(demo.card.message),detail:demo.card.t(demo.card.scheduleDialog.error),
        key:demo.card.message.key,kind:demo.card.scheduleDialog.zoneKind,scripts:hd.scripts.size,automations:hd.automations.size,calls:hd.calls.length}));
      assert.equal(feedback.error,true,JSON.stringify(feedback));assert.ok(feedback.detail.length>0);assert.equal(feedback.message,feedback.detail);
      assert.equal(feedback.key,feedback.kind==='saved'?'Saved zone request failed. Check the script before trying again. {error}':'HA schedule request failed. Check the automation before trying again. {error}');
      assert.equal(await dialog.locator('.schedule-dialog-message').innerText(),feedback.detail,'error is visible after the busy operation clears');
      assert.deepEqual({scripts:feedback.scripts,automations:feedback.automations,calls:feedback.calls},before,'the rejected write changes no plan and sends no robot action');
      if(width===375)await card.screenshot({path:`artifacts/hass-zones/stale-${feedback.kind}-${theme}.png`});
      await page.evaluate(()=>{
        const state=window.interruptedZoneWrite;hd.hass.callApi=state.call;state.entry.entity_id=hd.dock;
        hd.hass.states[hd.dock]=hd.hass.states[state.renamed];delete hd.hass.states[state.renamed];hd.onChange();
      });
      await page.waitForFunction(()=>demo.card.scheduleDialog?.zoneReady);
    };
    await editor.locator('.area').waitFor({state:'visible'});
    await dialog.locator('[data-zone-kind="saved"]').click();
    await dialog.locator('[data-schedule-name]').fill('Unter dem Esstisch');
    await editor.locator('#zone-mode').selectOption('vacuumThenMop');
    await editor.locator('[data-passes="2"]').click();
    await page.waitForFunction(()=>demo.card.scheduleDialog?.zoneReady);
    await rejectStaleSave();
    await dialog.locator('[data-schedule-action="confirm"]').click();await dialog.waitFor({state:'detached'});
    await page.waitForFunction(()=>!demo.card.scheduleSending);
    const library=card.locator('.saved-zones-overlay');await library.waitFor();
    assert.equal(await page.evaluate(()=>hd.calls.length),0);
    assert.equal(await page.evaluate(()=>[...hd.scripts.values()][0].sequence[1].action),'hass_dyson.start_target_clean');
    await library.locator('[data-saved-zone-start]').click();await page.waitForFunction(()=>!demo.card.savedZoneStarting);
    assert.equal(await page.evaluate(()=>hd.calls[0].domain),'script');
    assert.deepEqual(await page.evaluate(()=>hd.calls[1]),await page.evaluate(()=>({domain:'hass_dyson',service:'start_target_clean',data:[...hd.scripts.values()][0].sequence[1].data})));
    await page.evaluate(()=>{demo.card.clearPendingStart();demo.card.zoneView=true;hd.onChange();});
    await zone.locator('[data-do="saved-zones"]').click();
    await library.locator('[data-saved-zone-menu]').click();await library.locator('[data-saved-zone-edit]').click();
    await editor.locator('.area').waitFor({state:'visible'});
    await dialog.locator('[data-schedule-name]').fill('Esstisch');
    await dialog.locator('[data-schedule-action="confirm"]').click();await dialog.waitFor({state:'detached'});
    await page.waitForFunction(()=>!demo.card.scheduleSending);
    assert.equal(await page.evaluate(()=>[...hd.scripts.values()][0].alias),'Esstisch');
    assert.equal(await page.evaluate(()=>[...demo.card._savedConfigs.values()][0].backend.integration),'hass_dyson');
    await library.locator('[data-saved-zone-load]').click();await library.waitFor({state:'detached'});
    await page.waitForFunction(()=>!demo.card.savedZoneLoading);
    assert.equal(await zone.evaluate(el=>el.mode),'vacuumThenMop');

    await zone.locator('[data-do="settings"]').click();await zone.locator('[data-do="create-ha-schedule"]').click();
    await editor.locator('.area').waitFor({state:'visible'});
    await dialog.locator('[data-schedule-name]').fill('Abends am Tisch');
    await dialog.locator('.schedule-days label').first().click();
    await dialog.locator('[data-schedule-action="time-open"]').click();
    await dialog.locator('[data-schedule-time-part="hour"][data-schedule-time-value="19"]').click();
    await dialog.locator('[data-schedule-time-part="minute"][data-schedule-time-value="30"]').click();
    await dialog.locator('[data-schedule-action="time-apply"]').click();
    await page.waitForFunction(()=>demo.card.scheduleDialog?.zoneReady);
    await page.screenshot({path:`artifacts/hass-zones/schedule-${theme}-${width}.png`});
    await rejectStaleSave();
    await dialog.locator('[data-schedule-action="confirm"]').click();await dialog.waitFor({state:'detached'});
    await page.waitForFunction(()=>!demo.card.scheduleSending);
    assert.equal(await page.evaluate(()=>hd.automations.size),1);
    assert.equal(await page.evaluate(()=>[...hd.automations.values()][0].actions[0].action),'hass_dyson.start_target_clean');
    await card.locator('[data-action="schedules"]').click();
    await card.locator('.schedule-row').waitFor();
    assert.match(await card.locator('.schedule-row').innerText(),/19:30/);
    await card.locator('[data-action="zones"]').click();
    await page.waitForFunction(()=>demo.card.shadowRoot.querySelector('#planning-panel-zones')?.exportReady());
    await zone.locator('[data-do="saved-zones"]').click();
    await library.locator('[data-saved-zone-menu]').click();await library.locator('[data-saved-zone-delete]').click();
    await dialog.locator('[data-schedule-action="confirm"]').click();await dialog.waitFor({state:'detached'});
    await page.waitForFunction(()=>!demo.card.scheduleSending);
    assert.equal(await page.evaluate(()=>hd.scripts.size),0);assert.equal(await page.evaluate(()=>hd.automations.size),1);
    await library.locator('[data-saved-zone-close]').click();
    await page.evaluate(()=>{hd.hass.states[hd.dock].state='WASHING_MOP';hd.onChange();});
    assert.equal(await zone.locator('[data-do="start"]').isDisabled(),true);
    await page.evaluate(()=>{hd.hass.states[hd.dock].state='DRYING_MOP';hd.onChange();});
    assert.equal(await zone.locator('[data-do="start"]').isEnabled(),true);
    const count=await page.evaluate(()=>hd.calls.length);
    await zone.locator('[data-do="start"]').click();
    await page.waitForFunction(count=>hd.calls.length>count,count);
    const call=await page.evaluate(()=>hd.calls.at(-1));
    assert.equal(call.domain,'hass_dyson');assert.equal(call.service,'start_target_clean');assert.equal(call.data.device_id,'hd-device');
    assert.equal(call.data.cleaning_mode,'vacuumThenMop');assert.equal(call.data.dry_passes,1);
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('hass-dyson zone UI passed: both themes, mobile/desktop, calibration recovery, targets, saved zones and HA schedules.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
