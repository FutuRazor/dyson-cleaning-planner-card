import { haZoneId, haZoneConfigEqual, withHaZoneWrite, validateHaZoneBackend } from './ha-zone-schedules.js';
import { haRoomId } from './ha-room-schedules.js';
import { UiError, uiMessage } from './localize.js';

const displayDays = ['mon','tue','wed','thu','fri','sat','sun'];
const displayModes = ['Vacuum','Mop','Vacuum and Mop','Vacuum then Mop'];
const displayCleanTypes = ['vacuum','mop','vacuumAndMop','vacuumThenMop'];
const sharedScheduleWrites = new WeakMap();
const sharedScheduleUnconfirmed = 'The change has not been confirmed by Home Assistant. Check the automation before trying again.';
export const haScheduleDisplayKey = id => `dyson_cleaning_planner.schedule.v1.${id}`;
const displayText = value => typeof value === 'string' && value.trim().length > 0;
const displayFields = (value, fields) => value && typeof value === 'object' && !Array.isArray(value)
  && Object.keys(value).every(key => fields.includes(key));

// This codec deliberately accepts no automation configuration, executable data,
// rectangle or full settings. Use it at both sides of the shared store boundary.
export function readHaScheduleDisplay(value, id) {
  try {
    if (!displayFields(value,['version','id','targetKind','adapter','vacuum','mapId','time','days','backend',
      'roomIds','rooms','roomSettings','zoneLabel','settings']) || value.version !== 1 || value.id !== id
      || !(value.targetKind === 'rooms' ? haRoomId(id) : value.targetKind === 'zone' && haZoneId(id))
      || !['dyson_spot_scrub','hass_dyson'].includes(value.adapter)
      || typeof value.vacuum !== 'string' || !/^vacuum\.[a-z0-9_]+$/.test(value.vacuum)
      || typeof value.mapId !== 'string' || !/^[1-9]\d*$/.test(value.mapId)
      || typeof value.time !== 'string' || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value.time)
      || !Array.isArray(value.days) || !value.days.length || new Set(value.days).size !== value.days.length
      || value.days.some(day => !displayDays.includes(day))) return null;
    const backend = validateHaZoneBackend(value.backend);
    if ((value.adapter === 'hass_dyson') !== !!backend
      || (backend && (!displayFields(value.backend,['integration','deviceId','mapEntity','dockEntity'])))) return null;
    const plan = {id,source:'ha',targetKind:value.targetKind,vacuum:value.vacuum,mapId:value.mapId,
      time:value.time,days:displayDays.filter(day => value.days.includes(day)),repeat:true,
      ...(backend ? {backend} : {})};
    if (value.targetKind === 'rooms') {
      if (value.zoneLabel !== undefined || value.settings !== undefined || !Array.isArray(value.roomIds)
        || !value.roomIds.length || new Set(value.roomIds).size !== value.roomIds.length
        || value.roomIds.some(room => typeof room !== 'string' || !/^\d+$/.test(room))
        || !Array.isArray(value.rooms) || value.rooms.length !== value.roomIds.length || !value.rooms.every(displayText)
        || !displayFields(value.roomSettings,value.roomIds)
        || value.roomIds.some(room => !displayFields(value.roomSettings[room],['cleaning_mode'])
          || !displayModes.includes(value.roomSettings[room].cleaning_mode))) return null;
      return {...plan,roomIds:[...value.roomIds],rooms:[...value.rooms],roomSettings:Object.fromEntries(value.roomIds
        .map(room => [room,{cleaning_mode:value.roomSettings[room].cleaning_mode}]))};
    }
    if (value.roomIds !== undefined || value.rooms !== undefined || value.roomSettings !== undefined
      || !displayText(value.zoneLabel) || !displayFields(value.settings,['clean_type'])
      || !displayCleanTypes.includes(value.settings.clean_type)) return null;
    return {...plan,zoneLabel:value.zoneLabel,settings:{clean_type:value.settings.clean_type},rooms:[]};
  } catch { return null; }
}

