import test from 'node:test';
import assert from 'node:assert/strict';
import {haRoomAutomation,readHaRoomAutomation,writeHaRoomAutomation,validateHaRoomPlan,newHaRoomId} from '../src/ha-room-schedules.js';
import {haZoneAutomation,readHaZoneAutomation} from '../src/ha-zone-schedules.js';
import {haScheduleCardMethods} from '../src/ha-schedules-ui.js';
import {scheduleCardMethods,scheduleRequestConfirmed} from '../src/schedules.js';
import {spotScrubAdapter} from '../src/adapters/spot-scrub.js';
import {roomKey} from '../src/shared.js';
import {spotSchedulesFixture} from './spot-schedules-fixture.mjs';
import {addHaZoneSchedules} from './ha-zone-schedules-fixture.mjs';

const id='dyson_planner_rooms_'+'b'.repeat(32);
function fixture(){
  const f=addHaZoneSchedules(spotSchedulesFixture());
  f.hass.states[f.entity].attributes.ready_to_start=true;
  f.plan={vacuum:f.entity,mapId:'123',name:'Morning rooms',days:['mon','fri'],time:'09:15',roomIds:['11','10'],rooms:[f.names[1],f.names[0]],
    roomSettings:{'11':{cleaning_mode:'Mop',water_level:'High',mop_repetitions:'Two Passes'},
      '10':{cleaning_mode:'Vacuum then Mop',cleaning_strategy:'Quiet',water_level:'Low',mop_repetitions:'Two Passes'}}};
  return f;
}
function cardFor(f){
  const card={...scheduleCardMethods,...haScheduleCardMethods,_hass:f.hass,config:f.config,adapter:spotScrubAdapter,registry:f.registry,
    supportsZone:true,isConnected:true,view:{active:false},shadowRoot:{querySelector(){return null;}},render(){},update(){}};
  card.model=spotScrubAdapter.discover(f.hass,f.registry,f.config);card.selected=card.model.rooms.slice(0,2).reverse().map(roomKey);
  card.draftContext=spotScrubAdapter.roomContext(f.hass,f.entity);card.settingDraft={'11':{cleaning_mode:'Mop',water_level:'High'}};
  return card;
}

test('HA room schedules persist complete ordered plans with time, map and readiness guards and no robot writes on save',async()=>{
  const f=fixture(),before=structuredClone(f.hass.states);
  await writeHaRoomAutomation(f.hass,{kind:'create',id,plan:f.plan});
  const raw=f.automations.get(id),read=readHaRoomAutomation(raw);
  assert.deepEqual(read.roomIds,['11','10']);assert.equal(read.targetKind,'rooms');assert.equal(readHaZoneAutomation(raw),null);
  assert.deepEqual(raw.triggers,[{trigger:'time',at:'09:15:00'}]);
  assert.deepEqual(raw.conditions[0],{condition:'time',weekday:['mon','fri']});
  assert.match(raw.actions[0].value_template,/map_id.*123.*ready_to_start.*true/);
  assert.deepEqual(raw.actions[1],{action:'dyson_spot_scrub.start_rooms_with_settings',data:{entity_id:f.entity,room_ids:f.plan.roomIds,room_settings:f.plan.roomSettings}});
  assert.equal(raw.initial_state,undefined);assert.equal(f.calls.length,0);
  for(const fields of Object.values(f.fields))for(const entity of Object.values(fields))assert.deepEqual(f.hass.states[entity],before[entity]);
  assert.match(newHaRoomId(),/^dyson_planner_rooms_[a-f0-9]{32}$/);assert.notEqual(newHaRoomId(),newHaRoomId());
});

test('invalid room identity, partial settings, unknown labels and invalid timing cannot be persisted',async()=>{
  const f=fixture();
  for(const patch of [{name:''},{days:[]},{days:['mon','mon']},{time:'25:10'},{mapId:'0'},{vacuum:"vacuum.robot') }}"},
    {roomIds:[]},{roomIds:['10','10']},{roomIds:['room.name','10']},{rooms:['Only one']},{roomSettings:{}},
    {roomSettings:{...f.plan.roomSettings,'12':f.plan.roomSettings['10']}},
    {roomSettings:{...f.plan.roomSettings,'11':{cleaning_mode:'Mop',water_level:'High'}}},
    {roomSettings:{...f.plan.roomSettings,'11':{...f.plan.roomSettings['11'],water_level:'Unknown'}}}]){
    await assert.rejects(writeHaRoomAutomation(f.hass,{kind:'create',id,plan:{...f.plan,...patch}}));
  }
  assert.equal(f.apiCalls.length,0);
  assert.equal(validateHaRoomPlan({...f.plan,name:'  Morning  '}).name,'Morning');
});

