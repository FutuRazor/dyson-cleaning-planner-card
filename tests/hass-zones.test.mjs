import test from 'node:test';
import assert from 'node:assert/strict';
import { hassDysonAdapter as adapter } from '../src/adapters/hass-dyson.js';
import { validZoneCalibration, zoneRobotRectangle, zoneImageRectangle, zoneHasMinimumSize } from '../src/zone-geometry.js';
import { haZoneAutomation, readHaZoneAutomation, writeHaZoneAutomation, validateHaZonePlan } from '../src/ha-zone-schedules.js';
import { haZoneScript, readHaZoneScript, haSavedZoneReady, writeHaZoneScript, haSavedZoneStartTarget } from '../src/ha-zone-scripts.js';
import { haScheduleCardMethods } from '../src/ha-schedules-ui.js';
import { savedZoneCardMethods } from '../src/saved-zones-ui.js';
import { addHaZoneSchedules } from './ha-zone-schedules-fixture.mjs';
import { hassZonesFixture, hassFloorCalibration } from './hass-zones-fixture.mjs';

const id='dyson_planner_zone_'+'d'.repeat(32);
const request=f=>({vacuum:f.entity,camera:f.floor,calibration:adapter.mapCalibration(f.hass,f.floor),trusted:true,preview:false,
  registry:f.registry,devices:f.devices,rect:[.2,.2,.6,.8],rotation:0,mode:'vacuumAndMop',strategy:'boost',water:'high',passes:2,
  backend:adapter.zonePlanContext(f.hass,f.registry,f.entity)});
const plan=f=>({vacuum:f.entity,mapId:'123',name:'Under the table',rectangle:[-.5,-1,2.5,1.5],
  days:['mon','fri'],time:'10:15',backend:adapter.zonePlanContext(f.hass,f.registry,f.entity),
  settings:{clean_type:'vacuumAndMop',cleaning_strategy:'boost',water_level:'high',mop_passes:2,dry_passes:1}});

test('hass-dyson uses its single floor plan while the session retains both coverage panels',()=>{
  const f=hassZonesFixture();
  assert.equal(adapter.discover(f.hass,f.registry,f.config).cameraEntity,f.image);
  assert.equal(adapter.zoneCameraEntity(f.registry,f.entity),f.floor);
  assert.equal(adapter.supportsZoneDevice(f.registry,f.devices,f.entity,f.hass),true);
  assert.equal(adapter.supportsZoneDevice(f.registry,[{id:'hd-device',model:'360 Vis Nav'}],f.entity,f.hass),false);
  delete f.hass.services.hass_dyson.start_target_clean;
  assert.equal(adapter.supportsZoneDevice(f.registry,f.devices,f.entity,f.hass),false);
});

test('upstream image orientation and card rotation preserve metric targets at all sixteen combinations',()=>{
  const f=hassZonesFixture(), rectangle=[-.5,-1,2.5,1.5];
  for(const orientation of [0,90,180,270]) {
    const raw=hassFloorCalibration(orientation), attrs=f.hass.states[f.floor].attributes;
    delete attrs.map_calibration;delete attrs.map_transform;
    attrs[orientation?'map_transform':'map_calibration']=raw;
    const c=adapter.mapCalibration(f.hass,f.floor);
    assert.equal(validZoneCalibration(c),true);
    assert.equal(c.pixels_per_metre,80);
    const [a,b,tx,d,e,ty]=raw.world_to_image;
    const px=a*rectangle[0]+b*rectangle[1]+tx,py=d*rectangle[0]+e*rectangle[1]+ty;
    for(const rotation of [0,90,180,270]) {
      const rect=zoneImageRectangle(rectangle,c,rotation),actual=zoneRobotRectangle(rect,c,rotation);
      actual.forEach((v,i)=>assert.ok(Math.abs(v-rectangle[i])<1e-10,`${orientation}/${rotation}`));
      assert.equal(zoneHasMinimumSize(rect,c,rotation),true);
      if(rotation===0) assert.ok(Math.abs(rect[0]-px/c.image_width)<1e-10 || Math.abs(rect[2]-px/c.image_width)<1e-10);
      assert.ok(py>=0 && py<=c.image_height);
    }
  }
  for(const matrix of [[0,0,0,0,0,0],[80,1,0,0,-80,0],[80,0,0,0,-40,0],[NaN,0,0,0,80,0],[80,0,0],[1e200,0,0,0,1e200,0]]) {
    f.hass.states[f.floor].attributes.map_calibration={...hassFloorCalibration(),world_to_image:matrix};
    assert.equal(adapter.mapCalibration(f.hass,f.floor),undefined);
  }
});

test('one target start translates settings, shares the device lock and never writes room preferences',async()=>{
  const f=hassZonesFixture(),r=request(f);
  const call=f.hass.callService;let release;
  f.hass.callService=async(...args)=>{await call(...args);await new Promise(resolve=>release=resolve);};
  const run=adapter.startZone(f.hass,r);
  await assert.rejects(adapter.startZone(f.hass,r),/already running/);
  await assert.rejects(adapter.sendRoomDraft({hass:f.hass,registry:f.registry,config:f.config,model:adapter.discover(f.hass,f.registry,f.config),draft:{12:{water_level:'High'}}}),/already running/);
  release();await run;
  assert.deepEqual(f.calls,[{domain:'hass_dyson',service:'start_target_clean',data:{device_id:'hd-device',map_id:'123',rectangle:zoneRobotRectangle(r.rect,r.calibration),
    cleaning_mode:'vacuumAndMop',vacuum_power:'boost',water_level:'high',mop_passes:2,dry_passes:1}}]);
  assert.match(adapter.zoneAutomationYaml(r),/^action: hass_dyson.start_target_clean\ndata:\n  device_id: "hd-device"/);
  let failures=0;f.hass.callService=async()=>{failures++;throw new Error('Rejected target');};
  await assert.rejects(adapter.startZone(f.hass,r),/Rejected target/);assert.equal(failures,1);
  f.hass.callService=call;await adapter.startZone(f.hass,r);assert.equal(f.calls.length,2,'a rejected request releases the lock');
});

