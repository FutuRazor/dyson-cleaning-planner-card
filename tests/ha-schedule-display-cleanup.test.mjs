// Durable discovery and cleanup use simulated HA sessions and persisted values.
// These cases do not rely on the deleting card or contact a real HA instance.
import test from 'node:test';
import assert from 'node:assert/strict';
import {setImmediate as nextTurn} from 'node:timers/promises';
import {haRoomAutomation} from '../src/ha-room-schedules.js';
import {haScheduleDisplayCatalogKey,haScheduleDisplayKey} from '../src/ha-schedule-display.js';
import {haScheduleDisplayFixture,haScheduleDisplayCard} from './ha-schedule-display-fixture.mjs';

const id='dyson_planner_rooms_'+'e'.repeat(32);
const key=haScheduleDisplayKey(id);
const configPath='config/automation/config/'+id;
const row=(card,automationId=id)=>card.haZoneScheduleState().schedules.find(plan=>plan.id===automationId);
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
async function seed(beforeCreate){
  const f=haScheduleDisplayFixture();
  const admin=haScheduleDisplayCard(f,f.admin),reader=haScheduleDisplayCard(f,f.wall);
  admin.showScheduleSuccess=reader.showScheduleSuccess=()=>{};
  const plan=f.plan('rooms');
  await Promise.all([admin.refreshHaZoneSchedules(),reader.refreshHaZoneSchedules()]);
  beforeCreate?.(f);
  await f.admin.hass.callApi('POST',configPath,haRoomAutomation(id,plan));await settle(f);
  assert.equal(row(reader)?.time,plan.time);
  return {f,admin,reader,plan};
}
function copyPersistentValues(source,target){
  for(const [storedKey,value]of source.values)target.values.set(storedKey,structuredClone(value));
}

test('publication persists an ID-only catalog first, and non-admin sessions never read that catalog',{timeout:15000},async()=>{
  let catalogAtWrite;
  const {f}=await seed(f=>{
    const callWS=f.admin.hass.callWS;
    f.admin.hass.callWS=async message=>{
      if(message.type==='frontend/set_system_data' && message.key===key && message.value!==null){
        catalogAtWrite=structuredClone(f.values.get(haScheduleDisplayCatalogKey));
      }
      return callWS(message);
    };
  });
  assert.deepEqual(catalogAtWrite,{version:1,ids:[id]});
  assert.deepEqual(Object.keys(f.values.get(haScheduleDisplayCatalogKey)).sort(),['ids','version']);
  const writes=f.admin.wsCalls.filter(message=>message.type==='frontend/set_system_data');
  assert.ok(writes.findIndex(message=>message.key===haScheduleDisplayCatalogKey)
    < writes.findIndex(message=>message.key===key),'Discovery must survive a client loss after the plan write');
  assert.equal(f.writes().length,1,'Catalog writes are separate from plan publications');
  assert.equal(f.wall.apiCalls.length,0);
  assert.equal(f.wall.wsCalls.some(message=>message.key===haScheduleDisplayCatalogKey),false);
  assert.equal(f.wall.subscriptions.some(message=>message.key===haScheduleDisplayCatalogKey),false);
  assert.equal(f.wall.wsCalls.some(message=>message.type==='frontend/set_system_data'),false);
  assert.ok(f.wall.subscriptions.some(message=>message.key===key),'The normal user reads only its candidate plan record');
});

