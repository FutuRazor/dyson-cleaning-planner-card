import { UiError } from './localize.js';
import { haZoneId, validateHaZonePlan, haZoneAction, haZoneReadinessTemplate, haZoneConfigEqual, withHaZoneWrite, readHaScheduleDescription, haScheduleDescription } from './ha-zone-schedules.js';
import { getIntegrationAdapter } from './integration.js';

const HA_SAVED_ZONE_MARKER = 'Dyson Cleaning Planner Card saved zone v1\n';
const HA_GUARDED_SAVED_ZONE_MARKER = 'Dyson Cleaning Planner Card saved zone v2\n';

export const haSavedZoneStartTarget=(id,plan)=>({version:1,id,adapter:plan.backend?.integration??'dyson_spot_scrub',
  vacuum:plan.vacuum,mapId:plan.mapId,...(plan.backend?{backend:{integration:plan.backend.integration,
    deviceId:plan.backend.deviceId,mapEntity:plan.backend.mapEntity,dockEntity:plan.backend.dockEntity}}:{})});

export function haZoneScript(id, input) {
  return buildHaZoneScript(id,input,true);
}

function buildHaZoneScript(id,input,guarded) {
  if(!haZoneId(id))throw new Error('Invalid saved zone ID');
  const plan=validateHaZonePlan(input,false);
  const metadata={vacuum:plan.vacuum,mapId:plan.mapId,rectangle:plan.rectangle,settings:plan.settings,...(plan.backend?{backend:plan.backend}:{})};
  const readiness=haZoneReadinessTemplate(plan);
  // Compare caller expectations with constants in this script, not with caller-
  // overrideable script variables. Normal HA/hardware calls may omit the target.
  const condition=guarded?`{{ (dyson_planner_target is not defined or dyson_planner_target == ${JSON.stringify(haSavedZoneStartTarget(id,plan))}) and (${readiness.slice(3,-3)}) }}`:readiness;
  // Conditions are sequence steps: every caller, including a hardware button,
  // must pass them. Script completion only means the start request completed.
  return {alias:plan.name,description:haScheduleDescription(guarded?HA_GUARDED_SAVED_ZONE_MARKER:HA_SAVED_ZONE_MARKER,metadata,input.descriptionNotes),mode:'single',
    sequence:[{condition:'template',value_template:condition},
      haZoneAction(plan)]};
}

export function readHaZoneScript(id,raw) {
  try {
    const description=readHaScheduleDescription(raw?.description,[HA_SAVED_ZONE_MARKER,HA_GUARDED_SAVED_ZONE_MARKER]);
    if(!haZoneId(id) || !description)return null;
    const {metadata,notes}=description;
    const plan=validateHaZonePlan({...metadata,name:raw.alias},false);
    const guarded=raw.description.includes(HA_GUARDED_SAVED_ZONE_MARKER);
    const expected=buildHaZoneScript(id,plan,guarded),canonical=readHaScheduleDescription(expected.description,[HA_SAVED_ZONE_MARKER,HA_GUARDED_SAVED_ZONE_MARKER]);
    if(!haZoneConfigEqual(metadata,canonical.metadata) || !haZoneConfigEqual(raw,{...expected,description:raw.description}))return null;
    return {...plan,id,source:'ha',zoneKind:'saved',startVersion:guarded?1:0,
      ...(notes.prefix || notes.suffix ? {descriptionNotes:notes} : {}),raw:structuredClone(raw)};
  } catch{return null;}
}

export function haZoneScriptCandidates(hass,registry=[]) {
  return Object.entries(hass?.states ?? {}).flatMap(([entity,state])=>{
    if(!entity.startsWith('script.'))return [];
    const matches=registry.filter(row=>row.entity_id===entity);
    const entry=matches.length===1 ? matches[0] : null;
    // The registry unique_id is HA's script configuration key and survives an
    // entity rename. New scripts can appear in states before the registry refresh.
    const id=entry && entry.platform==='script' && !entry.disabled_by ? entry.unique_id
      : matches.length===0 ? entity.slice(7) : null;
    return haZoneId(id) ? [{entity,id,state:state.state,updated:state.last_updated}] : [];
  });
}

export function haSavedZoneReady(hass,plan,registry=[]) {
  if (plan?.backend) return !!hass?.services?.script?.turn_on
    && getIntegrationAdapter({integration:plan.backend.integration}).zonePlanReady?.(hass,registry,plan);
  const vacuum=hass?.states?.[plan?.vacuum];
  return !!(hass?.connected!==false && ['docked','idle','error'].includes(vacuum?.state)
    && vacuum.attributes?.ready_to_start===true && String(vacuum.attributes?.map_id)===plan.mapId
    && hass.services?.dyson_spot_scrub?.clean_zone && hass.services?.script?.turn_on);
}