// Input must come from the strict, full automation parser, never from a draft.
export function haScheduleDisplay(plan) {
  const value = {version:1,id:plan.id,targetKind:plan.targetKind,adapter:plan.backend?.integration ?? 'dyson_spot_scrub',
    vacuum:plan.vacuum,mapId:plan.mapId,time:plan.time,days:[...plan.days],
    ...(plan.backend ? {backend:{integration:plan.backend.integration,deviceId:plan.backend.deviceId,
      mapEntity:plan.backend.mapEntity,dockEntity:plan.backend.dockEntity}} : {}),
    ...(plan.targetKind === 'rooms' ? {roomIds:[...plan.roomIds],rooms:[...plan.rooms],
      roomSettings:Object.fromEntries(plan.roomIds.map(id => [id,{cleaning_mode:plan.roomSettings[id].cleaning_mode}]))}
      : {zoneLabel:plan.zoneLabel ?? plan.name,settings:{clean_type:plan.settings.clean_type}})};
  if (!readHaScheduleDisplay(value,plan.id)) throw new Error('Invalid shared HA schedule details');
  return value;
}

// Serialize publications from cards sharing this connection. Compare with the
// actual shared value, including after reload and failed/lost write responses.
export async function publishHaScheduleDisplay(hass, id, value, current) {
  if (!haZoneId(id) && !haRoomId(id)) return;
  const owner = hass.connection ?? hass;
  const writes = sharedScheduleWrites.get(owner) ?? new Map();
  sharedScheduleWrites.set(owner,writes);
  const previous = writes.get(id) ?? Promise.resolve();
  const task = previous.catch(() => {}).then(async () => {
    if (!current() || hass.user?.is_admin !== true) return false;
    if (typeof hass.callWS !== 'function') throw new Error('Shared frontend storage is unavailable');
    const key = haScheduleDisplayKey(id);
    const stored = await hass.callWS({type:'frontend/get_system_data',key});
    if (!current() || hass.user?.is_admin !== true) return false;
    if (!haZoneConfigEqual(stored?.value ?? null,value)) await hass.callWS({type:'frontend/set_system_data',key,value});
    return true;
  });
  writes.set(id,task);
  try { return await task; }
  finally { if (writes.get(id) === task) writes.delete(id); }
}

