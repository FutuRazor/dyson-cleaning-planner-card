import test from 'node:test';
import assert from 'node:assert/strict';
import { activityStatus, dockBusy, cleaningView, sendRoomDraft, discover, normalizeConfig } from '../src/core.js';
import { batchFixture } from './fixture.mjs';
import { spotScrubAdapter } from '../src/adapters/spot-scrub.js';

test('Spot start confirmation uses positive cleaning telemetry, not an active display', () => {
  const f=batchFixture(),vacuum=f.hass.states[f.entity];
  for(const state of ['cleaning','paused']) {
    vacuum.state=state;
    assert.equal(spotScrubAdapter.confirmsCleaning(f.hass,f.entity,f.registry),true,state);
  }
  for(const state of ['idle','docked','returning','error','unknown','unavailable']) {
    vacuum.state=state;vacuum.attributes.full_clean_action='MOPPING';
    assert.equal(spotScrubAdapter.confirmsCleaning(f.hass,f.entity,f.registry),false,state);
  }
  vacuum.state='cleaning';f.hass.connected=false;
  assert.equal(spotScrubAdapter.confirmsCleaning(f.hass,f.entity,f.registry),false,'disconnected');
  f.hass.connected=true;vacuum.attributes.restored=true;
  assert.equal(spotScrubAdapter.confirmsCleaning(f.hass,f.entity,f.registry),false,'restored');
  assert.equal(spotScrubAdapter.confirmsCleaning(f.hass,'vacuum.missing',f.registry),false);
});

test('Spot completion requires explicit ready resting telemetry after a tracked return', () => {
  const f=batchFixture(),vacuum=f.hass.states[f.entity];
  for(const state of ['idle','docked']) for(const dock of ['IDLE','DRYING_MOP']) {
    vacuum.state=state;Object.assign(vacuum.attributes,{ready_to_start:true,dock_state:dock,full_clean_action:'MOPPING'});
    assert.equal(spotScrubAdapter.completedCleaning(f.hass,f.entity,f.registry),true,`${state}/${dock}`);
    for(const ready of [false,undefined,'true',1]) {
      vacuum.attributes.ready_to_start=ready;
      assert.equal(spotScrubAdapter.completedCleaning(f.hass,f.entity,f.registry),false,`${state}/${dock}/${ready}`);
    }
  }
  vacuum.attributes.ready_to_start=true;
  for(const state of ['cleaning','paused','returning','error','unknown','unavailable']) {
    vacuum.state=state;
    assert.equal(spotScrubAdapter.completedCleaning(f.hass,f.entity,f.registry),false,state);
  }
  vacuum.state='docked';
  for(const dock of ['WASHING_MOP','COLLECTING_DUST']) {
    vacuum.attributes.dock_state=dock;
    assert.equal(spotScrubAdapter.completedCleaning(f.hass,f.entity,f.registry),false,dock);
  }
  vacuum.attributes.dock_state='IDLE';f.hass.connected=false;
  assert.equal(spotScrubAdapter.completedCleaning(f.hass,f.entity,f.registry),false,'disconnected');
  f.hass.connected=true;vacuum.attributes.restored=true;
  assert.equal(spotScrubAdapter.completedCleaning(f.hass,f.entity,f.registry),false,'restored');
});

