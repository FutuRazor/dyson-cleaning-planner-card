import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {previewServer} from '../scripts/preview.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const server=previewServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try{
  browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
  await mkdir('artifacts/hass-map-schedules',{recursive:true});
  for(const theme of ['modern','classic'])for(const width of [320,900]){
    const page=await browser.newPage({viewport:{width,height:1200}}),errors=[];
    page.on('pageerror',error=>errors.push(error.stack));page.setDefaultTimeout(15000);
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    const card=page.locator('#card');await card.locator('.room').first().waitFor();
    await page.evaluate(async({theme,width})=>{
      const {hassMapSchedulesFixture}=await import('/tests/hass-native-schedules-fixture.mjs');
      window.ms=hassMapSchedulesFixture();ms.onChange=()=>{demo.card.hass={...ms.hass};};
      document.querySelector('.preview-stage').style.setProperty('--preview-width',`${width}px`);
      demo.card.setConfig({...ms.config,theme,language:'en'});ms.onChange();await demo.card.loadRegistry();
    },{theme,width});
    await page.waitForFunction(()=>!demo.card._loadingRegistry&&demo.card.adapter.id==='hass_dyson'&&demo.card.model?.rooms.some(room=>room.roomId==='12'));
    await page.evaluate(async()=>{
      const a12=demo.card.model.rooms.find(room=>room.roomId==='12'),a10=demo.card.model.rooms.find(room=>room.roomId==='10');
      const {hassMapB}=await import('/tests/hass-maps-fixture.mjs');
      demo.card.setConfig({...demo.card.config,room_color_mode:'custom',room_colors:{
        [demo.card.colorKeyForRoom(a12)]:'#123456',[demo.card.colorKeyForRoom(a10)]:'#654321',
        [demo.card.colorKeyForRoom({key:ms.bButton},hassMapB)]:'#abcdef',
      }});ms.onChange();
    });
    const dialog=card.locator('.schedule-dialog');
    const ready=()=>page.waitForFunction(()=>demo.card.getScheduleState().inSync===true);
    const selectMap=async name=>{
      await page.evaluate(async name=>{
        const maps=await import('/tests/hass-maps-fixture.mjs'),id=maps[name];ms.report(id);ms.robotMap=id;ms.onChange();
      },name);await ready();
    };
    const menu=async(id,action)=>{
      await card.locator(`[data-schedule-menu="${id}"]`).click();await card.locator(`[data-schedule-${action}="${id}"]`).click();
    };
    const choose=async(id,key,value)=>{
      const select=dialog.locator(`select[data-schedule-room="${id}"][data-schedule-room-setting="${key}"]`);
      if(await select.count())await select.selectOption(value);
      else await dialog.locator(`button[data-schedule-room="${id}"][data-schedule-room-setting="${key}"][data-option="${value}"]`).click();
    };
    const confirm=async()=>{
      await dialog.locator('[data-schedule-action="confirm"]').click();await page.waitForFunction(()=>!demo.card.scheduleSending);
      assert.equal(await page.evaluate(()=>demo.card._scheduleUnconfirmed==null),true);
      await dialog.waitFor({state:'detached'});
    };
    const count=async expected=>assert.equal(await card.locator('#planning-tab-schedules .schedule-count').innerText(),String(expected));
    const rows=async ids=>assert.deepEqual(await card.locator('.schedule-row').evaluateAll(nodes=>nodes.map(node=>Number(node.dataset.scheduleId))),ids);
    const colour=async(id,expected)=>assert.equal(await card.locator(`#schedule-rooms-${id} .schedule-room-chip`).first().evaluate(el=>el.style.getPropertyValue('--room-color')),expected);
    await ready();await card.locator('[data-action="schedules"]').click();
    await rows([101]);await count(1);await colour(101,'#123456');
    assert.equal(await page.evaluate(()=>ms.hass.states[ms.sensor].attributes.schedules.length),2,'the source sensor still lists both maps');
    await menu(101,'edit');assert.equal(await dialog.locator('[data-schedule-room-toggle]').count(),2);
    await dialog.locator('[data-schedule-room-toggle="10"]').check();
    await dialog.locator('[data-schedule-room="12"][data-schedule-room-action="expand"]').click();
    await choose('12','cleaning_mode','Mop');await choose('12','water_level','High');await confirm();
    assert.deepEqual(await page.evaluate(()=>ms.calls.at(-1).data.rooms),['12','10']);
    await card.screenshot({path:`artifacts/hass-map-schedules/map-a-${theme}-${width}.png`});

    await selectMap('hassMapB');await rows([201]);await count(0);await colour(201,'#abcdef');
    assert.equal(await card.locator('.schedule-countdown').innerText(),'No active schedules');
    await menu(201,'edit');assert.equal(await dialog.locator('[data-schedule-room-toggle]').count(),1);
    assert.deepEqual(await page.evaluate(()=>demo.card.scheduleDialog.schedule.roomIds),['10']);
    await dialog.locator('[data-schedule-room="10"][data-schedule-room-action="expand"]').click();
    await choose('10','cleaning_strategy','Quiet');
    await card.screenshot({path:`artifacts/hass-map-schedules/editor-b-${theme}-${width}.png`});await confirm();
    assert.equal(await page.evaluate(()=>Object.hasOwn(ms.calls.at(-1).data,'rooms')),false);
    assert.deepEqual(await page.evaluate(()=>ms.calls.at(-1).data.room_modes),{'10':{vacuum_power:'quiet'}});
    await card.locator('[data-schedule-toggle="201"]').check();await page.waitForFunction(()=>!demo.card.scheduleSending);await count(1);

    await card.locator('#planning-tab-rooms').click();await card.locator('input[data-room]').check();
    await card.locator('[data-action="schedule-create"]').click();
    await dialog.locator('[data-schedule-day="tue"]').check();await dialog.locator('[data-schedule-time]').click();
    await dialog.locator('[data-schedule-time-part="hour"][data-schedule-time-value="11"]').click();
    await dialog.locator('[data-schedule-time-part="minute"][data-schedule-time-value="0"]').click();
    await dialog.locator('[data-schedule-action="time-apply"]').click();await confirm();
    assert.equal(await page.evaluate(()=>ms.plans.get(102).mapId),await page.evaluate(()=>ms.robotMap));
    await card.locator('[data-action="schedules"]').click();await count(2);
    assert.deepEqual(await card.locator('.schedule-row').evaluateAll(nodes=>nodes.map(node=>Number(node.dataset.scheduleId)).sort()),[102,201]);
    await menu(102,'delete');await confirm();await count(1);
    await menu(201,'delete');await confirm();await count(0);await rows([]);
    assert.equal(await card.locator('.schedule-note').filter({hasText:'No schedules for this map.'}).count(),1);
    assert.equal(await page.evaluate(()=>ms.plans.has(101)),true,'deleting B plans retains A');

    await selectMap('hassMapA');await rows([101]);await count(1);await colour(101,'#123456');
    const beforeMismatch=await page.evaluate(()=>ms.calls.length);
    await page.evaluate(async()=>{const {hassMapB}=await import('/tests/hass-maps-fixture.mjs');ms.reportScope(hassMapB);ms.onChange();});
    assert.equal(await page.evaluate(()=>demo.card.nativeScheduleState().writable),false);await rows([]);
    await page.evaluate(async()=>{
      try{await demo.card.adapter.setSchedule({hass:ms.hass,registry:ms.registry,config:ms.config,id:101,enabled:false});}
      catch(error){window.scopeMismatchError=error.message;}
    });
    assert.match(await page.evaluate(()=>scopeMismatchError),/Schedules are unavailable/);
    assert.equal(await page.evaluate(()=>ms.calls.length),beforeMismatch);
    await selectMap('hassMapA');await rows([101]);

    if(theme==='modern'&&width===320){
      // Real confirmation timeout: the backend creates on B while both frontend
      // sensors initially say A. Published map IDs must prevent false success.
      await card.locator('#planning-tab-rooms').click();
      await card.locator('input[data-room]').nth(1).check();await card.locator('[data-action="schedule-create"]').click();
      await dialog.locator('[data-schedule-day="thu"]').check();await dialog.locator('[data-schedule-time]').click();
      await dialog.locator('[data-schedule-time-part="hour"][data-schedule-time-value="12"]').click();
      await dialog.locator('[data-schedule-time-part="minute"][data-schedule-time-value="0"]').click();
      await dialog.locator('[data-schedule-action="time-apply"]').click();
      const before=await page.evaluate(()=>ms.calls.length);
      await page.evaluate(async()=>{const {hassMapB}=await import('/tests/hass-maps-fixture.mjs');ms.robotMap=hassMapB;});
      await dialog.locator('[data-schedule-action="confirm"]').click();
      await page.waitForFunction(()=>!demo.card.scheduleSending);
      assert.equal(await page.evaluate(()=>demo.card._scheduleUnconfirmed!=null),true);
      assert.match(await card.locator('.header-notice:not([hidden])').innerText(),/has not been confirmed by Home Assistant/);
      assert.equal(await page.evaluate(()=>ms.calls.length),before+1);
      assert.equal(await page.evaluate(()=>[...ms.plans.values()].at(-1).mapId),await page.evaluate(()=>ms.robotMap));
    }
    assert.deepEqual(errors,[]);await page.close();console.log(`hass-dyson map-aware schedules: ${theme} ${width}px passed`);
  }
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
