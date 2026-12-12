import test from 'node:test';
import assert from 'node:assert/strict';
import {hassDysonAdapter as adapter} from '../src/adapters/hass-dyson.js';
import {hassMapsFixture,hassMapA as a,hassMapB as b} from './hass-maps-fixture.mjs';
const discover=f=>adapter.discover(f.hass,f.registry,f.config);
const request=f=>({hass:f.hass,registry:f.registry,config:f.config,model:discover(f),context:adapter.roomContext(f.hass,f.entity,f.registry)});

test('reported map selects map-qualified buttons and correct names despite stale setting-select names',()=>{
  const f=hassMapsFixture(),model=discover(f),state=adapter.mapSelectionState(f.hass,f.registry,f.entity);
  assert.equal(model.mapId,a);assert.equal(model.multiMap,true);assert.equal(model.startBlockReason,null);
  assert.deepEqual(model.rooms.map(room=>room.name),['Wohnzimmer','Schlafzimmer']);
  assert.ok(model.rooms.every(room=>room.available&&Object.values(room.settings).every(field=>field.alwaysWrite&&field.options.includes(field.value))));
  assert.equal(state.currentId,a);assert.equal(state.readOnly,true);assert.equal(state.canChange,false);
  assert.deepEqual(state.maps.map(map=>[map.map_id,map.name]),[[a,'Main Floor'],[b,'Upper Floor']]);
  assert.equal(adapter.roomPlanningState(f.hass,f.registry,f.config,model).supportsSave,true);
  assert.equal(adapter.roomPlanningState(f.hass,f.registry,f.config,model).canStart,true);
});

test('multi-map rooms display reported settings and follow external changes without writes',()=>{
  const f=hassMapsFixture(),states=f.hass.states,entities=f.fields['12'];
  states[entities.cleaning_mode].state='vacuum_then_mop';
  states[entities.vacuum_power].state='boost';
  states[entities.hydration].state='high';
  states[entities.wash_repetitions].state='2x';
  const room=discover(f).rooms[0];
  assert.deepEqual(Object.fromEntries(Object.entries(room.settings).map(([key,field])=>[key,field.value])),{
    cleaning_mode:'Vacuum then Mop',cleaning_strategy:'Boost',water_level:'High',mop_repetitions:'Two Passes'});
  assert.equal(adapter.roomPresentation(room).summary,'Vacuum then Mop');
  states[entities.cleaning_mode].state='mop_only';
  const updated=discover(f).rooms[0],presentation=adapter.roomPresentation(updated);
  assert.equal(presentation.summary,'Mop');
  assert.equal(presentation.fields.find(field=>field.key==='cleaning_strategy').omitted,true);
  assert.equal(adapter.roomPresentation(updated,{cleaning_mode:'Vacuum'}).summary,'Vacuum');
  assert.deepEqual(f.calls,[]);
});

test('missing, unknown and unsupported reported settings keep the saved-setting fallback',()=>{
  for(const mutate of [state=>{state.state='unknown';},state=>{state.state='unavailable';},
    state=>{state.state='future_mode';},state=>{state.attributes.restored=true;},
    state=>{state.attributes.room_id=99;},state=>{state.attributes.options=['mop_only'];},
    (_state,f)=>{delete f.hass.states[f.fields['12'].cleaning_mode];},
    (_state,f)=>{f.hass.connected=false;}]) {
    const f=hassMapsFixture();mutate(f.hass.states[f.fields['12'].cleaning_mode],f);
    const room=discover(f).rooms[0];
    assert.equal(room.settings.cleaning_mode.value,undefined);
    assert.equal(adapter.roomPresentation(room).summary,'Uses saved room settings');
    assert.deepEqual(f.calls,[]);
  }
});

test('same room IDs on two maps have separate keys and starts send one explicit map with selected rooms',async()=>{
  const f=hassMapsFixture(),first=discover(f);
  await adapter.sendRoomDraft({...request(f),start:true,selected:first.rooms.map(room=>room.key)});
  assert.deepEqual(f.calls,[{domain:'hass_dyson',service:'start_zone_clean',data:{device_id:'hd-device',zones:['12','10'],map:a}}]);
  f.report(b);const second=discover(f);
  assert.deepEqual(second.rooms.map(room=>room.name),['Essbereich']);
  assert.notEqual(first.rooms.find(room=>room.roomId==='10').key,second.rooms[0].key);
  assert.notEqual(first.rooms[0].context,second.rooms[0].context);
  await adapter.sendRoomDraft({...request(f),start:true,selected:[second.rooms[0].key]});
  assert.deepEqual(f.calls[1],{domain:'hass_dyson',service:'start_zone_clean',data:{device_id:'hd-device',zones:['10'],map:b}});
});

