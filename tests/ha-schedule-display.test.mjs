import test from 'node:test';
import assert from 'node:assert/strict';
import {haZoneAutomation,readHaZoneAutomation,writeHaZoneAutomation} from '../src/ha-zone-schedules.js';
import {haRoomAutomation,readHaRoomAutomation,writeHaRoomAutomation} from '../src/ha-room-schedules.js';
import {haScheduleDisplay,readHaScheduleDisplay,haScheduleDisplayKey} from '../src/ha-schedule-display.js';
import {scheduleRequestConfirmed,nextScheduledClean} from '../src/schedules.js';
import {haScheduleDisplayFixture,haScheduleDisplayCard} from './ha-schedule-display-fixture.mjs';
import {hassMapA,hassMapB} from './hass-maps-fixture.mjs';

const codecs=[
  {kind:'rooms',id:'dyson_planner_rooms_'+'a'.repeat(32),build:haRoomAutomation,read:readHaRoomAutomation,write:writeHaRoomAutomation},
  {kind:'zone',id:'dyson_planner_zone_'+'b'.repeat(32),build:haZoneAutomation,read:readHaZoneAutomation,write:writeHaZoneAutomation},
];
const row=(card,id)=>card.haZoneScheduleState().schedules.find(plan=>plan.id===id);
async function setup(adapter='dyson_spot_scrub') {
  const f=haScheduleDisplayFixture(adapter),admin=haScheduleDisplayCard(f,f.admin),wall=haScheduleDisplayCard(f,f.wall);
  await Promise.all([admin.refreshHaZoneSchedules(),wall.refreshHaZoneSchedules()]);
  return {...f,adminCard:admin,wallCard:wall};
}
async function save(f,codec,patch={}) {
  const plan={...f.plan(codec.kind),...patch};
  const existing=f.base.automations.get(codec.id);
  await codec.write(f.admin.hass,{kind:existing?'edit':'create',id:codec.id,plan,baseline:existing});
  await f.flush();await f.adminCard.refreshHaZoneSchedules(true);await f.flush();
  return plan;
}

async function waitForGetStart(started,refresh) {
  let timer;
  try {
    await Promise.race([
      started,
      refresh.then(()=>assert.fail('The refresh completed before the expected config GET started.')),
      new Promise((resolve,reject)=>{timer=setTimeout(()=>reject(new Error('The expected config GET did not start.')),1000);}),
    ]);
  } finally { clearTimeout(timer); }
}