test('map switching is a header notice while actual activity and start rejection remain authoritative',async()=>{
  const f=batchFixture(),vacuum=f.hass.states[f.entity];
  Object.assign(vacuum.attributes,{ready_to_start:false,start_block_reason:'map_switching',dock_state:'IDLE'});
  const message='Wait for the map switch to finish before starting a clean.';
  assert.deepEqual(activityStatus(f.hass,f.entity),{notice:message});
  assert.equal(spotScrubAdapter.startBlockReason(f.hass,f.entity),message);
  vacuum.attributes.dock_state='DRYING_MOP';
  const drying=activityStatus(f.hass,f.entity);
  assert.equal(drying.text,'Drying mop roller');assert.equal(drying.drying,true);assert.equal(drying.notice,message);
  vacuum.attributes.dock_state='IDLE';
  const config=normalizeConfig(f.config),model=discover(f.hass,f.registry,config);
  await assert.rejects(sendRoomDraft({hass:f.hass,model,config,selected:[f.ids[0]],draft:{},start:true}),/map switch/);
  assert.deepEqual(f.calls,[]);
  vacuum.attributes.ready_to_start=true;
  assert.equal(activityStatus(f.hass,f.entity),null,'cleared readiness cannot retain a stale map notice');
  vacuum.attributes.ready_to_start=false;vacuum.state='unavailable';
  assert.equal(activityStatus(f.hass,f.entity).notice,undefined,'connection loss is not a map-change explanation');
});

test('live cleaning phase takes precedence over configured mode; missing telemetry stays generic', () => {
  const f = batchFixture(), vacuum = f.hass.states[f.entity];
  vacuum.state = 'cleaning';
  vacuum.attributes.fan_speed = 'Vacuum then Mop';
  for (const [phase, label] of [['VACUUMING', 'Vacuuming'], ['MOPPING', 'Mopping'], ['VACUUMING_AND_MOPPING', 'Vacuuming and mopping'], ['NONE', 'Cleaning']]) {
    vacuum.attributes.full_clean_action = phase;
    assert.equal(activityStatus(f.hass, f.entity).text, label);
  }
  vacuum.state = 'paused';
  assert.equal(activityStatus(f.hass, f.entity).text, 'Paused');
});

test('explicit return telemetry keeps the session through early idle/docked states without confirming Start', async () => {
  for (const state of ['idle','docked']) {
    const f=batchFixture(),vacuum=f.hass.states[f.entity];
    vacuum.state=state;
    Object.assign(vacuum.attributes,{ready_to_start:false,start_block_reason:'returning_or_finishing',dock_state:'IDLE'});
    const view=cleaningView(f.hass,f.entity);
    assert.equal(view.active,true,state);assert.equal(view.returning,true,state);
    assert.equal(view.live,false,'return travel must not confirm a newly requested clean');
    assert.equal(activityStatus(f.hass,f.entity).text,'Returning to dock / finishing cleanup');
    const pending=cleaningView(f.hass,f.entity,true);
    assert.equal(pending.live,false);assert.equal(pending.returning,undefined);assert.equal(pending.title,'Starting clean');
    const config=normalizeConfig(f.config),model=discover(f.hass,f.registry,config);
    await assert.rejects(sendRoomDraft({hass:f.hass,model,config,selected:[f.ids[0]],draft:{},start:true}));
    assert.deepEqual(f.calls,[],'preserving the view never permits another Start');
  }
});

test('return-session override ends on readiness or a confirmed dock cycle and ignores stale reasons', () => {
  const f=batchFixture(),vacuum=f.hass.states[f.entity];
  for(const state of ['idle','docked']) {
    vacuum.state=state;
    for(const phase of ['WASHING_MOP','COLLECTING_DUST','DRYING_MOP']) {
      Object.assign(vacuum.attributes,{ready_to_start:false,start_block_reason:'returning_or_finishing',dock_state:phase});
      assert.equal(cleaningView(f.hass,f.entity).active,false,`${state}/${phase}: station processing returns to planning`);
    }
    vacuum.attributes.dock_state='IDLE';
    for(const ready of [true,undefined,'false']) {
      vacuum.attributes.ready_to_start=ready;
      assert.equal(cleaningView(f.hass,f.entity).active,false,'a stale reason alone cannot retain the session');
    }
    vacuum.attributes.ready_to_start=false;
    for(const reason of ['map_switching','washing_mop','cleaning_job_active','future_reason',undefined]) {
      vacuum.attributes.start_block_reason=reason;
      assert.equal(cleaningView(f.hass,f.entity).active,false,'unrelated readiness vetoes retain their current view');
    }
  }
});

