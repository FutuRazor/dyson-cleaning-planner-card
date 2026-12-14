import test from 'node:test';
import assert from 'node:assert/strict';
import {hassDysonAdapter as adapter} from '../src/adapters/hass-dyson.js';
import {scheduleCardMethods,scheduleRequestConfirmed} from '../src/schedules.js';
import {haScheduleCardMethods} from '../src/ha-schedules-ui.js';
import {hassNativeSchedulesFixture} from './hass-native-schedules-fixture.mjs';
import {hassMapA,hassMapB} from './hass-maps-fixture.mjs';

const state=f=>adapter.scheduleState(f.hass,f.registry,f.entity);
const request=f=>({hass:f.hass,registry:f.registry,config:f.config,context:adapter.roomContext(f.hass,f.entity,f.registry),
  selected:adapter.discover(f.hass,f.registry,f.config).rooms.map(room=>room.key),days:['mon','fri'],time:'09:15'});
function cardFor(f) {
  const model=adapter.discover(f.hass,f.registry,f.config);
  return {...scheduleCardMethods,...haScheduleCardMethods,adapter,model,registry:f.registry,config:f.config,_hass:f.hass,
    selected:model.rooms.map(room=>room.key),settingDraft:{},draftContext:adapter.roomContext(f.hass,f.entity,f.registry),
    isConnected:true,view:{active:false},render(){},shadowRoot:{querySelector(){return null;}}};
}
function submissionCardFor(f) {
  const card=cardFor(f);
  card.showScheduleSuccess=kind=>{card.lastSuccess=kind;};
  card.waitForScheduleConfirmation=async({request})=>{
    card.confirmation=structuredClone(request);
    return scheduleRequestConfirmed(card.getScheduleState(),request)?'confirmed':'timeout';
  };
  return card;
}

test('native room selection follows the service field independently of reporting and HA automation support',()=>{
  const f=hassNativeSchedulesFixture({multiMap:true}),card=cardFor(f);
  assert.equal(state(f).roomSelectionKnown,true);assert.equal(state(f).creationUsesSelectedRooms,true);
  assert.equal(state(f).creationUsesStoredRooms,false);assert.equal(state(f).createSupported,true);
  delete f.hass.callApi;assert.equal(card.haRoomScheduleSupport(),false);
  assert.equal(card.scheduleCreationReady(),true);card.openSchedule();
  assert.equal(card.scheduleDialog.source,'dyson');assert.equal(card.scheduleRoomPlanEditable(),true);
  for(const service of [{},{fields:{room_modes:{}}}]) {
    f.hass.services.hass_dyson.set_robot_schedule=service;
    assert.equal(state(f).roomSelectionKnown,false);assert.equal(state(f).createSupported,false);
    assert.equal(card.scheduleDialogWritable(),false,'a lost contract cannot silently switch the open editor to inherited rooms');
  }
});

test('native creation sends selected room IDs in click order and translated draft settings without changing live preferences',async()=>{
  const f=hassNativeSchedulesFixture(),before=structuredClone(f.hass.states),r=request(f);
  r.selected.reverse();
  await adapter.setSchedule({...r,draft:{'12':{cleaning_mode:'Mop',water_level:'High',mop_repetitions:'Two Passes'},'10':{cleaning_strategy:'Quiet'}}});
  assert.deepEqual(f.calls,[{domain:'hass_dyson',service:'set_robot_schedule',data:{device_id:'hd-device',days:['mon','fri'],time:'09:15',rooms:['10','12'],room_modes:{
    '12':{cleaning_mode:'mop_only',hydration:'high',wash_repetitions:2},'10':{vacuum_power:'quiet'},
  }}}]);
  for(const id of Object.values(f.fields).flatMap(Object.values))assert.deepEqual(f.hass.states[id],before[id]);
  assert.deepEqual(state(f).schedules.at(-1).roomIds,['10','12']);
});

