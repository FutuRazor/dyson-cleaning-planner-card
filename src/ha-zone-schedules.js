import { UiError } from './localize.js';
import { getIntegrationAdapter } from './integration.js';
import { validateHaScheduleNaming, effectiveHaNameMode } from './ha-schedule-names.js';

// Persist in HA's automation configuration, never in dashboard/browser storage.
export const HA_ZONE_PREFIX = 'dyson_planner_zone_';
const HA_ZONE_MARKER = 'Dyson Cleaning Planner Card zone v1\n';
const HA_ZONE_NAMED_MARKER = 'Dyson Cleaning Planner Card zone v2\n';
const haZoneDays = ['mon','tue','wed','thu','fri','sat','sun'];
export const haZoneId = id => typeof id === 'string' && /^dyson_planner_zone_[a-f0-9]{32}$/.test(id);
const haZoneWrites = new WeakMap();
const orderedJson = value => JSON.stringify(value && typeof value === 'object'
  ? Array.isArray(value) ? value.map(item => JSON.parse(orderedJson(item)))
    : Object.fromEntries(Object.keys(value).sort().map(key => [key,JSON.parse(orderedJson(value[key]))])) : value);

export const haZoneConfigEqual = (a,b) => orderedJson(a)===orderedJson(b);

// Only the marked JSON object belongs to the card. Notes before/after it are
// retained verbatim; multiple marked blocks are ambiguous and cannot be edited.
export function readHaScheduleDescription(description, markers) {
  if (typeof description !== 'string') return null;
  const matches = markers.flatMap(marker => {
    const index = description.indexOf(marker);
    return index < 0 ? [] : [{marker,index,duplicate:description.indexOf(marker,index+marker.length)>=0}];
  });
  if (matches.length !== 1 || matches[0].duplicate) return null;
  const {marker,index} = matches[0];
  let start = index+marker.length;
  while (start < description.length && /\s/.test(description[start])) start++;
  if (description[start] !== '{') return null;
  let depth=0,quoted=false,escaped=false;
  for (let cursor=start;cursor<description.length;cursor++) {
    const char=description[cursor];
    if (quoted) {
      if (escaped) escaped=false;
      else if (char==='\\') escaped=true;
      else if (char==='"') quoted=false;
    } else if (char==='"') quoted=true;
    else if (char==='{') depth++;
    else if (char==='}' && --depth===0) {
      try {
        return {metadata:JSON.parse(description.slice(start,cursor+1)),
          notes:{prefix:description.slice(0,index),suffix:description.slice(cursor+1)}};
      } catch { return null; }
    }
  }
  return null;
}

export function haScheduleDescription(marker, metadata, notes) {
  if (notes !== undefined && (!notes || typeof notes.prefix !== 'string' || typeof notes.suffix !== 'string')) {
    throw new Error('Invalid HA schedule description notes');
  }
  return (notes?.prefix ?? '') + marker + JSON.stringify(metadata) + (notes?.suffix ?? '');
}

export function validateHaZonePlan(plan, timed = true) {
  if (!plan || typeof plan.vacuum !== 'string' || !/^vacuum\.[a-z0-9_]+$/.test(plan.vacuum)
      || typeof plan.mapId !== 'string' || !/^[1-9]\d*$/.test(plan.mapId)
      || typeof plan.name !== 'string' || !plan.name.trim() || plan.name.trim().length > 100
      || (timed && (!Array.isArray(plan.days) || !plan.days.length || new Set(plan.days).size !== plan.days.length
        || plan.days.some(day => !haZoneDays.includes(day)) || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(plan.time)))
      || !Array.isArray(plan.rectangle) || plan.rectangle.length !== 4
      || plan.rectangle.some(value => typeof value !== 'number' || !Number.isFinite(value))
      || plan.rectangle[0] >= plan.rectangle[2] || plan.rectangle[1] >= plan.rectangle[3]
      || !['vacuum','mop','vacuumAndMop','vacuumThenMop'].includes(plan.settings?.clean_type)
      || !['auto','boost','quiet','quick'].includes(plan.settings.cleaning_strategy)
      || !['veryLow','low','medium','high'].includes(plan.settings.water_level)
      || ![1,2].includes(plan.settings.mop_passes) || plan.settings.dry_passes !== 1) {
    throw new UiError(timed ? 'Choose a name, weekdays, time and a valid zone.' : 'Choose a name and a valid zone.');
  }
  const naming=timed?validateHaScheduleNaming(plan.naming,true):undefined;
  const backend=validateHaZoneBackend(plan.backend);
  return {vacuum:plan.vacuum,mapId:plan.mapId,name:plan.name.trim(),...(backend?{backend}:{}),...(naming?{naming}:{}),
    ...(timed ? {days:haZoneDays.filter(day => plan.days.includes(day)),time:plan.time} : {}),rectangle:[...plan.rectangle],
    settings:Object.fromEntries(['clean_type','cleaning_strategy','water_level','mop_passes','dry_passes'].map(key => [key,plan.settings[key]]))};
}

