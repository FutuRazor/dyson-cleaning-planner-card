import { escapeHtml } from './shared.js';
import { UiError, uiMessage } from './localize.js';
import { newHaZoneId, validateHaZonePlan } from './ha-zone-schedules.js';
import { haZoneScriptCandidates, readHaZoneScript, writeHaZoneScript, startSharedHaZoneScript, haSavedZoneReady, savedZoneRequestConfirmed } from './ha-zone-scripts.js';
import { haSavedZoneDisplay, savedZoneDisplayMethods } from './saved-zone-display.js';
import { haScheduleDisplayGeneration } from './ha-schedule-display.js';
import { getIntegrationAdapter } from './integration.js';

export const savedZoneStyles = `
.saved-zones-overlay{position:absolute;inset:0;z-index:18;padding:12px;background:#0007;overflow:auto;overscroll-behavior:contain;border-radius:inherit}
.saved-zone-panel{max-width:none}.saved-zone-list{display:flex;flex-direction:column;gap:10px;margin-top:12px}
.saved-zone-row{display:flex;align-items:center;gap:6px;min-width:0;border:1px solid var(--dp-line);border-radius:12px;background:var(--dp-modern-surface,var(--dp-bg));padding:6px;position:relative}
.saved-zone-start,.saved-zone-more{display:flex;align-items:center;justify-content:center;flex:0 0 40px;min-height:44px;padding:6px}
.saved-zone-load{flex:1;min-width:0;min-height:44px;text-align:left;background:transparent;border:0;padding:5px}
.saved-zone-load .schedule-room-selection{margin:0}.saved-zone-menu{position:absolute;inset-inline-end:6px;top:calc(100% - 4px);z-index:2;min-width:170px;padding:5px;background:var(--dp-bg);border:1px solid var(--dp-line);border-radius:10px;box-shadow:0 5px 16px #0004}
.saved-zone-menu button{display:flex;align-items:center;gap:8px;width:100%;min-height:44px;border:0;background:transparent;text-align:left;padding:8px}
.zone-kind-picker{display:flex;gap:4px;padding:4px;margin:12px 0;border:1px solid var(--dp-line);border-radius:12px;background:var(--dp-bg)}
.zone-kind-picker button{flex:1;min-width:0;font:inherit;font-size:13px;border:0;padding:8px 5px;background:transparent}
.zone-kind-picker button[aria-pressed=true]{background:var(--dp-accent);color:var(--text-primary-color,#fff)}
`;