test('native room edits preserve unlisted stored settings, activation and the separate planner draft',async()=>{
  const f=hassNativeSchedulesFixture(),card=cardFor(f);card.settingDraft={'10':{cleaning_mode:'Vacuum'}};
  f.hass.states[f.sensor].attributes.schedules[0].enabled=false;
  card.openSchedule(101);assert.equal(card.scheduleRoomPlanEditable(),true);
  assert.deepEqual(card.scheduleDialog.roomPlan,{roomIds:['12'],settings:{}});
  assert.equal(card.scheduleDialog.schedule.roomSettings,undefined,'general preferences are not presented as saved schedule values');
  await adapter.setSchedule({...request(f),id:101,expectedRoomIds:[...card.scheduleDialog.schedule.roomIds],
    roomPlan:{roomIds:['10','12'],settings:{'12':{water_level:'High'},'10':{mop_repetitions:'Two Passes'}}}});
  assert.deepEqual(f.calls[0].data,{device_id:'hd-device',schedule_id:101,days:['mon','fri'],time:'09:15',rooms:['10','12'],room_modes:{'12':{hydration:'high'},'10':{wash_repetitions:2}}});
  assert.deepEqual(f.plans.get(101).settings['12'],{cleaning_mode:'vacuum_and_mop',hydration:'high'});
  assert.equal(state(f).schedules[0].enabled,false);assert.deepEqual(card.settingDraft,{'10':{cleaning_mode:'Vacuum'}});
  f.calls.length=0;
  await adapter.setSchedule({...request(f),id:101,draft:{'12':{cleaning_mode:'Vacuum'}}});
  await adapter.setSchedule({hass:f.hass,registry:f.registry,config:f.config,id:101,enabled:true});
  assert.deepEqual(f.calls.map(row=>row.data),[
    {device_id:'hd-device',schedule_id:101,days:['mon','fri'],time:'09:15'},
    {device_id:'hd-device',schedule_id:101,enabled:true},
  ]);
});

test('native room edits reject external selection additions, removals or reordered IDs without writing or consuming the draft',async()=>{
  for(const [opening,external]of [[['12'],['10','12']],[['10','12'],['12']],[['10','12'],['12','10']]])for(const localChange of ['settings','rooms']) {
    const f=hassNativeSchedulesFixture(),raw=f.hass.states[f.sensor].attributes.schedules[0];
    const names={'10':'Schlafzimmer','12':'Wohnzimmer'};
    Object.assign(raw,{room_ids:opening.map(Number),rooms:opening.map(id=>names[id])});f.plans.get(101).rooms=[...opening];
    const card=cardFor(f);card.openSchedule(101);
    const dialog=card.scheduleDialog,expectedRoomIds=[...dialog.schedule.roomIds];
    dialog.roomPlan.settings={'12':{water_level:'High'}};
    if(localChange==='rooms')dialog.roomPlan.roomIds=opening.length===1?['10','12']:['12'];
    const draft=structuredClone(dialog.roomPlan);
    Object.assign(raw,{room_ids:external.map(Number),rooms:external.map(id=>names[id])});f.plans.get(101).rooms=[...external];
    for(let attempt=0;attempt<2;attempt++)await assert.rejects(adapter.setSchedule({...request(f),id:101,context:dialog.context,
      expectedRoomIds,roomPlan:dialog.roomPlan}),/room selection changed outside the card/);
    assert.equal(f.calls.length,0);assert.deepEqual(raw.room_ids,external.map(Number));assert.deepEqual(dialog.roomPlan,draft);
    // Reopening explicitly captures the external selection and allows an override.
    card.openSchedule(101);
    await adapter.setSchedule({...request(f),id:101,expectedRoomIds:[...card.scheduleDialog.schedule.roomIds],
      roomPlan:{roomIds:[...external],settings:{'12':{water_level:'High'}}}});
    assert.equal(f.calls.length,1);assert.equal(Object.hasOwn(f.calls[0].data,'rooms'),false);
    assert.deepEqual(f.plans.get(101).rooms,external);
  }
});

