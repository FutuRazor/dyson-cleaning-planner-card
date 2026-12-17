import { uiMessage } from './localize.js';

// Zone and Live share one modal shell and the existing mounted content.
// The native modal layer escapes dashboard clipping without a browser fullscreen request.
export const zoneFullscreenStyles = `
.zone-fullscreen-dialog{position:fixed;inset:0 auto auto 0;margin:0;width:100vw;height:100dvh;max-width:none;max-height:none;box-sizing:border-box;border:0;border-radius:0;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);background:var(--dp-bg,var(--ha-card-background,var(--card-background-color,#fff)));color:var(--primary-text-color);font:inherit;overflow:hidden;overscroll-behavior:none}
.zone-fullscreen-dialog[open]{display:flex;flex-direction:column}
.zone-fullscreen-dialog::backdrop{background:var(--dp-bg,var(--card-background-color,#fff))}
.zone-fullscreen-dialog>dyson-planner-zone{flex:1;min-width:0;min-height:0;width:100%;height:100%;overflow:hidden}
.zone-fullscreen-dialog>.fullscreen-session{display:flex;flex-direction:column;flex:1;width:100%;height:100%;min-width:0;min-height:0;overflow:hidden}
.zone-fullscreen-dialog .fullscreen-session>header{display:none!important}
.zone-fullscreen-dialog .fullscreen-session>.map-section{order:1;display:flex;flex-direction:column;flex:1;min-width:0;min-height:0;margin:0;padding:12px 24px}
.zone-fullscreen-dialog .fullscreen-session>.map-section>dyson-planner-map{flex:1;min-height:0}
.zone-fullscreen-dialog .fullscreen-session>.activity-status{order:2;flex:none;align-self:center;width:min(100% - 32px,620px);height:auto;min-height:30px;margin:0;padding:4px 0;background:transparent;border:0;border-radius:0;font-size:13px}
.zone-fullscreen-dialog .fullscreen-session>.session{order:3;flex:none;align-self:center;width:min(100% - 32px,620px);height:auto;min-height:0;margin:0;padding:4px 0}
.zone-fullscreen-dialog .fullscreen-session>.session:not(:has(.requested>li)):not(.has-countdown){display:none}
.zone-fullscreen-dialog .fullscreen-session>.session-footer{order:4;flex:none;align-self:center;width:min(100% - 32px,620px);margin:0;padding:8px 0}
.zone-fullscreen-dialog .fullscreen-session>.session-footer button{min-height:44px}
.session-fullscreen-exit{position:absolute;z-index:6;top:max(6px,env(safe-area-inset-top,0px));right:max(6px,env(safe-area-inset-right,0px));display:flex;align-items:center;justify-content:center;width:44px;height:44px;min-height:44px;padding:8px;border-radius:12px;background:var(--dp-modern-surface,var(--dp-bg));box-shadow:0 2px 8px #0003}
.session-fullscreen-exit ha-icon{width:24px;height:24px}
.session-fullscreen-notice{flex:none;margin:10px 64px 0 24px;color:var(--dp-muted);font-size:13px;line-height:1.5;overflow-wrap:anywhere}
.session-fullscreen-notice[hidden],.session-fullscreen-exit[hidden]{display:none}
.zone-fullscreen-placeholder{pointer-events:none;visibility:hidden}
.zone-fullscreen-overlays{position:absolute;inset:0;pointer-events:none}
.zone-fullscreen-overlays>*{pointer-events:auto;border-radius:0;padding-top:max(12px,env(safe-area-inset-top,0px));padding-bottom:max(12px,env(safe-area-inset-bottom,0px));padding-left:max(12px,env(safe-area-inset-left,0px));padding-right:max(12px,env(safe-area-inset-right,0px))}
`;

const dashboardLocks = new WeakMap();
const saveInline = (element, names) => names.map(name => [name,element.style.getPropertyValue(name),element.style.getPropertyPriority(name)]);
const restoreInline = (element, values) => values.forEach(([name,value,priority]) => {
  if (value) element.style.setProperty(name,value,priority); else element.style.removeProperty(name);
});

