import test from 'node:test';
import assert from 'node:assert/strict';
import {haZoneAutomation,readHaZoneAutomation,writeHaZoneAutomation,haZoneCandidates,validateHaZonePlan,newHaZoneId} from '../src/ha-zone-schedules.js';
import {haScheduleCardMethods} from '../src/ha-schedules-ui.js';
import {scheduleCardMethods,scheduleRequestConfirmed} from '../src/schedules.js';
import {zoneImageRectangle,zoneRobotRectangle} from '../src/zone-geometry.js';
import {spotScrubAdapter} from '../src/adapters/spot-scrub.js';
import {spotSchedulesFixture} from './spot-schedules-fixture.mjs';
import {addHaZoneSchedules} from './ha-zone-schedules-fixture.mjs';

const id='dyson_planner_zone_'+'a'.repeat(32);
const plan={vacuum:'vacuum.robot',mapId:'123',name:'Under the table',days:['mon','fri'],time:'10:15',
  rectangle:[-1,-2,2,1],settings:{clean_type:'vacuumAndMop',cleaning_strategy:'auto',water_level:'high',mop_passes:2,dry_passes:1}};

test('HA schedules persist metric zones with runtime map/readiness checks and no map-switch/start side effects while saving',async()=>{
  const f=addHaZoneSchedules(spotSchedulesFixture());
  await writeHaZoneAutomation(f.hass,{kind:'create',id,plan});
  const saved=f.automations.get(id);
  assert.deepEqual(saved.actions,[{action:'dyson_spot_scrub.clean_zone',data:{entity_id:plan.vacuum,map_id:'123',rectangle:plan.rectangle,...plan.settings}}]);
  assert.match(saved.conditions[1].value_template,/map_id.*123.*ready_to_start.*true/);
  assert.deepEqual(saved.triggers,[{trigger:'time',at:'10:15:00'}]);
  assert.deepEqual(saved.conditions[0],{condition:'time',weekday:['mon','fri']});
  assert.equal(saved.initial_state,undefined,'HA retains the actual enabled state across edits/restarts');
  assert.equal(f.calls.length,0,'saving does not call any robot service');
  assert.equal(readHaZoneAutomation(saved).name,plan.name);
});

test('empty names, malformed coordinates/settings and injection into entity/map identity never reach the API',async()=>{
  const f=addHaZoneSchedules(spotSchedulesFixture());
  for(const patch of [{name:'  '},{days:[]},{time:'25:00'},{vacuum:"vacuum.robot') }}"},{mapId:'0'},{mapId:"123'"},
    {rectangle:[0,0,Infinity,1]},{rectangle:[0,0,0,1]},{mapId:123},{settings:{...plan.settings,dry_passes:2}},{days:['mon','mon']}]) {
    await assert.rejects(writeHaZoneAutomation(f.hass,{kind:'create',id,plan:{...plan,...patch}}));
  }
  assert.equal(f.apiCalls.length,0);
  assert.equal(validateHaZonePlan({...plan,name:'  Kitchen  '}).name,'Kitchen');
  assert.notEqual(newHaZoneId(),newHaZoneId());
});

test('manual/custom automation changes are never silently overwritten or deleted',async()=>{
  const f=addHaZoneSchedules(spotSchedulesFixture()),raw=haZoneAutomation(id,plan);
  f.automations.set(id,{...raw,actions:[...raw.actions,{action:'light.turn_on',target:{entity_id:'light.other'}}]});
  assert.equal(readHaZoneAutomation(f.automations.get(id)),null);
  for(const kind of ['edit','delete','toggle'])await assert.rejects(writeHaZoneAutomation(f.hass,{kind,id,plan,baseline:raw}),/changed outside/);
  assert.equal(f.apiCalls.every(row=>row.method==='GET'),true);
  assert.equal(f.calls.length,0);
  f.automations.set(id,haZoneAutomation(id,{...plan,name:'Changed elsewhere'}));
  await assert.rejects(writeHaZoneAutomation(f.hass,{kind:'edit',id,plan,baseline:raw}),/changed outside/);
});

test('permissions and a changed editor context prevent writes, including after an asynchronous baseline read',async()=>{
  const f=addHaZoneSchedules(spotSchedulesFixture()),raw=haZoneAutomation(id,plan);
  f.hass.user.is_admin=false;
  await assert.rejects(writeHaZoneAutomation(f.hass,{kind:'create',id,plan}),/Administrator/);
  assert.equal(f.apiCalls.length,0);
  f.hass.user.is_admin=true;f.automations.set(id,raw);
  let current=true;
  const read=f.hass.callApi;
  f.hass.callApi=async(...args)=>{const result=await read(...args);current=false;return result;};
  await assert.rejects(writeHaZoneAutomation(f.hass,{kind:'edit',id,plan,baseline:raw},()=>current),/context changed/);
  assert.equal(f.apiCalls.length,1);
});