test('native settings-only submissions confirm without replacing or requiring rooms changed after preflight',async()=>{
  for(const mapMetadata of [false,true])for(const lateChange of [false,true]) {
    const f=hassNativeSchedulesFixture({multiMap:mapMetadata,mapMetadata}),card=submissionCardFor(f),call=f.hass.callService;
    card.openSchedule(101);card.scheduleDialog.days=['mon','fri'];card.scheduleDialog.time='09:15';
    card.scheduleDialog.roomPlan.settings={'12':{water_level:'High'}};card.updateSchedulePlanChanged();
    f.hass.callService=async(...args)=>{
      if(lateChange){
        const raw=f.hass.states[f.sensor].attributes.schedules[0];
        Object.assign(raw,{room_ids:[10,12],rooms:['Schlafzimmer','Wohnzimmer']});f.plans.get(101).rooms=['10','12'];
      }
      return call(...args);
    };
    await card.submitSchedule();
    assert.deepEqual(f.calls[0].data,{device_id:'hd-device',schedule_id:101,days:['mon','fri'],time:'09:15',room_modes:{'12':{hydration:'high'}}});
    assert.deepEqual(f.plans.get(101).rooms,lateChange?['10','12']:['12']);
    assert.deepEqual(f.plans.get(101).settings['12'],{cleaning_mode:'vacuum_and_mop',hydration:'high'});
    assert.equal(card.lastSuccess,'edit');assert.equal(card._scheduleUnconfirmed,null);assert.equal(card.scheduleDialog,null);
    assert.equal(Object.hasOwn(card.confirmation,'roomIds'),false);assert.equal(Object.hasOwn(card.confirmation,'mapId'),false);
    assert.deepEqual(card.confirmation.roomSettings,{'12':{water_level:'High'}});
    const s=state(f),confirmation=card.confirmation;
    for(const patch of [{context:'other map'},{available:false},{schedules:[]},
      {schedules:s.schedules.map(row=>({...row,time:'09:16'}))},{schedules:s.schedules.map(row=>({...row,days:['tue']}))}]) {
      assert.equal(scheduleRequestConfirmed({...s,...patch},confirmation),false,'settings-only confirmation retains identity and time/day checks');
    }
    const reported={...s,roomSettingsKnown:true,schedules:s.schedules.map(row=>({...row,roomSettings:{'12':{water_level:'Low'}}}))};
    assert.equal(scheduleRequestConfirmed(reported,confirmation),false,'reported settings must still match');
    reported.schedules[0].roomSettings['12'].water_level='High';assert.equal(scheduleRequestConfirmed(reported,confirmation),true);
    if(mapMetadata){f.reportScope(hassMapB);assert.equal(scheduleRequestConfirmed(state(f),confirmation),false,'summary/map disagreement still blocks confirmation');}
  }
});

test('native creation and selection submissions retain exact room and map confirmation',async()=>{
  for(const mapMetadata of [false,true])for(const kind of ['create','edit']) {
    const f=hassNativeSchedulesFixture({multiMap:mapMetadata,mapMetadata}),card=submissionCardFor(f),call=f.hass.callService;
    card.openSchedule(kind==='edit'?101:undefined);card.scheduleDialog.days=['mon'];card.scheduleDialog.time='09:15';
    card.scheduleDialog.roomPlan.roomIds=['10','12'];card.updateSchedulePlanChanged();
    f.hass.callService=async(...args)=>{
      const result=await call(...args),id=args[2].schedule_id??102;
      Object.assign(f.hass.states[f.sensor].attributes.schedules.find(row=>row.schedule_id===id),{room_ids:[12],rooms:['Wohnzimmer']});
      return result;
    };
    await card.submitSchedule();
    assert.deepEqual(f.calls[0].data.rooms,['10','12']);assert.equal(f.calls.length,1);
    assert.equal(card.lastSuccess,undefined);assert.equal(card.error,true);
    assert.deepEqual(card._scheduleUnconfirmed.request.roomIds,['10','12']);assert.equal(card._scheduleUnconfirmed.request.mapId,hassMapA);
    const s=state(f),row=s.schedules.find(row=>row.id===(kind==='edit'?101:102));row.roomIds=['10','12'];
    assert.equal(scheduleRequestConfirmed(s,card.confirmation),true);
    if(mapMetadata){row.mapId=hassMapB;assert.equal(scheduleRequestConfirmed(s,card.confirmation),false,'selection writes still require the requested map');}
  }
});