function lockDashboard(document) {
  let lock = dashboardLocks.get(document);
  if (lock) { lock.owners++; return lock; }
  const win = document.defaultView, body = document.body, root = document.documentElement;
  lock = {owners:1,x:win.scrollX,y:win.scrollY,
    body:saveInline(body,['position','top','left','width','overflow']),root:saveInline(root,['overflow'])};
  const width = getComputedStyle(body).width;
  root.style.setProperty('overflow','hidden');
  body.style.setProperty('position','fixed'); body.style.setProperty('top',`${-lock.y}px`);
  body.style.setProperty('left',`${-lock.x}px`); body.style.setProperty('width',width);
  body.style.setProperty('overflow','hidden');
  dashboardLocks.set(document,lock);
  return lock;
}

function unlockDashboard(document, lock) {
  if (dashboardLocks.get(document)!==lock || --lock.owners) return;
  restoreInline(document.body,lock.body); restoreInline(document.documentElement,lock.root);
  dashboardLocks.delete(document);
  document.defaultView.scrollTo(lock.x,lock.y);
}

function moveEditor(element, move) {
  // Schedule dialogs can contain their own zone editor. Preserve that editor too
  // when its existing dialog is presented above the fullscreen planner.
  const editors = [element,...element.querySelectorAll('dyson-planner-zone,dyson-planner-map')].filter(node=>node.movePresentation);
  const guarded = index => index === editors.length ? move() : editors[index].movePresentation(()=>guarded(index+1));
  guarded(0);
}

function scrollAncestors(element) {
  const nodes = [];
  const document = element.ownerDocument;
  for (let node=element;node;node=node.parentElement ?? node.getRootNode()?.host) {
    if (node!==document.body && node!==document.documentElement
        && (node.scrollHeight>node.clientHeight || node.scrollWidth>node.clientWidth)) nodes.push([node,node.scrollLeft,node.scrollTop]);
  }
  return nodes;
}

