import test from 'node:test';
import assert from 'node:assert/strict';
import {automaticHaScheduleName,haZoneDimensionLabel,validateHaScheduleNaming} from '../src/ha-schedule-names.js';
import {haZoneAutomation,readHaZoneAutomation,writeHaZoneAutomation} from '../src/ha-zone-schedules.js';
import {haRoomAutomation,readHaRoomAutomation} from '../src/ha-room-schedules.js';
import {haZoneScript,readHaZoneScript} from '../src/ha-zone-scripts.js';
import {haScheduleCardMethods} from '../src/ha-schedules-ui.js';
import {scheduleCardMethods,scheduleRequestConfirmed} from '../src/schedules.js';
import {spotScrubAdapter} from '../src/adapters/spot-scrub.js';
import {spotSchedulesFixture} from './spot-schedules-fixture.mjs';
import {addHaZoneSchedules} from './ha-zone-schedules-fixture.mjs';

const zoneId='dyson_planner_zone_'+'a'.repeat(32),roomId='dyson_planner_rooms_'+'b'.repeat(32);
const zone={vacuum:'vacuum.robot',mapId:'123',name:'Existing zone',days:['mon'],time:'16:00',rectangle:[0,0,1.8,1.2],
  settings:{clean_type:'vacuumAndMop',cleaning_strategy:'auto',water_level:'low',mop_passes:1,dry_passes:1}};
const rooms={vacuum:'vacuum.robot',mapId:'123',name:'Existing rooms',days:['mon'],time:'16:00',roomIds:['10','11'],rooms:['Flur','Küche'],
  roomSettings:{'10':{cleaning_mode:'Vacuum',cleaning_strategy:'Auto',mop_repetitions:'One Pass'},'11':{cleaning_mode:'Mop',water_level:'Low',mop_repetitions:'One Pass'}}};
function cardFixture(){
  const f=addHaZoneSchedules(spotSchedulesFixture());
  const card={...scheduleCardMethods,...haScheduleCardMethods,_hass:f.hass,config:f.config,adapter:spotScrubAdapter,registry:f.registry,
    supportsZone:true,isConnected:true,view:{active:false},shadowRoot:{querySelector(){return null;}},render(){},update(){},updateScheduleDialog(){this.syncHaScheduleNames();}};
  card.model=spotScrubAdapter.discover(f.hass,f.registry,f.config);card.selected=[];card.settingDraft={};
  return {f,card};
}

test('automatic HA names use a fixed clean prefix, canonical weekdays, local time and ordered readable room names',()=>{
  assert.equal(automaticHaScheduleName({...rooms,targetKind:'rooms'}),'clean-mo-1600-flur-küche');
  assert.equal(automaticHaScheduleName({...rooms,targetKind:'rooms',days:['fri','mon','wed'],time:'08:05',rooms:['  Küche / West! ','FLUR']}),'clean-mo-mi-fr-0805-küche-west-flur');
  assert.equal(automaticHaScheduleName({targetKind:'rooms',days:[],time:'',rooms:[]}),'clean-rooms');
  const long=automaticHaScheduleName({...rooms,targetKind:'rooms',rooms:['𠮷'.repeat(90)]});
  assert.ok(long.length<=100);assert.ok(!/[\uD800-\uDBFF]$/.test(long));
});

test('zone names use metric dimensions by default and readable custom labels without changing technical identities',()=>{
  assert.equal(haZoneDimensionLabel(zone.rectangle),'180 × 120 cm');
  assert.equal(haZoneDimensionLabel([1,2,2.799999999,3.2000000001]),'180 × 120 cm');
  assert.equal(haZoneDimensionLabel(null),'');
  assert.equal(automaticHaScheduleName({...zone,targetKind:'zone',zoneLabelMode:'auto',zoneLabel:haZoneDimensionLabel(zone.rectangle)}),'clean-mo-1600-zone-180x120cm');
  assert.equal(automaticHaScheduleName({...zone,targetKind:'zone',zoneLabelMode:'manual',zoneLabel:'Flur-Entrance'}),'clean-mo-1600-zone-flur-entrance');
});

