import { UiError } from './localize.js';
import { validateHaScheduleNaming, effectiveHaNameMode } from './ha-schedule-names.js';
import { haZoneConfigEqual, haZoneReadinessTemplate, validateHaZoneBackend, newHaZoneId, writeHaManagedAutomation, readHaScheduleDescription, haScheduleDescription } from './ha-zone-schedules.js';
import { getIntegrationAdapter } from './integration.js';

const HA_ROOM_MARKER='Dyson Cleaning Planner Card rooms v1\n';
const HA_ROOM_NAMED_MARKER='Dyson Cleaning Planner Card rooms v2\n';
export const haRoomId=id=>typeof id==='string' && /^dyson_planner_rooms_[a-f0-9]{32}$/.test(id);
const haRoomDays=['mon','tue','wed','thu','fri','sat','sun'];
const haRoomChoices={cleaning_mode:['Vacuum','Vacuum and Mop','Mop','Vacuum then Mop'],
  cleaning_strategy:['Auto','Boost','Quiet','Quick'],water_level:['Very Low','Low','Medium','High'],mop_repetitions:['One Pass','Two Passes']};

export function validateHaRoomPlan(plan) {
  const invalid=()=>{throw new UiError('Choose a name, weekdays, time and valid rooms with cleaning settings.');};
  if(!plan || !/^vacuum\.[a-z0-9_]+$/.test(plan.vacuum) || typeof plan.vacuum!=='string'
    || typeof plan.mapId!=='string' || !/^[1-9]\d*$/.test(plan.mapId)
    || typeof plan.name!=='string' || !plan.name.trim() || plan.name.trim().length>100
    || !Array.isArray(plan.days) || !plan.days.length || new Set(plan.days).size!==plan.days.length || plan.days.some(day=>!haRoomDays.includes(day))
    || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(plan.time)
    || !Array.isArray(plan.roomIds) || !plan.roomIds.length || new Set(plan.roomIds).size!==plan.roomIds.length
    || plan.roomIds.some(id=>typeof id!=='string' || !/^\d+$/.test(id))
    || !Array.isArray(plan.rooms) || plan.rooms.length!==plan.roomIds.length || plan.rooms.some(name=>typeof name!=='string' || !name.trim())
    || !plan.roomSettings || Object.keys(plan.roomSettings).some(id=>!plan.roomIds.includes(id)))invalid();
  const settings={};
  for(const id of plan.roomIds){
    const values=plan.roomSettings[id];
    if(!values || Object.entries(values).some(([key,value])=>!haRoomChoices[key]?.includes(value)))invalid();
    const required=['cleaning_mode','mop_repetitions',...(values.cleaning_mode==='Mop'?[]:['cleaning_strategy']),...(values.cleaning_mode==='Vacuum'?[]:['water_level'])];
    if(required.some(key=>!haRoomChoices[key].includes(values[key])))invalid();
    settings[id]=Object.fromEntries(Object.keys(haRoomChoices).filter(key=>values[key]!==undefined).map(key=>[key,values[key]]));
  }
  const naming=validateHaScheduleNaming(plan.naming);
  const backend=validateHaZoneBackend(plan.backend);
  return {vacuum:plan.vacuum,mapId:plan.mapId,name:plan.name.trim(),...(backend?{backend}:{}),...(naming?{naming}:{}),days:haRoomDays.filter(day=>plan.days.includes(day)),time:plan.time,
    roomIds:[...plan.roomIds],rooms:[...plan.rooms],roomSettings:settings};
}

export function haRoomAutomation(id,input) {
  if(!haRoomId(id))throw new Error('Invalid managed room automation ID');
  const plan=validateHaRoomPlan(input);
  const metadata={vacuum:plan.vacuum,mapId:plan.mapId,roomIds:plan.roomIds,rooms:plan.rooms,roomSettings:plan.roomSettings,...(plan.backend?{backend:plan.backend}:{}),...(plan.naming?{naming:plan.naming}:{})};
  const adapter=plan.backend ? getIntegrationAdapter({integration:plan.backend.integration}) : null;
  const guard={condition:'template',value_template:adapter ? adapter.roomPlanReadinessTemplate(plan) : haZoneReadinessTemplate(plan)};
  // Repeat the guard at the action boundary, including manual automation runs
  // that skip top-level conditions. Spot+Scrub's combined action has no map_id
  // input; hass-dyson adds a second guard between Save and explicit-map Start.
  return {id,alias:plan.name,description:haScheduleDescription(plan.naming?HA_ROOM_NAMED_MARKER:HA_ROOM_MARKER,metadata,input.descriptionNotes),mode:'single',
    triggers:[{trigger:'time',at:plan.time+':00'}],conditions:[{condition:'time',weekday:plan.days},{...guard}],
    actions:[{...guard},...(adapter ? adapter.roomPlanActions(plan)
      : [{action:'dyson_spot_scrub.start_rooms_with_settings',data:{entity_id:plan.vacuum,room_ids:plan.roomIds,room_settings:plan.roomSettings}}])]};
}

export function readHaRoomAutomation(raw) {
  try{
    const description=readHaScheduleDescription(raw?.description,[HA_ROOM_MARKER,HA_ROOM_NAMED_MARKER]);
    if(!haRoomId(raw?.id) || !description)return null;
    const {metadata,notes}=description;
    const plan=validateHaRoomPlan({...metadata,name:raw.alias,days:raw.conditions?.[0]?.weekday,time:raw.triggers?.[0]?.at?.slice(0,5)});
    const expected=haRoomAutomation(raw.id,plan);
    const canonical=readHaScheduleDescription(expected.description,[HA_ROOM_MARKER,HA_ROOM_NAMED_MARKER]);
    if(!haZoneConfigEqual(metadata,canonical.metadata) || !haZoneConfigEqual(raw,{...expected,description:raw.description}))return null;
    return {...plan,id:raw.id,source:'ha',targetKind:'rooms',nameMode:effectiveHaNameMode({...plan,targetKind:'rooms'}),
      ...(notes.prefix || notes.suffix ? {descriptionNotes:notes} : {}),repeat:true,raw:structuredClone(raw)};
  }catch{return null;}
}

export function newHaRoomId(){return newHaZoneId().replace('dyson_planner_zone_','dyson_planner_rooms_');}
export function writeHaRoomAutomation(hass,request,current=()=>true){
  return writeHaManagedAutomation(hass,request,current,{isId:haRoomId,read:readHaRoomAutomation,build:haRoomAutomation});
}