for (const adapter of ['dyson_spot_scrub','hass_dyson']) for (const codec of codecs) {
  test(`${adapter} ${codec.kind}: separate live sessions publish minimal details, edits, labels and live identity`,async()=>{
    const f=await setup(adapter),baseline=f.wallCard.getScheduleState().enabledCount;
    const plan=await save(f,codec);
    let displayed=row(f.wallCard,codec.id);
    assert.ok(displayed);assert.equal(displayed.repeat,true);assert.equal(displayed.writable,true);
    assert.equal(displayed.editable,false);assert.equal(displayed.deleteSupported,false);
    assert.equal(f.wallCard.getScheduleState().enabledCount,baseline+1);
    assert.equal(displayed.raw,undefined);assert.equal(displayed.rectangle,undefined);
    const published=f.values.get(haScheduleDisplayKey(codec.id)),serialized=JSON.stringify(published);
    for (const field of ['rectangle','raw','actions','triggers','description','water_level','cleaning_strategy','mop_passes','mop_repetitions']) {
      assert.equal(serialized.includes('"'+field+'"'),false,field);
    }
    if (codec.kind==='zone') assert.equal(displayed.zoneLabel,'180 × 120 cm');
    else {assert.deepEqual(displayed.roomIds,plan.roomIds);assert.deepEqual(displayed.rooms,plan.rooms);}
    const writes=f.writes().length;
    await f.adminCard.refreshHaZoneSchedules(true);await f.adminCard.refreshHaZoneSchedules(true);
    assert.equal(f.writes().length,writes,'unchanged forced/30-second reads do not write');
    const changed={...plan,time:'11:30',...(codec.kind==='zone'?{naming:{...plan.naming,zoneLabelMode:'manual',zoneLabel:'Esstisch'}}:{rooms:['Bed <West>','Living room']})};
    await save(f,codec,changed);
    displayed=row(f.wallCard,codec.id);assert.equal(displayed.time,'11:30');
    if(codec.kind==='zone')assert.equal(displayed.zoneLabel,'Esstisch');else assert.equal(displayed.rooms[0],'Bed <West>');
    const beforeToggle=f.writes().length;
    for (const enabled of [false,true]) {
      await f.wallCard.submitHaZoneSchedule(codec.id,enabled);await f.flush();
      assert.equal(row(f.wallCard,codec.id).enabled,enabled);assert.equal(f.wallCard.error,false);
      assert.equal(f.wallCard._scheduleUnconfirmed,null);
      assert.equal(f.wallCard.getScheduleState().enabledCount,baseline+(enabled?1:0));
      const state=f.wallCard.getScheduleState();
      assert.equal(scheduleRequestConfirmed(state,{source:'ha',kind:'toggle',id:codec.id,enabled,access:state.haAccess,
        entity:displayed.entity,targetKind:codec.kind,mapId:plan.mapId}),true);
    }
    assert.deepEqual(f.wall.serviceCalls.slice(-2).map(call=>call[2]),[
      {entity_id:displayed.entity,stop_actions:true},{entity_id:displayed.entity}]);
    assert.equal(f.writes().length,beforeToggle,'toggling does not publish an enabled flag');
    assert.equal(f.wall.apiCalls.length,0);assert.equal(f.wall.wsCalls.some(call=>call.type==='frontend/set_system_data'),false);
    assert.ok(nextScheduledClean(f.wallCard.getScheduleState(),'Europe/Berlin').timestamp);
    // The laptop/admin card can close. The persistent data supports another
    // wall session and service updates without any admin card remaining open.
    f.adminCard.isConnected=false;f.adminCard.resetHaZoneSchedules();f.admin.onChange=null;
    const second=f.session(false),secondCard=haScheduleDisplayCard(f,second);
    await secondCard.refreshHaZoneSchedules();assert.ok(row(secondCard,codec.id));
    await secondCard.submitHaZoneSchedule(codec.id,false);assert.equal(row(f.wallCard,codec.id).enabled,false);
    assert.deepEqual(f.wall.errors,[]);
  });
}

test('existing automations backfill once; missing metadata and names never reconstruct plans',async()=>{
  const f=await setup(),codec=codecs[1],raw=codec.build(codec.id,{...f.plan('zone'),naming:undefined,name:'Legacy zone'});
  f.admin.onChange=null;
  await f.admin.hass.callApi('POST',`config/automation/config/${codec.id}`,raw);await f.flush();
  assert.equal(row(f.wallCard,codec.id),undefined);assert.equal(f.wallCard.haZoneScheduleState().complete,false);
  await f.adminCard.refreshHaZoneSchedules(true);await f.flush();assert.equal(row(f.wallCard,codec.id).zoneLabel,'Legacy zone');
  assert.equal(f.writes().length,1);
  const freshCard=haScheduleDisplayCard(f,f.session(true));await freshCard.refreshHaZoneSchedules();await f.flush();
  assert.equal(f.writes().length,1,'a second admin compares the persisted record before writing');
  const ghost=codecs[0],value=haScheduleDisplay(ghost.read(ghost.build(ghost.id,f.plan('rooms'))));
  f.values.set(haScheduleDisplayKey(ghost.id),value);
  await f.wallCard.refreshHaZoneSchedules(true);assert.equal(row(f.wallCard,ghost.id),undefined,'no entity, no row');
});

