import {batchFixture} from './fixture.mjs';

export function roomLayoutFixture() {
  const f = batchFixture();
  for (let i=5;i<10;i++) {
    const name=`Room${i+1}`, entity=`switch.demo_room_${i+1}`, roomId=String(10+i);
    f.names.push(name); f.ids.push(entity);
    f.registry.push({entity_id:entity,unique_id:`DEMO_room_${name.toLowerCase()}`,original_name:`Room ${name}`,
      platform:'dyson_spot_scrub',device_id:'demo-device',config_entry_id:'demo-entry',disabled_by:null});
    f.hass.states[entity]={state:'off',attributes:{}};
    f.fields[roomId]={};
    for (const [key,original] of Object.entries(f.fields['10'])) {
      const field=`select.demo_${i+1}_${key}`;
      f.fields[roomId][key]=field;
      f.registry.push({entity_id:field,unique_id:`DEMO_room_${name.toLowerCase()}_${key}`,
        platform:'dyson_spot_scrub',device_id:'demo-device',disabled_by:null});
      f.hass.states[field]={state:f.hass.states[original].state,
        attributes:{options:[...f.hass.states[original].attributes.options],room_id:roomId}};
    }
  }
  f.hass.states[f.entity].attributes.rooms=f.names;
  return f;
}