export const savedZoneCardMethods = {
  ...savedZoneDisplayMethods,
  resetSavedZones() {
    this.resetSavedZoneDisplay();
    this._savedRevision=(this._savedRevision??0)+1;this._savedConfigs=new Map();
    this._savedSignature=null;this._savedRead=null;this._savedLoaded=false;this._savedReadError=false;this._savedFailedIds=new Set();
    this._savedPending=new Set();
    if(this._savedConnection!==this._hass?.connection)this._savedDeleted=new Set();else this._savedDeleted ??= new Set();
    this._savedReadAgain=false;
    this.savedZonesOpen=false;this.savedZoneMenu=null;this.savedZoneError='';this.savedZoneLoading=null;this.savedZoneStarting=null;
  },
  async refreshSavedZones(force=false) {
    if(!this._hass || !this.config)return;
    const hass=this._hass,config=this.config,connection=hass.connection;
    const access=this.haScheduleAccessKey();
    if(this._savedAccess!==access || this._savedConnection!==connection){this.resetSavedZones();this._savedAccess=access;this._savedConnection=connection;}
    if(!this.haZoneScheduleSupport() || !this.isConnected || this._previewDialog || hass.connected===false)return;
    if(hass.user?.is_admin!==true)return this.refreshSavedZoneDisplay(force);
    if(this._savedRead){if(force)this._savedReadAgain=true;return this._savedRead;}
    const candidates=haZoneScriptCandidates(hass,this.registry);
    const signature=JSON.stringify(candidates);
    if(!force && signature===this._savedSignature)return;
    this._savedSignature=signature;
    for(const row of candidates)this._savedPending.delete(row.id);
    const ids=[...new Set([...candidates.map(row=>row.id),...this._savedPending])];
    const revision=this._savedRevision;
    const current=()=>this.isConnected && this.config===config && this._hass.connection===connection
      && this._savedRevision===revision && this.savedZoneAccessCurrent() && this._hass.user?.is_admin===true
      && this._hass.connected!==false && !this._previewDialog;
    this._savedRead=(async()=>{
      const configs=new Map(),failedIds=new Set(),publications=new Map();
      for(let offset=0;offset<ids.length;offset+=4){
        const results=await Promise.allSettled(ids.slice(offset,offset+4).map(async id=>{
          const generation=haScheduleDisplayGeneration(hass,'script:'+id);
          const raw=await hass.callApi('GET',`config/script/config/${id}`),zone=readHaZoneScript(id,raw);
          return {zone,raw,generation,confirmed:!!raw && typeof raw==='object' && !Array.isArray(raw) && Object.hasOwn(raw,'sequence')};
        }));
        if(!current())return;
        results.forEach((result,index)=>{
          const id=ids[offset+index];
          if(result.status==='fulfilled' && result.value.zone){
            const {zone,raw,generation}=result.value;
            configs.set(id,zone);this._savedDeleted.delete(id);
            const backendAdapter=zone.backend?getIntegrationAdapter({integration:zone.backend.integration}):null;
            const matches=()=>!backendAdapter || backendAdapter.zonePlanMatches?.(this._hass,this.registry,zone);
            const mismatched=()=>!!backendAdapter?.zonePlanContext?.(this._hass,this.registry,zone.vacuum) && !matches();
            if(matches())publications.set(id,{value:haSavedZoneDisplay(zone),raw,generation,verify:matches});
            else if(mismatched())publications.set(id,{value:null,raw,generation,verify:mismatched});
          }else{
            if(this._savedDeleted.has(id) && result.status==='rejected' && result.reason?.status_code===404)return;
            failedIds.add(id);
            if(result.status==='fulfilled' && result.value.confirmed)publications.set(id,
              {value:null,raw:result.value.raw,generation:result.value.generation});
          }
        });
      }
      if(!current())return;
      // Keep a pending deletion visible until HA also removes the script entity.
      for(const id of this._savedDeleted)if(candidates.some(row=>row.id===id) && this._savedConfigs.has(id))configs.set(id,this._savedConfigs.get(id));
      this._savedConfigs=configs;this._savedLoaded=true;this._savedFailedIds=failedIds;this._savedReadError=failedIds.size>0;
      this.queueSavedZoneDisplay(publications,current);
    })();
    const read=this._savedRead;
    try{await read;}finally{
      if(this._savedRead===read){this._savedRead=null;if(!current())this._savedSignature=null;}
      if(current()){
        if(this._savedReadAgain){this._savedReadAgain=false;this._savedSignature=null;}
        this.update();
      }
    }
  },
  savedZoneState() {
    const candidates=haZoneScriptCandidates(this._hass,this.registry),mapId=String(this.adapter.mapId?.(this._hass,this.config.entity,this.registry)??'');
    const admin=this._hass?.user?.is_admin===true,visible=this.savedZoneAccessCurrent();
    const zones=[];
    const plans=admin?[...(this._savedConfigs?.values()??[])]:[...(this._savedDisplayEntries?.values()??[])].flatMap(entry=>entry.plan?[entry.plan]:[]);
    if(visible)for(const plan of plans){
      if(plan.vacuum!==this.config.entity || plan.mapId!==mapId
          || (plan.backend?.integration ?? 'dyson_spot_scrub')!==this.adapter.id
          || (this.adapter.zonePlanMatches && !this.adapter.zonePlanMatches(this._hass,this.registry,plan)))continue;
      const matches=candidates.filter(row=>row.id===plan.id),entity=matches.length===1 ? matches[0] : null;
      if(!entity)continue;
      const deleting=!!this._savedDeleted?.has(plan.id);
      const name=this._hass.states[entity.entity]?.attributes?.friendly_name;
      const canControl=admin?this.haZoneScheduleWritable():plan.startVersion===1 && this.savedZonesReadable() && this._hass.user?.is_read_only!==true;
      zones.push({...plan,name:typeof name==='string' && name.trim()?name:entity.entity,entity:entity.entity,deleting,readable:true,
        editable:this.haZoneScheduleWritable() && !!entity && !deleting,
        writable:this.haZoneScheduleWritable() && !!entity && !deleting,
        deleteSupported:this.haZoneScheduleWritable() && !deleting,
        canStart:canControl && entity.state==='off' && !deleting && haSavedZoneReady(this._hass,plan,this.registry)});
    }
    const loaded=visible && (admin?this._savedLoaded:candidates.every(row=>{const entry=this._savedDisplayEntries?.get(row.id);return entry?.loaded||entry?.failed;}));
    const complete=loaded && (admin?!this._savedReadError:candidates.every(row=>{const entry=this._savedDisplayEntries?.get(row.id);return entry?.loaded && !entry.failed && !!entry.plan;}));
    return {available:loaded && this._hass.connected!==false,complete,
      context:this.adapter.roomContext(this._hass,this.config.entity,this.registry),zones,entities:candidates.map(row=>row.id),failedIds:[...(this._savedFailedIds??[])]};
  },
  savedZoneById(id){return this.savedZoneState().zones.find(zone=>zone.id===id);},
  openSavedZones() {
    if(!this.savedZonesReadable() || !this.isConnected || this.busy || !this.zoneView || this.scheduleDialog || this.scheduleSending || this.view.active || this._mapRequest)return;
    this.savedZonesOpen=true;this.savedZoneMenu=null;this.savedZoneError='';
    this._savedListContext=this.savedZoneState().context;this.refreshSavedZones(true);this.render();
    this.shadowRoot.querySelector('[data-saved-zone-close]')?.focus({preventScroll:true});
  },
  closeSavedZones() {
    if(this.savedZoneLoading || this.savedZoneStarting)return;
    this.savedZonesOpen=false;this.savedZoneMenu=null;this.render();
    this.shadowRoot.querySelector('#planning-panel-zones')?.shadowRoot.querySelector('[data-do="saved-zones"]')?.focus({preventScroll:true});
  },
  reconcileSavedZones() {
    if(this.savedZonesOpen && this._savedListContext!==this.savedZoneState().context){this.savedZonesOpen=false;this.savedZoneMenu=null;this.savedZoneError='';}
  },
  savedZonesOverlayHtml() {
    if(!this.savedZonesOpen)return '';
    const state=this.savedZoneState(),busy=!!this.savedZoneLoading || !!this.savedZoneStarting || !!this.scheduleSending;
    return `<div class="saved-zones-overlay"><section class="schedule-dialog saved-zone-panel" role="dialog" aria-modal="true" aria-labelledby="saved-zones-title" tabindex="-1">
      <header><h3 id="saved-zones-title">${this.ht('Saved zones')}</h3><button data-saved-zone-close data-focus="saved-zones-close" aria-label="${this.ht('Close')}" ${busy?'disabled':''}><ha-icon icon="mdi:close"></ha-icon></button></header>
      <p class="schedule-note">${this.ht(this._hass.user?.is_admin===true?'Select a name to load its zone. Use the play button to start it directly.':'Use the play button to start a saved zone.')}</p>
      ${!state.available?`<p class="schedule-note">${this.ht('Loading saved zones …')}</p>`:''}
      ${this._savedReadError?`<p class="schedule-note error">${this.ht('Some saved zones could not be read. Check the scripts and permissions in Home Assistant.')}</p>`:''}
      ${this._hass.user?.is_admin!==true && state.available && !state.complete?`<p class="schedule-note">${this.ht('Some saved-zone details are unavailable. An administrator must open this card once to publish existing saved zones.')}</p>`:''}
      ${state.zones.some(zone=>zone.startVersion===0)?`<p class="schedule-note">${this.ht('An administrator must save older templates once in this card to enable their play buttons for non-admin accounts.')}</p>`:''}
      ${this._savedDisplayWriteError?`<p class="schedule-note error">${this.ht('Could not synchronize shared saved-zone details. Scripts remain saved; synchronization will be retried.')}</p>`:''}
      ${state.available && !state.zones.length?`<p class="schedule-note">${this.ht('No saved zones for this map.')}</p>`:''}
      <div class="saved-zone-list">${state.zones.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(zone=>`<div class="saved-zone-row" data-saved-zone-id="${zone.id}">
        <button class="saved-zone-start" data-saved-zone-start="${zone.id}" data-focus="saved-start-${zone.id}" aria-label="${this.ht('Start {name}',{name:zone.name})}" ${busy||!zone.canStart?'disabled':''}><ha-icon icon="${this.savedZoneStarting===zone.id?'mdi:loading':'mdi:play'}"></ha-icon></button>
        ${this._hass.user?.is_admin===true?`<button class="saved-zone-load" data-saved-zone-load="${zone.id}" data-focus="saved-load-${zone.id}" aria-label="${this.ht('Load {name}',{name:zone.name})}" ${busy||!zone.editable?'disabled':''}>${this.scheduleRoomChipsHtml(zone,{})}</button>
        <button class="saved-zone-more" data-saved-zone-menu="${zone.id}" data-focus="saved-menu-${zone.id}" aria-haspopup="menu" aria-label="${this.ht('Settings for {name}',{name:zone.name})}" aria-expanded="${this.savedZoneMenu===zone.id}" ${busy||!zone.editable?'disabled':''}><ha-icon icon="mdi:dots-vertical"></ha-icon></button>`:`<div class="saved-zone-load">${this.scheduleRoomChipsHtml(zone,{})}</div>`}
        ${zone.editable && this.savedZoneMenu===zone.id?`<div class="saved-zone-menu" role="menu"><button role="menuitem" data-saved-zone-edit="${zone.id}" data-focus="saved-edit-${zone.id}"><ha-icon icon="mdi:pencil-outline"></ha-icon>${this.ht('Edit saved zone')}</button><button role="menuitem" class="schedule-delete" data-saved-zone-delete="${zone.id}" data-focus="saved-delete-${zone.id}"><ha-icon icon="mdi:trash-can-outline"></ha-icon>${this.ht('Delete saved zone')}</button></div>`:''}</div>`).join('')}</div>
      <p class="schedule-note error" role="status">${this.ht(this.savedZoneError)}</p>
    </section></div>`;
  },
  savedZonesClick(event) {
    if(!this.savedZonesOpen)return false;
    if(event.target.classList?.contains('saved-zones-overlay')){this.closeSavedZones();return true;}
    const el=event.target.closest('button');if(!el || el.disabled)return false;
    const d=el.dataset;
    if('savedZoneClose' in d){this.closeSavedZones();return true;}
    if(d.savedZoneMenu){if(!this.haZoneScheduleWritable())return true;this.savedZoneMenu=this.savedZoneMenu===d.savedZoneMenu?null:d.savedZoneMenu;this.render();this.shadowRoot.querySelector('.saved-zone-menu button')?.focus();return true;}
    if(d.savedZoneLoad){this.loadSavedZone(d.savedZoneLoad);return true;}
    if(d.savedZoneStart){this.startSavedZone(d.savedZoneStart);return true;}
    if(d.savedZoneEdit || d.savedZoneDelete){
      if(!this.haZoneScheduleWritable())return true;
      const id=d.savedZoneEdit??d.savedZoneDelete;
      this.savedZonesOpen=false;this.savedZoneMenu=null;this.openHaZoneSchedule(id,undefined,d.savedZoneDelete?'delete':'edit','saved');return true;
    }
    return event.target.closest('.saved-zones-overlay')!=null;
  },
  savedZonesKeydown(event) {
    if(!this.savedZonesOpen || this.scheduleDialog)return false;
    if(event.key==='Escape'){event.preventDefault();event.stopPropagation();if(this.savedZoneMenu){const id=this.savedZoneMenu;this.savedZoneMenu=null;this.render();this.shadowRoot.querySelector(`[data-saved-zone-menu="${id}"]`)?.focus();}else this.closeSavedZones();return true;}
    if(this.savedZoneMenu && ['ArrowDown','ArrowUp','Home','End'].includes(event.key)){
      const items=[...this.shadowRoot.querySelectorAll('.saved-zone-menu button:not(:disabled)')];
      const index=items.indexOf(this.shadowRoot.activeElement);
      event.preventDefault();items[event.key==='Home'?0:event.key==='End'?items.length-1:(index+(event.key==='ArrowDown'?1:-1)+items.length)%items.length]?.focus();return true;
    }
    if(event.key==='Tab'){
      const panel=this.shadowRoot.querySelector('.saved-zone-panel'),items=[...panel.querySelectorAll('button:not(:disabled)')].filter(el=>el.getClientRects().length);
      const active=this.shadowRoot.activeElement;
      if(event.shiftKey && active===items[0]){event.preventDefault();items.at(-1)?.focus();}
      else if(!event.shiftKey && active===items.at(-1)){event.preventDefault();items[0]?.focus();}
    }
    return true;
  },
  async loadSavedZone(id) {
    const selected=this.savedZoneById(id);
    if(!selected?.editable || this.savedZoneLoading || this.savedZoneStarting)return;
    const config=this.config,context=this.savedZoneState().context,detach=this._detachRevision;
    // Session rendering cancels this owner; a late reply must not load a draft
    // after the robot has already returned to the planning view.
    const loading={id};
    const current=()=>this.isConnected && this.savedZoneLoading===loading && this.config===config && this._detachRevision===detach && this.haZoneScheduleWritable() && !this.view.active && this.savedZoneState().context===context;
    this.savedZoneLoading=loading;this.savedZoneError='';this.render();
    try{
      const raw=await this._hass.callApi('GET',`config/script/config/${id}`),plan=readHaZoneScript(id,raw);
      if(!current())return;
      if(!plan || plan.vacuum!==config.entity || plan.mapId!==String(this.adapter.mapId(this._hass,config.entity,this.registry)))throw new UiError('This saved zone changed outside the card. Reopen it or use the HA script editor.');
      const zone=this.shadowRoot.querySelector('#planning-panel-zones');
      if(!zone)return;
      zone.validateSavedPlanSettings(plan);
      this._savedConfigs.set(id,plan);this.savedZonesOpen=false;this.savedZoneMenu=null;this.render();
      if(zone && await zone.loadSavedPlan(plan) && current())this.zoneDraft=zone.snapshot();
    }catch(error){if(current()){this.savedZoneError=error;this.message=error;this.error=true;}}
    finally{if(this.savedZoneLoading===loading){this.savedZoneLoading=null;if(this.isConnected)this.render();}}
  },
  async startSavedZone(id) {
    const plan=this.savedZoneById(id);
    if(!plan?.canStart || this.busy || !this.isConnected || this.savedZoneStarting || this.savedZoneLoading || this.scheduleSending || this.view.active || this._mapRequest)return;
    const config=this.config,context=this.savedZoneState().context,detach=this._detachRevision;
    const shared=this._hass.user?.is_admin!==true,connection=this._hass.connection,access=this.haScheduleAccessKey(),revision=this._savedRevision;
    const metadataEntry=this._savedDisplayEntries?.get(id),metadataRevision=metadataEntry?.revision;
    const account=()=>JSON.stringify([this._hass.user?.id,this._hass.user?.is_admin,this._hass.user?.is_owner,
      this._hass.user?.is_read_only,this._hass.user?.group_ids,!!this._previewDialog]);
    const owner=account();
    const attempt=this.armFullscreenStart?.(true,{dispatched:false});
    if(!attempt)return;
    const ownsAttempt=()=>this.isConnected && this.config===config && this._detachRevision===detach
      && this._zoneStart===attempt && !attempt.invalidated && this.fullscreenStartContextMatches(attempt)
      && (!shared || (this._hass.connection===connection && account()===owner));
    const beforeDispatch=()=>ownsAttempt() && !attempt.dispatched && !this.view.active && !this.busy && !this._mapRequest
      && (shared?this.savedZonesReadable() && this.savedZoneAccessCurrent() && this.haScheduleAccessKey()===access
        && this._savedRevision===revision && this._savedDisplayEntries?.get(id)===metadataEntry && metadataEntry?.revision===metadataRevision:this.haZoneScheduleWritable())
      && this.savedZoneState().context===context;
    const afterDispatch=()=>ownsAttempt() && attempt.dispatched;
    let accepted=false;
    this.savedZoneStarting=id;this.savedZoneError='';this.render();
    try{
      if(shared)await startSharedHaZoneScript(this._hass,{id,plan},beforeDispatch,()=>this._hass,()=>this.savedZoneById(id),()=>{attempt.dispatched=true;});
      else await writeHaZoneScript(this._hass,{kind:'start',id,baseline:plan.raw},beforeDispatch,()=>this._hass,()=>{attempt.dispatched=true;});
      if(afterDispatch()){
        this.savedZonesOpen=false;
        const dimensions=shared?{widthCm:plan.widthCm,heightCm:plan.heightCm}
          :{widthCm:(plan.rectangle[2]-plan.rectangle[0])*100,heightCm:(plan.rectangle[3]-plan.rectangle[1])*100};
        accepted=this.zoneStarted(dimensions,attempt)!==false;
      }
    }catch(error){if(attempt.dispatched ? afterDispatch() : beforeDispatch()){
      this.savedZoneError=error;
      if(attempt.dispatched)this.zoneStartFailed(error,attempt);else this.error=true;
    }}
    finally{
      if(attempt && !accepted)this.failFullscreenStart?.(attempt);
      if(this.savedZoneStarting===id){this.savedZoneStarting=null;if(this.isConnected)this.render();}
    }
  },
  showSavedZoneSuccess(kind) {
    this.clearScheduleNotice();
    const notice=uiMessage(kind==='delete'?'Saved zone deleted.':'Zone saved.');
    this._scheduleNotice=notice;this.message=notice;this.error=false;this._dismissedNotice='';
    this._scheduleNoticeTimer=setTimeout(()=>{if(this.message===notice){this.message='';this._scheduleNotice=null;if(this.isConnected)this.updateHeaderNotice();}},3000);
    this.updateHeaderNotice();
  },
  async submitSavedZone() {
    const dialog=this.scheduleDialog;
    if(dialog?.source!=='ha' || dialog.zoneKind!=='saved' || !this.haZoneScheduleWritable() || this.scheduleSending || this.busy || this._mapRequest || this.view.active)return;
    const config=this.config,context=this.savedZoneState().context,detach=this._detachRevision;
    if(dialog.config!==config || dialog.context!==context)return;
    const kind=dialog.mode==='delete'?'delete':dialog.id?'edit':'create';
    let plan;
    try{
      if(kind!=='delete'){this.updateScheduleZoneEditor();if(!dialog.zoneReady)return;plan=validateHaZonePlan({...dialog.zonePlan,vacuum:config.entity,name:dialog.name},false);}
    }catch(error){dialog.error=error;this.render();return;}
    if(kind==='create')dialog.haCreateId??=newHaZoneId();
    const request={source:'ha_saved',kind,id:dialog.id??dialog.haCreateId,context,plan};
    const operation={request,config,detach,progress:uiMessage(kind==='delete'?'Deleting saved zone …':'Saving zone …'),
      confirmed:()=>savedZoneRequestConfirmed(this.savedZoneState(),request)};
    const ownsOperation=()=>this.scheduleSending===operation && this.isConnected && this.config===config
      && this._detachRevision===detach && !operation.cancelled && this.savedZoneState().context===context;
    const current=()=>ownsOperation() && this.haZoneScheduleWritable()
      && (!plan?.backend || this.adapter.zonePlanMatches(this._hass,this.registry,plan));
    this.clearScheduleNotice();this._scheduleUnconfirmed=null;this.scheduleSending=operation;this.message=operation.progress;this.error=false;this._dismissedNotice='';dialog.error='';this.render();
    try{
      await writeHaZoneScript(this._hass,{kind,id:request.id,plan,baseline:dialog.baseline},current);
      if(!current())return;
      haScheduleDisplayGeneration(this._hass,'script:'+request.id,true);
      this._savedRevision=(this._savedRevision??0)+1;this._savedRead=null;this._savedSignature=null;
      if(kind==='delete')this._savedDeleted.add(request.id);else this._savedPending.add(request.id);
      await this.refreshSavedZones(true);
      if(!current())return;
      this.scheduleDialog=null;this.savedZonesOpen=true;this._savedListContext=context;this.render();
      const result=await this.waitForScheduleConfirmation(operation);
      if(!current() || result==='cancelled')return;
      if(result==='confirmed')this.showSavedZoneSuccess(kind);
      else{
        const notice=uiMessage('The change has not been confirmed by Home Assistant. Check the script before trying again.');
        this._scheduleUnconfirmed={request,config,detach,notice,confirmed:operation.confirmed};this.message=notice;this.error=true;
      }
    }catch(error){if(ownsOperation() && (!this.scheduleDialog || this.scheduleDialog===dialog)){
      const detail=error instanceof Error?error:new Error(error?.body?.message??error?.message??'Home Assistant rejected the request.');
      const message=uiMessage('Saved zone request failed. Check the script before trying again. {error}',{error:detail});
      if(this.scheduleDialog===dialog)dialog.error=message;
      if(this.message===operation.progress){this.message=message;this.error=true;}
    }}finally{if(this.scheduleSending===operation){this.scheduleSending=null;if(this.isConnected && this.config===config)this.render();}}
  },
};