test('transient config errors preserve shared data; only a successfully read unsupported change invalidates it',async()=>{
  const f=await setup(),codec=codecs[0];await save(f,codec);
  const key=haScheduleDisplayKey(codec.id),original=structuredClone(f.values.get(key)),writes=f.writes().length;
  for (const error of [new Error('Network failed'),{status_code:403},{status_code:404},{status_code:500}]) {
    f.admin.flags.apiReadError=error;await f.adminCard.refreshHaZoneSchedules(true);await f.flush();
    assert.deepEqual(f.values.get(key),original);assert.ok(row(f.wallCard,codec.id));
  }
  assert.equal(f.writes().length,writes);delete f.admin.flags.apiReadError;
  const api=f.admin.hass.callApi;
  for(const response of [null,undefined,{}, {id:'different'}]){
    f.admin.hass.callApi=async(method,...args)=>method==='GET'?response:api(method,...args);
    await f.adminCard.refreshHaZoneSchedules(true);await f.flush();assert.deepEqual(f.values.get(key),original);
  }
  f.admin.hass.callApi=api;
  const raw=f.base.automations.get(codec.id);raw.actions.push({action:'light.turn_on',target:{entity_id:'light.other'}});
  await f.adminCard.refreshHaZoneSchedules(true);
  await f.flush();
  assert.equal(f.values.get(key),null);assert.equal(row(f.wallCard,codec.id),undefined);
  assert.equal(f.wallCard.scheduleCanWrite(row(f.wallCard,codec.id)),false);
  assert.equal(f.writes().length,writes+1);assert.equal(f.base.automations.size,1);
});

test('storage failure after successful save is separate, and the next admin read repairs it without duplicate automation',async()=>{
  const f=await setup(),codec=codecs[1];f.admin.flags.writeError=true;
  await save(f,codec);assert.equal(f.base.automations.size,1);assert.equal(f.adminCard._haDisplayWriteError,true);
  assert.equal(row(f.wallCard,codec.id),undefined);
  f.admin.flags.writeError=false;await f.adminCard.refreshHaZoneSchedules(true);await f.flush();
  assert.equal(f.adminCard._haDisplayWriteError,false);assert.ok(row(f.wallCard,codec.id));
  assert.equal(f.admin.apiCalls.filter(([method])=>method==='POST').length,1);
  f.admin.flags.apiReadError=new Error('read outage');await f.adminCard.refreshHaZoneSchedules(true);
  assert.ok(row(f.wallCard,codec.id));assert.equal(f.base.automations.size,1);
});

test('confirmed deletion clears only its record; failed metadata clearing is retried and partial lists do not delete',async()=>{
  const f=await setup(),codec=codecs[1];await save(f,codec);await save(f,codecs[0]);
  const key=haScheduleDisplayKey(codec.id),other=f.values.get(haScheduleDisplayKey(codecs[0].id));
  const entity=row(f.adminCard,codec.id).entity,live=f.base.hass.states[entity];
  delete f.base.hass.states[entity];f.sync();await f.flush();
  assert.ok(f.values.get(key),'a partial state list alone is not evidence to delete metadata');
  f.base.hass.states[entity]=live;f.sync();await f.flush();
  f.admin.flags.writeError=true;
  f.adminCard.openHaZoneSchedule(codec.id,undefined,'delete');
  f.adminCard.showScheduleSuccess=()=>{};
  await f.adminCard.submitHaZoneSchedule();await f.flush();
  assert.equal(f.base.automations.has(codec.id),false);assert.equal(row(f.wallCard,codec.id),undefined);
  assert.ok(f.values.get(key));f.admin.flags.writeError=false;
  await f.adminCard.refreshHaZoneSchedules(true);
  await f.flush();
  assert.equal(f.values.get(key),null);assert.deepEqual(f.values.get(haScheduleDisplayKey(codecs[0].id)),other);
});

test('strict display codec rejects version, identity, cross-kind targets, malformed fields and executable or geometric extras',()=>{
  const f=haScheduleDisplayFixture();
  for(const codec of codecs){
    const value=haScheduleDisplay(codec.read(codec.build(codec.id,f.plan(codec.kind))));
    const patches=[{version:2},{id:codecs.find(c=>c!==codec).id},{targetKind:'other'},{adapter:'other'},
      {vacuum:'light.other'},{mapId:null},{mapId:123},{time:'25:00'},{days:[]},{days:['mon','mon']},
      {rectangle:[0,0,1,1]},{raw:{}},{actions:[]},{backend:{integration:'hass_dyson',deviceId:'unknown'}},
      ...(codec.kind==='rooms'?[{roomIds:['10','10']},{rooms:[]},{roomSettings:{'10':{cleaning_mode:'Vacuum',water_level:'High'}}}]
        :[{zoneLabel:''},{settings:{clean_type:'bad'}},{settings:{clean_type:'mop',rectangle:[0,0,1,1]}}])];
    for(const patch of patches)assert.equal(readHaScheduleDisplay({...value,...patch},codec.id),null,JSON.stringify(patch));
  }
});

