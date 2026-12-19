// Additional publication races for PR #63. All sessions and I/O are simulated.
import test from 'node:test';
import assert from 'node:assert/strict';
import {setImmediate as nextTurn} from 'node:timers/promises';
import {haRoomAutomation} from '../src/ha-room-schedules.js';
import {haZoneAutomation} from '../src/ha-zone-schedules.js';
import {haScheduleDisplayKey} from '../src/ha-schedule-display.js';
import {haScheduleDisplayFixture,haScheduleDisplayCard} from './ha-schedule-display-fixture.mjs';

const roomId='dyson_planner_rooms_'+'c'.repeat(32);
const zoneId='dyson_planner_zone_'+'d'.repeat(32);
const configPath=id=>'config/automation/config/'+id;
const row=(card,id)=>card.haZoneScheduleState().schedules.find(plan=>plan.id===id);
async function until(predicate,message){
  for(let turn=0;turn<50;turn++){
    if(predicate())return;
    await nextTurn();
  }
  assert.fail(message);
}
async function settle(f){
  await f.flush();await nextTurn();await f.flush();
  for(const session of f.sessions)assert.deepEqual(session.errors,[]);
}
async function setup({adapter='dyson_spot_scrub',kind='rooms',time='09:15'}={}){
  const f=haScheduleDisplayFixture(adapter),id=kind==='rooms'?roomId:zoneId;
  const admin=haScheduleDisplayCard(f,f.admin),reader=haScheduleDisplayCard(f,f.wall);
  admin.showScheduleSuccess=reader.showScheduleSuccess=()=>{};
  const plan={...f.plan(kind),time},build=kind==='rooms'?haRoomAutomation:haZoneAutomation;
  await Promise.all([admin.refreshHaZoneSchedules(),reader.refreshHaZoneSchedules()]);
  await f.admin.hass.callApi('POST',configPath(id),build(id,plan));await settle(f);
  assert.equal(row(reader,id)?.time,time);
  return {f,id,key:haScheduleDisplayKey(id),admin,reader,plan,build};
}

test('a delayed shared-storage snapshot cannot bypass the final authoritative configuration check',{timeout:15000},async()=>{
  const {f,id,key,admin,reader,plan,build}=await setup({time:'08:00'});
  f.admin.onChange=null;
  // The other admin observes a new 09:15 config while System Data still holds
  // 08:00. Hold that storage snapshot, not the automation GET itself.
  await f.admin.hass.callApi('POST',configPath(id),build(id,{...plan,time:'09:15'}));
  const other=f.session(true),second=haScheduleDisplayCard(f,other);
  other.onChange=null;
  const callWS=other.hass.callWS,gate=Promise.withResolvers();let held=false;
  other.hass.callWS=async message=>{
    const snapshot=await callWS(message);
    if(!held && message.type==='frontend/get_system_data' && message.key===key){
      held=true;await gate.promise;
    }
    return snapshot;
  };
  const stale=second.refreshHaZoneSchedules(true);let latest;
  let writeCount;
  try{
    await until(()=>held,'The publication never requested its shared-storage value');
    await f.admin.hass.callApi('POST',configPath(id),build(id,{...plan,time:'12:00'}));
    writeCount=f.writes().length;
    latest=admin.refreshHaZoneSchedules(true);
    await until(()=>row(admin,id)?.time==='12:00','The new automation configuration was not adopted');
  }finally{
    gate.resolve();await Promise.all([stale,latest].filter(Boolean));await settle(f);
  }
  assert.equal(row(reader,id)?.time,'12:00');
  assert.ok(!f.writes().slice(writeCount).some(message=>message.key===key && message.value?.time==='09:15'),
    'An authoritative check before the delayed storage read is not sufficient');
});

test('cards sharing one HA connection cannot publish a pre-edit configuration after its replacement',{timeout:15000},async()=>{
  const {f,id,key,admin,reader,plan,build}=await setup();
  const other=f.session(true);other.hass.connection=f.admin.hass.connection;
  const second=haScheduleDisplayCard(f,other);await second.refreshHaZoneSchedules();await settle(f);
  f.admin.onChange=null;other.onChange=null;
  const callApi=other.hass.callApi,gate=Promise.withResolvers();let held=false;
  other.hass.callApi=async(...args)=>{
    const snapshot=await callApi(...args);
    if(!held && args[0]==='GET' && args[1]===configPath(id)){held=true;await gate.promise;}
    return snapshot;
  };
  const stale=second.refreshHaZoneSchedules(true);let writeCount;
  try{
    await until(()=>held,'The second card never started its config read');
    await f.admin.hass.callApi('POST',configPath(id),build(id,{...plan,time:'12:00'}));
    await admin.refreshHaZoneSchedules(true);await settle(f);
    assert.equal(row(reader,id)?.time,'12:00');writeCount=f.writes().length;
  }finally{gate.resolve();await stale;await settle(f);}
  assert.equal(row(reader,id)?.time,'12:00');
  assert.ok(!f.writes().slice(writeCount).some(message=>message.key===key && message.value?.time==='09:15'));
});

