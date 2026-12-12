import test from 'node:test';
import assert from 'node:assert/strict';
import {hassDysonAdapter as adapter} from '../src/adapters/hass-dyson.js';
import {haRoomAutomation,readHaRoomAutomation,validateHaRoomPlan,writeHaRoomAutomation} from '../src/ha-room-schedules.js';
import {haScheduleCardMethods} from '../src/ha-schedules-ui.js';
import {scheduleCardMethods,scheduleRequestConfirmed} from '../src/schedules.js';
import {haZoneAutomation} from '../src/ha-zone-schedules.js';
import {hassRoomSchedulesFixture} from './hass-room-schedules-fixture.mjs';
import {hassMapA,hassMapB} from './hass-maps-fixture.mjs';

const id='dyson_planner_rooms_'+'c'.repeat(32);
function cardFor(f) {
  const model=adapter.discover(f.hass,f.registry,f.config),context=adapter.roomContext(f.hass,f.entity,f.registry);
  return {...scheduleCardMethods,...haScheduleCardMethods,adapter,model,registry:f.registry,config:f.config,_hass:f.hass,
    selected:model.rooms.map(room=>room.key),settingDraft:{'12':{cleaning_mode:'Mop',water_level:'High',mop_repetitions:'Two Passes'}},draftContext:context,
    supportsZone:false,isConnected:true,view:{active:false},render(){},update(){},shadowRoot:{querySelector(){return null;}}};
}
function createPlan(f) {
  const card=cardFor(f);card.openSchedule();
  Object.assign(card.scheduleDialog,{source:'ha',name:'Morning floors',days:['mon','fri'],time:'09:15'});
  return card.haRoomPlanFromDialog();
}

test('confirmed 804/RB05 order is numbered and forward/reverse choices survive manual and HA starts',async()=>{
  const f=hassRoomSchedulesFixture(),card=cardFor(f);
  const planning=devices=>adapter.roomPlanningState(f.hass,f.registry,f.config,card.model,{}, {},devices);
  for(const model of ['804','RB05'])assert.equal(planning([{id:'hd-device',model}]).ordered,true);
  for(const model of ['804A','RB07','360 Vis Nav',''])assert.equal(planning([{id:'hd-device',model}]).ordered,false);
  assert.equal(planning([]).ordered,false);assert.equal(planning([{id:'other',model:'804'}]).ordered,false);
  for(const ids of [['12','10'],['10','12']]) {
    card.selected=ids.map(id=>card.model.rooms.find(room=>room.roomId===id).key);
    card.openSchedule();Object.assign(card.scheduleDialog,{source:'ha',name:'Ordered rooms',days:['mon'],time:'09:00'});
    const raw=haRoomAutomation(id,card.haRoomPlanFromDialog());
    assert.deepEqual(readHaRoomAutomation(raw).roomIds,ids);
    assert.deepEqual(raw.actions.at(-1).data.zones,ids);
    await adapter.sendRoomDraft({hass:f.hass,registry:f.registry,config:f.config,model:card.model,selected:card.selected,start:true});
    assert.deepEqual(f.calls.at(-1).data.zones,ids);
  }
});

test('hass-dyson HA rooms work without native schedules, zone actions or floor calibration',()=>{
  const f=hassRoomSchedulesFixture(),card=cardFor(f);
  assert.equal(card.haRoomScheduleSupport(),true);assert.equal(card.haZoneScheduleSupport(),false);
  card.openSchedule();assert.equal(card.scheduleDialog.source,'ha','multi-map native creation is unsupported, so HA is selected');
  delete f.hass.services.hass_dyson.set_robot_schedule;
  assert.equal(card.haRoomScheduleSupport(),true);card.openSchedule();assert.equal(card.scheduleDialog.source,'ha');
  for(const name of ['set_room_cleaning_modes','start_zone_clean']) {
    const action=f.hass.services.hass_dyson[name];delete f.hass.services.hass_dyson[name];
    assert.equal(card.haRoomScheduleSupport(),false);f.hass.services.hass_dyson[name]=action;
  }
  f.registry.find(row=>row.entity_id===f.mapSensor).disabled_by='user';assert.equal(card.haRoomScheduleSupport(),false);
});