test('discovery scopes HA plans to the current robot and map; hidden plans retain their enabled state',async()=>{
  const f=addHaZoneSchedules(spotSchedulesFixture());
  for(const [suffix,patch]of [['a',{}],['b',{mapId:'456'}],['c',{vacuum:'vacuum.other'}]]) {
    await f.hass.callApi('POST',`config/automation/config/dyson_planner_zone_${suffix.repeat(32)}`,haZoneAutomation('dyson_planner_zone_'+suffix.repeat(32),{...plan,vacuum:f.entity,...patch}));
  }
  const card={...haScheduleCardMethods,...scheduleCardMethods,_hass:f.hass,config:f.config,adapter:spotScrubAdapter,
    registry:f.registry,supportsZone:true,isConnected:true,update(){}};
  await card.refreshHaZoneSchedules();
  assert.equal(card.getScheduleState().schedules.length,3,'two Dyson plans plus one matching HA plan');
  assert.equal(card.getScheduleState().enabledCount,2);
  f.hass.states[f.entity].attributes.map_id='456';
  assert.deepEqual(card.haZoneScheduleState().schedules,[],'old access context cannot authorize another map');
  await card.refreshHaZoneSchedules();
  assert.deepEqual(card.haZoneScheduleState().schedules.map(s=>s.id),['dyson_planner_zone_'+'b'.repeat(32)]);
  assert.equal(haZoneCandidates(f.hass).every(row=>row.state==='on'),true);
  f.hass.user={id:'different',is_admin:false};
  await card.refreshHaZoneSchedules();
  assert.equal(card.haZoneScheduleState().schedules.length,0,'privileged cache is cleared on account changes');
});

test('metric rectangles reproject through all rotations and changed camera framing without moving the physical zone',()=>{
  const c={version:1,units:'m',map_id:'123',image_width:700,image_height:500,pixels_per_metre:40,padding:20,min_x:-5,max_y:6,image_sha256:'a'.repeat(64)};
  for(const rotation of [0,90,180,270]) {
    const rect=zoneImageRectangle(plan.rectangle,c,rotation),actual=zoneRobotRectangle(rect,c,rotation);
    actual.forEach((value,i)=>assert.ok(Math.abs(value-plan.rectangle[i])<1e-10));
    const resized={...c,image_width:850,image_height:650,min_x:-7,max_y:8};
    zoneRobotRectangle(zoneImageRectangle(plan.rectangle,resized,rotation),resized,rotation).forEach((value,i)=>assert.ok(Math.abs(value-plan.rectangle[i])<1e-10));
  }
  assert.throws(()=>zoneImageRectangle([-99,0,0,1],c),/outside/);
});

test('two cards in the same HA session cannot mutate the same schedule concurrently',async()=>{
  const f=addHaZoneSchedules(spotSchedulesFixture()),raw=haZoneAutomation(id,plan);
  f.automations.set(id,raw);
  let release;
  const read=f.hass.callApi;
  f.hass.callApi=async(...args)=>{if(args[0]==='GET')await new Promise(resolve=>{release=resolve;});return read(...args);};
  const first=writeHaZoneAutomation(f.hass,{kind:'edit',id,plan,baseline:raw});
  await assert.rejects(writeHaZoneAutomation(f.hass,{kind:'delete',id,baseline:raw}),/already running/);
  release();await first;
  assert.equal(f.apiCalls.filter(call=>call.method==='POST').length,1);
});

test('HA confirmations require authoritative config plus entity state, independently of native schedule sync',()=>{
  const schedule={...readHaZoneAutomation(haZoneAutomation(id,plan)),writable:true,enabled:true};
  const state={haAvailable:true,haComplete:true,context:'a',schedules:[schedule]};
  const request={source:'ha',kind:'create',id,context:'a',name:plan.name,zone:plan,days:plan.days,time:plan.time,enabled:true};
  assert.equal(scheduleRequestConfirmed(state,request),true);
  assert.equal(scheduleRequestConfirmed({...state,haComplete:false},request),true,'unrelated read failures do not block this ID');
  for(const patch of [{haAvailable:false},{haFailedIds:[id]},{context:'b'},{schedules:[{...schedule,writable:false}]},{schedules:[{...schedule,raw:{...schedule.raw,alias:'Other'}}]}])assert.equal(scheduleRequestConfirmed({...state,...patch},request),false);
  assert.equal(scheduleRequestConfirmed({...state,schedules:[{...schedule,name:'Customized live name'}]},request),true,'admin confirmation compares the saved alias, independently of a live friendly-name override');
  assert.equal(scheduleRequestConfirmed({...state,schedules:[],haEntities:[id]},{...request,kind:'delete'}),false);
  assert.equal(scheduleRequestConfirmed({...state,schedules:[],haEntities:[]},{...request,kind:'delete'}),true);
  assert.equal(scheduleRequestConfirmed({...state,schedules:[],haEntities:[],haFailedIds:[id]},{...request,kind:'delete'}),false,'an unreadable target is not proof of deletion');
});