test('native room/settings edits require an opening selection snapshot while time edits and toggles remain independent',async()=>{
  const f=hassNativeSchedulesFixture();
  for(const expectedRoomIds of [undefined,null,['10'],[12]])await assert.rejects(adapter.setSchedule({...request(f),id:101,expectedRoomIds,
    roomPlan:{roomIds:['12'],settings:{'12':{water_level:'High'}}}}),/room selection changed outside the card/);
  assert.equal(f.calls.length,0);
  await adapter.setSchedule({...request(f),id:101});
  await adapter.setSchedule({hass:f.hass,registry:f.registry,config:f.config,id:101,enabled:false});
  assert.deepEqual(f.calls.map(row=>row.data),[
    {device_id:'hd-device',schedule_id:101,days:['mon','fri'],time:'09:15'},
    {device_id:'hd-device',schedule_id:101,enabled:false},
  ]);
});

test('native time/day-only edits preserve complete empty selections and activation',async()=>{
  for(const mapMetadata of [false,true])for(const enabled of [false,true]) {
    const f=hassNativeSchedulesFixture({multiMap:mapMetadata,mapMetadata});
    Object.assign(f.hass.states[f.sensor].attributes.schedules[0],{rooms:[],room_ids:[],room_selection_complete:true,enabled});
    f.plans.get(101).rooms=[];
    const before=structuredClone(f.plans.get(101)),card=submissionCardFor(f);
    card.openSchedule(101);assert.deepEqual(card.scheduleDialog.roomPlan.roomIds,[]);
    card.scheduleDialog.days=['tue','sun'];card.scheduleDialog.time='11:40';card.updateSchedulePlanChanged();
    assert.equal(card.scheduleDialog.roomsChanged,false);
    await card.submitSchedule();
    assert.deepEqual(f.calls.map(row=>row.data),[{device_id:'hd-device',schedule_id:101,days:['tue','sun'],time:'11:40'}]);
    assert.equal(card.lastSuccess,'edit');assert.equal(card._scheduleUnconfirmed,null);
    assert.deepEqual(f.plans.get(101),before,'time/day edits do not replace rooms or stored settings');
    assert.equal(state(f).schedules[0].enabled,enabled);assert.deepEqual(state(f).schedules[0].roomIds,[]);
  }
});

test('native creation and explicit room edits still reject an empty selection before dispatch',async()=>{
  for(const mapMetadata of [false,true])for(const kind of ['create','edit']) {
    const f=hassNativeSchedulesFixture({multiMap:mapMetadata,mapMetadata}),card=submissionCardFor(f);
    card.openSchedule(kind==='edit'?101:undefined);const dialog=card.scheduleDialog;
    dialog.days=['tue'];dialog.time='11:40';dialog.roomPlan.roomIds=[];card.updateSchedulePlanChanged();
    assert.equal(dialog.roomsChanged,true);await card.submitSchedule();
    assert.equal(f.calls.length,0);assert.equal(card.scheduleDialog,dialog);assert.equal(card.lastSuccess,undefined);
    await assert.rejects(adapter.setSchedule({...request(f),selected:[],...(kind==='edit'?{
      id:101,expectedRoomIds:[...dialog.schedule.roomIds],roomPlan:{roomIds:[],settings:{}},
    }:{})}),/Select at least one room/);
    assert.equal(f.calls.length,0,'adapter validation also rejects direct empty writes');
  }
});

test('multi-map creation follows the reported map without fabricating schedule map identity or unlocking unknown-map edits',async()=>{
  const f=hassNativeSchedulesFixture({multiMap:true});
  for(const map of [hassMapA,hassMapB]) {
    f.report(map);f.robotMap=map;
    await adapter.setSchedule(request(f));
    const row=state(f).schedules.at(-1);
    assert.equal(f.plans.get(row.id).mapId,map);assert.equal(row.mapId,null);assert.equal(row.roomMapKnown,false);
    assert.equal(row.roomPlanEditable,false);
    const card=cardFor(f);card.openSchedule(row.id);assert.equal(card.scheduleDialog.roomPlan,undefined);
    await adapter.setSchedule({...request(f),id:row.id,time:'10:00'});
    await assert.rejects(adapter.setSchedule({...request(f),id:row.id,roomPlan:{roomIds:['10'],settings:{}}}));
  }
});