test('shared source selection preserves drafts and keeps native stored-room selection read-only',()=>{
  const f=hassRoomSchedulesFixture({multiMap:false}),card=cardFor(f);card.openSchedule();
  assert.equal(card.scheduleDialog.source,'dyson');assert.equal(card.scheduleRoomPlanEditable(),false);
  assert.equal(card.scheduleRoomsHtml(),'');
  card.scheduleDialog.source='ha';assert.equal(card.scheduleRoomPlanEditable(),true);
  Object.assign(card.scheduleDialog,{name:'Morning',days:['mon'],time:'09:00'});
  const plan=card.haRoomPlanFromDialog();
  assert.deepEqual(plan.roomIds,['12','10']);assert.equal(plan.backend.integration,'hass_dyson');
  assert.deepEqual(plan.roomSettings['12'],{cleaning_mode:'Mop',water_level:'High',mop_repetitions:'Two Passes'});
  f.hass.states[f.fields['10'].vacuum_power].state='boost';card.model=adapter.discover(f.hass,f.registry,f.config);
  assert.deepEqual(card.haRoomPlanFromDialog(),plan,'open editor stores the displayed snapshot');
  card.scheduleDialog.source='dyson';assert.equal(card.scheduleRoomPlanEditable(),false);
  card.scheduleDialog.source='ha';assert.deepEqual(card.haRoomPlanFromDialog(),plan);
  const native=adapter.scheduleState(f.hass,f.registry,f.entity).schedules[0];
  card.scheduleDialog=null;card.openSchedule(native.id);
  assert.equal(card.scheduleDialog.source,'dyson');assert.equal(card.scheduleDialog.roomPlan,undefined);
});

test('HA room persistence translates all selected settings and starts explicit room/map IDs after repeated guards',async()=>{
  const f=hassRoomSchedulesFixture(),plan=createPlan(f),before=structuredClone(f.hass.states);
  await writeHaRoomAutomation(f.hass,{kind:'create',id,plan});
  const raw=f.automations.get(id),read=readHaRoomAutomation(raw);
  assert.deepEqual(read.backend,plan.backend);assert.equal(f.calls.length,0);
  assert.deepEqual(f.hass.states[f.entity],before[f.entity]);
  assert.deepEqual(raw.actions.map(row=>row.action??row.condition),['template','hass_dyson.set_room_cleaning_modes','template','hass_dyson.start_zone_clean']);
  assert.deepEqual(raw.actions[1].data,{device_id:'hd-device',room_modes:{
    '12':{cleaning_mode:'mop_only',hydration:'high',wash_repetitions:2},
    '10':{cleaning_mode:'vacuum_only',vacuum_power:'auto',wash_repetitions:1},
  }});
  assert.deepEqual(raw.actions[3].data,{device_id:'hd-device',map:hassMapA,zones:['12','10']});
  assert.equal(raw.actions[0].value_template,raw.actions[2].value_template);
  assert.equal(raw.conditions[1].value_template,raw.actions[0].value_template);
  assert.match(raw.actions[0].value_template,/device_id.*map_id.*DRYING_MOP/);
  assert.match(raw.actions[0].value_template,/INACTIVE_DISCHARGING/);
  assert.doesNotMatch(raw.actions[0].value_template,/DOCKED/,'runtime follows the room-start dock policy');
});

