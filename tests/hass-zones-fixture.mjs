import { hassDysonFixture } from './hass-dyson-fixture.mjs';

// v0.41.0-beta.5 identities and floor-plan transforms. No HA/robot connection.
export function hassZonesFixture() {
  const f=hassDysonFixture();
  f.hass.config={time_zone:'Europe/Berlin',unit_system:{length:'km'}};
  f.devices=[{id:'hd-device',model:'804'}];
  f.floor='image.renamed_floor';f.mapSensor='sensor.renamed_map';
  f.registry.push(
    {entity_id:f.floor,unique_id:'HD_floor_plan',platform:'hass_dyson',device_id:'hd-device'},
    {entity_id:f.mapSensor,unique_id:'HD_current_map',platform:'hass_dyson',device_id:'hd-device'});
  f.hass.entities=Object.fromEntries(f.registry.map(row=>[row.entity_id,row]));
  f.hass.states[f.mapSensor]={state:'Ground floor',attributes:{map_id:'123',source:'robot'}};
  f.hass.states[f.floor]={state:'2026-12-11T08:00:00Z',attributes:{entity_picture:`/api/image_proxy/${f.floor}?token=test&width=100&height=50`,map_calibration:hassFloorCalibration()}};
  f.hass.services.hass_dyson.start_target_clean={};
  return f;
}

export function hassFloorCalibration(orientation=0,hash='a'.repeat(64)) {
  // dimensions: width=10, height=5, resolution=1, offsetX=-1, offsetY=-2.
  const transforms={0:[80,0,80,0,-80,160],90:[0,80,160,80,0,80],180:[-80,0,640,0,80,160],270:[0,-80,160,-80,0,640]};
  return {version:1,units:'m',map_id:'123',image_width:orientation%180?400:800,image_height:orientation%180?800:400,
    image_sha256:hash,world_to_image:transforms[orientation],orientation,
    ...(orientation===0?{pixels_per_metre:80,padding:0,min_x:-1,max_y:2}:{})};
}
