import {hassMapsFixture} from './hass-maps-fixture.mjs';
import {addHaZoneSchedules} from './ha-zone-schedules-fixture.mjs';

export function hassRoomSchedulesFixture({multiMap=true}={}) {
  const f=addHaZoneSchedules(hassMapsFixture());
  f.otherMapEntries=f.registry.filter(row=>row.entity_id===f.bButton);
  if(!multiMap)for(const row of f.otherMapEntries)f.registry.splice(f.registry.indexOf(row),1);
  f.hass.config={time_zone:'Europe/Berlin',unit_system:{length:'km'}};
  f.sensor='sensor.hd_schedules';
  f.registry.push({entity_id:f.sensor,unique_id:'HD_jdm_schedules',platform:'hass_dyson',device_id:'hd-device'});
  f.hass.states[f.sensor]={state:'1',attributes:{in_sync:true,robot_total:1,schedules:[
    {schedule_id:101,enabled:true,days:['mon'],time:'08:00',repeat:true,rooms:['Wohnzimmer'],room_ids:[12],room_selection_complete:true},
  ]}};
  f.hass.services.hass_dyson.set_robot_schedule={};
  f.hass.entities=Object.fromEntries(f.registry.map(row=>[row.entity_id,row]));
  return f;
}