test('fallback starts do not require current-map setting selects or the Save service',async()=>{
  const f=hassMapsFixture();
  for(const row of f.registry.filter(row=>row.entity_id.startsWith('select.')))delete f.hass.states[row.entity_id];
  delete f.hass.services.hass_dyson.set_room_cleaning_modes;
  const model=discover(f);
  assert.equal(adapter.roomPlanningState(f.hass,f.registry,f.config,model).canStart,true);
  await adapter.sendRoomDraft({...request(f),start:true,selected:[model.rooms[0].key]});
  assert.deepEqual(f.calls.map(call=>call.service),['start_zone_clean']);
});

test('explicit multi-map overrides are written even when the raw select already reports that value',async()=>{
  for(const start of [false,true]) {
    const f=hassMapsFixture(),r=request(f);
    const plan=await adapter.sendRoomDraft({...r,start,selected:[r.model.rooms[0].key],draft:{'12':{
      cleaning_mode:'Vacuum',cleaning_strategy:'Quick',water_level:'High',mop_repetitions:'Two Passes'}}});
    assert.deepEqual(f.calls[0],{domain:'hass_dyson',service:'set_room_cleaning_modes',data:{device_id:'hd-device',room_modes:{'12':{
      cleaning_mode:'vacuum_only',vacuum_power:'quick',hydration:'high',wash_repetitions:2}}}});
    assert.equal(f.calls.length,start?2:1);assert.equal(plan.settingsConfirmed,true);
    if(start)assert.deepEqual(f.calls[1].data,{device_id:'hd-device',zones:['12'],map:a});
  }
});

test('unknown, unavailable and ambiguous reported maps never infer a target from room names',async()=>{
  for(const mutate of [f=>f.report('0'),f=>f.report('999999999'),f=>{f.hass.states[f.mapSensor].state='unavailable';},
    f=>{delete f.hass.states[f.mapSensor];},f=>f.registry.push({...f.registry.find(row=>row.entity_id===f.mapSensor),entity_id:'sensor.duplicate_map'})]) {
    const f=hassMapsFixture(),oldKey=discover(f).rooms[0].key;mutate(f);
    assert.equal(discover(f).mapId,null);assert.equal(discover(f).rooms.length,0);
    await assert.rejects(adapter.sendRoomDraft({...request(f),start:true,selected:[oldKey]}));
    assert.deepEqual(f.calls,[]);
  }
});

test('same-device registry identity ignores foreign sensors and buttons and tolerates renamed entities',()=>{
  const f=hassMapsFixture();
  f.registry.push({...f.registry.find(row=>row.entity_id===f.mapSensor),entity_id:'sensor.foreign',device_id:'other-device'});
  f.registry.push({...f.registry.find(row=>row.entity_id===f.bButton),entity_id:'button.foreign',platform:'dyson_spot_scrub'});
  assert.equal(discover(f).mapId,a);assert.equal(discover(f).rooms.length,2);
  const entry=f.registry.find(row=>row.entity_id===f.mapSensor),old=entry.entity_id;
  entry.entity_id='sensor.manually_renamed';f.hass.states[entry.entity_id]=f.hass.states[old];delete f.hass.states[old];
  assert.equal(discover(f).mapId,a);
});

test('duplicate, disabled and unavailable room buttons cannot authorize their room',async()=>{
  for(const mutate of [f=>{f.hass.states['button.renamed_12'].state='unavailable';},
    f=>{f.registry.find(row=>row.entity_id==='button.renamed_12').disabled_by='user';},
    f=>f.registry.push({...f.registry.find(row=>row.entity_id==='button.renamed_12'),entity_id:'button.duplicate_room'})]) {
    const f=hassMapsFixture(),key=discover(f).rooms[0].key;mutate(f);
    await assert.rejects(adapter.sendRoomDraft({...request(f),start:true,selected:[key]}));assert.deepEqual(f.calls,[]);
  }
});

test('last reported map is accepted until its own sensor changes, with no source-age gate',()=>{
  const f=hassMapsFixture();
  for(const source of ['robot','cloud','restored','last_visited','clean_history']) {
    f.report(a,source);assert.equal(discover(f).mapId,a);
    assert.equal(adapter.roomPlanningState(f.hass,f.registry,f.config,discover(f)).canStart,true);
  }
  f.report(b);assert.equal(discover(f).mapId,b);assert.deepEqual(f.calls,[]);
});