test('dock phases appear in the planner, disappear at idle, and cannot hide errors or disconnection', () => {
  const f = batchFixture(), vacuum = f.hass.states[f.entity];
  for (const phase of ['WASHING_MOP', 'DRYING_MOP', 'COLLECTING_DUST']) {
    vacuum.attributes.dock_state = phase;
    assert.equal(cleaningView(f.hass, f.entity).active, false);
    assert.equal(dockBusy(f.hass, f.entity), true);
    assert.equal(activityStatus(f.hass, f.entity).drying, phase === 'DRYING_MOP');
  }
  vacuum.state = 'error';
  assert.equal(activityStatus(f.hass, f.entity).text, 'Robot needs attention');
  assert.equal(cleaningView(f.hass, f.entity).active, true);
  f.hass.connected = false;
  assert.equal(activityStatus(f.hass, f.entity).text, 'Robot unavailable');
  f.hass.connected = true;
  vacuum.state = 'docked';
  vacuum.attributes.dock_state = 'IDLE';
  vacuum.attributes.full_clean_action = 'MOPPING';
  assert.equal(activityStatus(f.hass, f.entity), null, 'old cleaning telemetry cannot leave a stale status');
});

test('starting during roller washing is rejected before any service call', async () => {
  const f = batchFixture();
  f.hass.states[f.entity].attributes.dock_state = 'WASHING_MOP';
  const config = normalizeConfig(f.config), model = discover(f.hass, f.registry, config);
  await assert.rejects(sendRoomDraft({ hass: f.hass, model, config, selected: [f.ids[0]], draft: {}, start: true }), /dock cycle/);
  assert.equal(f.calls.length, 0);
});


test('start during drying sends the normal batch action and keeps the drying status', async () => {
  const f = batchFixture();
  f.hass.states[f.entity].attributes.dock_state = 'DRYING_MOP';
  const config = normalizeConfig(f.config), model = discover(f.hass, f.registry, config);
  await sendRoomDraft({ hass: f.hass, model, config, selected: [f.ids[0]], draft: {}, start: true });
  assert.equal(f.calls.length, 1);
  assert.equal(f.calls[0].service, 'start_rooms_with_settings');
  assert.equal(activityStatus(f.hass, f.entity).text, 'Drying mop roller');
});


test('a start-ready fault opens the planner without hiding the warning', () => {
  const f = batchFixture(), vacuum = f.hass.states[f.entity];
  vacuum.state = 'error';
  for (const ready of [false, undefined, 'true']) {
    vacuum.attributes.ready_to_start = ready;
    assert.equal(cleaningView(f.hass, f.entity).active, true);
  }
  vacuum.attributes.ready_to_start = true;
  assert.equal(cleaningView(f.hass, f.entity).active, false);
  assert.equal(activityStatus(f.hass, f.entity).text, 'Robot needs attention');
  assert.equal(cleaningView(f.hass, f.entity, true).title, 'Starting clean');
  for (const state of ['cleaning', 'paused', 'returning', 'unavailable']) {
    vacuum.state = state;
    assert.equal(cleaningView(f.hass, f.entity).active, true);
  }
  vacuum.state = 'error';
  f.hass.connected = false;
  assert.equal(cleaningView(f.hass, f.entity).title, 'Robot unavailable');
});


test('a fault allows a batch start only with explicit integration readiness', async () => {
  const f = batchFixture(), vacuum = f.hass.states[f.entity];
  vacuum.state = 'error';
  const config = normalizeConfig(f.config), model = discover(f.hass, f.registry, config);
  const start = () => sendRoomDraft({ hass: f.hass, model, config, selected: [f.ids[0]], draft: {}, start: true });
  for (const ready of [false, undefined, 'true']) {
    vacuum.attributes.ready_to_start = ready;
    await assert.rejects(start(), /ready/);
  }
  assert.equal(f.calls.length, 0);
  vacuum.attributes.ready_to_start = true;
  await start();
  assert.equal(f.calls.length, 1);
  assert.equal(f.calls[0].service, 'start_rooms_with_settings');
});