test('rename and duplicate IDs resolve exclusively from live states; no foreign robot, map or adapter appears',async()=>{
  const f=await setup(),codec=codecs[0];await save(f,codec);
  const entity=row(f.wallCard,codec.id).entity,live=f.base.hass.states[entity];
  delete f.base.hass.states[entity];f.base.hass.states['automation.renamed']=live;
  live.attributes.friendly_name='<Renamed & safe>';f.sync();await f.flush();
  assert.equal(row(f.wallCard,codec.id).name,'<Renamed & safe>');
  await f.wallCard.submitHaZoneSchedule(codec.id,false);
  assert.equal(f.wall.serviceCalls.at(-1)[2].entity_id,'automation.renamed');
  f.base.hass.states['automation.duplicate']=structuredClone(live);f.sync();await f.flush();
  assert.equal(row(f.wallCard,codec.id),undefined);const calls=f.wall.serviceCalls.length;
  assert.equal(f.wallCard.haZoneScheduleState().complete,false,'ambiguous identities cannot produce an exact active count');
  await f.wallCard.submitHaZoneSchedule(codec.id,true);assert.equal(f.wall.serviceCalls.length,calls);
  delete f.base.hass.states['automation.duplicate'];f.sync();await f.flush();
  const key=haScheduleDisplayKey(codec.id),value=f.values.get(key);
  for(const patch of [{vacuum:'vacuum.other'},{mapId:'456'},{adapter:'hass_dyson',backend:{integration:'hass_dyson',deviceId:'other',mapEntity:'sensor.map',dockEntity:'sensor.dock'}},{mapId:null}]){
    for(const callback of f.listeners.get(key))callback({value:{...value,...patch}});
    assert.equal(row(f.wallCard,codec.id),undefined);
  }
});

test('read-only rejection and timeout never confirm success, and duplicate clicks send one targeted service call',async()=>{
  const f=await setup(),codec=codecs[1];await save(f,codec);
  f.wall.flags.denyControl=true;await f.wallCard.submitHaZoneSchedule(codec.id,false);
  assert.equal(row(f.wallCard,codec.id).enabled,true);assert.equal(f.wallCard.error,true);
  assert.match(f.wallCard.message.key,/control permissions/);
  f.wall.flags.denyControl=false;
  let release;const service=f.wall.hass.callService;
  f.wall.hass.callService=async(...args)=>{await new Promise(resolve=>{release=resolve;});return service(...args);};
  const first=f.wallCard.submitHaZoneSchedule(codec.id,false);
  await f.wallCard.submitHaZoneSchedule(codec.id,false);
  assert.equal(f.wallCard.scheduleSending.request.kind,'toggle');release();await first;
  assert.equal(f.wall.serviceCalls.length,2,'one rejection and one successful call');
  f.wall.hass.callService=async()=>{};f.wallCard.waitForScheduleConfirmation=async()=> 'timeout';
  await f.wallCard.submitHaZoneSchedule(codec.id,true);
  assert.equal(f.wallCard.error,true);assert.equal(row(f.wallCard,codec.id).enabled,false);
  assert.equal(f.wallCard._scheduleUnconfirmed.request.id,codec.id);
  assert.equal(f.wall.apiCalls.length,0);
});