test('a fresh independent fixture discovers and clears deleted details using persisted catalog data',{timeout:15000},async()=>{
  const {f,admin}=await seed();
  f.admin.flags.writeError=true;
  admin.openHaRoomSchedule(id,'delete');await admin.submitHaZoneSchedule();await settle(f);
  assert.equal(f.base.automations.has(id),false);
  assert.ok(f.values.get(key));assert.equal(admin._haDisplayWriteError,true);
  admin.isConnected=false;f.admin.onChange=null;

  // Only HA-persisted values cross into this independently constructed backend.
  // Its cards, connections, pending IDs and automation configuration start empty.
  const fresh=haScheduleDisplayFixture();copyPersistentValues(f,fresh);
  const restoredAdmin=haScheduleDisplayCard(fresh,fresh.admin),reader=haScheduleDisplayCard(fresh,fresh.wall);
  assert.equal(restoredAdmin._haZoneDeletedIds?.size ?? 0,0);
  await reader.refreshHaZoneSchedules();assert.equal(row(reader),undefined,'The catalog never creates a displayed row');
  assert.ok(fresh.values.get(key));
  await restoredAdmin.refreshHaZoneSchedules(true);await settle(fresh);
  assert.equal(fresh.values.get(key),null);
  assert.ok(fresh.admin.apiCalls.some(([method,path])=>method==='GET' && path===configPath),
    'Live absence must be verified by the protected configuration endpoint');
  assert.deepEqual(fresh.values.get(haScheduleDisplayCatalogKey),{version:1,ids:[id]},'Discovery IDs remain available after clearing');
  assert.equal(fresh.wall.wsCalls.some(message=>message.key===haScheduleDisplayCatalogKey),false);
});

test('a missing live entity with an existing config preserves its shared details',{timeout:15000},async()=>{
  const {f,admin,reader}=await seed(),previous=structuredClone(f.values.get(key));
  f.admin.onChange=null;
  delete f.base.hass.states[row(admin).entity];f.sync();
  const writes=f.writes().length;
  await admin.refreshHaZoneSchedules(true);await settle(f);
  assert.ok(f.base.automations.has(id));assert.equal(row(reader),undefined);
  assert.deepEqual(f.values.get(key),previous);
  assert.equal(f.writes().slice(writes).some(message=>message.key===key && message.value===null),false);
  assert.equal(admin._haDisplayWriteError,false,'An existing configuration is not a storage failure');
});

for(const [name,error]of [['network',new Error('Temporary GET outage')],['permission',{status_code:403}],['server',{status_code:500}]]){
  test(`orphan cleanup preserves details after a temporary ${name} configuration error`,{timeout:15000},async()=>{
    const {f,admin}=await seed(),previous=structuredClone(f.values.get(key));
    f.admin.onChange=null;
    delete f.base.hass.states[row(admin).entity];f.sync();f.admin.flags.apiReadError=error;
    const writes=f.writes().length;
    await admin.refreshHaZoneSchedules(true);await settle(f);
    assert.deepEqual(f.values.get(key),previous);
    assert.equal(f.writes().slice(writes).some(message=>message.key===key && message.value===null),false);
    assert.equal(admin._haDisplayWriteError,true,'Cleanup errors remain separate from valid automation configuration');
    delete f.admin.flags.apiReadError;
    await admin.refreshHaZoneSchedules(true);await settle(f);
    assert.deepEqual(f.values.get(key),previous);assert.equal(admin._haDisplayWriteError,false);
  });
}

test('a still-live automation ID cannot be cleared even when its configuration GET reports 404',{timeout:15000},async()=>{
  const {f,admin,reader}=await seed(),previous=structuredClone(f.values.get(key));
  f.admin.flags.apiReadError={status_code:404};const writes=f.writes().length;
  await admin.refreshHaZoneSchedules(true);await settle(f);
  assert.ok(row(reader));assert.deepEqual(f.values.get(key),previous);
  assert.equal(admin._haZoneError,true,'The config read failed without proving live deletion');
  assert.equal(f.writes().slice(writes).some(message=>message.key===key && message.value===null),false);
});

