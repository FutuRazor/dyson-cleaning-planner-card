// Regression cases for FutuRazor/dyson-cleaning-planner-card PR #63, head 4335513.
// Place this file next to ha-schedule-display-fixture.mjs in tests/.
// Run from the repository root with Node 22+
// node --test --test-timeout=15000 tests/ha-schedule-display-regressions.test.mjs
//
// All seven cases assert the desired behavior and fail on the original PR head.
// Uses the repository's in-memory sessions only. No HA instance or device is contacted.

import test from 'node:test';
import assert from 'node:assert/strict';
import {setImmediate as nextTurn} from 'node:timers/promises';
import {haZoneAutomation, readHaZoneAutomation} from '../src/ha-zone-schedules.js';
import {haRoomAutomation, readHaRoomAutomation} from '../src/ha-room-schedules.js';
import {haScheduleDisplayKey, readHaScheduleDisplay} from '../src/ha-schedule-display.js';
import {haScheduleDisplayFixture, haScheduleDisplayCard} from './ha-schedule-display-fixture.mjs';

const rooms = {kind: 'rooms', id: 'dyson_planner_rooms_' + 'a'.repeat(32), build: haRoomAutomation};
const zone = {kind: 'zone', id: 'dyson_planner_zone_' + 'b'.repeat(32), build: haZoneAutomation};
const row = (card, id) => card.haZoneScheduleState().schedules.find(plan => plan.id === id);
const configPath = id => 'config/automation/config/' + id;

async function settle(f) {
  await f.flush();
  await nextTurn();
  await f.flush();
  for (const session of f.sessions) assert.deepEqual(session.errors, []);
}

// The fixture provides synchronous in-memory I/O except for explicit gates below.
async function until(predicate, message) {
  for (let i = 0; i < 50; i++) {
    if (predicate()) return;
    await nextTurn();
  }
  assert.fail(message);
}

async function setup(codec, adapter = 'dyson_spot_scrub') {
  const f = haScheduleDisplayFixture(adapter);
  const admin = haScheduleDisplayCard(f, f.admin);
  const wall = haScheduleDisplayCard(f, f.wall);
  admin.showScheduleSuccess = wall.showScheduleSuccess = () => {};
  const plan = f.plan(codec.kind);
  const key = haScheduleDisplayKey(codec.id);
  await Promise.all([admin.refreshHaZoneSchedules(), wall.refreshHaZoneSchedules()]);
  await f.admin.hass.callApi('POST', configPath(codec.id), codec.build(codec.id, plan));
  await settle(f);
  assert.equal(row(wall, codec.id)?.time, '09:15', 'Expected the original published schedule');
  return {f, admin, wall, plan, key};
}

function editRoomSchedule(admin) {
  admin.openHaRoomSchedule(rooms.id, 'edit');
  Object.assign(admin.scheduleDialog, {time: '12:00', name: 'Updated', nameMode: 'manual'});
  return admin.submitHaZoneSchedule();
}

test('A pending System Data request cannot block a confirmed admin edit', async () => {
  const {f, admin, wall, key} = await setup(rooms);
  const original = f.admin.hass.callWS;
  const gate = Promise.withResolvers();
  let held = false;
  f.admin.hass.callWS = async msg => {
    if (msg.key === key && ['frontend/get_system_data', 'frontend/set_system_data'].includes(msg.type)) {
      held = true;
      await gate.promise;
    }
    return original(msg);
  };
  const saving = editRoomSchedule(admin);
  try {
    await until(() => held, 'No publication started');
    await nextTurn();
    assert.equal(readHaRoomAutomation(f.base.automations.get(rooms.id)).time, '12:00');
    assert.equal(row(admin, rooms.id)?.time, '12:00');
    assert.ok(!admin.scheduleSending && !admin.scheduleDialog,
      'The config readback already matches, but the admin editor is still waiting for System Data');
  } finally {
    gate.resolve();
    await saving;
    await settle(f);
  }
  assert.equal(row(wall, rooms.id)?.time, '12:00');
});

test('A confirmed backend mismatch withdraws the previous switchable wall row', async () => {
  const {f, admin, wall, plan, key} = await setup(zone, 'hass_dyson');
  const changed = haZoneAutomation(zone.id, {
    ...plan, time: '15:45', backend: {...plan.backend, deviceId: 'different-device'},
  });
  const parsed = readHaZoneAutomation(changed);
  assert.ok(parsed);
  assert.ok(f.adapter.zonePlanContext(f.admin.hass, f.base.registry, parsed.vacuum));
  assert.equal(f.adapter.zonePlanMatches(f.admin.hass, f.base.registry, parsed), false);
  await f.admin.hass.callApi('POST', configPath(zone.id), changed);
  await settle(f);
  await admin.refreshHaZoneSchedules(true);
  await settle(f);
  assert.ok(!row(admin, zone.id));
  assert.ok(!row(wall, zone.id)?.writable, 'The wall still offers a switch for the old target');
  assert.ok(!row(wall, zone.id), 'The wall still shows the old details');
  assert.ok(!readHaScheduleDisplay(f.values.get(key), zone.id),
    'Withdraw or explicitly invalidate the old value');
});