test('a delayed independent admin config cannot resurrect details after confirmed unsupported configuration',{timeout:15000},async()=>{
  const {f,id,key,admin,reader,plan,build}=await setup();
  const other=f.session(true),second=haScheduleDisplayCard(f,other);
  await second.refreshHaZoneSchedules();await settle(f);
  f.admin.onChange=null;other.onChange=null;
  const callApi=other.hass.callApi,gate=Promise.withResolvers();let held=false;
  other.hass.callApi=async(...args)=>{
    const snapshot=await callApi(...args);
    if(!held && args[0]==='GET' && args[1]===configPath(id)){held=true;await gate.promise;}
    return snapshot;
  };
  const stale=second.refreshHaZoneSchedules(true);let writeCount;
  try{
    await until(()=>held,'The independent admin never started its config read');
    const custom=build(id,plan);custom.actions.push({action:'light.turn_on',target:{entity_id:'light.other'}});
    await f.admin.hass.callApi('POST',configPath(id),custom);
    await admin.refreshHaZoneSchedules(true);await settle(f);
    assert.equal(f.values.get(key),null);assert.equal(row(reader,id),undefined);writeCount=f.writes().length;
  }finally{gate.resolve();await stale;await settle(f);}
  assert.equal(f.values.get(key),null);assert.equal(row(reader,id),undefined);
  assert.ok(!f.writes().slice(writeCount).some(message=>message.key===key && message.value!==null),
    'A previously valid snapshot must not restore a withdrawn schedule');
});

test('a temporary hass-dyson registry gap preserves the last published record',{timeout:15000},async()=>{
  const {f,id,key,admin,reader,plan}=await setup({adapter:'hass_dyson',kind:'zone'});
  const previous=structuredClone(f.values.get(key)),writeCount=f.writes().length;
  admin.registry=f.base.registry.filter(entry=>entry.entity_id!==plan.backend.mapEntity);
  assert.equal(f.adapter.zonePlanContext(f.admin.hass,admin.registry,plan.vacuum),null);
  await admin.refreshHaZoneSchedules(true);await settle(f);
  assert.deepEqual(f.values.get(key),previous);
  assert.equal(row(reader,id)?.time,plan.time);
  assert.ok(!f.writes().slice(writeCount).some(message=>message.key===key && message.value===null),
    'Missing registry context is not a confirmed backend change');
});

test('rights loss during a pending publication discards raw data and prevents a late metadata write',{timeout:15000},async()=>{
  const {f,id,key,admin,plan,build}=await setup();
  f.admin.onChange=null;
  await f.admin.hass.callApi('POST',configPath(id),build(id,{...plan,time:'12:00'}));
  const callWS=f.admin.hass.callWS,gate=Promise.withResolvers();let held=false;
  f.admin.hass.callWS=async message=>{
    const snapshot=await callWS(message);
    if(!held && message.type==='frontend/get_system_data' && message.key===key){held=true;await gate.promise;}
    return snapshot;
  };
  const publishing=admin.refreshHaZoneSchedules(true);let writeCount;
  try{
    await until(()=>held,'The admin never started publication');
    writeCount=f.writes().length;f.admin.hass.user={id:'former-admin',is_admin:false};
    await admin.refreshHaZoneSchedules();
    assert.equal(admin._haZoneConfigs.size,0,'Raw configuration must be discarded immediately on rights loss');
  }finally{gate.resolve();await publishing;await settle(f);}
  assert.equal(admin._haZoneConfigs.size,0);
  assert.equal(f.writes().length,writeCount);
  assert.equal(f.values.get(key)?.time,'09:15');
  assert.equal(f.admin.wsCalls.filter(message=>message.type==='frontend/set_system_data' && message.key===key).length,1);
});