test('incomplete or legacy summaries cannot expose destructive native room edits but remain time-editable',async()=>{
  for(const metadata of [{room_selection_complete:false},{room_ids:undefined},{room_selection_complete:undefined}]) {
    const f=hassNativeSchedulesFixture();Object.assign(f.hass.states[f.sensor].attributes.schedules[0],metadata);
    const card=cardFor(f);card.openSchedule(101);assert.equal(card.scheduleDialog.roomPlan,undefined);
    await assert.rejects(adapter.setSchedule({...request(f),id:101,roomPlan:{roomIds:['10'],settings:{}}}));
    assert.equal(f.calls.length,0);await adapter.setSchedule({...request(f),id:101});assert.equal(f.calls.length,1);
  }
});

test('native explicit-room writes reject stale maps, invalid selections, settings and a lost action capability before dispatch',async()=>{
  for(const kind of ['map','unavailable-map','duplicate','empty','foreign-room','excluded','unavailable','unselected-settings','unknown-setting','lost-field','out-of-sync']) {
    const f=hassNativeSchedulesFixture({multiMap:true}),r=request(f);
    if(kind==='map')f.report(hassMapB);
    if(kind==='unavailable-map')f.hass.states[f.mapSensor].state='unavailable';
    if(kind==='duplicate')r.selected.push(r.selected[0]);
    if(kind==='empty')r.selected=[];
    if(kind==='foreign-room')r.selected=[f.bButton];
    if(kind==='excluded')f.config.excluded_rooms=[r.selected[0]];
    if(kind==='unavailable')f.hass.states[r.selected[0]].state='unavailable';
    if(kind==='unselected-settings'){r.selected=[r.selected[0]];r.draft={'10':{cleaning_mode:'Mop'}};}
    if(kind==='unknown-setting')r.draft={'12':{unknown:'value'}};
    if(kind==='lost-field'){delete f.hass.services.hass_dyson.set_robot_schedule.fields.rooms;r.roomPlan={roomIds:['12'],settings:{}};}
    if(kind==='out-of-sync')f.hass.states[f.sensor].attributes.in_sync=false;
    await assert.rejects(adapter.setSchedule(r),undefined,kind);assert.equal(f.calls.length,0,kind);
  }
});

test('confirmation checks complete ordered room readback without inventing unpublished map or setting values',async()=>{
  for(const multiMap of [false,true]) {
    const f=hassNativeSchedulesFixture({multiMap}),before=state(f),r=request(f);
    await adapter.setSchedule({...r,draft:{'12':{water_level:'High'}}});
    const s=state(f),confirmation={kind:'create',previousIds:before.schedules.map(row=>row.id),days:r.days,time:r.time,
      context:before.context,mapId:hassMapA,roomIds:['12','10'],roomSettings:{'12':{water_level:'High'}}};
    assert.equal(scheduleRequestConfirmed(s,confirmation),true);
    for(const patch of [{roomIds:['10','12']},{roomSelectionComplete:false},{roomSelectionKnown:false}]) {
      const altered=structuredClone(s);Object.assign(altered.schedules.at(-1),patch);
      assert.equal(scheduleRequestConfirmed(altered,confirmation),false,JSON.stringify(patch));
    }
    assert.equal(scheduleRequestConfirmed({...s,context:'other map'},confirmation),false);
  }
});

test('a stale reported map with shared room IDs remains a backend contract gap, while foreign IDs reject without retry',async()=>{
  const f=hassNativeSchedulesFixture({multiMap:true}),r=request(f);
  f.robotMap=hassMapB;
  await assert.rejects(adapter.setSchedule(r),/Unknown or ambiguous room selection/);
  assert.equal(f.calls.length,1);assert.equal(f.plans.size,1);
  // Both maps contain room 10. The service has no expected-map field: the same
  // ID is valid on the robot's actual map, even though the frontend reports A.
  await adapter.setSchedule({...r,selected:[r.selected[1]]});
  assert.deepEqual(f.calls.at(-1).data.rooms,['10']);assert.equal(f.calls.at(-1).data.map_id,undefined);
  assert.equal(f.plans.get(state(f).schedules.at(-1).id).mapId,hassMapB);
  assert.equal(state(f).schedules.at(-1).mapId,null,'the card must not relabel this schedule as map A');
});