test('A delayed independent admin read cannot republish the previous time', async () => {
  const {f, admin, wall, key} = await setup(rooms);
  const other = f.session(true);
  const second = haScheduleDisplayCard(f, other);
  await second.refreshHaZoneSchedules();
  const api = other.hass.callApi;
  const gate = Promise.withResolvers();
  let held = false;
  other.hass.callApi = async (...args) => {
    const snapshot = await api(...args);
    if (!held && args[0] === 'GET' && args[1] === configPath(rooms.id)) {
      held = true;
      await gate.promise;
    }
    return snapshot;
  };
  const stale = second.refreshHaZoneSchedules(true);
  let editWriteCount;
  try {
    await until(() => held, 'The second session never started its config GET');
    await editRoomSchedule(admin);
    await until(() => row(wall, rooms.id)?.time === '12:00', 'The edit was never published');
    editWriteCount = f.writes().length;
  } finally {
    gate.resolve();
    await stale;
    await settle(f);
  }
  assert.equal(readHaRoomAutomation(f.base.automations.get(rooms.id)).time, '12:00');
  assert.equal(row(wall, rooms.id)?.time, '12:00', 'A delayed admin GET reverted the wall time');
  assert.ok(!f.writes().slice(editWriteCount).some(m => m.key === key && m.value?.time === '09:15'),
    'Do not publish even a transient rollback');
});

test('An early matching live state confirms a toggle even if the service reply is lost', async t => {
  const {f, wall} = await setup(rooms);
  t.mock.timers.enable({apis: ['setTimeout']});
  const service = f.wall.hass.callService;
  const reply = Promise.withResolvers();
  f.wall.hass.callService = async (...args) => {
    await service(...args);
    return reply.promise;
  };
  const switching = wall.submitHaZoneSchedule(rooms.id, false);
  try {
    await settle(f);
    assert.equal(row(wall, rooms.id)?.enabled, false);
    t.mock.timers.tick(10000);
    await switching;
    assert.equal(f.wall.serviceCalls.length, 1);
    assert.ok(!wall.error && !wall._scheduleUnconfirmed, 'The live state matched before the timeout');
  } finally {
    reply.resolve();
  }
});

async function failedClear() {
  const state = await setup(zone);
  const {f, admin, wall} = state;
  f.admin.flags.writeError = true;
  admin.openHaZoneSchedule(zone.id, undefined, 'delete');
  await admin.submitHaZoneSchedule();
  await settle(f);
  assert.equal(f.base.automations.has(zone.id), false);
  assert.ok(!row(wall, zone.id));
  f.admin.flags.writeError = false;
  return state;
}

test('A pending clear must skip a restored live ID during a temporary config outage', async () => {
  const {f, admin, plan, key} = await failedClear();
  const writeCount = f.writes().length;
  f.admin.flags.apiReadError = new Error('Temporary GET outage');
  await f.admin.hass.callApi('POST', configPath(zone.id), haZoneAutomation(zone.id, plan));
  await settle(f);
  await admin.refreshHaZoneSchedules(true);
  await settle(f);
  assert.ok(f.base.automations.has(zone.id));
  assert.ok(!f.writes().slice(writeCount).some(m => m.key === key && m.value === null),
    'Cleanup erased data for an ID that is live again despite an inconclusive GET');
});

test('After a failed clear a fresh admin session can finish cleaning deleted details', async () => {
  const {f, admin, wall, key} = await failedClear();
  admin.isConnected = false;
  f.admin.onChange = null;
  const fresh = f.session(true);
  const card = haScheduleDisplayCard(f, fresh);
  await card.refreshHaZoneSchedules(true);
  await settle(f);
  assert.ok(!row(wall, zone.id));
  assert.ok(f.values.get(key) == null, 'Deleted schedule details remained in shared storage');
});

test('Changing maps after DELETE and before state removal preserves pending cleanup', async () => {
  const {f, admin, key} = await setup(zone);
  const entity = row(admin, zone.id).entity;
  const api = f.admin.hass.callApi;
  let deleted = false;
  f.admin.hass.callApi = async (method, path, ...args) => {
    if (method === 'DELETE' && path === configPath(zone.id)) {
      deleted = f.base.automations.delete(zone.id);
      return {result: 'ok'};
    }
    return api(method, path, ...args);
  };
  admin.openHaZoneSchedule(zone.id, undefined, 'delete');
  const deleting = admin.submitHaZoneSchedule();
  await until(() => deleted, 'Expected a successful DELETE');
  await nextTurn();
  assert.ok(f.base.hass.states[entity], 'The old entity is still live at this point');
  assert.ok(f.values.get(key), 'Do not clear before the live entity disappears');
  f.base.hass.states[f.base.entity].attributes.map_id = '456';
  f.sync();
  await settle(f);
  delete f.base.hass.states[entity];
  f.sync();
  await settle(f);
  await deleting;
  await admin.refreshHaZoneSchedules(true);
  await settle(f);
  assert.ok(f.values.get(key) == null, 'Map change discarded the pending cleanup');
});