export function validateHaZoneBackend(backend) {
  if (backend === undefined) return undefined;
  const b=backend;
  if (!b || b.integration !== 'hass_dyson' || typeof b.deviceId !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(b.deviceId)
      || ![b.mapEntity,b.dockEntity].every(entity => typeof entity === 'string' && /^sensor\.[a-z0-9_]+$/.test(entity))) throw new UiError('The Dyson device was not found in the entity registry.');
  return {integration:b.integration,deviceId:b.deviceId,mapEntity:b.mapEntity,dockEntity:b.dockEntity};
}

export function haZoneReadinessTemplate(plan) {
  if (plan.backend) return getIntegrationAdapter({integration:plan.backend.integration}).zonePlanReadinessTemplate(plan);
  return `{{ states('${plan.vacuum}') in ['docked', 'idle', 'error'] and state_attr('${plan.vacuum}', 'map_id') | string == '${plan.mapId}' and state_attr('${plan.vacuum}', 'ready_to_start') == true }}`;
}

export function haZoneAction(plan) {
  return plan.backend ? getIntegrationAdapter({integration:plan.backend.integration}).zonePlanAction(plan)
    : {action:'dyson_spot_scrub.clean_zone',data:{entity_id:plan.vacuum,map_id:plan.mapId,rectangle:plan.rectangle,...plan.settings}};
}

export function haZoneAutomation(id, input) {
  if (!haZoneId(id)) throw new Error('Invalid managed automation ID');
  const plan = validateHaZonePlan(input);
  const metadata = {vacuum:plan.vacuum,mapId:plan.mapId,rectangle:plan.rectangle,settings:plan.settings,...(plan.backend?{backend:plan.backend}:{}),...(plan.naming?{naming:plan.naming}:{})};
  // A time condition keeps weekday filtering compatible with older HA versions.
  // Runtime checks also run with the dashboard closed. The backend revalidates
  // readiness/map identity in the integration immediately before starting.
  return {id,alias:plan.name,description:haScheduleDescription(plan.naming?HA_ZONE_NAMED_MARKER:HA_ZONE_MARKER,metadata,input.descriptionNotes),
    triggers:[{trigger:'time',at:plan.time+':00'}],
    conditions:[{condition:'time',weekday:plan.days},
      {condition:'template',value_template:haZoneReadinessTemplate(plan)}],
    actions:[haZoneAction(plan)],
    mode:'single'};
}

export function readHaZoneAutomation(raw) {
  try {
    const description=readHaScheduleDescription(raw?.description,[HA_ZONE_MARKER,HA_ZONE_NAMED_MARKER]);
    if (!haZoneId(raw?.id) || !description) return null;
    const {metadata,notes}=description;
    const plan = validateHaZonePlan({...metadata,name:raw.alias,days:raw.conditions?.[0]?.weekday,time:raw.triggers?.[0]?.at?.slice(0,5)});
    // Unknown/manual actions, conditions or fields must not be overwritten by
    // the simple editor. Keep the full fetched config as a concurrency baseline.
    const expected=haZoneAutomation(raw.id,plan);
    const canonical=readHaScheduleDescription(expected.description,[HA_ZONE_MARKER,HA_ZONE_NAMED_MARKER]);
    if (!haZoneConfigEqual(metadata,canonical.metadata) || !haZoneConfigEqual(raw,{...expected,description:raw.description})) return null;
    return {...plan,id:raw.id,source:'ha',targetKind:'zone',nameMode:effectiveHaNameMode({...plan,targetKind:'zone'}),
      ...(notes.prefix || notes.suffix ? {descriptionNotes:notes} : {}),
      zoneLabel:plan.naming?.zoneLabel??plan.name,zoneLabelMode:plan.naming?.zoneLabelMode??'manual',
      repeat:true,mapId:plan.mapId,rooms:[plan.name],raw:structuredClone(raw)};
  } catch { return null; }
}

