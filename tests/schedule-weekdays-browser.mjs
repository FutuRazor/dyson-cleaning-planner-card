// Offline preview/HA fixtures only; no real schedules or robot commands.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {previewServer} from '../scripts/preview.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const server=previewServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
const monday=['mon','tue','wed','thu','fri','sat','sun'],sunday=['sun','mon','tue','wed','thu','fri','sat'];
const mondayTitles=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const sundayTitles=['Sunday',...mondayTitles.slice(0,6)];
try {
  browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
  await mkdir('artifacts/schedule-weekdays',{recursive:true});
  for(const adapter of ['spot','hass'])for(const theme of ['modern','classic'])for(const width of [375,900]) {
    const page=await browser.newPage({viewport:{width,height:1200}}),errors=[];
    page.on('pageerror',error=>errors.push(error.stack));page.setDefaultTimeout(15000);
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    const card=page.locator('#card');await card.locator('.room').first().waitFor();
    await page.evaluate(async({adapter,theme,width})=>{
      window.weekdayCard=demo.card;
      window.weekdayFixture=adapter==='hass'?(await import('/tests/hass-room-schedules-fixture.mjs')).hassRoomSchedulesFixture({multiMap:false}):demo;
      if(adapter==='hass')weekdayFixture.onChange=()=>{weekdayCard.hass={...weekdayFixture.hass};};
      weekdayFixture.hass.locale={language:'de-DE',first_weekday:'sunday'};
      document.querySelector('.preview-stage').style.setProperty('--preview-width',`${width}px`);
      weekdayCard.setConfig({...weekdayFixture.config,theme,language:'en',show_camera:false});
      weekdayCard.hass={...weekdayFixture.hass};await weekdayCard.loadRegistry();
    },{adapter,theme,width});
    const setLocale=locale=>page.evaluate(locale=>{weekdayFixture.hass.locale=locale;weekdayCard.hass={...weekdayFixture.hass};},locale);
    const order=()=>card.locator('[data-schedule-day]').evaluateAll(nodes=>nodes.map(node=>node.dataset.scheduleDay));
    const checked=()=>card.locator('[data-schedule-day]:checked').evaluateAll(nodes=>nodes.map(node=>node.dataset.scheduleDay).sort());
    const titles=()=>card.locator('.schedule-row').first().locator('.schedule-day').evaluateAll(nodes=>nodes.map(node=>node.title));
    const close=()=>card.locator('[data-schedule-action="close"]').first().click();
    const edit=async id=>{await card.locator(`[data-schedule-menu="${id}"]`).click();await card.locator(`[data-schedule-edit="${id}"]`).click();};
    const chooseTime=async()=>{
      await card.locator('[data-schedule-time]').click();
      await card.locator('[data-schedule-time-part="hour"][data-schedule-time-value="12"]').click();
      await card.locator('[data-schedule-time-part="minute"][data-schedule-time-value="15"]').click();
      await card.locator('[data-schedule-action="time-apply"]').click();
    };
    const baseline=await page.evaluate(()=>({calls:weekdayFixture.calls.length,days:weekdayCard.nativeScheduleState().schedules.map(row=>row.days)}));
    await card.locator('[data-action="schedules"]').click();
    assert.deepEqual(await titles(),sundayTitles);
    const selectedBefore=await card.locator('.schedule-row').first().locator('.schedule-day.selected').evaluateAll(nodes=>nodes.map(node=>node.title).sort());
    await card.screenshot({path:`artifacts/schedule-weekdays/${adapter}-${theme}-${width}-overview.png`});
    for(const [locale,expected]of [[{first_weekday:'monday',language:'en-US'},mondayTitles],
      [{first_weekday:'language',language:'en-US'},sundayTitles],[{first_weekday:'language',language:'en-GB'},mondayTitles]]) {
      await setLocale(locale);assert.deepEqual(await titles(),expected);
      assert.deepEqual(await card.locator('.schedule-row').first().locator('.schedule-day.selected').evaluateAll(nodes=>nodes.map(node=>node.title).sort()),selectedBefore);
    }
    await setLocale({first_weekday:'sunday',language:'de-DE'});
    const nativeId=await page.evaluate(()=>weekdayCard.nativeScheduleState().schedules[0].id);
    await edit(nativeId);assert.deepEqual(await order(),sunday);
    assert.equal(await page.evaluate(()=>weekdayCard.shadowRoot.activeElement?.dataset.scheduleDay),'sun');
    const original=await checked();
    await setLocale({first_weekday:'monday',language:'en-US'});
    assert.deepEqual(await order(),monday);assert.deepEqual(await checked(),original);
    await close();
    assert.deepEqual(await page.evaluate(()=>weekdayCard.nativeScheduleState().schedules.map(row=>row.days)),baseline.days);
    assert.equal(await page.evaluate(()=>weekdayFixture.calls.length),baseline.calls,'locale changes and discarded edits send no actions');

    await setLocale({first_weekday:'sunday',language:'de-DE'});
    await card.locator('[data-action="rooms"]').click();await card.locator('input[data-room]').first().check();
    await card.locator('[data-action="schedule-create"]').click();assert.deepEqual(await order(),sunday);
    await card.locator('[data-schedule-day="sun"]').check();await card.locator('[data-schedule-day="mon"]').check();
    await chooseTime();await card.locator('[data-schedule-source="ha"]').click();
    assert.deepEqual(await order(),sunday);assert.deepEqual(await checked(),['mon','sun']);
    await card.locator('[data-schedule-name]').fill('Regional rooms');
    await card.screenshot({path:`artifacts/schedule-weekdays/${adapter}-${theme}-${width}-editor.png`});
    await card.locator('[data-schedule-action="confirm"]').click();await card.locator('.schedule-dialog').waitFor({state:'detached'});
    await page.waitForFunction(()=>!weekdayCard.scheduleSending);
    const roomId=await page.evaluate(()=>weekdayCard.getScheduleState().schedules.find(row=>row.source==='ha'&&row.name==='Regional rooms').id);
    assert.deepEqual(await page.evaluate(id=>weekdayFixture.automations.get(id).conditions[0].weekday,roomId),['mon','sun']);
    assert.equal(await page.evaluate(()=>weekdayFixture.calls.length),baseline.calls,'HA creation makes no robot call');
    await card.locator('[data-action="schedules"]').click();await edit(roomId);
    assert.deepEqual(await order(),sunday);assert.deepEqual(await checked(),['mon','sun']);
    await setLocale({first_weekday:'monday',language:'en-US'});
    assert.deepEqual(await order(),monday);assert.deepEqual(await checked(),['mon','sun']);await close();

    if(adapter==='spot') {
      await setLocale({first_weekday:'sunday',language:'de-DE'});
      await card.locator('[data-action="zones"]').click();
      await page.waitForFunction(()=>weekdayCard.shadowRoot.querySelector('#planning-panel-zones')?.exportReady());
      const zone=card.locator('#planning-panel-zones');await zone.locator('[data-do="settings"]').click();
      await zone.locator('[data-do="create-ha-schedule"]').click();assert.deepEqual(await order(),sunday);
      await card.locator('[data-schedule-name]').fill('Regional zone');
      await card.locator('[data-schedule-day="sun"]').check();await card.locator('[data-schedule-day="mon"]').check();await chooseTime();
      await page.waitForFunction(()=>weekdayCard.scheduleDialog?.zoneReady);
      await card.locator('[data-schedule-action="confirm"]').click();await card.locator('.schedule-dialog').waitFor({state:'detached'});
      await page.waitForFunction(()=>!weekdayCard.scheduleSending);
      const zoneId=await page.evaluate(()=>weekdayCard.getScheduleState().schedules.find(row=>row.source==='ha'&&row.name==='Regional zone').id);
      assert.deepEqual(await page.evaluate(id=>weekdayFixture.automations.get(id).conditions[0].weekday,zoneId),['mon','sun']);
      await card.locator('[data-action="schedules"]').click();await edit(zoneId);
      assert.deepEqual(await order(),sunday);assert.deepEqual(await checked(),['mon','sun']);
      await setLocale({first_weekday:'monday',language:'en-US'});
      assert.deepEqual(await order(),monday);assert.deepEqual(await checked(),['mon','sun']);await close();
    }
    await setLocale({first_weekday:'sunday',language:'en-GB'});
    await page.evaluate(()=>weekdayCard.setConfig({...weekdayCard.config,language:'de'}));
    assert.equal((await titles())[0],'Sonntag','card translations preserve the HA week-start preference');
    assert.equal(await page.evaluate(()=>weekdayFixture.calls.length),baseline.calls);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('Schedule week-start browser checks passed: HA Monday/Sunday/automatic regions, live changes, labels/selections/focus, native and HA room/zone creation/editing, canonical automation days and no robot calls (both adapters, Modern/Classic, 375/900 px).');
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
