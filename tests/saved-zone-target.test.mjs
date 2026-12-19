// Generated-script execution in an in-memory HA backend only. No live HA
// account, script or robot is accessed. The fixture evaluates the emitted
// target literal independently of the frontend's production target helper.
import test from 'node:test';
import assert from 'node:assert/strict';
import {haZoneScript,readHaZoneScript,haSavedZoneStartTarget,startSharedHaZoneScript,writeHaZoneScript} from '../src/ha-zone-scripts.js';
import {haZoneReadinessTemplate,haZoneAction} from '../src/ha-zone-schedules.js';
import {haSavedZoneDisplay,readHaSavedZoneDisplay,haSavedZoneDisplayKey} from '../src/saved-zone-display.js';
import {savedZoneCardMethods} from '../src/saved-zones-ui.js';
import {haScheduleDisplayFixture,haScheduleDisplayCard} from './ha-schedule-display-fixture.mjs';

const id='dyson_planner_zone_'+'6'.repeat(32);
const path='config/script/config/'+id;
const entity='script.'+id;
const target=plan=>({version:1,id,adapter:plan.backend?.integration??'dyson_spot_scrub',vacuum:plan.vacuum,mapId:plan.mapId,
  ...(plan.backend?{backend:{...plan.backend}}:{})});
const cleanCalls=f=>f.base.calls.filter(call=>call.domain!=='script');
const invoke=(f,variables)=>f.base.hass.callService('script','turn_on',{entity_id:entity,...(variables===undefined?{}:{variables})});

function legacyScript(plan,notes={prefix:'',suffix:''}) {
  const metadata={vacuum:plan.vacuum,mapId:plan.mapId,rectangle:plan.rectangle,settings:plan.settings,
    ...(plan.backend?{backend:plan.backend}:{})};
  return {alias:plan.name,description:notes.prefix+'Dyson Cleaning Planner Card saved zone v1\n'+JSON.stringify(metadata)+notes.suffix,
    mode:'single',sequence:[{condition:'template',value_template:haZoneReadinessTemplate(plan)},haZoneAction(plan)]};
}

async function setup(adapter) {
  const f=haScheduleDisplayFixture(adapter);
  f.base.hass.states[f.base.entity].attributes.ready_to_start=true;
  if(adapter==='dyson_spot_scrub')f.base.hass.services.dyson_spot_scrub.clean_zone={};
  f.plan=f.plan('zone');
  await f.base.hass.callApi('POST',path,haZoneScript(id,f.plan));
  f.shared=readHaSavedZoneDisplay(haSavedZoneDisplay(readHaZoneScript(id,f.base.scripts.get(id))),id);
  return f;
}

function otherRobot(f) {
  const vacuum='vacuum.another_ready_robot';
  f.base.hass.states[vacuum]=structuredClone(f.base.hass.states[f.base.entity]);
  if(!f.plan.backend)return {...f.plan,vacuum,mapId:'456'};
  const backend={integration:'hass_dyson',deviceId:'second-device',mapEntity:'sensor.second_current_map',dockEntity:'sensor.second_dock'};
  const entries=[[vacuum,'SECOND_vacuum'],[backend.mapEntity,'SECOND_current_map'],[backend.dockEntity,'SECOND_robot_dock_state']];
  for(const [entity_id,unique_id]of entries)f.base.registry.push({entity_id,unique_id,platform:'hass_dyson',device_id:backend.deviceId,disabled_by:null});
  f.base.hass.states[backend.mapEntity]=structuredClone(f.base.hass.states[f.plan.backend.mapEntity]);
  f.base.hass.states[backend.mapEntity].attributes.map_id='456';
  f.base.hass.states[backend.dockEntity]=structuredClone(f.base.hass.states[f.plan.backend.dockEntity]);
  return {...f.plan,vacuum,mapId:'456',backend};
}

function displayCard(f,session) {
  const card=Object.assign(haScheduleDisplayCard(f,session),savedZoneCardMethods);
  session.onChange=null;
  return card;
}