test('reported map and lifecycle changes before dispatch reject the obsolete selection without retry',async()=>{
  for(const change of ['map','removed','config']) {
    const f=hassMapsFixture(),r=request(f);let reads=0;
    await assert.rejects(adapter.sendRoomDraft({...r,start:true,selected:[r.model.rooms[0].key],getCurrent:()=>{
      if(++reads===2&&change==='map')f.report(b);
      return {hass:f.hass,registry:f.registry,config:reads===2&&change==='config'?{...f.config}:f.config,active:!(reads===2&&change==='removed')};
    }}));
    assert.deepEqual(f.calls,[]);
  }
});

test('fallback retains readiness interlocks and rejected starts never retry',async()=>{
  const f=hassMapsFixture(),key=discover(f).rooms[0].key;
  f.hass.states[f.dock].state='WASHING_MOP';
  await assert.rejects(adapter.sendRoomDraft({...request(f),start:true,selected:[key]}));assert.deepEqual(f.calls,[]);
  f.hass.states[f.dock].state='IDLE';f.hass.callService=async(...args)=>{f.calls.push(args);throw new Error('Start rejected');};
  await assert.rejects(adapter.sendRoomDraft({...request(f),start:true,selected:[key]}),/Start rejected/);
  assert.equal(f.calls.length,1);
});

test('display names with parentheses or shared floor names do not affect map identity',async()=>{
  const f=hassMapsFixture();
  f.registry.find(row=>row.entity_id==='button.renamed_10').original_name='Clean Schlafzimmer (Kind) (Etage (Nord))';
  f.registry.find(row=>row.entity_id===f.bButton).original_name='Clean Essbereich (Etage (Nord))';
  assert.equal(discover(f).rooms.find(room=>room.roomId==='10').name,'Schlafzimmer (Kind)');
  f.report(b);f.hass.states[f.mapSensor].state='Etage (Nord)';
  const model=discover(f);assert.equal(model.mapId,b);assert.equal(model.rooms[0].name,'Essbereich');
  await adapter.sendRoomDraft({...request(f),start:true,selected:[model.rooms[0].key]});
  assert.equal(f.calls[0].data.map,b);
});

test('schedule creation stays unavailable while fallback room settings have no verified map context',async()=>{
  const f=hassMapsFixture(),sensor='sensor.schedules';
  f.registry.push({entity_id:sensor,unique_id:'HD_jdm_schedules',platform:'hass_dyson',device_id:'hd-device'});
  f.hass.states[sensor]={state:'0',attributes:{schedules:[],in_sync:true}};
  f.hass.services.hass_dyson.set_robot_schedule={};
  assert.equal(adapter.scheduleState(f.hass,f.registry,f.entity).createSupported,false);
  await assert.rejects(adapter.setSchedule({hass:f.hass,registry:f.registry,config:f.config,days:['mon'],time:'08:30',
    context:adapter.roomContext(f.hass,f.entity,f.registry)}),/Schedule creation is unavailable/);
  assert.deepEqual(f.calls,[]);
});

test('backend readback takes precedence over reported values while HA selects lag',async()=>{
  const f=hassMapsFixture(),raw=f.hass.states[f.fields['12'].cleaning_mode];
  f.hass.callService=async(domain,service,data)=>{f.calls.push({domain,service,data});};
  assert.equal(discover(f).rooms[0].settings.cleaning_mode.value,'Vacuum');
  const result=await adapter.sendRoomDraft({...request(f),draft:{'12':{cleaning_mode:'Mop'}}});
  assert.equal(result.settingsConfirmed,true);
  assert.equal(raw.state,'vacuum_only','no HA state is fabricated');
  assert.equal(discover(f).rooms[0].settings.cleaning_mode.value,'Mop');
  raw.state='mop_only';raw.last_updated='2026-11-27T01:00:00Z';
  assert.equal(discover(f).rooms[0].settings.cleaning_mode.value,'Mop');
  raw.state='vacuum_only';raw.last_updated='2026-11-27T01:01:00Z';
  assert.equal(discover(f).rooms[0].settings.cleaning_mode.value,'Vacuum','a newer contradictory HA publication replaces the confirmed display');
});

test('confirmed values never cross maps reusing a room ID',async()=>{
  const f=hassMapsFixture();
  f.hass.callService=async()=>{};
  await adapter.sendRoomDraft({...request(f),draft:{'10':{cleaning_mode:'Mop'}}});
  assert.equal(discover(f).rooms.find(room=>room.roomId==='10').settings.cleaning_mode.value,'Mop');
  f.report(b);assert.equal(discover(f).rooms[0].settings.cleaning_mode.value,'Vacuum');
  await adapter.sendRoomDraft({...request(f),draft:{'10':{cleaning_mode:'Vacuum and Mop'}}});
  assert.equal(discover(f).rooms[0].settings.cleaning_mode.value,'Vacuum and Mop');
  f.report(a);assert.equal(discover(f).rooms.find(room=>room.roomId==='10').settings.cleaning_mode.value,'Vacuum');
});