export async function writeHaZoneScript(hass,{kind,id,plan,baseline},current=()=>true,getHass=()=>hass,onDispatch=()=>{}) {
  return withHaZoneWrite(hass,'script:'+id,async()=>{
    if(hass?.user?.is_admin!==true || hass.connected===false || typeof hass.callApi!=='function') {
      throw new UiError('Administrator access is required to manage saved zones.');
    }
    if(!haZoneId(id) || !current())throw new UiError('The zone schedule context changed. Reopen the editor.');
    let existing;
    if(kind!=='create') {
      const raw=await hass.callApi('GET',`config/script/config/${id}`);
      existing=readHaZoneScript(id,raw);
      if(!existing || !haZoneConfigEqual(raw,baseline))throw new UiError('This saved zone changed outside the card. Reopen it or use the HA script editor.');
      if(!current())throw new UiError('The zone schedule context changed. Reopen the editor.');
    }
    if(kind==='start') {
      const registry=await hass.callWS({type:'config/entity_registry/list'});
      const live=getHass();
      const matches=haZoneScriptCandidates(live,Array.isArray(registry)?registry:[]).filter(row=>row.id===id);
      const entry=matches.length===1 ? matches[0] : null;
      if(!Array.isArray(registry) || !registry.some(row=>row.entity_id===entry?.entity && row.platform==='script' && row.unique_id===id && !row.disabled_by)
        || entry?.state!=='off' || !haSavedZoneReady(live,existing,registry) || !current()) {
        throw new UiError('This action is not available for the current robot state.');
      }
      // Mark the handoff synchronously: callService can publish activity before
      // its promise resolves. Dispatch is not acceptance or robot confirmation.
      onDispatch();
      return live.callService('script','turn_on',{entity_id:entry.entity,
        ...(existing.startVersion===1?{variables:{dyson_planner_target:haSavedZoneStartTarget(id,existing)}}:{})});
    }
    if(kind==='delete')return hass.callApi('DELETE',`config/script/config/${id}`);
    const config=haZoneScript(id,{...plan,...(kind==='edit'?{descriptionNotes:existing.descriptionNotes}:{})});
    if(!current())throw new UiError('The zone schedule context changed. Reopen the editor.');
    if(kind==='create' && await savedZoneAlreadyCreated(hass,id,config,current))return;
    try{
      return await hass.callApi('POST',`config/script/config/${id}`,config);
    }catch(error){
      if(kind==='create' && current() && await savedZoneAlreadyCreated(hass,id,config,current))return;
      throw error;
    }
  });
}

// Non-admin users execute an existing script; they never fetch or write its
// protected configuration, or submit rectangle/settings data as an action.
export async function startSharedHaZoneScript(hass,{id,plan},current,getHass,getPlan,onDispatch) {
  return withHaZoneWrite(hass,'script:'+id,async()=>{
    if (!haZoneId(id) || plan?.startVersion!==1 || hass?.user?.is_admin===true || hass?.connected===false || !current()) {
      throw new UiError('The zone schedule context changed. Reopen the editor.');
    }
    const registry=await hass.callWS({type:'config/entity_registry/list'});
    const live=getHass(),latest=getPlan();
    const signature=value=>value?[value.id,value.startVersion,value.vacuum,value.mapId,value.backend??null,value.settings?.clean_type??null,value.widthCm??null,value.heightCm??null]:null;
    const matches=haZoneScriptCandidates(live,Array.isArray(registry)?registry:[]).filter(row=>row.id===id);
    const entry=matches.length===1?matches[0]:null;
    if (!current() || !Array.isArray(registry) || !haZoneConfigEqual(signature(plan),signature(latest))
      || !registry.some(row=>row.entity_id===entry?.entity && row.platform==='script' && row.unique_id===id && !row.disabled_by)
      || latest?.startVersion!==1 || live.user?.is_admin===true || live.user?.is_read_only===true || entry?.state!=='off'
      || !haSavedZoneReady(live,latest,registry)) throw new UiError('This action is not available for the current robot state.');
    onDispatch();
    return live.callService('script','turn_on',{entity_id:entry.entity,variables:{dyson_planner_target:haSavedZoneStartTarget(id,latest)}});
  });
}

async function savedZoneAlreadyCreated(hass,id,config,current) {
  let raw;
  try{raw=await hass.callApi('GET',`config/script/config/${id}`);}
  catch(error){
    if(error?.status_code!==404)throw error;
    if(!current())throw new UiError('The zone schedule context changed. Reopen the editor.');
    return false;
  }
  if(!current())throw new UiError('The zone schedule context changed. Reopen the editor.');
  if(!readHaZoneScript(id,raw) || !haZoneConfigEqual(raw,config)){
    throw new UiError('This saved zone changed outside the card. Reopen it or use the HA script editor.');
  }
  return true;
}

export function savedZoneRequestConfirmed(state,request) {
  if(!state.available || state.failedIds?.includes(request.id))return false;
  const row=state.zones.find(zone=>zone.id===request.id);
  if(request.kind==='delete')return !row && !state.entities.includes(request.id);
  return !!row?.editable && (row.raw?.alias ?? row.name)===request.plan.name && row.mapId===request.plan.mapId
    && haZoneConfigEqual(row.backend,request.plan.backend)
    && haZoneConfigEqual(row.rectangle,request.plan.rectangle) && haZoneConfigEqual(row.settings,request.plan.settings);
}