test('fallback keyed reads work without subscriptions; unavailable old APIs leave native schedules functional',async()=>{
  const f=await setup(),codec=codecs[0];await save(f,codec);
  const legacy=f.session(false);legacy.flags.subscribeUnsupported=true;
  const card=haScheduleDisplayCard(f,legacy);await card.refreshHaZoneSchedules();assert.ok(row(card,codec.id));
  legacy.flags.readError=true;await card.refreshHaZoneSchedules(true);assert.ok(row(card,codec.id),'temporary read failures keep known data');
  assert.equal(card.haZoneScheduleState().complete,false);
  const unavailable=f.session(false);unavailable.flags.subscribeUnsupported=true;unavailable.flags.readError=true;
  const old=haScheduleDisplayCard(f,unavailable);await old.refreshHaZoneSchedules();
  assert.equal(row(old,codec.id),undefined);assert.equal(old.getScheduleState().nativeAvailable,true);
  assert.equal(old.nativeScheduleState().schedules.length,2);assert.equal(unavailable.apiCalls.length,0);
});

test('subscriptions deduplicate, clean up candidates, ignore delayed setup, and renew on reconnect or access changes',async()=>{
  const f=await setup(),codec=codecs[1];await save(f,codec);
  const key=haScheduleDisplayKey(codec.id),subscriptions=f.wall.subscriptions.length;
  await f.wallCard.refreshHaZoneSchedules(true);await f.wallCard.refreshHaZoneSchedules();
  assert.equal(f.wall.subscriptions.length,subscriptions);assert.equal(f.listeners.get(key).size,1);
  let release;const delayed=f.session(false);delayed.flags.subscribeWait=new Promise(resolve=>{release=resolve;});
  const card=haScheduleDisplayCard(f,delayed),pending=card.refreshHaZoneSchedules();
  delayed.hass.user={id:'different',is_admin:false};delete delayed.flags.subscribeWait;
  await card.refreshHaZoneSchedules();release();await pending;
  assert.ok(row(card,codec.id));assert.equal(f.listeners.get(key).size,2,'obsolete setup unsubscribes immediately');
  f.wall.hass.connected=false;await f.wallCard.refreshHaZoneSchedules();assert.equal(f.listeners.get(key).size,1);
  assert.equal(row(f.wallCard,codec.id),undefined);
  f.wall.hass.connected=true;await f.wallCard.refreshHaZoneSchedules();assert.ok(row(f.wallCard,codec.id));
  const subscribed=f.wall.subscriptions.length;
  f.wall.hass.connection={...f.wall.hass.connection};await f.wallCard.refreshHaZoneSchedules();
  assert.equal(f.wall.subscriptions.length,subscribed+1);assert.equal(f.listeners.get(key).size,2,'a replaced connection renews its subscription without duplication');
  f.admin.hass.user={id:'admin',is_admin:false};await f.adminCard.refreshHaZoneSchedules();
  assert.equal(f.adminCard._haZoneConfigs.size,0,'raw admin data is discarded on rights loss');
  assert.equal(row(f.adminCard,codec.id).raw,undefined);
  const entity=row(card,codec.id).entity;delete f.base.hass.states[entity];f.sync();await f.flush();
  assert.equal(f.listeners.get(key).size,0);assert.equal(f.values.get(key).version,1,'removal alone never writes a tombstone');
});

test('hass-dyson identity is checked against the current registry even with otherwise valid shared metadata',async()=>{
  const f=await setup('hass_dyson'),codec=codecs[1];await save(f,codec);
  assert.ok(row(f.wallCard,codec.id));
  f.wallCard.registry=f.base.registry.map(entry=>entry.entity_id===f.base.entity?{...entry,device_id:'other-device'}:entry);
  assert.equal(row(f.wallCard,codec.id),undefined);
  const calls=f.wall.serviceCalls.length;await f.wallCard.submitHaZoneSchedule(codec.id,false);
  assert.equal(f.wall.serviceCalls.length,calls);
});

