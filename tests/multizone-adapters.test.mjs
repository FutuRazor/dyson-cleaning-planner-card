import test from 'node:test';
import assert from 'node:assert/strict';
import { spotScrubAdapter } from '../src/adapters/spot-scrub.js';
import { hassDysonAdapter } from '../src/adapters/hass-dyson.js';
import { MAX_ZONE_COUNT, zoneRobotRectangle } from '../src/zone-geometry.js';
import { batchFixture } from './fixture.mjs';
import { hassZonesFixture, hassFloorCalibration } from './hass-zones-fixture.mjs';

const a = [.125,.125,.375,.375], b = [.625,.5,.875,.875], c = [.25,.5,.5,.75];

function fixture(adapter) {
  const spot = adapter === spotScrubAdapter;
  const f = spot ? batchFixture() : hassZonesFixture();
  const services = f.hass.services[adapter.id];
  if (spot) {
    services.clean_zone = {};
    Object.assign(f.hass.states[f.entity].attributes, {map_id:'123',ready_to_start:true});
    f.hass.states[f.camera].attributes.map_calibration = {
      version:1,units:'m',map_id:'123',image_width:800,image_height:400,
      pixels_per_metre:80,padding:40,min_x:-1,max_y:2,image_sha256:'a'.repeat(64),
    };
  } else {
    services.start_target_clean.fields = { rectangle:{} };
    f.hass.states[f.floor].attributes.map_calibration = hassFloorCalibration(90);
  }
  const enable = () => {
    if (spot) services.clean_zones = {};
    else services.start_target_clean.fields.rectangles = {};
  };
  const camera = spot ? f.camera : f.floor;
  const request = {vacuum:f.entity,camera,registry:f.registry,devices:f.devices ?? [{id:'demo-device',model:'804'}],
    calibration:adapter.mapCalibration(f.hass,camera),trusted:true,preview:false,rotation:0,rect:b,rects:[a,b,c,a],
    mode:'vacuumAndMop',strategy:'boost',water:'high',passes:2,backend:adapter.zonePlanContext?.(f.hass,f.registry,f.entity)};
  return {...f,request,enable};
}

function exportedCall(yaml) {
  const [action,header,...fields] = yaml.split('\n');
  const [,domain,service] = action.match(/^action: (\w+)\.(\w+)$/);
  assert.equal(header,'data:');
  const data = Object.fromEntries(fields.map(line => {
    const [,key,value] = line.match(/^  (\w+): (.+)$/);
    return [key,JSON.parse(value)];
  }));
  return {domain,service,data};
}

for (const adapter of [spotScrubAdapter,hassDysonAdapter]) {
  const spot = adapter === spotScrubAdapter;
  test(`${adapter.id} requires advertised multi-zone support and never falls back to the active rectangle`,async () => {
    const {hass,request,enable,calls} = fixture(adapter);
    assert.equal(adapter.supportsMultiZone(undefined),false);
    assert.equal(adapter.supportsMultiZone(hass),false);
    assert.throws(() => adapter.zoneAutomationYaml(request,hass),/not available/);
    await assert.rejects(async () => adapter.startZone(hass,request),/not available/);
    assert.deepEqual(calls,[]);
    enable();
    assert.equal(adapter.supportsMultiZone(hass),true);
    const single = {...request};
    delete single.rects;
    const exported = exportedCall(adapter.zoneAutomationYaml(single));
    assert.equal(exported.service,spot ? 'clean_zone' : 'start_target_clean');
    assert.deepEqual(exported.data.rectangle,zoneRobotRectangle(b,request.calibration));
    assert.ok(!('rectangles' in exported.data));
    await adapter.startZone(hass,single);
    assert.deepEqual(calls,[exported]);
  });

  test(`${adapter.id} exports and dispatches one ordered action with duplicates and common settings`,async () => {
    const {hass,request,enable,calls,entity} = fixture(adapter);
    enable();
    assert.equal(MAX_ZONE_COUNT,12);
    for (const rects of [[b,a],[a,b,c,a],Array.from({length:MAX_ZONE_COUNT},(_,i) => [b,c,a][i%3])]) {
      for (const rotation of [0,90,180,270]) {
        const draft = {...request,rotation,rects};
        const exported = exportedCall(adapter.zoneAutomationYaml(draft,hass));
        const rectangles = rects.map(rect => zoneRobotRectangle(rect,draft.calibration,rotation));
        const settings = spot ? {entity_id:entity,clean_type:'vacuumAndMop',cleaning_strategy:'boost'}
          : {device_id:'hd-device',cleaning_mode:'vacuumAndMop',vacuum_power:'boost'};
        assert.deepEqual(exported,{domain:adapter.id,service:spot ? 'clean_zones' : 'start_target_clean',
          data:{...settings,map_id:'123',rectangles,water_level:'high',mop_passes:2,dry_passes:1}});
        assert.deepEqual(calls,[]);
        await adapter.startZone(hass,draft);
        assert.deepEqual(calls.splice(0),[exported]);
      }
    }
  });

  test(`${adapter.id} rejects every malformed list, bad target and invalid setting before export or dispatch`,async () => {
    const {hass,request,enable,calls} = fixture(adapter);
    enable();
    const lists = [null,{},[],[b],Array(MAX_ZONE_COUNT+1).fill(b),[b,,c],[b,null],[b,[0,0,.001,.1]],
      [b,[0,0,1.1,1]],[b,[0,.7,1,.6]],[b,[0,NaN,.5,1]],[b,[0,.1,Infinity,1]],[b,[0,.1,,1]]];
    for (const patch of [...lists.map(rects => ({rects})),{passes:3},{rotation:30},{mode:'invalid'}]) {
      const bad = {...request,...patch};
      assert.throws(() => adapter.zoneAutomationYaml(bad,hass),/Invalid zone/);
      await assert.rejects(async () => adapter.startZone(hass,bad),/Invalid zone/);
    }
    assert.deepEqual(calls,[]);
  });

  test(`${adapter.id} rechecks live readiness, map and support at start time`,async () => {
    for (const change of ['busy','map','service']) {
      const {hass,request,enable,calls,entity,mapSensor} = fixture(adapter);
      enable();
      adapter.zoneAutomationYaml(request,hass);
      if (change === 'busy') hass.states[entity].attributes.ready_to_start = false;
      if (change === 'map') hass.states[spot ? entity : mapSensor].attributes.map_id = '456';
      if (change === 'service') {
        if (spot) delete hass.services.dyson_spot_scrub.clean_zones;
        else delete hass.services.hass_dyson.start_target_clean.fields.rectangles;
      }
      await assert.rejects(async () => adapter.startZone(hass,request),/not available/);
      assert.deepEqual(calls,[]);
    }
  });

  test(`${adapter.id} propagates a rejected multi-zone call without retrying any individual zone`,async () => {
    const {hass,request,enable,calls} = fixture(adapter);
    enable();
    const expected = exportedCall(adapter.zoneAutomationYaml(request,hass));
    const reject = new Error('Rejected multi-zone start');
    hass.callService = async (domain,service,data) => {
      calls.push({domain,service,data});
      throw reject;
    };
    await assert.rejects(async () => adapter.startZone(hass,request),error => error === reject);
    assert.deepEqual(calls,[expected]);
  });
}