export function haZoneCandidates(hass) {
  return Object.entries(hass?.states ?? {}).filter(([entity,state]) => entity.startsWith('automation.') && haZoneId(state.attributes?.id))
    .map(([entity,state]) => ({entity,id:state.attributes.id,state:state.state,updated:state.last_updated}));
}

export async function writeHaZoneAutomation(hass, {kind,id,plan,baseline,entity}, current = () => true) {
  return writeHaManagedAutomation(hass,{kind,id,plan,baseline,entity},current,{isId:haZoneId,read:readHaZoneAutomation,build:haZoneAutomation});
}

export async function writeHaManagedAutomation(hass, request, current, codec) {
  return withHaZoneWrite(hass,request.id,()=>performHaZoneWrite(hass,request,current,codec));
}

export async function withHaZoneWrite(hass, key, action) {
  const owner=hass.connection ?? hass;
  const writes=haZoneWrites.get(owner) ?? new Set();
  if (writes.has(key)) throw new UiError('An action for this Dyson is already running in this browser.');
  haZoneWrites.set(owner,writes);writes.add(key);
  try { return await action(); }
  finally { writes.delete(key); }
}

async function performHaZoneWrite(hass, {kind,id,plan,baseline,entity}, current, codec) {
  if (hass?.user?.is_admin !== true || hass.connected === false || typeof hass.callApi !== 'function') {
    throw new UiError('Administrator access is required to manage HA schedules.');
  }
  if (!codec.isId(id) || !current()) throw new UiError('The schedule context changed. Reopen the editor.');
  let existing;
  if (kind !== 'create') {
    const fresh = await hass.callApi('GET',`config/automation/config/${id}`);
    existing=codec.read(fresh);
    if (!existing || orderedJson(fresh) !== orderedJson(baseline)) {
      throw new UiError('This HA automation changed outside the card. Reopen the schedule or use the HA automation editor.');
    }
    if (!current()) throw new UiError('The schedule context changed. Reopen the editor.');
  }
  if (kind === 'toggle') {
    const state = hass.states?.[entity];
    if (state?.attributes?.id !== id || !['on','off'].includes(state.state)) throw new UiError('This schedule is no longer available. Refresh the schedule list.');
    return hass.callService('automation',plan.enabled ? 'turn_on' : 'turn_off',{entity_id:entity,...(!plan.enabled ? {stop_actions:true} : {})});
  }
  if (kind === 'delete') return hass.callApi('DELETE',`config/automation/config/${id}`);
  const config = codec.build(id,{...plan,...(kind==='edit' ? {descriptionNotes:existing.descriptionNotes} : {})});
  if (kind === 'create' && await haCreationAlreadySaved(hass,id,config,current,codec)) return {rediscovered:true};
  if (!current()) throw new UiError('The schedule context changed. Reopen the editor.');
  try {
    const result=await hass.callApi('POST',`config/automation/config/${id}`,config);
    return kind==='create' ? {rediscovered:false} : result;
  } catch (error) {
    // HA may have committed the config even when the response was lost.
    // Reconcile by ID without automatically repeating the write.
    if (kind === 'create' && current() && await haCreationAlreadySaved(hass,id,config,current,codec)) return {rediscovered:true};
    throw error;
  }
}

async function haCreationAlreadySaved(hass,id,config,current,codec) {
  let fresh;
  try { fresh = await hass.callApi('GET',`config/automation/config/${id}`); }
  catch (error) {
    // Only an explicit 404 proves that this ID is available for creation.
    if (error?.status_code !== 404) throw error;
    if (!current()) throw new UiError('The schedule context changed. Reopen the editor.');
    return false;
  }
  if (!current()) throw new UiError('The schedule context changed. Reopen the editor.');
  if (!codec.read(fresh) || !haZoneConfigEqual(fresh,config)) {
    throw new UiError('This HA automation changed outside the card. Reopen the schedule or use the HA automation editor.');
  }
  return true;
}

export function newHaZoneId() {
  const bytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(bytes);
  return HA_ZONE_PREFIX + [...bytes].map(value => value.toString(16).padStart(2,'0')).join('');
}