test('manual/custom or stale HA room automations reject edits, toggles and deletion',async()=>{
  const f=fixture(),raw=haRoomAutomation(id,f.plan);
  for(const change of [value=>{value.actions.push({action:'light.turn_on'});},value=>{value.alias='Changed externally';},value=>{value.actions[1].data.room_ids.reverse();}]){
    const changed=structuredClone(raw);change(changed);f.automations.set(id,changed);
    for(const kind of ['edit','delete','toggle'])await assert.rejects(writeHaRoomAutomation(f.hass,{kind,id,plan:f.plan,baseline:raw}),/changed outside/);
  }
  assert.equal(f.apiCalls.every(row=>row.method==='GET'),true);assert.equal(f.calls.length,0);
});

test('HA room writes enforce admin, connection, asynchronous context and same-session concurrency without retry',async()=>{
  const f=fixture(),raw=haRoomAutomation(id,f.plan);f.automations.set(id,raw);
  f.hass.user.is_admin=false;await assert.rejects(writeHaRoomAutomation(f.hass,{kind:'create',id,plan:f.plan}),/Administrator/);
  f.hass.user.is_admin=true;f.hass.connected=false;await assert.rejects(writeHaRoomAutomation(f.hass,{kind:'delete',id,baseline:raw}));
  f.hass.connected=true;const call=f.hass.callApi;let current=true;
  f.hass.callApi=async(...args)=>{const value=await call(...args);current=false;return value;};
  await assert.rejects(writeHaRoomAutomation(f.hass,{kind:'edit',id,plan:f.plan,baseline:raw},()=>current),/context changed/);
  let release;f.hass.callApi=async(...args)=>{if(args[0]==='GET')await new Promise(resolve=>{release=resolve;});return call(...args);};
  const first=writeHaRoomAutomation(f.hass,{kind:'edit',id,plan:f.plan,baseline:raw});
  await assert.rejects(writeHaRoomAutomation(f.hass,{kind:'delete',id,baseline:raw}),/already running/);release();await first;
  let writes=0;f.hass.callApi=async(method,...args)=>{if(method==='POST'){writes++;throw new Error('Rejected');}return call(method,...args);};
  await assert.rejects(writeHaRoomAutomation(f.hass,{kind:'edit',id,plan:f.plan,baseline:raw}),/Rejected/);assert.equal(writes,1);
});

test('mixed Dyson, HA room and HA zone discovery filters robot/map and follows aliases and enabled state',async()=>{
  const f=fixture(),zoneId='dyson_planner_zone_'+'a'.repeat(32);
  await writeHaRoomAutomation(f.hass,{kind:'create',id,plan:f.plan});
  await writeHaRoomAutomation(f.hass,{kind:'create',id:newHaRoomId(),plan:{...f.plan,mapId:'456'}});
  await writeHaRoomAutomation(f.hass,{kind:'create',id:newHaRoomId(),plan:{...f.plan,vacuum:'vacuum.other'}});
  await f.hass.callApi('POST',`config/automation/config/${zoneId}`,haZoneAutomation(zoneId,{...f.plan,rectangle:[0,0,1,1],settings:{clean_type:'vacuum',cleaning_strategy:'auto',water_level:'low',mop_passes:1,dry_passes:1}}));
  const card=cardFor(f);await card.refreshHaZoneSchedules();
  assert.equal(card.getScheduleState().schedules.length,4);assert.equal(card.getScheduleState().enabledCount,3);
  assert.equal(card.scheduleByToken(id).targetKind,'rooms');assert.equal(card.scheduleByToken(zoneId).targetKind,'zone');
  const entity=card.scheduleByToken(id).entity;
  await f.hass.callApi('POST',`config/automation/config/${id}`,{...f.automations.get(id),alias:'Renamed in HA'});
  await f.hass.callService('automation','turn_off',{entity_id:entity});await card.refreshHaZoneSchedules(true);
  assert.equal(card.scheduleByToken(id).name,'Renamed in HA');assert.equal(card.scheduleByToken(id).enabled,false);
  f.hass.states[f.entity].attributes.map_id='456';
  assert.equal(card.haZoneScheduleState().schedules.length,0,'a changed map retires the previous access context');
  await card.refreshHaZoneSchedules();assert.equal(card.haZoneScheduleState().schedules.length,1);
  f.hass.user={id:'viewer',is_admin:false};await card.refreshHaZoneSchedules();assert.deepEqual(card.haZoneScheduleState().schedules,[]);
});