for(const adapter of ['dyson_spot_scrub','hass_dyson'])test(`${adapter}: reused room IDs on two maps and another robot stay isolated`,async()=>{
  const f=await setup(adapter),codec=codecs[0];await save(f,codec);
  const otherMap=adapter==='hass_dyson'?hassMapB:'456';
  const mapId='dyson_planner_rooms_'+'c'.repeat(32),robotId='dyson_planner_rooms_'+'d'.repeat(32);
  for(const [id,patch]of [[mapId,{mapId:otherMap}],[robotId,{vacuum:'vacuum.other'}]]){
    await f.admin.hass.callApi('POST',`config/automation/config/${id}`,codec.build(id,{...f.plan('rooms'),...patch}));
  }
  await f.flush();await f.adminCard.refreshHaZoneSchedules(true);
  assert.deepEqual(f.wallCard.haZoneScheduleState().schedules.map(s=>s.id),[codec.id]);
  if(adapter==='hass_dyson')f.base.report(hassMapB);else f.base.hass.states[f.base.entity].attributes.map_id=otherMap;
  f.sync();await f.flush();
  assert.deepEqual(f.wallCard.haZoneScheduleState().schedules.map(s=>s.id),[mapId]);
  const calls=f.wall.serviceCalls.length;await f.wallCard.submitHaZoneSchedule(codec.id,false);
  assert.equal(f.wall.serviceCalls.length,calls);
  if(adapter==='hass_dyson')f.base.report(null);else delete f.base.hass.states[f.base.entity].attributes.map_id;
  f.sync();await f.flush();assert.deepEqual(f.wallCard.haZoneScheduleState().schedules,[],'unknown active map never gets a switch');
  if(adapter==='hass_dyson')f.base.report(hassMapA);else f.base.hass.states[f.base.entity].attributes.map_id='123';
  f.sync();await f.flush();assert.deepEqual(f.wallCard.haZoneScheduleState().schedules.map(s=>s.id),[codec.id]);
});

test('a disconnect during switching cannot confirm success or repeat the service; reconnect restores data',async()=>{
  const f=await setup(),codec=codecs[0];await save(f,codec);
  let release;const service=f.wall.hass.callService;
  f.wall.hass.callService=async(...args)=>{await new Promise(resolve=>{release=resolve;});return service(...args);};
  const pending=f.wallCard.submitHaZoneSchedule(codec.id,false);
  f.wall.hass.connected=false;await f.wallCard.refreshHaZoneSchedules();release();await pending;
  assert.equal(f.wallCard.scheduleSending,null);assert.equal(f.wall.serviceCalls.length,1);
  assert.equal(row(f.wallCard,codec.id),undefined);assert.equal(f.wallCard._scheduleUnconfirmed,null);
  f.wall.hass.connected=true;await f.wallCard.refreshHaZoneSchedules();assert.ok(row(f.wallCard,codec.id));
  assert.equal(f.wall.serviceCalls.length,1);
});

test('a lost storage-write response is reconciled by reading, without another publication or automation',async()=>{
  const f=await setup(),codec=codecs[0],call=f.admin.hass.callWS;
  f.admin.hass.callWS=async message=>{const result=await call(message);if(message.type==='frontend/set_system_data')throw new Error('Response lost');return result;};
  await save(f,codec);assert.ok(row(f.wallCard,codec.id));
  const writes=f.writes().length;assert.equal(writes,1);
  await f.adminCard.refreshHaZoneSchedules(true);
  await f.flush();
  assert.equal(f.writes().length,writes);assert.equal(f.adminCard._haDisplayWriteError,false);assert.equal(f.base.automations.size,1);
});

for(const kind of ['edit','delete'])test(`a delayed pre-${kind} admin read cannot republish old details or resurrect deleted metadata`,async()=>{
  const f=await setup(),codec=codecs[0];await save(f,codec);
  const api=f.admin.hass.callApi,started=Promise.withResolvers(),gate=Promise.withResolvers();let hold=true;
  f.admin.hass.callApi=async(...args)=>{
    const result=await api(...args);
    if(args[0]==='GET' && hold){hold=false;started.resolve();await gate.promise;}
    return result;
  };
  const stale=f.adminCard.refreshHaZoneSchedules(true);let writes;
  try {
    await waitForGetStart(started.promise,stale);
    f.adminCard.openHaRoomSchedule(codec.id,kind==='delete'?'delete':'edit');
    f.adminCard.showScheduleSuccess=()=>{};
    if(kind==='edit')Object.assign(f.adminCard.scheduleDialog,{time:'12:00',name:'Edited',nameMode:'manual'});
    await f.adminCard.submitHaZoneSchedule();
    // Saving confirms independently; this assertion explicitly waits for the
    // separate publication without releasing the stale config-read gate.
    await Promise.all([...f.adminCard._haDisplayTasks]);
    const key=haScheduleDisplayKey(codec.id);
    if(kind==='edit')assert.equal(f.values.get(key).time,'12:00');else assert.equal(f.values.get(key),null);
    writes=f.writes().length;
  } finally {gate.resolve();await stale;await f.flush();}
  assert.equal(f.writes().length,writes);
  if(kind==='edit')assert.equal(row(f.wallCard,codec.id).time,'12:00');else assert.equal(row(f.wallCard,codec.id),undefined);
  assert.deepEqual(f.admin.errors,[]);
});