export const zoneFullscreenCardMethods = {
  zonePlanner() { return this._zoneFullscreen?.zone ?? this.shadowRoot.querySelector('dyson-planner-zone#planning-panel-zones'); },
  openZoneFullscreen() {
    const zone = this.zonePlanner();
    if (this._zoneFullscreen || !this.isConnected || this._paintedView!=='zone' || this.config.theme!=='modern'
        || this._previewDialog || this.scheduleDialog || this.savedZonesOpen || !zone?.movePresentation) return;
    this.openPlannerFullscreen('zone',zone);
  },
  openSessionFullscreen() {
    if (this._zoneFullscreen || !this.isConnected || this._paintedView!=='session' || this.config.theme!=='modern'
        || this._previewDialog || this.scheduleDialog || !this.showSessionMap || !this.model.cameraEntity) return;
    this.openPlannerFullscreen('session',this.shadowRoot.querySelector('.planner-content'));
  },
  fullscreenPlaceholder(element) {
    const placeholder = this.ownerDocument.createElement('div'); placeholder.className = 'zone-fullscreen-placeholder';
    placeholder.setAttribute('aria-hidden','true');
    const css = getComputedStyle(element), box = element.getBoundingClientRect();
    placeholder.style.cssText = `height:${box.height}px;min-height:${box.height}px;flex:none;margin:${css.margin};`;
    element.before(placeholder);
    return placeholder;
  },
  openPlannerFullscreen(mode, element) {
    const document = this.ownerDocument, dialog = document.createElement('dialog');
    if (!dialog.showModal) return;
    dialog.className = 'zone-fullscreen-dialog';
    const overlays = document.createElement('div'); overlays.className = 'zone-fullscreen-overlays';
    const notice = document.createElement('p'); notice.className = 'session-fullscreen-notice'; notice.hidden = true;
    notice.setAttribute('role','status'); notice.setAttribute('aria-live','polite');
    const exit = document.createElement('button'); exit.className = 'session-fullscreen-exit';
    exit.innerHTML = '<ha-icon icon="mdi:fullscreen-exit" aria-hidden="true"></ha-icon>';
    exit.addEventListener('click',()=>this.closeZoneFullscreen());
    const scroller = this.matchesManualHeightLayout?.() ? this.manualHeightScroller?.() : null;
    const manualScroll = scroller ? {view:this._paintedView,context:this.fullscreenScrollContext(),top:scroller.scrollTop,left:scroller.scrollLeft} : null;
    const full = {dialog,mode,element,overlays,notice,exit,manualScroll,scroll:scrollAncestors(this),lock:lockDashboard(document),childOpen:false};
    this._zoneFullscreen = full;
    this._manualHeightObserver?.disconnect();
    if (this._manualHeightLayout) this._manualHeightLayout.observed = [];
    cancelAnimationFrame(this._manualHeightFrame); this._manualHeightFrame = null;
    full.placeholder = this.fullscreenPlaceholder(element);
    this.shadowRoot.append(dialog);
    moveEditor(element,()=>dialog.append(notice,element,overlays,exit));
    if (mode==='zone') { full.zone=element; element.setFullscreen(true); }
    else this.mountSessionFullscreen(full,element);
    full.resize = () => {
      if (this._zoneFullscreen!==full) return;
      const viewport = document.defaultView.visualViewport;
      const width = viewport?.width ?? document.defaultView.innerWidth, height = viewport?.height ?? document.defaultView.innerHeight;
      dialog.style.width = `${width}px`; dialog.style.height = `${height}px`;
      dialog.style.left = `${viewport?.offsetLeft ?? 0}px`; dialog.style.top = `${viewport?.offsetTop ?? 0}px`;
    };
    full.cancel = event => {
      event.preventDefault();
      if (this.scheduleDialog) {
        if (this.scheduleDialog.timePicker) this.scheduleTimeAction('time-cancel'); else this.closeSchedule();
      } else if (this.savedZonesOpen) {
        if (this.savedZoneMenu) { this.savedZoneMenu=null; this.render(); } else this.closeSavedZones();
      } else if (full.zone && !full.zone.dialog.hidden) full.zone.closeSettings();
      else this.closeZoneFullscreen();
    };
    full.closed = () => { if (this._zoneFullscreen===full) this.closeZoneFullscreen(); };
    dialog.addEventListener('cancel',full.cancel); dialog.addEventListener('close',full.closed);
    document.defaultView.addEventListener('resize',full.resize);
    document.defaultView.visualViewport?.addEventListener('resize',full.resize);
    document.defaultView.visualViewport?.addEventListener('scroll',full.resize);
    full.resize();
    try { dialog.showModal(); }
    catch { this.closeZoneFullscreen({focus:false}); return; }
    this.syncZoneFullscreen();
    this.updateHeaderNotice();
    (full.zone?.shadowRoot.querySelector('.zone-fullscreen-exit') ?? exit).focus({preventScroll:true});
  },
  mountSessionFullscreen(full, content) {
    full.mode = 'session'; full.element = content; full.zone = null;
    content.classList.add('fullscreen-session');
    full.map = content.querySelector('dyson-planner-map');
    full.map?.setFullscreen(true);
    full.focusSession = true;
  },
  fullscreenScrollContext() {
    return JSON.stringify([this.config.entity,this.adapter.id,this.adapter.mapId(this._hass,this.config.entity,this.registry),this.mapRotation]);
  },
  fullscreenStartMapId() {
    const value = this.adapter.mapId(this._hass,this.config.entity,this.registry);
    return value == null || ['', 'unknown', 'unavailable'].includes(String(value)) ? null : String(value);
  },
  fullscreenStartContextMatches(start) {
    if (!start || start.config!==this.config || start.entity!==this.config.entity || start.adapter!==this.adapter.id
        || start.detach!==(this._detachRevision ?? 0)) return false;
    const mapId = this.fullscreenStartMapId();
    return start.mapId===null || mapId===null || start.mapId===mapId;
  },
  retireFullscreenStartPlan(start) {
    if (start?.plan && this.requestedPlan===start.plan) this.requestedPlan=null;
  },
  retireFullscreenStartWarning(view) {
    const warning = this._fullscreenStartWarning;
    if (!warning || !this.isReportedCleaning(view)) return;
    if (this.message===warning.message) { this.message=''; this.error=false; }
    this._fullscreenStartWarning=null;
  },
  armFullscreenStart(allowFullscreen = true, {dispatched = true} = {}) {
    const full = allowFullscreen && this._zoneFullscreen?.mode==='zone' ? this._zoneFullscreen : null;
    if (full?.start) return;
    if (this._zoneStart) this.failFullscreenStart(this._zoneStart);
    this.clearSessionEnd(); this.clearCleaningEstimate(); this.sessionObserved=false;
    // Normal, saved and fullscreen Zone commands share the same request owner.
    const start=this._zoneStart={full,editor:this.zonePlanner(),config:this.config,entity:this.config.entity,
      adapter:this.adapter.id,mapId:this.fullscreenStartMapId(),detach:this._detachRevision ?? 0,dispatched,accepted:false,confirmed:false};
    if (full) { full.failed=false; full.start=start; full.zone.setFullscreenPending(true); }
    return start;
  },
  acceptFullscreenStart(start) {
    const full = this._zoneFullscreen;
    if (!start || full?.start!==start || start.invalidated || !this.fullscreenStartContextMatches(start)) {
      if (full?.mode==='zone' && full.failed) full.zone.note='';
      return false;
    }
    start.accepted = true;
    full.zone.note = '';
    full.zone.setFullscreenNotice(this.t('Starting clean'));
    return true;
  },
  beginFullscreenStartConfirmation(start) {
    if (this._pendingFullscreenStart && this._pendingFullscreenStart!==start) this.failFullscreenStart(this._pendingFullscreenStart);
    this._pendingFullscreenStart=start;
    // The accepted request owns its deadline even after the dialog closes.
    // It only manages presentation and never sends or retries a robot action.
    start.timer = setTimeout(()=>{
      if (this._pendingFullscreenStart!==start) return;
      const ownsPlan = this.requestedPlan===start.plan;
      const current = this.fullscreenStartContextMatches(start);
      const inFullscreen = this._zoneFullscreen?.start===start;
      const reported = this.adapter.cleaningView(this._hass,this.config.entity,false,this.registry);
      if (ownsPlan && current && (start.activityObserved || this.isReportedCleaning(reported))) {
        // Activity is known even if the map is still missing. End only the
        // automatic handoff; keep attribution pending until its context returns.
        start.activityObserved=true;
        clearTimeout(start.timer); start.timer=null;
        this.clearPendingStart();
        if (inFullscreen) {
          const full=this._zoneFullscreen;
          full.start=null; full.failed=false;
          full.zone.setFullscreenPending(false); full.zone.setFullscreenNotice('');
        }
        this.render();
        return;
      }
      this.failFullscreenStart(start);
      if (!ownsPlan) return;
      this.clearPendingStart();
      if (!current) { this.update(); return; }
      if (inFullscreen) this.zoneView=true;
      this.error=true;
      this.message=uiMessage('The start was sent, but the robot has not reported an active session. Check its status before trying again.');
      this._fullscreenStartWarning={start,message:this.message};
      this.render();
    },30000);
  },
  clearFullscreenStartConfirmation(start) {
    clearTimeout(start?.timer);
    if (this._pendingFullscreenStart===start) this._pendingFullscreenStart=null;
  },
  reconcileFullscreenStartConfirmation(view) {
    const start = this._zoneStart;
    if (!start) return;
    if (!this.fullscreenStartContextMatches(start)) {
      const full = this._zoneFullscreen?.start===start ? this._zoneFullscreen : null;
      this.failFullscreenStart(start); this.clearPendingStart();
      if (full) full.failed=false;
      return;
    }
    const mapId = this.fullscreenStartMapId();
    const cleaning = this.isReportedCleaning(view);
    if (start.dispatched===false && cleaning) {
      const full = this._zoneFullscreen?.start===start ? this._zoneFullscreen : null;
      this.failFullscreenStart(start);
      if (full) full.failed=false;
      return;
    }
    const returning = view.returning===true || this._hass?.states?.[this.config.entity]?.state==='returning';
    const observed = start.confirmed || start.activityObserved;
    // Resuming actual cleaning ends the preceding return/station phase. An
    // unrelated brief idle gap later in that job still needs the ordinary grace.
    if (cleaning && this._hass?.states?.[this.config.entity]?.state==='cleaning') start.returnObserved=false;
    else if (observed && returning) start.returnObserved=true;
    if (start.accepted && observed && start.returnObserved && this.requestedPlan===start.plan
        && this.adapter.completedCleaning?.(this._hass,this.config.entity,this.registry)) {
      // A reported return followed by explicit completion ends attribution.
      // The ordinary five-second grace still covers unexplained brief idle gaps.
      this.failFullscreenStart(start); this.clearPendingStart(); this.clearSessionEnd();
      this.clearCleaningEstimate(); this.sessionObserved=false;
      return;
    }
    if (!start.accepted && start.confirmed && !view.active) {
      this.failFullscreenStart(start);
      return;
    }
    if (cleaning) start.activityObserved=true;
    if (cleaning && (start.mapId===null || mapId===start.mapId)) {
      start.confirmed=true;
      this.clearFullscreenStartConfirmation(start);
    }
  },
  failFullscreenStart(start = this._zoneFullscreen?.start) {
    const full = this._zoneFullscreen;
    if (!start) return false;
    const ownsPending = this._pendingFullscreenStart===start && this.requestedPlan===start.plan;
    this.clearFullscreenStartConfirmation(start); start.invalidated=true;
    if (ownsPending) this.clearPendingStart();
    this.retireFullscreenStartPlan(start);
    if (this._zoneStart===start) {
      this._zoneStart=null;
      if (start.editor?.note==='Sending zone start …') start.editor.note='';
    }
    // An old asynchronous preflight may finish after another attempt began.
    // Its cleanup must not release the newer editor lock or timer.
    if (full?.start!==start) return false;
    full.start=null; full.failed=true;
    full.zone?.setFullscreenPending(false); full.zone?.setFullscreenNotice('');
    return true;
  },
  fullscreenRenderView(view) {
    const full = this._zoneFullscreen;
    if (full?.mode!=='zone') return;
    // Use the ordinary adapter view and HA cleaning/paused states, rather than
    // treating its error/returning presentation as a confirmed new clean.
    const cleaning = this.isReportedCleaning(view);
    if (full.start) {
      if (!this.fullscreenStartContextMatches(full.start) || (full.start.dispatched===false && cleaning)) {
        this.failFullscreenStart(full.start); this.clearPendingStart();
        if (full.zone.note==='Sending zone start …') full.zone.note='';
        // A definite context change or activity before dispatch belongs elsewhere.
        full.failed=false;
        return;
      }
      const reported = this.adapter.cleaningView(this._hass,this.config.entity,false,this.registry);
      if (full.start.confirmed && !reported.active) {
        // A briefly observed run already returned to ordinary planning before
        // acceptance. Its late service result must not arm a later job.
        this.failFullscreenStart(full.start);
        if (full.zone.note==='Sending zone start …') full.zone.note='';
        return 'zone';
      }
      const mapId = this.fullscreenStartMapId();
      const mapConfirmed = full.start.mapId===null || mapId===full.start.mapId;
      if (cleaning) full.start.activityObserved=true;
      if (cleaning && mapConfirmed) full.start.confirmed=true;
      if (!full.start.accepted || !full.start.confirmed || !mapConfirmed) return 'zone';
    } else if (full.failed && !cleaning) return 'zone';
  },
  prepareFullscreenPaint(view) {
    const full = this._zoneFullscreen;
    if (!full) return;
    if (full.mode==='zone' && view==='session' && full.start?.accepted && full.start.confirmed
        && this.showSessionMap && this.model.cameraEntity) {
      this.clearFullscreenStartConfirmation(full.start); full.start=null;
      full.zone.setFullscreenPending(false); full.zone.setFullscreen(false); full.zone.setFullscreenNotice('');
      moveEditor(full.zone,()=>full.placeholder.replaceWith(full.zone));
      full.zone=null; full.placeholder=null; full.element=null; full.mode='session-opening';
      this.zoneView=false; this.zoneDraft=null;
    } else if (view!==(full.mode==='zone'?'zone':'session')) this.closeZoneFullscreen({focus:false});
  },
  updateFullscreenNotice(text, error = false) {
    const full = this._zoneFullscreen;
    if (!full) return;
    if (full.mode==='zone') {
      full.zone.setFullscreenNotice(text || (full.start?.accepted ? this.t('Starting clean') : ''),error);
    } else {
      const visible = text && !(text===full.map?.headerMessage && !full.map.objectUrl);
      full.notice.hidden = !visible; full.notice.textContent = text;
      full.notice.classList.toggle('error',error);
    }
  },
  syncZoneFullscreen() {
    const full = this._zoneFullscreen;
    if (!full) return;
    if (full.mode==='session-opening') {
      const content = this.shadowRoot.querySelector('.planner-content');
      full.placeholder = this.fullscreenPlaceholder(content);
      moveEditor(content,()=>full.dialog.insertBefore(content,full.overlays));
      this.mountSessionFullscreen(full,content);
    }
    if (this._paintedView!==(full.mode==='zone'?'zone':'session') || this.config.theme!=='modern') { this.closeZoneFullscreen({focus:false}); return; }
    const {dialog,zone,overlays} = full;
    dialog.dataset.view = full.mode;
    dialog.setAttribute('aria-label',this.t(full.mode==='zone'?'Zone cleaning':'Cleaning session'));
    full.exit.hidden = full.mode!=='session';
    full.exit.title = this.t('Exit fullscreen'); full.exit.setAttribute('aria-label',this.t('Exit fullscreen'));
    const cardCss = getComputedStyle(this.shadowRoot.querySelector('ha-card')), hostCss = getComputedStyle(this);
    for (const key of cardCss) if (key.startsWith('--dp-')) {
      const value = cardCss.getPropertyValue(key) === hostCss.getPropertyValue(key) ? 'inherit' : cardCss.getPropertyValue(key);
      if (dialog.style.getPropertyValue(key)!==value) dialog.style.setProperty(key,value);
    }
    for (const overlay of this.shadowRoot.querySelectorAll('.schedule-overlay,.saved-zones-overlay')) {
      if (overlay.parentElement!==overlays) moveEditor(overlay,()=>overlays.append(overlay));
    }
    const childOpen = !!(this.scheduleDialog || this.savedZonesOpen);
    full.element.inert = childOpen || !!this._mapRequest;
    if (full.childOpen && !childOpen) {
      (zone?.shadowRoot.querySelector(full.start ? '.zone-fullscreen-exit' : '.zone-settings-open') ?? full.exit)?.focus({preventScroll:true});
    }
    full.childOpen = childOpen;
    if (full.focusSession) { full.focusSession=false; full.exit.focus({preventScroll:true}); }
  },
  closeZoneFullscreen({focus=true} = {}) {
    const full = this._zoneFullscreen;
    if (!full) return;
    // Release ownership first; native close and pending resize events are harmless.
    this._zoneFullscreen = null;
    const {dialog,zone,placeholder,overlays,element} = full, document = this.ownerDocument;
    const acceptedStart = full.start?.accepted;
    if (!acceptedStart) this.clearFullscreenStartConfirmation(full.start);
    document.defaultView.removeEventListener('resize',full.resize);
    document.defaultView.visualViewport?.removeEventListener('resize',full.resize);
    document.defaultView.visualViewport?.removeEventListener('scroll',full.resize);
    dialog.removeEventListener('cancel',full.cancel); dialog.removeEventListener('close',full.closed);
    const card = this.shadowRoot.querySelector('ha-card');
    for (const overlay of [...overlays.children]) {
      if (card) moveEditor(overlay,()=>card.append(overlay));
    }
    if (zone) {
      zone.setFullscreenPending(false); zone.setFullscreen(false); zone.setFullscreenNotice('');
      if (acceptedStart) { this.zoneView=false; this.zoneDraft=null; }
    } else {
      element?.classList.remove('fullscreen-session'); full.map?.setFullscreen(false);
    }
    if (element && placeholder) {
      element.inert = !!this._mapRequest;
      moveEditor(element,()=>placeholder.replaceWith(element));
    }
    if (dialog.open) dialog.close(); dialog.remove();
    unlockDashboard(document,full.lock);
    if (this.isConnected) {
      this.refreshPlanningHeightLayout();
      for (const [node,x,y] of full.scroll) if (node.isConnected) { node.scrollLeft=x; node.scrollTop=y; }
      if (focus) {
        this.render();
        (zone?.shadowRoot.querySelector('.zone-fullscreen-open') ?? full.map?.shadowRoot.querySelector('.session-fullscreen-open'))?.focus({preventScroll:true});
      }
      const saved = full.manualScroll;
      if (saved && saved.view===this._paintedView && saved.context===this.fullscreenScrollContext() && this.matchesManualHeightLayout?.()) {
        const scroller = this.manualHeightScroller?.();
        if (scroller) { scroller.scrollTop=saved.top; scroller.scrollLeft=saved.left; }
      }
    }
  },
};