for(const adapter of ['dyson_spot_scrub','hass_dyson']) {
  test(`${adapter}: guarded scripts accept an unchanged target and ordinary direct HA calls`,async()=>{
    const f=await setup(adapter),expected=target(f.plan);
    assert.deepEqual(haSavedZoneStartTarget(id,f.plan),expected);
    assert.equal(f.shared.startVersion,1);
    // Mapping equality is independent of the order in which the caller sends keys.
    await invoke(f,{dyson_planner_target:Object.fromEntries(Object.entries(expected).reverse())});
    assert.equal(cleanCalls(f).length,1);
    await invoke(f);
    assert.equal(cleanCalls(f).length,2,'a hardware/HA caller may omit the optional expectation');
    for(const forbidden of ['rectangle','settings','widthCm','heightCm','sequence'])assert.equal(Object.hasOwn(expected,forbidden),false);
  });

  test(`${adapter}: a stale published target cannot start a different ready robot under the same script ID`,async()=>{
    const f=await setup(adapter),replacement=otherRobot(f);
    if(adapter==='dyson_spot_scrub')f.base.hass.states[replacement.vacuum].attributes.map_id=replacement.mapId;
    await f.base.hass.callApi('POST',path,haZoneScript(id,replacement));
    let dispatched=0;
    await startSharedHaZoneScript(f.wall.hass,{id,plan:f.shared},()=>true,()=>f.wall.hass,()=>f.shared,()=>dispatched++);
    assert.equal(dispatched,1,'the old frontend snapshot still gets through preflight');
    assert.deepEqual(f.wall.serviceCalls,[['script','turn_on',{entity_id:entity,variables:{dyson_planner_target:target(f.plan)}}]]);
    assert.equal(cleanCalls(f).length,0,'the current server script rejects the former target');
    await invoke(f,{dyson_planner_target:target(replacement)});
    assert.equal(cleanCalls(f).length,1,'the replacement itself is ready and executable');
  });

  test(`${adapter}: the runtime guard rejects a stale map even when the caller has not received the map update`,async()=>{
    const f=await setup(adapter),oldStates=structuredClone(f.wall.hass.states),replacement={...f.plan,mapId:'456'};
    if(adapter==='hass_dyson')f.base.hass.states[f.plan.backend.mapEntity].attributes.map_id='456';
    else f.base.hass.states[f.base.entity].attributes.map_id='456';
    await f.base.hass.callApi('POST',path,haZoneScript(id,replacement));
    f.wall.hass.states=oldStates;
    await startSharedHaZoneScript(f.wall.hass,{id,plan:f.shared},()=>true,()=>f.wall.hass,()=>f.shared,()=>{});
    assert.equal(f.wall.serviceCalls.length,1);
    assert.equal(cleanCalls(f).length,0);
    await invoke(f,{dyson_planner_target:target(replacement)});
    assert.equal(cleanCalls(f).length,1,'the robot really is ready on the replacement map');
  });

  test(`${adapter}: malformed supplied expectations cannot use the optional-variable path`,async()=>{
    const f=await setup(adapter),valid=target(f.plan);
    const invalid=[null,false,1,'anything',[],{}, {...valid,version:2}, {...valid,id:id.replace(/6/g,'7')},
      {...valid,adapter:'other'}, {...valid,vacuum:'vacuum.other'}, {...valid,mapId:'456'}, {...valid,extra:true}];
    for(const value of invalid) {
      await invoke(f,{dyson_planner_target:value});
      assert.equal(cleanCalls(f).length,0,JSON.stringify(value));
    }
    await invoke(f,{dyson_planner_target:valid});
    assert.equal(cleanCalls(f).length,1);
  });

  test(`${adapter}: matching expectations and ordinary direct calls retain readiness checks`,async()=>{
    const f=await setup(adapter);
    f.base.hass.states[f.base.entity].state='cleaning';
    await invoke(f,{dyson_planner_target:target(f.plan)});
    await invoke(f);
    assert.equal(cleanCalls(f).length,0);
  });

  test(`${adapter}: an admin start carries its checked target through a later script replacement`,async()=>{
    const f=await setup(adapter),baseline=structuredClone(f.base.scripts.get(id)),replacement=otherRobot(f),call=f.base.hass.callWS;
    if(adapter==='dyson_spot_scrub')f.base.hass.states[replacement.vacuum].attributes.map_id=replacement.mapId;
    f.base.hass.callWS=async message=>{
      if(message.type==='config/entity_registry/list')await f.base.hass.callApi('POST',path,haZoneScript(id,replacement));
      return call(message);
    };
    await writeHaZoneScript(f.base.hass,{kind:'start',id,baseline});
    assert.deepEqual(f.base.calls[0].data,{entity_id:entity,variables:{dyson_planner_target:target(f.plan)}});
    assert.equal(cleanCalls(f).length,0);
  });

  test(`${adapter}: legacy scripts stay visible but require an explicit admin save before non-admin execution`,async()=>{
    const f=await setup(adapter),notes={prefix:'Owner notes before\n',suffix:'\nRetain these notes.'},legacy=legacyScript(f.plan,notes);
    await f.base.hass.callApi('POST',path,legacy);
    const original=readHaZoneScript(id,legacy);
    assert.equal(original.startVersion,0);assert.deepEqual(original.descriptionNotes,notes);
    const admin=displayCard(f,f.admin),reader=displayCard(f,f.wall);
    const before=f.base.apiCalls.filter(call=>call.method==='POST').length;
    await admin.refreshSavedZones(true);await f.flush();
    await reader.refreshSavedZones(true);await f.flush();
    let row=reader.savedZoneById(id);
    assert.ok(row);assert.equal(row.readable,true);assert.equal(row.startVersion,0);assert.equal(row.canStart,false);
    assert.equal(admin.savedZoneById(id).canStart,true,'existing admin starts retain their full baseline preflight');
    assert.equal(f.base.apiCalls.filter(call=>call.method==='POST').length,before,'reading never rewrites an existing script');
    await assert.rejects(startSharedHaZoneScript(f.wall.hass,{id,plan:row},()=>true,()=>f.wall.hass,()=>row,()=>{}));
    assert.equal(f.wall.serviceCalls.length,0);
    await writeHaZoneScript(f.admin.hass,{kind:'start',id,baseline:legacy});
    assert.deepEqual(f.admin.serviceCalls.at(-1),['script','turn_on',{entity_id:entity}]);
    await writeHaZoneScript(f.admin.hass,{kind:'edit',id,plan:f.plan,baseline:legacy});
    const upgraded=readHaZoneScript(id,f.base.scripts.get(id));
    assert.equal(upgraded.startVersion,1);
    for(const key of ['vacuum','mapId','rectangle','settings','descriptionNotes'])assert.deepEqual(upgraded[key],original[key],key);
    assert.deepEqual(upgraded.backend,original.backend);
    assert.equal(upgraded.name,original.name);
    await admin.refreshSavedZones(true);await f.flush();
    row=reader.savedZoneById(id);
    assert.ok(row?.canStart);assert.equal(row.startVersion,1);
    await startSharedHaZoneScript(f.wall.hass,{id,plan:row},()=>true,()=>f.wall.hass,()=>reader.savedZoneById(id),()=>{});
    assert.equal(f.wall.serviceCalls.length,1);
  });
}