test('stale images/maps, missing calibration, foreign or disabled entities, previews and busy docks cannot start',async()=>{
  const mutations=[
    (f,r)=>r.preview=true,(f,r)=>r.trusted=false,(f,r)=>r.rect=[.2,.2,.201,.201],
    f=>f.hass.connected=false,f=>f.hass.states[f.entity].attributes.raw_state='FULL_CLEAN_CHARGING',
    f=>f.hass.states[f.entity].attributes.ready_to_start=false,f=>f.hass.states[f.entity].state='unavailable',
    f=>f.hass.states[f.dock].state='WASHING_MOP',f=>f.hass.states[f.mapSensor].attributes.map_id='456',
    f=>f.hass.states[f.floor].attributes.map_calibration.image_sha256='b'.repeat(64),
    f=>delete f.hass.states[f.floor].attributes.map_calibration,
    f=>f.registry.find(row=>row.entity_id===f.floor).device_id='other',
    f=>f.registry.find(row=>row.entity_id===f.floor).disabled_by='user',
    f=>f.registry.find(row=>row.entity_id===f.mapSensor).disabled_by='user',
    f=>f.registry.push({...f.registry.find(row=>row.entity_id===f.floor),entity_id:'image.duplicate'}),
  ];
  for(const mutate of mutations) {
    const f=hassZonesFixture(),r=structuredClone(request(f));mutate(f,r);
    // Keep the live registry while freezing only the verified image metadata.
    r.registry=f.registry;
    await assert.rejects(adapter.startZone(f.hass,r));assert.equal(f.calls.length,0);
  }
  for(const dock of ['IDLE','DOCKED','DRYING_MOP']) {
    const f=hassZonesFixture();f.hass.states[f.dock].state=dock;
    await adapter.startZone(f.hass,request(f));assert.equal(f.calls.length,1);
  }
});

test('HA scripts and automations round-trip the adapter identity and retain checks with the dashboard closed',async()=>{
  const f=addHaZoneSchedules(hassZonesFixture()),p=plan(f);
  await writeHaZoneAutomation(f.hass,{kind:'create',id,plan:p});
  await writeHaZoneScript(f.hass,{kind:'create',id,plan:p});
  assert.equal(f.calls.length,0);
  const raw=f.automations.get(id),script=f.scripts.get(id),saved=readHaZoneScript(id,script);
  assert.deepEqual(readHaZoneAutomation(raw).backend,p.backend);
  assert.deepEqual(saved.backend,p.backend);
  assert.deepEqual(raw.actions,[adapter.zonePlanAction(p)]);
  assert.deepEqual(script.sequence[1],raw.actions[0]);
  assert.match(raw.conditions[1].value_template,/sensor\.renamed_map.*map_id/);
  assert.match(script.sequence[0].value_template,/DRYING_MOP/);
  assert.equal(haSavedZoneReady(f.hass,saved,f.registry),true);
  await writeHaZoneScript(f.hass,{kind:'start',id,baseline:script});
  assert.deepEqual(f.calls,[{domain:'script',service:'turn_on',data:{entity_id:`script.${id}`,
    variables:{dyson_planner_target:haSavedZoneStartTarget(id,p)}}},
    {domain:'hass_dyson',service:'start_target_clean',data:{device_id:'hd-device',map_id:'123',rectangle:p.rectangle,
      cleaning_mode:'vacuumAndMop',vacuum_power:'boost',water_level:'high',mop_passes:2,dry_passes:1}}]);
  f.calls.length=0;
  f.hass.states[f.mapSensor].attributes.map_id='456';
  assert.equal(haSavedZoneReady(f.hass,saved,f.registry),false);
  await assert.rejects(writeHaZoneScript(f.hass,{kind:'start',id,baseline:script}),/not available/);
  assert.equal(f.calls.length,0);
  for(const backend of [{...p.backend,integration:'other'},{...p.backend,mapEntity:"sensor.bad')"},{...p.backend,deviceId:"bad'"},null]) assert.throws(()=>validateHaZonePlan({...p,backend}));
  assert.equal(readHaZoneScript(id,{...script,sequence:[script.sequence[0],{action:'dyson_spot_scrub.clean_zone',data:{}}]}),null);
});

test('stored targets are scoped to this adapter, device and map',async()=>{
  const f=addHaZoneSchedules(hassZonesFixture()),p=plan(f);
  for(const [letter,patch] of [['d',{}],['e',{backend:undefined}],['f',{backend:{...p.backend,deviceId:'other'}}]]) {
    const key='dyson_planner_zone_'+letter.repeat(32);
    await f.hass.callApi('POST',`config/script/config/${key}`,haZoneScript(key,{...p,...patch}));
    await f.hass.callApi('POST',`config/automation/config/${key}`,haZoneAutomation(key,{...p,...patch}));
  }
  const card={...haScheduleCardMethods,...savedZoneCardMethods,_hass:f.hass,config:f.config,registry:f.registry,adapter,supportsZone:true,isConnected:true,update(){}};
  await card.refreshHaZoneSchedules();await card.refreshSavedZones();
  assert.deepEqual(card.haZoneScheduleState().schedules.map(row=>row.id),[id]);
  assert.deepEqual(card.savedZoneState().zones.map(row=>row.id),[id]);
});
