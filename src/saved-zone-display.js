import { haZoneId, validateHaZoneBackend, haZoneConfigEqual } from './ha-zone-schedules.js';
import { haZoneScriptCandidates } from './ha-zone-scripts.js';
import { synchronizeHaDisplayRecords } from './ha-schedule-display.js';

export const haSavedZoneDisplayKey=id=>`dyson_cleaning_planner.saved-zone.v1.${id}`;
export const haSavedZoneDisplayCatalogKey='dyson_cleaning_planner.saved-zone-index.v1';
const savedDisplayFields=(value,fields)=>value && typeof value==='object' && !Array.isArray(value)
  && Object.keys(value).every(key=>fields.includes(key));

export function readHaSavedZoneDisplay(value,id) {
  try {
    if (!savedDisplayFields(value,['version','id','adapter','vacuum','mapId','backend','clean_type','widthCm','heightCm','startVersion'])
      || value.version!==2 || ![0,1].includes(value.startVersion) || !haZoneId(id) || value.id!==id
      || !['dyson_spot_scrub','hass_dyson'].includes(value.adapter)
      || typeof value.vacuum!=='string' || !/^vacuum\.[a-z0-9_]+$/.test(value.vacuum)
      || typeof value.mapId!=='string' || !/^[1-9]\d*$/.test(value.mapId)
      || !['vacuum','mop','vacuumAndMop','vacuumThenMop'].includes(value.clean_type)
      || !['widthCm','heightCm'].every(key=>Number.isFinite(value[key]) && value[key]>0)) return null;
    const backend=validateHaZoneBackend(value.backend);
    if ((value.adapter==='hass_dyson')!==!!backend
      || (backend && !savedDisplayFields(value.backend,['integration','deviceId','mapEntity','dockEntity']))) return null;
    return {id,source:'ha',zoneKind:'saved',startVersion:value.startVersion,vacuum:value.vacuum,mapId:value.mapId,
      ...(backend?{backend}:{}),settings:{clean_type:value.clean_type},widthCm:value.widthCm,heightCm:value.heightCm};
  } catch { return null; }
}

// Only an admin's strict script parser supplies this projection. Position,
// executable sequence and full cleaning settings remain in the HA script.
export function haSavedZoneDisplay(plan) {
  const value={version:2,id:plan.id,startVersion:plan.startVersion,adapter:plan.backend?.integration ?? 'dyson_spot_scrub',
    vacuum:plan.vacuum,mapId:plan.mapId,clean_type:plan.settings.clean_type,
    widthCm:(plan.rectangle[2]-plan.rectangle[0])*100,heightCm:(plan.rectangle[3]-plan.rectangle[1])*100,
    ...(plan.backend?{backend:{integration:plan.backend.integration,deviceId:plan.backend.deviceId,
      mapEntity:plan.backend.mapEntity,dockEntity:plan.backend.dockEntity}}:{})};
  if (!readHaSavedZoneDisplay(value,plan.id)) throw new Error('Invalid shared saved-zone details');
  return value;
}

export const savedZoneDisplayMethods={
  savedZonesReadable() {
    return this.haZoneScheduleSupport() && this._hass?.connected!==false && !this._previewDialog;
  },
  savedZoneAccessCurrent() {
    return !!this._savedAccess && this._savedAccess===this.haScheduleAccessKey() && this._savedConnection===this._hass?.connection;
  },
  resetSavedZoneDisplay() {
    for (const entry of this._savedDisplayEntries?.values() ?? []) entry.unsubscribe?.();
    this._savedDisplayEntries=new Map();this._savedDisplayWriteError=false;
  },
  async refreshSavedZoneDisplay(force=false) {
    const hass=this._hass,config=this.config,connection=hass.connection,access=this._savedAccess,revision=this._savedRevision;
    const current=()=>this.isConnected && this.config===config && this._savedRevision===revision
      && this.savedZoneAccessCurrent() && this._savedAccess===access && this.savedZonesReadable();
    const entries=this._savedDisplayEntries ??= new Map();
    const ids=new Set(haZoneScriptCandidates(hass,this.registry).map(row=>row.id));
    for (const [id,entry] of entries) if (!ids.has(id)) { entries.delete(id);entry.unsubscribe?.(); }
    await Promise.all([...ids].map(async id=>{
      let entry=entries.get(id);
      if (entry?.pending || (entry && !force) || entry?.unsubscribe) return;
      if (!entry) { entry={plan:null,loaded:false,failed:false};entries.set(id,entry); }
      const active=()=>current() && entries.get(id)===entry;
      const receive=message=>{
        if (!active()) return;
        const plan=readHaSavedZoneDisplay(message?.value,id);
        if(!haZoneConfigEqual(entry.plan,plan))entry.revision=(entry.revision??0)+1;
        entry.plan=plan;entry.loaded=true;entry.failed=false;this.update();
      };
      entry.pending=true;
      try {
        if (typeof connection?.subscribeMessage==='function') {
          try {
            const unsubscribe=await connection.subscribeMessage(receive,{type:'frontend/subscribe_system_data',key:haSavedZoneDisplayKey(id)});
            if (active()) entry.unsubscribe=unsubscribe;else unsubscribe?.();
            return;
          } catch { if (!active()) return; }
        }
        if (typeof hass.callWS!=='function') throw new Error('Shared frontend storage is unavailable');
        receive(await hass.callWS({type:'frontend/get_system_data',key:haSavedZoneDisplayKey(id)}));
      } catch { if (active()) entry.failed=true; }
      finally { if (active()) { entry.pending=false;this.update(); } }
    }));
  },
  queueSavedZoneDisplay(values,current) {
    const tasks=this._savedDisplayTasks ??= new Set();
    const storage={key:haSavedZoneDisplayKey,catalogKey:haSavedZoneDisplayCatalogKey,isId:haZoneId,
      configPath:'script',generationKey:id=>'script:'+id,
      isLive:(hass,id)=>haZoneScriptCandidates(hass,this.registry).some(row=>row.id===id)};
    const task=synchronizeHaDisplayRecords(this._hass,values,current,this._savedDeleted,()=>this._hass,storage);
    tasks.add(task);
    task.then(failed=>{if(current()){this._savedDisplayWriteError=failed;this.update();}},
      ()=>{if(current()){this._savedDisplayWriteError=true;this.update();}}).finally(()=>tasks.delete(task));
    return task;
  },
};
