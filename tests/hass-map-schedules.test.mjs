import test from 'node:test';
import assert from 'node:assert/strict';
import {hassDysonAdapter as adapter} from '../src/adapters/hass-dyson.js';
import {scheduleCardMethods,scheduleRequestConfirmed,nextScheduledClean} from '../src/schedules.js';
import {haScheduleCardMethods} from '../src/ha-schedules-ui.js';
import {hassNativeSchedulesFixture,hassMapSchedulesFixture} from './hass-native-schedules-fixture.mjs';
import {hassMapA,hassMapB} from './hass-maps-fixture.mjs';

const state=f=>adapter.scheduleState(f.hass,f.registry,f.entity);
const request=f=>({hass:f.hass,registry:f.registry,config:f.config,context:adapter.roomContext(f.hass,f.entity,f.registry),
  selected:adapter.discover(f.hass,f.registry,f.config).rooms.map(room=>room.key),days:['mon'],time:'09:15'});
function cardFor(f){
  const model=adapter.discover(f.hass,f.registry,f.config);
  return {...scheduleCardMethods,...haScheduleCardMethods,adapter,model,registry:f.registry,config:f.config,_hass:f.hass,
    selected:model.rooms.map(room=>room.key),settingDraft:{},draftContext:adapter.roomContext(f.hass,f.entity,f.registry),
    isConnected:true,view:{active:false},render(){},shadowRoot:{querySelector(){return null;}}};
}

test('hass-dyson normalizes published map IDs and scopes rows, counts and countdowns independently of the global sensor count',()=>{
  const f=hassMapSchedulesFixture(),attrs=f.hass.states[f.sensor].attributes,now=Date.parse('2026-12-14T05:30:00Z');
  attrs.schedules.find(row=>row.schedule_id===201).enabled=true;
  let s=state(f);
  assert.equal(s.available,true);assert.equal(s.mapId,hassMapA);assert.equal(s.robotTotal,1);assert.equal(f.hass.states[f.sensor].state,'2');
  assert.deepEqual(s.schedules.map(row=>row.id),[101]);assert.equal(s.enabledCount,1);
  assert.equal(s.schedules[0].mapId,hassMapA);assert.equal(s.schedules[0].roomMapKnown,true);
  assert.equal(nextScheduledClean(s,'Europe/Berlin',now).id,101,'the earlier B plan must not influence the A countdown');
  // Match the sensor's integer contract and tolerate valid string publications.
  attrs.active_map_id=hassMapA;attrs.schedules[0].map_id=hassMapA;assert.deepEqual(state(f).schedules,s.schedules);
  attrs.schedules.find(row=>row.schedule_id===201).enabled=false;f.report(hassMapB);s=state(f);
  assert.deepEqual(s.schedules.map(row=>row.id),[201]);assert.equal(s.enabledCount,0);assert.equal(s.inSync,true);
  assert.equal(nextScheduledClean(s,'Europe/Berlin',now).reason,'inactive');
  attrs.schedules.find(row=>row.schedule_id===201).enabled=true;s=state(f);
  assert.equal(s.enabledCount,1);assert.equal(nextScheduledClean(s,'Europe/Berlin',now).id,201);
});

test('an empty active map remains a confirmed empty list while schedules on the other map are retained',()=>{
  const f=hassMapSchedulesFixture(),attrs=f.hass.states[f.sensor].attributes;
  attrs.schedules=attrs.schedules.filter(row=>row.schedule_id!==201);f.plans.delete(201);f.report(hassMapB);
  const s=state(f);
  assert.equal(s.available,true);assert.equal(s.inSync,true);assert.equal(s.robotTotal,0);assert.equal(s.enabledCount,0);
  assert.deepEqual(s.schedules,[]);assert.equal(s.createReady,true);assert.equal(attrs.schedules.length,1);
  f.report(hassMapA);assert.deepEqual(state(f).schedules.map(row=>row.id),[101]);
});

test('map-aware native editors use only the active map rooms and retain snapshot conflict protection',async()=>{
  const f=hassMapSchedulesFixture(),card=cardFor(f);card.openSchedule(101);
  assert.equal(card.scheduleRoomPlanEditable(),true);assert.equal(card.scheduleDialog.schedule.mapId,hassMapA);
  assert.deepEqual(adapter.scheduleRoomOptions(f.hass,f.registry,f.config,card.scheduleDialog.schedule).map(room=>room.roomId),['12','10']);
  await adapter.setSchedule({...request(f),id:101,expectedRoomIds:['12'],roomPlan:{roomIds:['10','12'],settings:{'10':{cleaning_mode:'Mop'}}}});
  assert.deepEqual(f.calls.at(-1).data.rooms,['10','12']);assert.equal(f.plans.get(101).mapId,hassMapA);
  f.report(hassMapB);f.robotMap=hassMapB;
  const bCard=cardFor(f);bCard.openSchedule(201);
  assert.equal(bCard.scheduleRoomPlanEditable(),true);
  assert.deepEqual(adapter.scheduleRoomOptions(f.hass,f.registry,f.config,bCard.scheduleDialog.schedule).map(room=>room.roomId),['10']);
  await assert.rejects(adapter.setSchedule({...request(f),id:201,expectedRoomIds:['10'],roomPlan:{roomIds:['12'],settings:{}}}));
  await adapter.setSchedule({...request(f),id:201,expectedRoomIds:['10'],roomPlan:{roomIds:['10'],settings:{'10':{cleaning_strategy:'Quiet'}}}});
  assert.equal(Object.hasOwn(f.calls.at(-1).data,'rooms'),false);assert.equal(f.plans.get(201).mapId,hassMapB);
});