test('restoring an ID during a held cleanup 404 prevents the final null publication',{timeout:15000},async()=>{
  const {f,admin,reader,plan}=await seed();f.admin.onChange=null;
  await f.admin.hass.callApi('DELETE',configPath);
  const callApi=f.admin.hass.callApi,gate=Promise.withResolvers();let held=false;
  f.admin.hass.callApi=async(...args)=>{
    try{return await callApi(...args);}
    catch(error){
      if(!held && args[0]==='GET' && args[1]===configPath && error.status_code===404){held=true;await gate.promise;}
      throw error;
    }
  };
  const cleaning=admin.refreshHaZoneSchedules(true);let latest,writeCount;
  try{
    await until(()=>held,'The missing configuration was never checked');
    await f.admin.hass.callApi('POST',configPath,haRoomAutomation(id,{...plan,time:'12:00'}));
    writeCount=f.writes().length;
    latest=admin.refreshHaZoneSchedules(true);
    await until(()=>row(admin)?.time==='12:00','The restored live configuration was not adopted');
  }finally{gate.resolve();await Promise.all([cleaning,latest].filter(Boolean));await settle(f);}
  assert.equal(f.values.get(key)?.time,'12:00');assert.equal(row(reader)?.time,'12:00');
  assert.equal(f.writes().slice(writeCount).some(message=>message.key===key && message.value===null),false,
    'An obsolete missing-config reply must not erase a restored live plan');
});

for(const [name,catalog]of [
  ['unknown version',{version:2,ids:[id]}],
  ['unmanaged ID',{version:1,ids:['automation.unrelated']}],
  ['duplicate ID',{version:1,ids:[id,id]}],
  ['unexpected fields',{version:1,ids:[id],actions:[]}],
]){
  test(`a catalog with ${name} is preserved and reported independently of the admin save`,{timeout:15000},async()=>{
    const {f,admin,reader,plan}=await seed();f.admin.onChange=null;
    const previous=structuredClone(f.values.get(key));f.values.set(haScheduleDisplayCatalogKey,structuredClone(catalog));
    await f.admin.hass.callApi('POST',configPath,haRoomAutomation(id,{...plan,time:'12:00'}));
    const calls=f.admin.wsCalls.length;
    await admin.refreshHaZoneSchedules(true);await settle(f);
    assert.deepEqual(f.values.get(haScheduleDisplayCatalogKey),catalog);
    assert.deepEqual(f.values.get(key),previous);
    assert.equal(row(admin)?.time,'12:00','The automation readback remains available');
    assert.equal(row(reader)?.time,'09:15','Unpublished details remain at their last confirmed value');
    assert.equal(admin._haZoneError,false);assert.equal(admin._haDisplayWriteError,true);
    assert.equal(f.admin.wsCalls.slice(calls).some(message=>message.type==='frontend/set_system_data'),false,
      'Do not replace an unknown catalog or publish an undiscoverable plan');
  });
}

test('a stale invalidation cannot erase a restored supported configuration',{timeout:15000},async()=>{
  const {f,admin,reader,plan}=await seed();f.admin.onChange=null;
  const custom=haRoomAutomation(id,plan);custom.actions.push({action:'light.turn_on',target:{entity_id:'light.other'}});
  await f.admin.hass.callApi('POST',configPath,custom);
  const callWS=f.admin.hass.callWS,gate=Promise.withResolvers();let held=false;
  f.admin.hass.callWS=async message=>{
    const snapshot=await callWS(message);
    if(!held && message.type==='frontend/get_system_data' && message.key===key){held=true;await gate.promise;}
    return snapshot;
  };
  const stale=admin.refreshHaZoneSchedules(true);let writeCount;
  try{
    await until(()=>held,'The unsupported configuration did not start invalidation');
    await f.admin.hass.callApi('POST',configPath,haRoomAutomation(id,{...plan,time:'12:00'}));
    const other=f.session(true),second=haScheduleDisplayCard(f,other);
    await second.refreshHaZoneSchedules(true);
    await until(()=>f.values.get(key)?.time==='12:00','The restored supported configuration was not published');
    writeCount=f.writes().length;
  }finally{gate.resolve();await stale;await settle(f);}
  assert.equal(f.values.get(key)?.time,'12:00');assert.equal(row(reader)?.time,'12:00');
  assert.equal(f.writes().slice(writeCount).some(message=>message.key===key && message.value===null),false);
});