test('hass-dyson runtime expectations bind every backend identity field',async()=>{
  const f=await setup('hass_dyson'),valid=target(f.plan);
  for(const patch of [{integration:'other'}, {deviceId:'another-device'}, {mapEntity:'sensor.another_map'}, {dockEntity:'sensor.another_dock'}]) {
    await invoke(f,{dyson_planner_target:{...valid,backend:{...valid.backend,...patch}}});
    assert.equal(cleanCalls(f).length,0,JSON.stringify(patch));
  }
  await invoke(f,{dyson_planner_target:valid});
  assert.equal(cleanCalls(f).length,1);
});

test('new shared readers reject old cached schemas and missing or unknown start contracts',async()=>{
  const f=await setup('dyson_spot_scrub'),value=haSavedZoneDisplay(readHaZoneScript(id,f.base.scripts.get(id)));
  assert.equal(value.version,2);assert.equal(value.startVersion,1);
  for(const patch of [{version:1},{startVersion:undefined},{startVersion:2},{startVersion:true}]) {
    assert.equal(readHaSavedZoneDisplay({...value,...patch},id),null,JSON.stringify(patch));
  }
  const legacy=haSavedZoneDisplay(readHaZoneScript(id,legacyScript(f.plan)));
  assert.equal(legacy.version,2);assert.equal(readHaSavedZoneDisplay(legacy,id).startVersion,0);
  f.values.set(haSavedZoneDisplayKey(id),{...value,version:1});
  const reader=displayCard(f,f.wall);await reader.refreshSavedZones(true);await f.flush();
  assert.equal(reader.savedZoneById(id),undefined,'old published data cannot revive the formerly unguarded start path');
});

test('strict v2 script parsing rejects removed, altered or caller-overrideable target guards',async()=>{
  const f=await setup('dyson_spot_scrub'),raw=f.base.scripts.get(id);
  for(const mutate of [
    value=>{value.sequence[0].value_template=haZoneReadinessTemplate(f.plan);},
    value=>{value.sequence[0].value_template=value.sequence[0].value_template.replace('"mapId":"123"','"mapId":"456"');},
    value=>{value.variables={dyson_planner_target:target(f.plan)};},
  ]) {
    const changed=structuredClone(raw);mutate(changed);
    assert.equal(readHaZoneScript(id,changed),null);
  }
  assert.equal(readHaZoneScript(id,raw).startVersion,1);
});
