import {hassRoomSchedulesFixture} from './hass-room-schedules-fixture.mjs';
import {hassMapA,hassMapB} from './hass-maps-fixture.mjs';

// beta.8-shaped native schedule action and summary. The private stored map and
// settings deliberately never appear in the public schedule summary.
export function hassNativeSchedulesFixture({multiMap=false}={}) {
  const f=hassRoomSchedulesFixture({multiMap});
  f.hass.services.hass_dyson.set_robot_schedule={fields:{rooms:{selector:{object:{}}}}};
  f.hass.services.hass_dyson.delete_robot_schedule={};
  f.robotMap=hassMapA;
  f.plans=new Map([[101,{mapId:hassMapA,rooms:['12'],settings:{'12':{cleaning_mode:'vacuum_and_mop',hydration:'medium'}}}]]);
  const names={
    [hassMapA]:{'12':'Wohnzimmer','10':'Schlafzimmer'},
    [hassMapB]:{'10':'Essbereich'},
  };
  let nextId=102;
  const call=f.hass.callService;
  f.hass.callService=async(domain,service,data)=>{
    if(domain!=='hass_dyson' || !['set_robot_schedule','delete_robot_schedule'].includes(service))return call(domain,service,data);
    f.calls.push({domain,service,data:structuredClone(data)});
    const list=f.hass.states[f.sensor].attributes.schedules;
    const existing=list.find(row=>row.schedule_id===data.schedule_id);
    if(service==='delete_robot_schedule') {
      if(!existing)throw new Error('Unknown schedule');
      list.splice(list.indexOf(existing),1);f.plans.delete(data.schedule_id);
    }else{
      const fresh=data.schedule_id===undefined;
      if(!fresh && !existing)throw new Error('Unknown schedule');
      const row=fresh?{schedule_id:nextId++,enabled:true,repeat:true}:existing;
      const plan=fresh?{mapId:f.robotMap,rooms:['10'],settings:{}}:structuredClone(f.plans.get(row.schedule_id));
      if(data.rooms || data.room_modes) {
        if(plan.mapId!==f.robotMap)throw new Error('Schedule rooms do not match the current map');
        if((data.rooms??[]).some(id=>!names[f.robotMap][id]))throw new Error('Unknown or ambiguous room selection');
        if(data.rooms)plan.rooms=[...data.rooms];
        for(const [id,values]of Object.entries(data.room_modes??{}))Object.assign(plan.settings[id]??={},values);
      }
      for(const key of ['days','time','enabled'])if(data[key]!==undefined)row[key]=structuredClone(data[key]);
      row.rooms=plan.rooms.map(id=>names[plan.mapId][id]);row.room_ids=plan.rooms.map(Number);row.room_selection_complete=true;
      f.plans.set(row.schedule_id,plan);
      if(fresh)list.push(row);
    }
    f.hass.states[f.sensor].state=String(list.length);
    f.onChange?.();
  };
  return f;
}