test('v1 schedules retain aliases/chip text while v2 persists independent automatic/manual naming',()=>{
  const legacy=haZoneAutomation(zoneId,zone),legacyRoom=haRoomAutomation(roomId,rooms);
  assert.equal(readHaZoneAutomation(legacy).zoneLabel,zone.name);assert.equal(readHaZoneAutomation(legacy).nameMode,'manual');
  assert.equal(readHaRoomAutomation(legacyRoom).nameMode,'manual');assert.deepEqual(haZoneAutomation(zoneId,readHaZoneAutomation(legacy)),legacy);
  const naming={nameMode:'auto',zoneLabelMode:'auto',zoneLabel:'180 × 120 cm'};
  const plan={...zone,naming};plan.name=automaticHaScheduleName({...plan,targetKind:'zone'});
  const raw=haZoneAutomation(zoneId,plan),read=readHaZoneAutomation(raw);
  assert.match(raw.description,/zone v2\n/);assert.equal(raw.id,legacy.id);assert.equal(read.nameMode,'auto');assert.equal(read.zoneLabel,'180 × 120 cm');
  assert.deepEqual(raw.actions,legacy.actions);assert.deepEqual(raw.conditions,legacy.conditions);
  const roomPlan={...rooms,naming:{nameMode:'auto'}};roomPlan.name=automaticHaScheduleName({...roomPlan,targetKind:'rooms'});
  assert.equal(readHaRoomAutomation(haRoomAutomation(roomId,roomPlan)).nameMode,'auto');
});

test('renaming an automatic alias in HA preserves the external name and independent zone chip',()=>{
  const naming={nameMode:'auto',zoneLabelMode:'manual',zoneLabel:'Flur-Entrance'};
  const plan={...zone,naming};plan.name=automaticHaScheduleName({...plan,targetKind:'zone'});
  const raw=haZoneAutomation(zoneId,plan);raw.alias='My own HA name';
  const read=readHaZoneAutomation(raw);assert.equal(read.nameMode,'manual');assert.equal(read.name,raw.alias);assert.equal(read.zoneLabel,'Flur-Entrance');
  assert.deepEqual(read.raw,raw,'discovery does not rewrite external changes');
  const roomRaw=haRoomAutomation(roomId,{...rooms,naming:{nameMode:'auto'}});
  assert.equal(readHaRoomAutomation(roomRaw).nameMode,'manual','an alias differing from the generated name is treated as manual');
});

test('invalid naming metadata and unsupported custom actions cannot be silently accepted or overwritten',async()=>{
  for(const naming of [null,{nameMode:'other'},{nameMode:'auto',zoneLabel:'x'},{nameMode:'auto',zoneLabelMode:'manual',zoneLabel:' '},
    {nameMode:'auto',zoneLabelMode:'auto',zoneLabel:'180 × 120 cm',extra:true}])assert.throws(()=>validateHaScheduleNaming(naming,true));
  assert.throws(()=>validateHaScheduleNaming({nameMode:'auto',zoneLabel:'x'}));
  const raw=haZoneAutomation(zoneId,{...zone,naming:{nameMode:'manual',zoneLabelMode:'manual',zoneLabel:'Entrance'}});
  raw.actions.push({action:'light.turn_on'});assert.equal(readHaZoneAutomation(raw),null);
  const {f}=cardFixture();f.automations.set(zoneId,raw);
  await assert.rejects(writeHaZoneAutomation(f.hass,{kind:'edit',id:zoneId,plan:zone,baseline:raw}),/changed outside/);
  assert.equal(f.apiCalls.every(call=>call.method==='GET'),true);
});

