import { haZoneId, readHaZoneAutomation, writeHaZoneAutomation, newHaZoneId, validateHaZonePlan } from './ha-zone-schedules.js';
import { haRoomId, readHaRoomAutomation, writeHaRoomAutomation, newHaRoomId, validateHaRoomPlan } from './ha-room-schedules.js';
import { ROOM_FIELDS, roomKey, escapeHtml } from './shared.js';
import { UiError, uiMessage } from './localize.js';
import { automaticHaScheduleName, haZoneDimensionLabel } from './ha-schedule-names.js';
import { haScheduleDisplay, haScheduleDisplayMethods, haScheduleDisplayGeneration } from './ha-schedule-display.js';
import { getIntegrationAdapter } from './integration.js';

export const haScheduleCardMethods = {
  ...haScheduleDisplayMethods,
  haZoneScheduleSupport() {
    return typeof this._hass?.callApi === 'function' && !!this.supportsZone
      && (this.adapter.id === 'dyson_spot_scrub' || !!this.adapter.zonePlanContext?.(this._hass,this.registry,this.config.entity));
  },
  haZoneScheduleWritable() {
    return this.haZoneScheduleSupport() && this._hass.user?.is_admin === true && this._hass.connected !== false && !this._previewDialog;
  },
  haRoomScheduleSupport() {
    return typeof this._hass?.callApi === 'function' && typeof this.adapter.scheduleRoomOptions==='function'
      && (this.adapter.supportsHaRoomSchedules?.(this._hass,this.registry,this.config.entity)
        ?? (this.adapter.id==='dyson_spot_scrub' && !!this._hass.services?.dyson_spot_scrub?.start_rooms_with_settings));
  },
  haRoomScheduleWritable() {
    return this.haRoomScheduleSupport() && this._hass.user?.is_admin===true && this._hass.connected!==false && !this._previewDialog;
  },
  haScheduleSupport(){return this.haZoneScheduleSupport() || this.haRoomScheduleSupport();},
  haScheduleCandidates(){
    return Object.entries(this._hass?.states??{}).filter(([entity,state])=>entity.startsWith('automation.') && (haZoneId(state.attributes?.id) || haRoomId(state.attributes?.id)))
      .map(([entity,state])=>({entity,id:state.attributes.id,name:typeof state.attributes.friendly_name==='string' && state.attributes.friendly_name.trim()?state.attributes.friendly_name:entity,state:state.state,updated:state.last_updated}));
  },
  roomScheduleSettingsSnapshot() {
    return Object.fromEntries(this.model.rooms.filter(room=>room.roomId).map(room=>[room.roomId,Object.fromEntries(Object.entries(room.settings??{})
      .flatMap(([key,field])=>field.options.includes(field.value)?[[key,field.value]]:[]))]));
  },
  syncHaScheduleNames() {
    const dialog=this.scheduleDialog;
    if(dialog?.source!=='ha' || dialog.zoneKind==='saved' || dialog.mode==='delete')return;
    const zone=dialog.targetKind!=='rooms';
    if(zone && dialog.zoneLabelMode==='auto')dialog.zoneLabel=haZoneDimensionLabel(dialog.zonePlan?.rectangle);
    let rooms;
    if(!zone){
      const options=this.adapter.scheduleRoomOptions?.(this._hass,this.registry,this.config,dialog.schedule)??[];
      rooms=dialog.roomPlan?.roomIds.map(id=>options.find(room=>room.roomId===id)?.name ?? dialog.roomNames?.[id] ?? id)??[];
    }
    if(dialog.nameMode==='auto')dialog.name=automaticHaScheduleName({targetKind:zone?'zone':'rooms',days:dialog.days,time:dialog.time,
      rooms,zoneLabel:dialog.zoneLabel,zoneLabelMode:dialog.zoneLabelMode});
    for(const [selector,value] of [['[data-schedule-name]',dialog.name],['[data-schedule-zone-label]',dialog.zoneLabel]]){
      const input=this.shadowRoot?.querySelector(selector);if(input && input.value!==value)input.value=value??'';
    }
    for(const [field,mode] of [['name',dialog.nameMode],['zone-label',dialog.zoneLabelMode]]){
      const button=this.shadowRoot?.querySelector(`[data-schedule-name-reset="${field}"]`);
      if(button){button.hidden=mode!=='manual';button.disabled=!!this.scheduleSending || !this.scheduleDialogWritable();}
    }
  },
  haScheduleNamingFromDialog() {
    const dialog=this.scheduleDialog;
    return {nameMode:dialog.nameMode??'manual',...(dialog.targetKind==='rooms'?{}:{zoneLabelMode:dialog.zoneLabelMode??'manual',zoneLabel:dialog.zoneLabel??dialog.name})};
  },
  haRoomPlanFromDialog() {
    this.syncHaScheduleNames();
    const dialog=this.scheduleDialog,options=this.adapter.scheduleRoomOptions?.(this._hass,this.registry,this.config,dialog?.schedule);
    if(!options || !dialog?.roomPlan)throw new UiError('Choose a name, weekdays, time and valid rooms with cleaning settings.');
    const roomIds=[...dialog.roomPlan.roomIds],roomSettings={},rooms=[];
    for(const id of roomIds){
      const matches=options.filter(room=>room.roomId===id),room=matches.length===1?matches[0]:null;
      if(!room)throw new UiError('A room in your draft is unavailable or ambiguous. Review or discard the draft.');
      const values={...dialog.schedule.roomSettings?.[id],...dialog.roomPlan.settings[id]};
      const entries=Object.keys(ROOM_FIELDS).filter(key=>this.scheduleSettingVisible(key,values.cleaning_mode)).map(key=>{
        const field=room.settings[key];
        if(!field?.available || !field.options.includes(values[key]))throw new UiError('Choose a name, weekdays, time and valid rooms with cleaning settings.');
        return [key,values[key]];
      });
      roomSettings[id]=Object.fromEntries(entries);rooms.push(room.name);
    }
    return validateHaRoomPlan({vacuum:this.config.entity,mapId:dialog.schedule.mapId,name:dialog.name,days:dialog.days,time:dialog.time,roomIds,roomSettings,rooms,naming:this.haScheduleNamingFromDialog(),
      ...(this.adapter.zonePlanContext?{backend:this.adapter.zonePlanContext(this._hass,this.registry,this.config.entity)}:{})});
  },
  haRoomDialogReady(){try{this.haRoomPlanFromDialog();return true;}catch{return false;}},
  openHaRoomSchedule(id,mode='edit') {
    const schedule=this.scheduleByToken(id);
    if(!this.haRoomScheduleWritable() || schedule?.targetKind!=='rooms' || !this.scheduleCanEdit(schedule)
      || this.busy || this._mapRequest || this.scheduleSending || this.view.active || !this.isConnected)return;
    const context=this.adapter.roomContext(this._hass,this.config.entity,this.registry);
    this.closeScheduleMenu();
    const stored=structuredClone(schedule),roomSettings=this.roomScheduleSettingsSnapshot();
    for(const [id,settings] of Object.entries(stored.roomSettings))roomSettings[id]={...roomSettings[id],...settings};
    this.scheduleDialog={id,source:'ha',targetKind:'rooms',mode,name:schedule.name,nameMode:schedule.nameMode??'manual',days:[...schedule.days],time:schedule.time,
      baseline:schedule.raw,entity:schedule.entity,config:this.config,context,
      schedule:{...stored,roomSettings},
      roomPlan:{roomIds:[...schedule.roomIds],settings:{}},roomNames:Object.fromEntries(schedule.roomIds.map((id,index)=>[id,schedule.rooms[index]])),roomsChanged:false};
    this.render();this.shadowRoot.querySelector(mode==='delete'?'[data-focus="schedule-cancel"]':'[data-focus="schedule-name"]')?.focus({preventScroll:true});
  },
  resetHaZoneSchedules() {
    if(this.scheduleDialog?.source==='ha'){this.scheduleDialog=null;this.scheduleMenu=null;}
    if(['ha','ha_saved'].includes(this.scheduleSending?.request?.source))this.cancelScheduleFeedback();
    this.resetSavedZones?.();
    this.resetHaScheduleDisplay();
    this._haZoneRevision = (this._haZoneRevision ?? 0)+1;
    this._haZoneConfigs = new Map(); this._haZoneSignature = null; this._haZoneRead = null;
    this._haZoneLoaded = false; this._haZoneError = false; this._haZoneFailedIds = new Set(); this._haZoneIssues = []; this._haZonePendingIds = new Set();
    if (this._haZoneConnection!==this._hass?.connection) this._haZoneDeletedIds=new Set();
    else this._haZoneDeletedIds ??= new Set();
    this._haZoneRefreshAgain=false;
  },
  async refreshHaZoneSchedules(force = false) {
    if (!this._hass || !this.config) return;
    const hass = this._hass, config = this.config, connection = hass.connection;
    const access = this.haScheduleAccessKey();
    if (this._haZoneAccess !== access || this._haZoneConnection !== connection) {
      this.resetHaZoneSchedules(); this._haZoneAccess = access; this._haZoneConnection = connection;
    }
    if (!this.haScheduleSupport() || !this.isConnected || this._previewDialog || hass.connected === false) return;
    // The configuration API is admin-only. Do not retain privileged cached
    // configuration after a user/connection change.
    if (hass.user?.is_admin !== true) return this.refreshHaScheduleDisplay(force);
    if (this._haZoneRead) { if (force) this._haZoneRefreshAgain = true; return this._haZoneRead; }
    const candidates = this.haScheduleCandidates();
    for (const row of candidates) this._haZonePendingIds?.delete(row.id);
    const signature = JSON.stringify(candidates);
    if (!force && signature === this._haZoneSignature) return;
    this._haZoneSignature = signature;
    const revision = this._haZoneRevision;
    const current = () => this.isConnected && this.config === config && this._hass.connection === connection
      && this._haZoneRevision === revision && this.haScheduleAccessCurrent() && this._hass.connected !== false
      && this._hass.user?.is_admin === true && !this._previewDialog;
    const ids = [...new Set([...candidates.map(row => row.id),...(this._haZonePendingIds ?? [])])];
    this._haZoneRead = (async () => {
      const configs = new Map();
      const publications = new Map();
      const failedIds = new Set(),issues=[];
      // Bound concurrent API reads, including when many other robots have plans.
      for (let offset=0;offset<ids.length;offset+=4) {
        const results = await Promise.allSettled(ids.slice(offset,offset+4).map(async id => {
          const generation=haScheduleDisplayGeneration(hass,id);
          const raw = await hass.callApi('GET',`config/automation/config/${id}`);
          const plan = readHaZoneAutomation(raw) ?? readHaRoomAutomation(raw);
          return {plan,raw,generation,name:raw?.alias,confirmed:!!raw && typeof raw==='object' && !Array.isArray(raw) && raw.id===id};
        }));
        if (!current()) return;
        results.forEach((result,index) => {
          const id=ids[offset+index];
          if (result.status === 'fulfilled' && result.value.plan?.id===id) {
            const plan=result.value.plan;
            configs.set(id,plan);
            this._haZoneDeletedIds.delete(id);
            const backendAdapter=plan.backend?getIntegrationAdapter({integration:plan.backend.integration}):null;
            const matches=()=>!backendAdapter || backendAdapter.zonePlanMatches?.(this._hass,this.registry,plan);
            const mismatched=()=>!!backendAdapter?.zonePlanContext?.(this._hass,this.registry,plan.vacuum) && !matches();
            if (matches()) {
              publications.set(id,{value:haScheduleDisplay(plan),raw:result.value.raw,generation:result.value.generation,verify:matches});
            } else if (mismatched()) {
              publications.set(id,{value:null,raw:result.value.raw,generation:result.value.generation,verify:mismatched});
            }
          }
          else {
            // A successful config read proves an unsupported change. Transport,
            // permission and 404 failures never invalidate the shared record.
            if (this._haZoneDeletedIds.has(id) && result.status==='rejected' && result.reason?.status_code===404) return;
            if (result.status === 'fulfilled' && result.value.confirmed) publications.set(id,
              {value:null,raw:result.value.raw,generation:result.value.generation});
            failedIds.add(id);
            const candidate=candidates.find(row=>row.id===id);
            const name=result.status==='fulfilled'?result.value.name:undefined;
            issues.push({id,name:typeof name==='string' && name.trim()?name:candidate?.name || candidate?.entity || id,
              reason:result.status==='fulfilled' && result.value.confirmed?'unsupported':'unreadable'});
          }
        });
      }
      if (!current()) return;
      for(const id of this._haZoneDeletedIds)if(candidates.some(row=>row.id===id) && this._haZoneConfigs.has(id))configs.set(id,this._haZoneConfigs.get(id));
      this._haZoneConfigs = configs; this._haZoneLoaded = true; this._haZoneFailedIds = failedIds; this._haZoneIssues = issues; this._haZoneError = failedIds.size > 0;
      this.queueHaScheduleDisplay(publications,current);
    })();
    const read=this._haZoneRead;
    try { await read; }
    finally {
      if (this._haZoneRead===read) {
        this._haZoneRead=null;
        if (!current()) this._haZoneSignature=null;
      }
      if (current()) {
        if (this._haZoneRefreshAgain) { this._haZoneRefreshAgain=false; this._haZoneSignature=null; }
        this.update();
      }
    }
  },
  haScheduleIssuesHtml() {
    if (!this._haZoneError || this._hass?.user?.is_admin!==true || !this.haScheduleAccessCurrent()) return '';
    const issues=this._haZoneIssues ?? [];
    return `<div class="schedule-note schedule-warning ha-schedule-warning" role="status"><p>${this.ht('Some HA schedules need attention in Home Assistant.')}</p>
      <ul class="ha-schedule-issues">${issues.map(issue=>`<li><a href="/config/automation/edit/${encodeURIComponent(issue.id)}" target="_blank" rel="noopener" aria-label="${this.ht('Open {name} in Home Assistant',{name:issue.name})}">${escapeHtml(issue.name)}</a>: ${this.ht(issue.reason==='unsupported'
        ?'This configuration is not supported by the card. Edit it in Home Assistant.'
        :'Could not read this automation. Check its availability and permissions.')}</li>`).join('')}</ul></div>`;
  },
  haZoneScheduleState() {
    const supported = this.haScheduleSupport(), writable = this.haZoneScheduleWritable() || this.haRoomScheduleWritable();
    const mapId = String(this.adapter.mapId?.(this._hass,this.config.entity,this.registry) ?? '');
    const candidates = this.haScheduleCandidates(), rows = [];
    const admin=this._hass?.user?.is_admin===true;
    const accessCurrent=this.haScheduleAccessCurrent();
    if (accessCurrent) {
      const plans=admin ? [...(this._haZoneConfigs?.values() ?? [])] : [...(this._haDisplayEntries?.values() ?? [])].flatMap(entry=>entry.plan?[entry.plan]:[]);
      for (const plan of plans) {
        if (plan.vacuum !== this.config.entity || plan.mapId !== mapId
            || (plan.backend?.integration ?? 'dyson_spot_scrub') !== this.adapter.id
            || (this.adapter.zonePlanMatches && !this.adapter.zonePlanMatches(this._hass,this.registry,plan))) continue;
        const matches = candidates.filter(row => row.id === plan.id);
        const entity = matches.length === 1 ? matches[0] : null;
        if (!entity) continue;
        const canManage=(plan.targetKind==='rooms'?this.haRoomScheduleWritable():this.haZoneScheduleWritable()) && !this._haZoneDeletedIds.has(plan.id);
        const planSupported=plan.targetKind==='rooms'?this.haRoomScheduleSupport():this.haZoneScheduleSupport();
        const canControl=admin ? canManage : planSupported && this._hass.connected!==false && !this._previewDialog
          && this._hass.user?.is_read_only!==true && typeof this._hass.callService==='function';
        rows.push({...plan,name:entity.name,entity:entity.entity,enabled:entity.state === 'on',enabledKnown:['on','off'].includes(entity.state),
          writable:canControl && ['on','off'].includes(entity.state),editable:canManage,
          deleteSupported:canManage,roomSelectionKnown:true});
      }
    }
    const entries=this._haDisplayEntries;
    const loaded=accessCurrent && (!admin || this._haZoneLoaded);
    const identitiesKnown=candidates.length===new Set(candidates.map(row=>row.id)).size && candidates.every(row=>['on','off'].includes(row.state));
    const complete=loaded && identitiesKnown && (admin ? !this._haZoneError
      : candidates.every(row=>{const entry=entries?.get(row.id);return entry?.loaded && !entry.failed && !!entry.plan;}));
    return {supported,writable,available:supported && loaded && this._hass.connected !== false,
      complete, schedules:rows,entities:candidates.map(row=>row.id),failedIds:[...(this._haZoneFailedIds ?? [])]};
  },
  scheduleByToken(token) {
    return this.scheduleDialog?.zoneKind==='saved' ? this.savedZoneById(token)
      : this.getScheduleState().schedules.find(row => String(row.id) === String(token));
  },
  scheduleCanWrite(schedule) { return !!schedule && (schedule.source === 'ha' ? !!schedule.writable : !!this.nativeScheduleState().writable); },
  scheduleCanEdit(schedule) { return !!schedule && (schedule.source === 'ha' ? !!schedule.editable : !!this.nativeScheduleState().writable); },
  scheduleCanDelete(schedule) { return !!schedule && (schedule.source === 'ha' ? !!schedule.deleteSupported : !!this.nativeScheduleState().deleteSupported && !!this.nativeScheduleState().writable); },
  scheduleDialogWritable() {
    return this.scheduleDialog?.source === 'ha' ? this.scheduleDialog.targetKind==='rooms'?this.haRoomScheduleWritable():this.haZoneScheduleWritable()
      : !!this.nativeScheduleState().writable && (!this.scheduleDialog?.requiresNativeRoomSelection || !!this.nativeScheduleState().roomSelectionKnown);
  },
  openHaZoneSchedule(id, zonePlan, mode = 'edit', zoneKind = 'schedule') {
    if (!this.haZoneScheduleWritable() || this.busy || this._mapRequest || this.scheduleSending || this.view.active || !this.isConnected) return;
    const schedule = id ? zoneKind==='saved' ? this.savedZoneById(id) : this.scheduleByToken(id) : null;
    if (id && (!schedule || schedule.source !== 'ha' || !this.scheduleCanEdit(schedule))) return;
    const plan = schedule ?? zonePlan;
    if (!plan || plan.mapId !== String(this.adapter.mapId(this._hass,this.config.entity,this.registry))) return;
    const context = this.adapter.roomContext(this._hass,this.config.entity,this.registry);
    this.closeScheduleMenu();
    this.scheduleDialog = {id,...(id?{}:{haCreateId:newHaZoneId()}),source:'ha',targetKind:'zone',zoneKind,mode,name:schedule?.name ?? '',days:[...(schedule?.days ?? [])],
      nameMode:schedule?.nameMode??(id?'manual':'auto'),zoneLabel:schedule?.zoneLabel??schedule?.name??haZoneDimensionLabel(plan.rectangle),
      zoneLabelMode:schedule?.zoneLabelMode??(id?'manual':'auto'),
      time:schedule?.time ?? '',zonePlan:structuredClone({mapId:plan.mapId,rectangle:plan.rectangle,settings:plan.settings,...(plan.backend?{backend:plan.backend}:{})}),
      zoneReady:false,baseline:schedule?.raw,entity:schedule?.entity,config:this.config,context};
    this.render();
    this.shadowRoot.querySelector(mode === 'delete' ? '[data-focus="schedule-cancel"]' : '[data-focus="schedule-name"]')?.focus({preventScroll:true});
  },
  updateScheduleZoneEditor() {
    const editor = this.shadowRoot.querySelector('[data-schedule-zone]'), dialog = this.scheduleDialog;
    if (!editor || dialog?.source !== 'ha') return;
    editor.inert=!!this.scheduleSending;
    const camera=this.zoneCamera;
    editor.setOptions({hass:this._hass,vacuum:this.config.entity,adapter:this.adapter,camera,registry:this.registry,devices:this.devices,
      trusted:this.adapter.trustedCamera(this.registry,this.config.entity,camera),
      dimensionUnit:this.config.zone_dimension_unit,supported:this.supportsZone,capabilities:this.adapter.zoneDeviceOptions(this.model.rooms),
      theme:this.config.theme,rotation:this.mapRotation,language:this.language,preview:!!this._previewDialog,
      editorOnly:true,editorPlan:dialog.zonePlan});
    dialog.zoneReady=editor.exportReady();
  },
  async submitHaZoneSchedule(id, enabled) {
    if (enabled !== undefined && this._hass?.user?.is_admin !== true) return this.submitSharedHaScheduleToggle(id,enabled);
    const dialog = enabled === undefined ? this.scheduleDialog : null;
    const schedule = this.scheduleByToken(dialog?.id ?? id);
    const rooms=(dialog?.targetKind ?? schedule?.targetKind)==='rooms';
    const writable=()=>rooms?this.haRoomScheduleWritable():this.haZoneScheduleWritable();
    if (!writable() || this.scheduleSending || this.busy || this._mapRequest || !this.isConnected || this.view.active) return;
    if (dialog && (dialog.source !== 'ha' || dialog.config !== this.config || dialog.context !== this.getScheduleState().context)) return;
    const kind = !dialog ? 'toggle' : dialog.mode === 'delete' ? 'delete' : dialog.id ? 'edit' : 'create';
    if (kind !== 'create' && (!schedule || schedule.source !== 'ha'
        || !(kind==='toggle' ? this.scheduleCanWrite(schedule) : kind==='delete' ? this.scheduleCanDelete(schedule) : this.scheduleCanEdit(schedule)))) return;
    let plan;
    try {
      if (kind === 'create' || kind === 'edit') {
        if(dialog.timePicker)return;
        if(rooms)plan=this.haRoomPlanFromDialog();
        else{
          this.updateScheduleZoneEditor();if(!dialog.zoneReady)return;
          this.syncHaScheduleNames();
          plan = validateHaZonePlan({...dialog.zonePlan,vacuum:this.config.entity,name:dialog.name,days:dialog.days,time:dialog.time,naming:this.haScheduleNamingFromDialog()});
        }
      } else plan = {enabled};
    } catch (error) { dialog.error=error; this.updateScheduleDialog(); return; }
    // Keep creation identity separate from dialog.id, which denotes an edit.
    // The fallback also gives programmatically opened drafts a stable identity.
    if(kind==='create')dialog.haCreateId ??= rooms?newHaRoomId():newHaZoneId();
    const config=this.config,detach=this._detachRevision,context=this.getScheduleState().context;
    const request={source:'ha',kind,id:dialog?.id ?? id ?? dialog?.haCreateId,context,...(kind==='create'?{enabled:true}:{}),
      ...(kind === 'toggle' ? {enabled} : kind === 'delete' ? {} : {name:plan.name,naming:plan.naming,days:plan.days,time:plan.time,
        ...(rooms?{roomIds:plan.roomIds,roomSettings:plan.roomSettings,mapId:plan.mapId,backend:plan.backend}:{zone:plan})})};
    const operation={request,config,detach,progress:dialog ? uiMessage(kind === 'delete' ? 'Deleting schedule …' : 'Saving schedule …') : null};
    const ownsOperation=()=>this.scheduleSending===operation && this.isConnected && this.config===config
      && this._detachRevision===detach && !operation.cancelled && this.getScheduleState().context===context;
    const current=()=>ownsOperation() && writable()
      && (!plan?.backend || this.adapter.zonePlanMatches(this._hass,this.registry,plan));
    this.clearScheduleNotice();this._scheduleUnconfirmed=null;this.scheduleSending=operation;
    this.message=operation.progress ?? '';this.error=false;this._dismissedNotice='';if(dialog)dialog.error='';this.render();
    try {
      const outcome=await (rooms?writeHaRoomAutomation:writeHaZoneAutomation)(this._hass,{kind,id:request.id,plan,baseline:dialog?.baseline ?? schedule?.raw,entity:schedule?.entity},current);
      if (!current()) return;
      // Retire reads started before this confirmed mutation. Their results and
      // queued publications must not supersede the following fresh readback.
      if (kind!=='toggle') {
        haScheduleDisplayGeneration(this._hass,request.id,true);
        this._haZoneRevision=(this._haZoneRevision ?? 0)+1;this._haZoneRead=null;this._haZoneSignature=null;
      }
      // Rediscovery preserves HA's enabled state instead of enabling again.
      if(kind==='create' && outcome.rediscovered)delete request.enabled;
      if (kind === 'delete') {
        this._haZonePendingIds.delete(request.id);
        this._haZoneDeletedIds.add(request.id);
      } else if (kind !== 'toggle') this._haZonePendingIds.add(request.id);
      await this.refreshHaZoneSchedules(true);
      if (!current()) return;
      this.scheduleDialog=null;this.render();
      const result=await this.waitForScheduleConfirmation(operation);
      if (!current() || result==='cancelled') return;
      if(result==='confirmed')this.showScheduleSuccess(kind);
      else {
        const notice=uiMessage('The change has not been confirmed by Home Assistant. Check the automation before trying again.');
        this._scheduleUnconfirmed={request,config,detach,notice};this.message=notice;this.error=true;
      }
    } catch(error) {
      if(!ownsOperation() || (this.scheduleDialog && this.scheduleDialog!==dialog))return;
      const detail=error instanceof Error ? error : new Error(error?.body?.message ?? error?.message ?? error?.error ?? 'Home Assistant rejected the request.');
      const message=uiMessage('HA schedule request failed. Check the automation before trying again. {error}',{error:detail});
      if(dialog && this.scheduleDialog===dialog)dialog.error=message;
      if(this.message===(operation.progress??'')){this.message=message;this.error=true;}
    } finally {
      if(this.scheduleSending===operation){this.scheduleSending=null;if(this.isConnected && this.config===config)this.render();}
    }
  },
};