export const haScheduleDisplayMethods = {
  haScheduleAccessKey() {
    const hass=this._hass,user=hass?.user;
    return JSON.stringify([user?.id,user?.is_admin,user?.is_owner,user?.is_read_only,user?.group_ids,
      hass?.connected !== false,!!this._previewDialog,this.adapter.id,this.config.entity,
      this.adapter.roomContext(hass,this.config.entity,this.registry),
      String(this.adapter.mapId?.(hass,this.config.entity,this.registry) ?? '')]);
  },
  haScheduleAccessCurrent() {
    return !!this._haZoneAccess && this._haZoneAccess === this.haScheduleAccessKey() && this._haZoneConnection === this._hass?.connection;
  },
  resetHaScheduleDisplay() {
    for (const entry of this._haDisplayEntries?.values() ?? []) entry.unsubscribe?.();
    this._haDisplayEntries = new Map();
    this._haDisplayWriteError = false;
  },
  async refreshHaScheduleDisplay(force=false) {
    const hass=this._hass,config=this.config,access=this._haZoneAccess,connection=hass.connection;
    const revision=this._haZoneRevision;
    const current=()=>this.isConnected && this.config===config && this._haZoneRevision===revision
      && this.haScheduleAccessCurrent() && this._haZoneAccess===access && this._hass.connected!==false && !this._previewDialog;
    const entries=this._haDisplayEntries ??= new Map();
    const ids=new Set(this.haScheduleCandidates().map(row=>row.id));
    for (const [id,entry] of entries) if (!ids.has(id)) { entries.delete(id);entry.unsubscribe?.(); }
    await Promise.all([...ids].map(async id => {
      let entry=entries.get(id);
      if (entry?.pending || (entry && !force) || entry?.unsubscribe) return;
      if (!entry) { entry={plan:null,loaded:false,failed:false};entries.set(id,entry); }
      const active=()=>current() && entries.get(id)===entry;
      const receive=message=>{
        if (!active()) return;
        entry.plan=readHaScheduleDisplay(message?.value,id);entry.loaded=true;entry.failed=false;
        this.update();
      };
      entry.pending=true;
      try {
        if (typeof connection?.subscribeMessage === 'function') {
          try {
            const unsubscribe=await connection.subscribeMessage(receive,{type:'frontend/subscribe_system_data',key:haScheduleDisplayKey(id)});
            if (active()) entry.unsubscribe=unsubscribe; else unsubscribe?.();
            return;
          } catch { if (!active()) return; /* Older HA: fall back to keyed reads. */ }
        }
        if (typeof hass.callWS !== 'function') throw new Error('Shared frontend storage is unavailable');
        receive(await hass.callWS({type:'frontend/get_system_data',key:haScheduleDisplayKey(id)}));
      } catch { if (active()) entry.failed=true; }
      finally { if (active()) { entry.pending=false;this.update(); } }
    }));
  },
  async synchronizeHaScheduleDisplay(values, current) {
    let failed=false;
    for (const [id,value] of values) {
      if (!current()) return;
      try { await publishHaScheduleDisplay(this._hass,id,value,current); }
      catch { failed=true; }
    }
    if (current()) this._haDisplayWriteError=failed;
  },
  async submitSharedHaScheduleToggle(id, enabled) {
    if (typeof enabled !== 'boolean' || this._hass?.user?.is_admin === true || this._previewDialog
      || this.scheduleSending || this.busy || this._mapRequest || !this.isConnected || this.view.active
      || this._hass?.connected === false || !this.haScheduleAccessCurrent()) return;
    const schedule=this.scheduleByToken(id);
    if (!schedule?.writable || schedule.source!=='ha') return;
    const hass=this._hass,config=this.config,access=this.haScheduleAccessKey(),connection=hass.connection;
    const context=this.getScheduleState().context,detach=this._detachRevision;
    const request={source:'ha',kind:'toggle',id,enabled,context,access,entity:schedule.entity,
      targetKind:schedule.targetKind,mapId:schedule.mapId};
    const operation={request,config,detach,progress:null};
    const current=()=>this.scheduleSending===operation && !operation.cancelled && this.isConnected
      && this.config===config && this._detachRevision===detach && this._hass.connection===connection
      && this.haScheduleAccessKey()===access && this.haScheduleAccessCurrent()
      && this._hass.connected!==false && !this._previewDialog && !this.busy && !this._mapRequest && !this.view.active;
    this.clearScheduleNotice();this._scheduleUnconfirmed=null;this.scheduleSending=operation;
    this.message='';this.error=false;this._dismissedNotice='';this.render();
    try {
      await withHaZoneWrite(hass,id,async()=>{
        const fresh=this.scheduleByToken(id),state=this._hass.states?.[fresh?.entity];
        if (!current() || !fresh?.writable || fresh.entity!==request.entity || fresh.targetKind!==request.targetKind
          || fresh.mapId!==request.mapId || state?.attributes?.id!==id || !['on','off'].includes(state.state)) {
          throw new UiError('This schedule is no longer available. Refresh the schedule list.');
        }
        let timer;
        try {
          await Promise.race([
            this._hass.callService('automation',enabled?'turn_on':'turn_off',
              {entity_id:fresh.entity,...(!enabled?{stop_actions:true}:{})}),
            new Promise((resolve,reject)=>{timer=setTimeout(()=>reject(new UiError(sharedScheduleUnconfirmed)),10000);}),
          ]);
        } finally { clearTimeout(timer); }
      });
      if (!current()) return;
      const result=await this.waitForScheduleConfirmation(operation);
      if (!current() || result==='cancelled') return;
      if (result==='confirmed') this.showScheduleSuccess('toggle');
      else {
        const notice=uiMessage(sharedScheduleUnconfirmed);
        this._scheduleUnconfirmed={request,config,detach,notice};this.message=notice;this.error=true;
      }
    } catch (error) {
      if (!current()) return;
      if (error instanceof UiError && error.key===sharedScheduleUnconfirmed) {
        const notice=uiMessage(sharedScheduleUnconfirmed);
        this._scheduleUnconfirmed={request,config,detach,notice};this.message=notice;
      } else this.message=uiMessage('Could not switch the HA schedule. Check your control permissions and connection. {error}',
          {error:new Error(error?.message ?? error?.error ?? 'Home Assistant rejected the request.')});
      this.error=true;
    } finally {
      if (this.scheduleSending===operation) { this.scheduleSending=null;if (this.isConnected && this.config===config) this.render(); }
    }
  },
};