test('room creation defaults to Dyson and HA captures displayed values independently of later live preference changes',()=>{
  const f=fixture(),card=cardFor(f);card.openSchedule();
  assert.equal(card.scheduleDialog.source,'dyson');assert.deepEqual(card.scheduleDialog.roomPlan.roomIds,['11','10']);
  Object.assign(card.scheduleDialog,{source:'ha',name:'Morning',days:['mon'],time:'09:00'});
  const before=card.haRoomPlanFromDialog();assert.equal(before.roomSettings['11'].water_level,'High');
  assert.equal(before.roomSettings['10'].cleaning_strategy,'Auto','unchanged displayed settings are persisted too');
  f.hass.states[f.fields['10'].cleaning_strategy].state='Boost';card.model=spotScrubAdapter.discover(f.hass,f.registry,f.config);
  assert.deepEqual(card.haRoomPlanFromDialog(),before,'live state changes cannot silently change the dialog snapshot');
  card.config={...card.config,always_show_all_settings:true};
  const all=card.haRoomPlanFromDialog();assert.equal(all.roomSettings['11'].cleaning_strategy,'Auto');
  assert.equal(haRoomAutomation(id,all).actions[1].data.room_settings['11'].cleaning_strategy,'Auto','the all-settings override is persisted too');
  f.hass.states[f.fields['10'].cleaning_strategy].attributes.options=['Boost'];
  assert.equal(card.haRoomDialogReady(),false,'removed options cannot be silently replaced');
  assert.deepEqual(card.settingDraft,{'11':{cleaning_mode:'Mop',water_level:'High'}});assert.equal(f.calls.length,0);
});

test('HA room editing retains stored values and type while allowing newly selected rooms',async()=>{
  const f=fixture(),card=cardFor(f);await writeHaRoomAutomation(f.hass,{kind:'create',id,plan:f.plan});await card.refreshHaZoneSchedules();
  card.openSchedule(id);assert.equal(card.scheduleDialog.source,'ha');assert.equal(card.scheduleDialog.targetKind,'rooms');
  assert.equal(card.scheduleDialog.zonePlan,undefined);assert.equal(card.haRoomPlanFromDialog().roomSettings['10'].cleaning_strategy,'Quiet');
  card.scheduleDialog.roomPlan.settings['11']={cleaning_mode:'Vacuum'};
  assert.equal(card.haRoomPlanFromDialog().roomSettings['11'].cleaning_strategy,'Auto','newly relevant fields start from the displayed edit snapshot');
  delete card.scheduleDialog.roomPlan.settings['11'];
  card.scheduleDialog.roomPlan.roomIds.push('12');
  assert.equal(card.haRoomPlanFromDialog().roomSettings['12'].cleaning_mode,'Vacuum');
  card.scheduleDialog.name='Changed';const updated=card.haRoomPlanFromDialog();
  const entity=card.scheduleByToken(id).entity;await f.hass.callService('automation','turn_off',{entity_id:entity});
  await writeHaRoomAutomation(f.hass,{kind:'edit',id,plan:updated,baseline:f.automations.get(id)});await card.refreshHaZoneSchedules(true);
  assert.equal(card.scheduleByToken(id).enabled,false);assert.equal(card.scheduleByToken(id).name,'Changed');
});

test('HA room creation works independently of native schedule writes or zone support and disappears for unsupported adapters',()=>{
  const f=fixture(),card=cardFor(f);f.hass.states[f.sensor].attributes.can_change=false;card.supportsZone=false;
  assert.equal(card.haZoneScheduleSupport(),false);assert.equal(card.scheduleCreationReady(),true);
  card.openSchedule();assert.equal(card.scheduleDialog.source,'ha');
  f.hass.user.is_admin=false;assert.equal(card.haRoomScheduleWritable(),false);assert.equal(card.scheduleCreationReady(),false);
  card.adapter={...spotScrubAdapter,id:'hass_dyson'};assert.equal(card.haRoomScheduleSupport(),false);
});

test('readback confirms all HA room fields and deletion waits for entity removal',async()=>{
  const f=fixture(),card=cardFor(f);await writeHaRoomAutomation(f.hass,{kind:'create',id,plan:f.plan});await card.refreshHaZoneSchedules();
  const request={source:'ha',kind:'create',id,name:f.plan.name,roomIds:f.plan.roomIds,roomSettings:f.plan.roomSettings,mapId:'123',days:f.plan.days,time:f.plan.time};
  assert.equal(scheduleRequestConfirmed(card.getScheduleState(),request),true);
  assert.equal(scheduleRequestConfirmed(card.getScheduleState(),{...request,name:'Other'}),false);
  assert.equal(scheduleRequestConfirmed(card.getScheduleState(),{...request,roomIds:[...f.plan.roomIds].reverse()}),false);
  const entity=card.scheduleByToken(id).entity,state=structuredClone(f.hass.states[entity]);
  await writeHaRoomAutomation(f.hass,{kind:'delete',id,baseline:f.automations.get(id)});
  f.hass.states[entity]=state;card._haZoneDeletedIds.add(id);await card.refreshHaZoneSchedules(true);
  assert.equal(card.haZoneScheduleState().schedules.length,1);assert.equal(scheduleRequestConfirmed(card.getScheduleState(),{source:'ha',kind:'delete',id}),false);
  delete f.hass.states[entity];await card.refreshHaZoneSchedules(true);
  assert.equal(scheduleRequestConfirmed(card.getScheduleState(),{source:'ha',kind:'delete',id}),true);
});
