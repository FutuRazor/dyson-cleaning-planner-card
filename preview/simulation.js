// Browser-only demo backend. All service calls mutate these local fixtures.
import {addStationFixture} from '../tests/fixture.mjs';
import {mapSelectionFixture} from '../tests/map-selection-fixture.mjs';
import {hassMapsFixture,hassMapA,hassMapB} from '../tests/hass-maps-fixture.mjs';
import {schedulesFixture} from '../tests/schedules-fixture.mjs';
import {haRoomsFixture,enableFanSpeed} from '../tests/ha-rooms-fixture.mjs';
import {addHaZoneSchedules} from '../tests/ha-zone-schedules-fixture.mjs';

export const situations={ready:'Ready at the station',vacuuming:'Vacuuming',mopping:'Mopping',paused:'Paused',
  returning:'Returning',washing:'Washing the roller',drying:'Drying the roller',emptying:'Emptying the bin',
  offline:'Offline',fault:'Needs attention'};

export function createDemoProfile(adapter='dyson_spot_scrub',{latency=280}={}) {
  if(!['dyson_spot_scrub','hass_dyson','ha_rooms'].includes(adapter)) throw new Error('Unknown demo integration');
  const spot=adapter==='dyson_spot_scrub',hassDyson=adapter==='hass_dyson';
  const f=spot?addStationFixture(mapSelectionFixture()):hassDyson?hassMapsFixture():enableFanSpeed(haRoomsFixture());
  if(!spot&&!hassDyson) {f.charging='binary_sensor.alfred_charging';f.battery='sensor.alfred_battery';}
  f.adapter=adapter;f.scenario='ready';f.onChange=()=>{};
  f.maps=spot?f.maps:hassDyson?[{map_id:hassMapA,option:'Main Floor'},{map_id:hassMapB,option:'Upper Floor'}]:[];
  f.situations=Object.keys(situations).filter(key=>spot||hassDyson||!['mopping','washing','drying','emptying'].includes(key));
  f.currentMap=f.maps[0]?.map_id;
  const states=f.hass.states,baseApplyMap=f.applyMap;
  const fieldsFor=map=>spot&&map===f.maps[1].map_id
    ? {'10':Object.fromEntries(Object.keys(f.fields['10']).map((key,i)=>[key,f.bFields[i]]))}
    : hassDyson&&map===hassMapB?{'10':f.fields['10']}:f.fields??{};
  const preferences=new Map(f.maps.map(map=>[map.map_id,Object.fromEntries(Object.entries(fieldsFor(map.map_id)).map(([id,fields])=>
    [id,Object.fromEntries(Object.entries(fields).map(([key,entity])=>[key,states[entity].state==='unavailable'?states[f.fields['10'][key]].state:states[entity].state]))]))]));
  let offlineStates=null,lastCleaning='vacuuming',roomJob=[],jobKind=null;
  const cleaningMode=value=>['Mop','mop','mop_only'].includes(value)?'mopping':'vacuuming';
  const notify=()=>f.onChange();

  if(spot) {
    // Source-shaped optional camera palette, introduced by integration v2.3.0b2.
    states[f.camera].attributes.cleaning_path_colors={VACUUMING:'#825fc8',MOPPING:'#4880d6',VACUUMING_AND_MOPPING:'#2ea885'};
    f.setPathColor=(action,value)=>{
      if(!['VACUUMING','MOPPING','VACUUMING_AND_MOPPING'].includes(action)
          || typeof value!=='string' || !/^#[0-9a-f]{6}$/i.test(value)) throw new Error('Invalid demo path colour');
      const color=value.toLowerCase();
      states[f.camera].attributes.cleaning_path_colors={...states[f.camera].attributes.cleaning_path_colors,[action]:color};
      if(offlineStates) offlineStates[f.camera].attributes.cleaning_path_colors={...offlineStates[f.camera].attributes.cleaning_path_colors,[action]:color};
      notify();
    };
    for(const [key,domain,value] of [['voice_prompts','switch','on'],['volume','number','60'],['child_lock','switch','off'],
      ['do_not_disturb','switch','off'],['do_not_disturb_start','time','22:00:00'],['do_not_disturb_end','time','07:00:00']]) {
      const id=`${domain}.demo_${key}`;
      f.registry.push({entity_id:id,unique_id:`DEMO_setting_${key}`,platform:adapter,device_id:'demo-device',disabled_by:null});
      states[id]={state:value,attributes:{}};
    }
    Object.assign(f.hass.services,{number:{set_value:{}},time:{set_value:{}}});
    Object.assign(f.hass.services.dyson_spot_scrub,{cancel_drying:{},skip_current_room:{},clean_zone:{},set_schedule:{},delete_schedule:{}});
    for(const [i,type] of ['brushBar','mopRoller','sideBrushes','robotFilter','dockFilter','cleaningSolution'].entries()) {
      const id=`sensor.demo_consumable_${i}`;
      f.registry.push({entity_id:id,unique_id:`DEMO_consumable_${i}`,platform:adapter,device_id:'demo-device',disabled_by:null});
      states[id]={state:i===5?'ok':String([4,6,9,80,95][i]),attributes:{consumable_type:type,value_kind:i===5?'refill_status':'usage_percent'}};
    }
    f.scheduleSensor='sensor.demo_schedules';
    f.registry.push({entity_id:f.scheduleSensor,unique_id:'DEMO_schedules',platform:adapter,device_id:'demo-device',disabled_by:null});
    const names=map=>map===f.maps[0].map_id?Object.fromEntries(f.names.map((name,i)=>[String(i+10),name])):{'10':'Büro'};
    const roomSettings=map=>structuredClone(preferences.get(map));
    f.orders=[
      {schedule_id:101,enabled:true,time:'10:00',days:['tue','thu','sat','sun'],map_id:f.currentMap,room_ids:['10','11']},
      {schedule_id:102,enabled:false,time:'08:30',days:['mon','wed','fri'],map_id:f.currentMap,room_ids:['13']},
      {schedule_id:201,enabled:true,time:'14:00',days:['mon','fri'],map_id:f.maps[1].map_id,room_ids:['10']},
    ].map(order=>({...order,repeat:true,rooms:order.room_ids.map(id=>names(order.map_id)[id]),
      room_settings:Object.fromEntries(order.room_ids.map(id=>[id,roomSettings(order.map_id)[id]]))}));
    f.updateSchedules=()=>{
      const rows=f.orders.filter(order=>order.map_id===f.currentMap);
      states[f.scheduleSensor]={state:String(rows.length),attributes:{map_id:f.currentMap,known:rows.length,on:rows.filter(o=>o.enabled).length,
        unknown:0,in_sync:true,can_change:true,known_all_maps:f.orders.length,schedules:structuredClone(rows)}};
    };
    f.writeSchedule=(service,data)=>{
      let order=f.orders.find(o=>o.schedule_id===data.schedule_id);
      if(order&&order.map_id!==f.currentMap) throw new Error('Select this schedule\'s map first');
      if(service==='delete_schedule') {if(!order) throw new Error('Unknown demo schedule');f.orders=f.orders.filter(o=>o!==order);}
      else {
        if(data.schedule_id===undefined) {
          order={schedule_id:Math.max(0,...f.orders.map(o=>o.schedule_id))+1,map_id:f.currentMap,enabled:true,repeat:true,room_ids:[],room_settings:{}};
          f.orders.push(order);
        }
        if(!order) throw new Error('Unknown demo schedule');
        for(const key of ['days','time','enabled','room_ids']) if(data[key]!==undefined) order[key]=structuredClone(data[key]);
        const saved=roomSettings(f.currentMap);
        order.room_settings=Object.fromEntries(order.room_ids.map(id=>[id,{...saved[id],...order.room_settings[id],...data.room_settings?.[id]}]));
        order.rooms=order.room_ids.map(id=>names(f.currentMap)[id]);
      }
      f.updateSchedules();
    };
  } else if(hassDyson) {
    const schedules=schedulesFixture();f.scheduleSensor=schedules.sensor;
    f.registry.push(schedules.registry.find(row=>row.entity_id===schedules.sensor));
    states[f.scheduleSensor]=structuredClone(schedules.hass.states[schedules.sensor]);
    Object.assign(f.hass.services.hass_dyson,{set_robot_schedule:{},delete_robot_schedule:{}});
    f.writeSchedule=(service,data)=>{
      const attrs=states[f.scheduleSensor].attributes,order=attrs.schedules.find(o=>o.schedule_id===data.schedule_id);
      if(!order) throw new Error('Unknown demo schedule');
      if(service==='delete_robot_schedule') attrs.schedules=attrs.schedules.filter(o=>o!==order);
      else for(const key of ['days','time','enabled']) if(data[key]!==undefined) order[key]=structuredClone(data[key]);
      attrs.robot_total=attrs.schedules.length;states[f.scheduleSensor].state=String(attrs.schedules.length);
    };
  }
  f.hass.entities=Object.fromEntries(f.registry.map(row=>[row.entity_id,row]));
  f.hass.config={time_zone:'Europe/Berlin',unit_system:{length:'km'}};
  f.updateMapImage=()=>{};
  f.setMap=identity=>{
    if(!f.maps.some(map=>map.map_id===identity)) throw new Error('Unknown demo map');
    if(f.scenario!=='ready') throw new Error('Choose the ready situation before changing maps');
    for(const [id,fields] of Object.entries(fieldsFor(f.currentMap))) for(const [key,entity] of Object.entries(fields))
      preferences.get(f.currentMap)[id][key]=states[entity].state;
    f.currentMap=identity;
    if(spot) baseApplyMap(identity);else f.report(identity);
    for(const entity of Object.values(f.fields??{}).flatMap(Object.values)) states[entity].state='unavailable';
    for(const [id,fields] of Object.entries(fieldsFor(identity))) for(const [key,entity] of Object.entries(fields))
      states[entity].state=preferences.get(identity)[id][key];
    if(spot) f.updateSchedules();
    f.updateMapImage();notify();
  };
  f.setScenario=(key,kind)=>{
    if(!f.situations.includes(key)) throw new Error('Unsupported demo situation');
    if(offlineStates) {for(const [id,state] of Object.entries(offlineStates)) states[id]=state;offlineStates=null;}
    f.scenario=key;
    if(['ready','returning'].includes(key)) {roomJob=[];jobKind=null;}
    else if(['vacuuming','mopping','paused'].includes(key)) jobKind=kind??jobKind??(spot?'room':'area');
    if(['vacuuming','mopping'].includes(key)) lastCleaning=key;
    const vacuum=states[f.entity],attrs=vacuum.attributes;
    const phase={washing:'WASHING_MOP',drying:'DRYING_MOP',emptying:'COLLECTING_DUST'}[key]??'IDLE';
    vacuum.state={ready:'docked',vacuuming:'cleaning',mopping:'cleaning',paused:'paused',returning:'returning',offline:'unavailable',fault:'error'}[key]??'docked';
    Object.assign(attrs,{dock_state:phase,full_clean_action:key==='mopping'?'MOPPING':key==='vacuuming'?'VACUUMING':'NONE',
      ready_to_start:['ready','drying'].includes(key),raw_state:{vacuuming:'FULL_CLEAN_RUNNING',mopping:'FULL_CLEAN_RUNNING',paused:'FULL_CLEAN_PAUSED',returning:'FULL_CLEAN_ABORTED',fault:'FAULT'}[key]??'INACTIVE_CHARGING'});
    delete attrs.fault;delete attrs.start_block_reason;
    if(!attrs.ready_to_start) attrs.start_block_reason=key==='fault'?'robot_fault':'cleaning_job_active';
    if(key==='fault') attrs.fault='The robot needs attention. Check the brush before continuing.';
    if(f.charging) states[f.charging].state=['ready','washing','drying','emptying'].includes(key)?'on':'off';
    if(hassDyson) {
      states[f.dock].state=phase;
      states[f.dockTimer].state=key==='drying'?new Date(Date.now()+6000000).toISOString():'unknown';
    }
    if(spot) {
      states[f.mapSelect].attributes.can_change=key==='ready';
      states[f.mapSelect].attributes.switching=false;
      Object.assign(attrs,{drying_total_seconds:14400,drying_remaining_seconds:key==='drying'?6000:0,drying_updated_at:new Date().toISOString()});
    }
    if(key==='offline') {
      offlineStates=structuredClone(states);
      for(const state of Object.values(states)) state.state='unavailable';
    }
    notify();
  };
  f.hass.callService=async(domain,service,data)=>{
    const requestMap=f.currentMap;
    f.calls.push({domain,service,data:structuredClone(data)});
    if(f.scenario==='offline') throw new Error('The demo robot is offline');
    await new Promise(resolve=>setTimeout(resolve,latency));
    if(f.scenario==='offline') throw new Error('The demo robot is offline');
    if(f.currentMap!==requestMap) throw new Error('The demo map changed before this action completed');
    if(spot&&domain==='select'&&data.entity_id===f.mapSelect) {
      const map=f.maps.find(map=>map.option===data.option);if(!map) throw new Error('Unknown demo map');
      f.setMap(map.map_id);
    } else if(['set_schedule','delete_schedule','set_robot_schedule','delete_robot_schedule'].includes(service)) f.writeSchedule(service,data);
    else if(service==='save_room_settings'||service==='start_rooms_with_settings') {
      for(const [id,settings] of Object.entries(data.room_settings??{})) for(const [key,value] of Object.entries(settings)) states[fieldsFor(f.currentMap)[id][key]].state=value;
      if(service==='start_rooms_with_settings') {
        roomJob=[...data.room_ids];
        f.setScenario(cleaningMode(states[fieldsFor(f.currentMap)[roomJob[0]].cleaning_mode].state),'room');
      }
    } else if(service==='set_room_cleaning_modes') {
      for(const [id,settings] of Object.entries(data.room_modes)) for(const [key,value] of Object.entries(settings)) states[f.fields[id][key]].state=key==='wash_repetitions'?`${value}x`:value;
    } else if(service==='start_zone_clean') f.setScenario(cleaningMode(states[f.fields[data.zones[0]].cleaning_mode].state),'room');
    else if(service==='clean_zone'||service==='clean_zones') {roomJob=[];f.setScenario(cleaningMode(data.clean_type),'zone');}
    else if(service==='skip_current_room') {
      if(!spot||jobKind!=='room'||!['vacuuming','mopping','paused'].includes(f.scenario)) throw new Error('The selected Dyson vacuum is not cleaning rooms');
      roomJob.shift();
      if(!roomJob.length) f.setScenario('ready');
      else {
        lastCleaning=cleaningMode(states[fieldsFor(f.currentMap)[roomJob[0]].cleaning_mode].state);
        if(f.scenario!=='paused') f.setScenario(lastCleaning);
      }
    }
    else if(service==='clean_area') {roomJob=[];f.setScenario('vacuuming','area');}
    else if(service==='start') f.setScenario(lastCleaning);
    else if(service==='pause') f.setScenario('paused');
    else if(service==='return_to_base') f.setScenario('returning');
    else if(service==='cancel_drying') f.setScenario('ready');
    else if(domain==='button') {
      const key=f.registry.find(row=>row.entity_id===data.entity_id)?.unique_id;
      f.setScenario(key?.endsWith('wash_mop')?'washing':key?.endsWith('dry_mop')?'drying':'emptying');
    } else if(domain==='select') states[data.entity_id].state=data.option;
    else if(domain==='switch') states[data.entity_id].state=service==='turn_on'?'on':'off';
    else if(domain==='number') states[data.entity_id].state=String(data.value);
    else if(domain==='time') states[data.entity_id].state=data.time;
    else if(service==='set_fan_speed') states[f.entity].attributes.fan_speed=data.fan_speed;
    else throw new Error('This action is not simulated');
    notify();
  };
  f.config={...f.config,integration:adapter,map_selector_style:'chips'};
  if(f.currentMap) f.setMap(f.currentMap);
  f.setScenario('ready');
  if(spot)addHaZoneSchedules(f);
  return f;
}
