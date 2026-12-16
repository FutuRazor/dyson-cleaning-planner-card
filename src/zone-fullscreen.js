// Fullscreen is a presentation of the existing editor, not another zone draft.
// The native modal layer escapes dashboard clipping without a browser fullscreen request.
export const zoneFullscreenStyles = `
.zone-fullscreen-dialog{position:fixed;inset:0 auto auto 0;margin:0;width:100vw;height:100dvh;max-width:none;max-height:none;box-sizing:border-box;border:0;border-radius:0;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);background:var(--dp-bg,var(--ha-card-background,var(--card-background-color,#fff)));color:var(--primary-text-color);font:inherit;overflow:hidden;overscroll-behavior:none}
.zone-fullscreen-dialog[open]{display:flex;flex-direction:column}
.zone-fullscreen-dialog::backdrop{background:var(--dp-bg,var(--card-background-color,#fff))}
.zone-fullscreen-dialog>dyson-planner-zone{flex:1;min-width:0;min-height:0;width:100%;height:100%;overflow:hidden}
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
  const editors = [element,...element.querySelectorAll('dyson-planner-zone')].filter(node=>node.movePresentation);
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
    const document = this.ownerDocument, dialog = document.createElement('dialog');
    if (!dialog.showModal) return;
    dialog.className = 'zone-fullscreen-dialog';
    dialog.setAttribute('aria-label',this.t('Zone cleaning'));
    const overlays = document.createElement('div'); overlays.className = 'zone-fullscreen-overlays';
    const placeholder = document.createElement('div'); placeholder.className = 'zone-fullscreen-placeholder';
    placeholder.setAttribute('aria-hidden','true');
    // Keep the original card in normal flow while the editor is in the top layer.
    const css = getComputedStyle(zone), box = zone.getBoundingClientRect();
    placeholder.style.cssText = `height:${box.height}px;min-height:${box.height}px;flex:none;margin:${css.margin};`;
    const full = {dialog,zone,placeholder,overlays,scroll:scrollAncestors(this),lock:lockDashboard(document),childOpen:false};
    this._zoneFullscreen = full;
    this._manualHeightObserver?.disconnect();
    if (this._manualHeightLayout) this._manualHeightLayout.observed = [];
    cancelAnimationFrame(this._manualHeightFrame); this._manualHeightFrame = null;
    zone.before(placeholder); this.shadowRoot.append(dialog);
    zone.movePresentation(()=>dialog.append(zone,overlays));
    zone.setFullscreen(true);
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
      } else if (!zone.dialog.hidden) zone.closeSettings();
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
    zone.shadowRoot.querySelector('.zone-fullscreen-exit')?.focus({preventScroll:true});
  },
  syncZoneFullscreen() {
    const full = this._zoneFullscreen;
    if (!full) return;
    if (this._paintedView!=='zone' || this.config.theme!=='modern') { this.closeZoneFullscreen({focus:false}); return; }
    const {dialog,zone,overlays} = full;
    dialog.setAttribute('aria-label',this.t('Zone cleaning'));
    const cardCss = getComputedStyle(this.shadowRoot.querySelector('ha-card')), hostCss = getComputedStyle(this);
    for (const key of cardCss) if (key.startsWith('--dp-')) {
      const value = cardCss.getPropertyValue(key) === hostCss.getPropertyValue(key) ? 'inherit' : cardCss.getPropertyValue(key);
      if (dialog.style.getPropertyValue(key)!==value) dialog.style.setProperty(key,value);
    }
    for (const overlay of this.shadowRoot.querySelectorAll('.schedule-overlay,.saved-zones-overlay')) {
      if (overlay.parentElement!==overlays) moveEditor(overlay,()=>overlays.append(overlay));
    }
    const childOpen = !!(this.scheduleDialog || this.savedZonesOpen);
    zone.inert = childOpen || !!this._mapRequest;
    if (full.childOpen && !childOpen) {
      zone.shadowRoot.querySelector('.zone-settings-open')?.focus({preventScroll:true});
    }
    full.childOpen = childOpen;
  },
  closeZoneFullscreen({focus=true} = {}) {
    const full = this._zoneFullscreen;
    if (!full) return;
    // Release ownership first; native close and pending resize events are harmless.
    this._zoneFullscreen = null;
    const {dialog,zone,placeholder,overlays} = full, document = this.ownerDocument;
    document.defaultView.removeEventListener('resize',full.resize);
    document.defaultView.visualViewport?.removeEventListener('resize',full.resize);
    document.defaultView.visualViewport?.removeEventListener('scroll',full.resize);
    dialog.removeEventListener('cancel',full.cancel); dialog.removeEventListener('close',full.closed);
    const card = this.shadowRoot.querySelector('ha-card');
    for (const overlay of [...overlays.children]) {
      if (card) moveEditor(overlay,()=>card.append(overlay));
    }
    zone.setFullscreen(false); zone.setFullscreenNotice(''); zone.inert = !!this._mapRequest;
    zone.movePresentation(()=>placeholder.replaceWith(zone));
    if (dialog.open) dialog.close(); dialog.remove();
    unlockDashboard(document,full.lock);
    if (this.isConnected) {
      this.refreshPlanningHeightLayout();
      for (const [node,x,y] of full.scroll) if (node.isConnected) { node.scrollLeft=x; node.scrollTop=y; }
      if (focus) zone.shadowRoot.querySelector('.zone-fullscreen-open')?.focus({preventScroll:true});
    }
  },
};
