// In-memory HA config API. This fixture never talks to a real HA instance.
const sameValue=(left,right)=>{
  if(left===right)return true;
  if(!left||!right||typeof left!=='object'||typeof right!=='object'||Array.isArray(left)!==Array.isArray(right))return false;
  const keys=Object.keys(left);
  return keys.length===Object.keys(right).length&&keys.every(key=>Object.hasOwn(right,key)&&sameValue(left[key],right[key]));
};
function savedTargetAllowed(raw,variables) {
  const template=raw.sequence[0]?.value_template??'';
  if(!template.includes('dyson_planner_target'))return true; // Legacy readiness-only scripts.
  // Interpret the literal emitted into the current server-side sequence, not
  // its description or shared record. This models only the generated Jinja
  // target comparison; the existing readiness simulator below is independent.
  const match=template.match(/^\{\{\s*\(dyson_planner_target is not defined or dyson_planner_target == (\{.*\})\) and \(/);
  if(!match)throw new Error('Unsupported script target guard in test fixture');
  const expected=JSON.parse(match[1]);
  return variables?.dyson_planner_target===undefined||sameValue(variables.dyson_planner_target,expected);
}
function hassTargetReady(f,data) {
  const entries=f.registry.filter(row=>row.platform==='hass_dyson'&&row.device_id===data.device_id&&!row.disabled_by);
  const vacuums=entries.filter(row=>row.entity_id.startsWith('vacuum.'));
  if(vacuums.length!==1 || f.hass.connected===false)return false;
  const vacuum=f.hass.states[vacuums[0].entity_id],serial=vacuums[0].unique_id.replace(/_vacuum$/,'');
  const sensor=suffix=>{
    const matches=entries.filter(row=>row.entity_id.startsWith('sensor.')&&row.unique_id===`${serial}_${suffix}`);
    return matches.length===1 ? f.hass.states[matches[0].entity_id] : null;
  };
  const map=sensor('current_map'),dock=sensor('robot_dock_state');
  return ['docked','idle'].includes(vacuum?.state)&&vacuum.attributes.ready_to_start!==false&&!vacuum.attributes.restored
    && ['INACTIVE_CHARGED','INACTIVE_CHARGING','INACTIVE_DISCHARGING'].includes(vacuum.attributes.raw_state)
    && map&&!['unknown','unavailable'].includes(map.state)&&!map.attributes.restored&&String(map.attributes.map_id)===data.map_id
    && ['IDLE','DOCKED','DRYING_MOP'].includes(dock?.state)&&!dock.attributes.restored;
}
export function addHaZoneSchedules(f) {
  f.automations=new Map();f.scripts=new Map();f.apiCalls=[];
  f.hass.user={id:'demo-admin',is_admin:true};
  f.hass.services.automation={turn_on:{},turn_off:{}};
  f.hass.services.script={turn_on:{}};
  const notify=()=>f.onChange?.();
  let sequence=0;
  f.hass.callApi=async(method,path,body)=>{
    f.apiCalls.push({method,path,body:structuredClone(body)});
    const id=path.split('/').at(-1);
    if(path.startsWith('config/script/config/')){
      const entry=f.registry.find(row=>row.platform==='script'&&row.unique_id===id);
      if(method==='GET'){
        if(!f.scripts.has(id))throw Object.assign(new Error('Script not found'),{status_code:404});
        return structuredClone(f.scripts.get(id));
      }
      if(method==='POST'){
        f.scripts.set(id,structuredClone(body));
        const entity=entry?.entity_id??`script.${id}`;
        if(!entry)f.registry.push({entity_id:entity,unique_id:id,platform:'script',disabled_by:null});
        f.hass.states[entity]={state:'off',attributes:{friendly_name:body.alias,mode:body.mode,current:0},last_updated:String(++sequence)};
      }else if(method==='DELETE'){
        if(!f.scripts.delete(id))throw new Error('Script not found');
        if(entry){delete f.hass.states[entry.entity_id];f.registry.splice(f.registry.indexOf(entry),1);}
      }else throw new Error('Unsupported script test API');
      notify();return {result:'ok'};
    }
    if(method==='GET') {
      if(!f.automations.has(id))throw Object.assign(new Error('Automation not found'),{status_code:404});
      return structuredClone(f.automations.get(id));
    }
    const entry=Object.entries(f.hass.states).find(([entity,state])=>entity.startsWith('automation.')&&state.attributes.id===id);
    if(method==='DELETE') {
      if(!f.automations.delete(id))throw new Error('Automation not found');
      if(entry)delete f.hass.states[entry[0]];
    } else if(method==='POST') {
      f.automations.set(id,structuredClone({...body,id}));
      const entity=entry?.[0]??`automation.zone_schedule_${++sequence}`;
      f.hass.states[entity]={state:entry?.[1].state??'on',attributes:{id,friendly_name:body.alias},last_updated:String(++sequence)};
    } else throw new Error('Unsupported test API');
    notify();return {result:'ok'};
  };
  const call=f.hass.callService;
  f.hass.callService=async(domain,service,data)=>{
    if(domain==='script'){
      if(service!=='turn_on')throw new Error('Unsupported script test action');
      f.calls.push({domain,service,data:structuredClone(data)});
      const entry=f.registry.find(row=>row.entity_id===data.entity_id&&row.platform==='script');
      const raw=f.scripts.get(entry?.unique_id),state=f.hass.states[data.entity_id];
      if(!raw||!state)throw new Error('Unknown script');
      state.state='on';state.attributes.current=1;state.last_updated=String(++sequence);notify();
      try{
        if(!savedTargetAllowed(raw,data.variables))return;
        const action=raw.sequence[1],vacuum=f.hass.states[action.data.entity_id];
        if(action.action==='hass_dyson.start_target_clean'&&hassTargetReady(f,action.data)) {
          await call('hass_dyson','start_target_clean',structuredClone(action.data));
        }else if(action.action==='dyson_spot_scrub.clean_zone'&&['docked','idle','error'].includes(vacuum?.state)&&vacuum.attributes.ready_to_start===true&&String(vacuum.attributes.map_id)===action.data.map_id){
          await call('dyson_spot_scrub','clean_zone',structuredClone(action.data));
        }
      }finally{state.state='off';state.attributes.current=0;state.last_updated=String(++sequence);notify();}
      return;
    }
    if(domain!=='automation')return call(domain,service,data);
    if(!['turn_on','turn_off'].includes(service))throw new Error('Unsupported test automation action');
    f.calls.push({domain,service,data:structuredClone(data)});
    const state=f.hass.states[data.entity_id];
    if(!state)throw new Error('Unknown automation');
    state.state=service==='turn_on'?'on':'off';state.last_updated=String(++sequence);notify();
  };
  return f;
}