test('inactive-map writes and deletion confirmation cannot be authorized by a filtered-out schedule',async()=>{
  const f=hassMapSchedulesFixture(),before=state(f);
  for(const action of ['toggle','edit','delete']){
    const r={...request(f),id:201};
    await assert.rejects(action==='delete'?adapter.deleteSchedule(r):adapter.setSchedule({...r,...(action==='toggle'?{days:undefined,time:undefined,enabled:true}:{})}));
  }
  assert.equal(f.calls.length,0);
  f.report(hassMapB);
  assert.equal(scheduleRequestConfirmed(state(f),{kind:'delete',id:101,context:before.context}),false);
});

test('disagreeing or unavailable map/schedule sensors block native reads, writes and confirmations until their identities agree',async()=>{
  for(const staleSensor of ['schedule','current-map']){
    const f=hassMapSchedulesFixture(),before=state(f);
    if(staleSensor==='schedule')f.reportScope(hassMapB);else{f.report(hassMapB);f.reportScope(hassMapA);}
    const s=state(f);
    assert.equal(s.available,false);assert.equal(s.writable,false);assert.equal(s.createReady,false);
    assert.equal(s.enabledCount,null);assert.equal(s.inSync,undefined);assert.deepEqual(s.schedules,[]);
    assert.equal(scheduleRequestConfirmed(s,{kind:'delete',id:101,context:before.context}),false);
    await assert.rejects(adapter.setSchedule(request(f)));assert.equal(f.calls.length,0);
    f.report(hassMapA);assert.equal(state(f).available,true);
  }
  const f=hassMapSchedulesFixture();f.hass.states[f.mapSensor].state='unavailable';assert.equal(state(f).available,false);
});

test('partial or malformed map descriptors never fall back to a guessed single-map identity',()=>{
  for(const value of [undefined,null,0,-1,'0','',true,{},[],Number.MAX_SAFE_INTEGER+1,'1e9'])for(const field of ['active_map_id','map_id']){
    const f=hassNativeSchedulesFixture({mapMetadata:true}),attrs=f.hass.states[f.sensor].attributes;
    const target=field==='active_map_id'?attrs:attrs.schedules[0];
    if(value===undefined)delete target[field];else target[field]=value;
    const s=state(f);assert.equal(s.available,false,`${field}: ${JSON.stringify(value)}`);
    assert.equal(s.writable,false);assert.equal(s.enabledCount,null);assert.deepEqual(s.schedules,[]);
  }
  const legacy=hassNativeSchedulesFixture({multiMap:true}),raw=legacy.hass.states[legacy.sensor].attributes.schedules;
  raw.push({...structuredClone(raw[0]),schedule_id:201});
  assert.equal(state(legacy).available,true);assert.equal(state(legacy).schedules.length,2);
  assert.equal(state(legacy).schedules.every(row=>!row.roomMapKnown&&!row.roomPlanEditable),true,'old versions retain their unfiltered read-only room fallback');
});

test('published map IDs participate in creation readback and cannot confirm the shared-room-ID wrong-map case',async()=>{
  const f=hassMapSchedulesFixture(),before=state(f),r=request(f);
  const confirmation={kind:'create',previousIds:before.schedules.map(row=>row.id),context:before.context,days:r.days,time:r.time,
    roomIds:['10'],mapId:hassMapA,roomSettings:{}};
  r.selected=[adapter.discover(f.hass,f.registry,f.config).rooms.find(row=>row.roomId==='10').key];
  // The actual robot moved to B, while both frontend sensors still say A.
  f.robotMap=hassMapB;await adapter.setSchedule(r);
  assert.equal(f.calls.at(-1).data.map_id,undefined,'the service still has no expected-map argument');
  const created=f.hass.states[f.sensor].attributes.schedules.at(-1);assert.equal(String(created.map_id),hassMapB);
  assert.equal(scheduleRequestConfirmed(state(f),confirmation),false,'mismatching sensor identities cannot confirm the write');
  f.reportScope(hassMapA);assert.equal(scheduleRequestConfirmed(state(f),confirmation),false,'the wrong-map row is excluded even if the scope reports A again');
  // Expose the created B row to the generic matcher to prove map equality is
  // checked in addition to ordered room equality.
  f.report(hassMapB);const b=state(f),row=b.schedules.find(row=>row.id===created.schedule_id);
  assert.equal(scheduleRequestConfirmed({...b,context:before.context,schedules:[row]},confirmation),false);
  assert.equal(scheduleRequestConfirmed({...b,context:before.context,schedules:[row]},{...confirmation,mapId:hassMapB}),true);
});