test('a service response timeout stops the spinner without retry, and late live confirmation clears the warning',async t=>{
  const f=await setup(),codec=codecs[0];await save(f,codec);
  t.mock.timers.enable({apis:['setTimeout']});
  let release;const service=f.wall.hass.callService;
  f.wall.hass.callService=(...args)=>new Promise(resolve=>{release=async()=>{await service(...args);resolve();};});
  const pending=f.wallCard.submitHaZoneSchedule(codec.id,false);
  t.mock.timers.tick(10000);await pending;
  assert.equal(f.wallCard.scheduleSending,null);assert.equal(f.wallCard.error,true);
  assert.equal(f.wallCard._scheduleUnconfirmed.request.id,codec.id);
  assert.equal(row(f.wallCard,codec.id).enabled,true);
  await release();await f.flush();
  assert.equal(row(f.wallCard,codec.id).enabled,false);assert.equal(f.wallCard._scheduleUnconfirmed,null);
  assert.equal(f.wallCard.error,false);assert.equal(f.wall.serviceCalls.length,1);
});

test('an unknown live status or lost plan capability cannot authorize a toggle or an exact countdown',async()=>{
  const f=await setup('hass_dyson'),codec=codecs[1];await save(f,codec);
  delete f.wall.hass.services.hass_dyson.start_target_clean;
  assert.equal(row(f.wallCard,codec.id).writable,false);
  f.wall.hass.states[row(f.wallCard,codec.id).entity].state='unavailable';
  assert.equal(f.wallCard.haZoneScheduleState().complete,false);
  assert.equal(f.wallCard.getScheduleState().enabledCountIsMinimum,true);
  assert.equal(nextScheduledClean(f.wallCard.getScheduleState(),'Europe/Berlin').knownOnly,true);
  await f.wallCard.submitHaZoneSchedule(codec.id,false);assert.equal(f.wall.serviceCalls.length,0);
});

test('delayed admin reads cannot publish or repopulate raw data after account, connection, robot, map or preview changes',async()=>{
  for(const change of ['account','connection','robot','map','preview']){
    const f=await setup(),codec=codecs[0];await save(f,codec);
    const api=f.admin.hass.callApi,started=Promise.withResolvers(),gate=Promise.withResolvers();
    f.admin.hass.callApi=async(...args)=>{const result=await api(...args);if(args[0]==='GET'){started.resolve();await gate.promise;}return result;};
    const pending=f.adminCard.refreshHaZoneSchedules(true);
    let writes;
    try {
      await waitForGetStart(started.promise,pending);
      writes=f.writes().length;
      if(change==='account')f.admin.hass.user={id:'viewer',is_admin:false};
      if(change==='connection')f.admin.hass.connection={};
      if(change==='robot')f.adminCard.config={...f.adminCard.config,entity:'vacuum.other'};
      if(change==='map')f.admin.hass.states[f.base.entity].attributes.map_id='456';
      if(change==='preview')f.adminCard._previewDialog={};
    } finally {gate.resolve();await pending;}
    assert.equal(f.writes().length,writes,change);
    if(change!=='preview')assert.equal(row(f.adminCard,codec.id),undefined,change);
    assert.equal(f.adminCard._haZoneRead,null,change+' retires the completed read');
    if(change==='preview'){
      f.adminCard._previewDialog=null;f.admin.hass.callApi=api;
      await f.adminCard.refreshHaZoneSchedules();assert.ok(row(f.adminCard,codec.id),'closing preview does not leave reconciliation blocked');
    }
  }
});