test('confirmed values are cleared when the registered catalogue leaves and re-enters multi-map mode',async()=>{
  const f=hassMapsFixture();f.hass.callService=async()=>{};
  await adapter.sendRoomDraft({...request(f),draft:{'12':{cleaning_mode:'Mop'}}});
  const index=f.registry.findIndex(row=>row.entity_id===f.bButton),[entry]=f.registry.splice(index,1);
  assert.equal(discover(f).multiMap,undefined);
  f.registry.push(entry);
  assert.equal(discover(f).rooms[0].settings.cleaning_mode.value,'Vacuum');
});

test('missing, ambiguous or unavailable setting capabilities reject overrides without blocking stored-setting starts',async()=>{
  for(const mutate of [f=>{delete f.hass.states[f.fields['12'].cleaning_mode];},
    f=>{f.hass.states[f.fields['12'].cleaning_mode].attributes.room_id=99;},
    f=>{f.hass.states[f.fields['12'].cleaning_mode].attributes.options=['vacuum_only'];},
    f=>{f.registry.find(row=>row.entity_id===f.fields['12'].cleaning_mode).disabled_by='user';},
    f=>f.registry.push({...f.registry.find(row=>row.entity_id===f.fields['12'].cleaning_mode),entity_id:'select.duplicate_mode'})]) {
    const f=hassMapsFixture();mutate(f);const r=request(f),selected=[r.model.rooms[0].key];
    await assert.rejects(adapter.sendRoomDraft({...r,start:true,selected,draft:{'12':{cleaning_mode:'Mop'}}}));
    assert.deepEqual(f.calls,[]);
    await adapter.sendRoomDraft({...request(f),start:true,selected});assert.equal(f.calls.length,1);
  }
});

test('map changes, removal and configuration replacement during Save withhold Start and stale confirmations',async()=>{
  for(const start of [false,true])for(const change of ['map','removed','config']) {
    const f=hassMapsFixture(),r=request(f);let changed=false;
    f.hass.callService=async(domain,service,data)=>{f.calls.push({domain,service,data});changed=true;if(change==='map')f.report(b);};
    await assert.rejects(adapter.sendRoomDraft({...r,start,selected:[r.model.rooms[0].key],draft:{'12':{cleaning_mode:'Mop'}},
      getCurrent:()=>({hass:f.hass,registry:f.registry,config:changed&&change==='config'?{...f.config}:f.config,active:!(changed&&change==='removed')})}));
    assert.deepEqual(f.calls.map(call=>call.service),['set_room_cleaning_modes']);
    assert.ok(discover(f).rooms.every(room=>room.settings.cleaning_mode.value==='Vacuum'));
  }
});

test('override Save failure prevents Start and a Start failure retains only confirmed settings without retry',async()=>{
  for(const failService of ['set_room_cleaning_modes','start_zone_clean']) {
    const f=hassMapsFixture(),r=request(f);
    f.hass.callService=async(domain,service,data)=>{f.calls.push({domain,service,data});if(service===failService)throw new Error('Rejected');};
    await assert.rejects(adapter.sendRoomDraft({...r,start:true,selected:[r.model.rooms[0].key],draft:{'12':{cleaning_mode:'Mop'}}}),/Rejected/);
    assert.equal(f.calls.length,failService==='set_room_cleaning_modes'?1:2);
    assert.equal(discover(f).rooms[0].settings.cleaning_mode.value,failService==='set_room_cleaning_modes'?'Vacuum':'Mop');
  }
});

test('multi-map Save honors readiness and the shared device lock',async()=>{
  const f=hassMapsFixture();f.hass.states[f.dock].state='WASHING_MOP';
  await assert.rejects(adapter.sendRoomDraft({...request(f),draft:{'12':{cleaning_mode:'Mop'}}}));assert.deepEqual(f.calls,[]);
  f.hass.states[f.dock].state='IDLE';let release;
  f.hass.callService=async()=>{await new Promise(resolve=>{release=resolve;});};
  const action=adapter.sendRoomDraft({...request(f),draft:{'12':{cleaning_mode:'Mop'}}});
  await assert.rejects(adapter.sendRoomDraft({...request(f),start:true,selected:[discover(f).rooms[0].key]}),/already running/);
  release();await action;
});