test('editor automatic zone names track geometry/time/label while independent manual values survive until reset',()=>{
  const {card}=cardFixture();card.openHaZoneSchedule(undefined,zone);
  Object.assign(card.scheduleDialog,{days:['mon'],time:'16:00'});card.syncHaScheduleNames();
  assert.equal(card.scheduleDialog.name,'clean-mo-1600-zone-180x120cm');
  card.scheduleDialog.zonePlan.rectangle=[0,0,2,1.5];card.syncHaScheduleNames();assert.equal(card.scheduleDialog.zoneLabel,'200 × 150 cm');
  card.scheduleDialog.zoneLabelMode='manual';card.scheduleDialog.zoneLabel='Flur-Entrance';card.syncHaScheduleNames();
  assert.equal(card.scheduleDialog.name,'clean-mo-1600-zone-flur-entrance');
  Object.assign(card.scheduleDialog,{name:'Custom HA',nameMode:'manual',time:'18:30'});card.scheduleDialog.zonePlan.rectangle=[0,0,3,2];card.syncHaScheduleNames();
  assert.equal(card.scheduleDialog.name,'Custom HA');assert.equal(card.scheduleDialog.zoneLabel,'Flur-Entrance');
  card.scheduleDialog.zoneLabelMode='auto';card.syncHaScheduleNames();assert.equal(card.scheduleDialog.zoneLabel,'300 × 200 cm');assert.equal(card.scheduleDialog.name,'Custom HA');
  card.scheduleDialog.nameMode='auto';card.syncHaScheduleNames();assert.equal(card.scheduleDialog.name,'clean-mo-1830-zone-300x200cm');
});

test('HA room editor follows selected room order and keeps persisted manual names after reopening',async()=>{
  const {f,card}=cardFixture();
  card.scheduleDialog={source:'ha',targetKind:'rooms',mode:'edit',nameMode:'auto',name:'',days:['mon'],time:'16:00',
    schedule:{mapId:'123',roomSettings:card.roomScheduleSettingsSnapshot()},roomPlan:{roomIds:['10','11'],settings:{}}};
  const first=card.haRoomPlanFromDialog();assert.match(first.name,/^clean-mo-1600-/);assert.equal(first.naming.nameMode,'auto');
  card.scheduleDialog.roomPlan.roomIds.reverse();const reversed=card.haRoomPlanFromDialog();assert.notEqual(first.name,reversed.name);
  Object.assign(card.scheduleDialog,{nameMode:'manual',name:'Always this name'});assert.equal(card.haRoomPlanFromDialog().name,'Always this name');
  const raw=haRoomAutomation(roomId,{...rooms,vacuum:f.entity,name:'Custom persisted',naming:{nameMode:'manual'}});
  await f.hass.callApi('POST',`config/automation/config/${roomId}`,raw);await card.refreshHaZoneSchedules();card.openHaRoomSchedule(roomId);
  card.scheduleDialog.time='19:30';assert.equal(card.haRoomPlanFromDialog().name,'Custom persisted');
  assert.equal(f.calls.length,0);
});

test('readback requires independent zone label and naming modes, beyond matching alias and geometry',()=>{
  const naming={nameMode:'manual',zoneLabelMode:'manual',zoneLabel:'Entrance'},plan={...zone,naming};
  const row={...readHaZoneAutomation(haZoneAutomation(zoneId,plan)),writable:true};
  const state={haAvailable:true,haComplete:true,schedules:[row],haEntities:[zoneId]};
  const request={source:'ha',kind:'edit',id:zoneId,name:plan.name,naming,zone:plan,days:plan.days,time:plan.time};
  assert.equal(scheduleRequestConfirmed(state,request),true);
  assert.equal(scheduleRequestConfirmed(state,{...request,naming:{...naming,zoneLabel:'Other'}}),false);
  assert.equal(scheduleRequestConfirmed(state,{...request,naming:{...naming,nameMode:'auto'}}),false);
});

test('saved-zone scripts retain their existing naming contract and never receive schedule naming metadata',()=>{
  const raw=haZoneScript(zoneId,{...zone,naming:{nameMode:'auto',zoneLabelMode:'auto',zoneLabel:'180 × 120 cm'}});
  assert.match(raw.description,/saved zone v2\n/);assert.equal(raw.description.includes('naming'),false);
  assert.equal(readHaZoneScript(zoneId,raw).name,zone.name);assert.equal(readHaZoneScript(zoneId,raw).zoneLabel,undefined);
});