// Simulate HA's sequential action dispatcher. The readiness predicate below
// models fixture telemetry; these tests do not execute HA's Jinja/time engine.
async function dispatch(f,raw) {
  for(const action of raw.actions) {
    if(action.condition) {
      if(adapter.startBlockReason(f.hass,f.entity,f.registry) || adapter.mapId(f.hass,f.entity,f.registry)!==hassMapA)return;
    } else {const [domain,service]=action.action.split('.');await f.hass.callService(domain,service,action.data);}
  }
}
test('a fully charged docked robot is ready for both manual and HA room starts',async()=>{
  const f=hassRoomSchedulesFixture(),raw=haRoomAutomation(id,createPlan(f));
  f.hass.states[f.entity].attributes.raw_state='INACTIVE_DISCHARGING';
  assert.equal(adapter.startBlockReason(f.hass,f.entity,f.registry),null);
  await dispatch(f,raw);assert.deepEqual(f.calls.map(row=>row.service),['set_room_cleaning_modes','start_zone_clean']);
  for(const [state,dock] of [['returning','IDLE'],['docked','WASHING_MOP'],['docked','COLLECTING_DUST']]) {
    f.hass.states[f.entity].state=state;f.hass.states[f.dock].state=dock;
    assert.ok(adapter.startBlockReason(f.hass,f.entity,f.registry));
  }
});
test('scheduled room execution stops on Save failure or changed map/readiness before Start',async()=>{
  for(const scenario of ['ready','washing','map-change','save-error']) {
    const f=hassRoomSchedulesFixture(),raw=haRoomAutomation(id,createPlan(f)),call=f.hass.callService;
    f.hass.callService=async(...args)=>{
      if(scenario==='save-error')throw new Error('Rejected preferences');
      await call(...args);
      if(scenario==='map-change')f.report(hassMapB);
      if(scenario==='washing')f.hass.states[f.dock].state='WASHING_MOP';
    };
    if(scenario==='save-error')await assert.rejects(dispatch(f,raw),/Rejected preferences/);else await dispatch(f,raw);
    assert.deepEqual(f.calls.map(row=>row.service),scenario==='ready'?['set_room_cleaning_modes','start_zone_clean']:scenario==='save-error'?[]:['set_room_cleaning_modes']);
  }
});

test('HA room edits retain strict backend/action metadata and reject missing settings or stale options',()=>{
  const f=hassRoomSchedulesFixture(),plan=createPlan(f),raw=haRoomAutomation(id,plan);
  for(const mutate of [r=>r.actions.splice(2,1),r=>r.actions[3].data.map=hassMapB,r=>r.actions[1].data.room_modes['12'].hydration='low']) {
    const edited=structuredClone(raw);mutate(edited);assert.equal(readHaRoomAutomation(edited),null);
  }
  for(const backend of [null,{...plan.backend,integration:'other'},{...plan.backend,mapEntity:"sensor.bad')"}])assert.throws(()=>validateHaRoomPlan({...plan,backend}));
  const card=cardFor(f);card.openSchedule();Object.assign(card.scheduleDialog,{source:'ha',name:'Rooms',days:['mon'],time:'09:00'});
  f.hass.states[f.fields['12'].hydration].attributes.options=['low'];assert.equal(card.haRoomDialogReady(),false);
  f.report(hassMapB);assert.equal(card.haRoomDialogReady(),false);
});

test('HA room discovery and confirmation bind plans to adapter/device/map while mixing with zone plans',async()=>{
  const f=hassRoomSchedulesFixture(),plan=createPlan(f),card=cardFor(f);
  for(const [letter,patch] of [['c',{}],['d',{backend:undefined}],['e',{backend:{...plan.backend,deviceId:'other'}}],['f',{mapId:hassMapB}]]) {
    const key='dyson_planner_rooms_'+letter.repeat(32);
    await f.hass.callApi('POST',`config/automation/config/${key}`,haRoomAutomation(key,{...plan,...patch}));
  }
  const zoneId='dyson_planner_zone_'+'a'.repeat(32);
  await f.hass.callApi('POST',`config/automation/config/${zoneId}`,haZoneAutomation(zoneId,{...plan,naming:undefined,rectangle:[0,0,1,1],settings:{clean_type:'vacuum',cleaning_strategy:'auto',water_level:'low',mop_passes:1,dry_passes:1}}));
  await card.refreshHaZoneSchedules();assert.deepEqual(card.haZoneScheduleState().schedules.map(row=>row.id),[id,zoneId]);
  const state=card.getScheduleState(),request={source:'ha',kind:'create',id,name:plan.name,time:plan.time,days:plan.days,mapId:plan.mapId,roomIds:plan.roomIds,roomSettings:plan.roomSettings,backend:plan.backend};
  assert.equal(scheduleRequestConfirmed(state,request),true);
  assert.equal(scheduleRequestConfirmed(state,{...request,backend:{...plan.backend,deviceId:'other'}}),false);
  f.report(hassMapB);assert.equal(card.haZoneScheduleState().schedules.some(row=>row.id===id),false);
});
