// Main planner only: natural settings and tile sizes are shared by both wide
// modes. Explicitly sized cards give their common workspace the scrolling.
export const roomLayoutStyles = `
.room-height-reference,.room-tile-reference{display:none}
@container(min-width:480px){
  :host([data-theme=modern]) .planner-rooms{--planner-wide:1}
  :host([data-theme=modern]) .modern-rooms.wide-room-layout{position:relative;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);grid-template-rows:auto;column-gap:18px;row-gap:0;align-items:stretch;--room-gap:10px;--visible-rooms:clamp(3,var(--room-count),5);min-height:calc(var(--visible-rooms)*var(--room-min-height,0px) + (var(--visible-rooms) - 1)*var(--room-gap))}
  :host([data-theme=modern]) .wide-room-layout .room-height-reference{display:grid;grid-column:2;grid-row:1;min-width:0;visibility:hidden;pointer-events:none}
  :host([data-theme=modern]) .wide-room-layout .room-height-reference>.fields{grid-area:1/1;align-self:start;height:auto}
  :host([data-theme=modern]) .wide-room-layout .room-tile-reference{display:grid;position:absolute;grid-column:1/2;grid-row:1/2;inset:0;height:max-content;visibility:hidden;pointer-events:none}
  .room-tile-measure{grid-area:1/1;min-width:0;min-height:0;align-self:start}
  :host([data-theme=modern]) .wide-room-layout .room-list{grid-column:1;grid-row:1;min-width:0;min-height:0;contain:size;display:grid;grid-auto-rows:calc((100% - (var(--visible-rooms) - 1)*var(--room-gap))/var(--visible-rooms));gap:var(--room-gap);align-content:start;overflow:hidden;margin:-2px;padding:2px;overscroll-behavior:contain}
  :host([data-theme=modern]) .wide-room-layout:not(:has(.room.open)) .room-list{grid-column:1/-1}
  :host([data-theme=modern]) .wide-room-layout .room-list[data-scrollable]{overflow-y:auto;scrollbar-gutter:stable}
  :host([data-theme=modern]) .wide-room-layout .room-list .room-head{grid-row:auto;min-width:0;min-height:0;margin:0;align-self:stretch}
  .wide-room-layout .room-panels{display:contents}
  :host([data-theme=modern]) .wide-room-layout .room-panels>.fields{grid-column:2;grid-row:1;min-width:0;min-height:0}
  :host([data-theme=modern]) .wide-room-layout .fields[data-pointer-hidden]::before{display:none}
  :host([data-theme=modern]) .modern-rooms.manual-room-layout{min-height:0;flex:none;align-items:start;align-content:start}
  /* The references still measure naturally, without extending scrollable content. */
  :host([data-theme=modern]) .manual-room-layout .room-height-reference{position:absolute;grid-column:2/3;inset:0;height:0;overflow:hidden;grid-template-rows:max-content}
  :host([data-theme=modern]) .manual-room-layout .room-list{contain:none;grid-auto-rows:var(--manual-room-row-height,var(--room-min-height,0px));overflow:visible;scrollbar-gutter:auto}
  :host([data-theme=modern]) .manual-room-layout .room-panels>.fields{align-self:start;height:auto;justify-content:flex-start}
}
`;

function referenceCopy(element) {
  const copy = element.cloneNode(true);
  for (const node of [copy, ...copy.querySelectorAll('*')]) {
    const pressed = node.hasAttribute('aria-pressed');
    for (const {name} of [...node.attributes]) {
      if (name === 'id' || name === 'name' || name === 'for' || name.startsWith('data-') || name.startsWith('aria-')) node.removeAttribute(name);
    }
    // Reserve the bold option labels regardless of which value is selected.
    if (pressed) node.setAttribute('aria-pressed','true');
    node.style.removeProperty('--field-shift');
    node.style.removeProperty('--pointer-y');
  }
  copy.removeAttribute('hidden');
  return copy;
}

export const roomLayoutCardMethods = {
  captureRoomPlannerFocus(rooms = this.shadowRoot.querySelector('.planner-rooms')) {
    const active = this.shadowRoot.activeElement;
    return active && rooms?.contains(active) ? active : null;
  },
  restoreRoomPlannerFocus(control) {
    if (control?.isConnected && !control.disabled && control.getClientRects().length
        && !control.closest('[hidden],[inert]') && getComputedStyle(control).visibility === 'visible'
        && this.shadowRoot.activeElement !== control) control.focus({preventScroll:true});
  },
  roomPlannerScrollContext() {
    return JSON.stringify([this.config.entity,this.adapter.id,this.adapter.roomContext(this._hass,this.config.entity,this.registry)]);
  },
  captureRoomPlannerScroll() {
    const rooms = this.shadowRoot.querySelector('.planner-rooms'), layout = rooms?._roomLayout;
    if (layout) return {context:layout.context, top:(layout.scroller ?? layout.list).scrollTop, openPanel:layout.openPanel};
    const scroller = this._paintedView==='planner' && this.matchesManualHeightLayout?.() ? this.manualHeightScroller?.() : null;
    return scroller ? {context:this.roomPlannerScrollContext(),top:scroller.scrollTop,openPanel:rooms?.querySelector('.fields:not([hidden])')?.id ?? null} : null;
  },
  restoreRoomPlannerScroll(state = this._roomPlannerScroll) {
    const layout = this.shadowRoot.querySelector('.planner-rooms')?._roomLayout;
    // A delayed paint restore must not undo revealing newly opened settings.
    if (layout && state?.context === layout.context && !(layout.revealedPanel && layout.revealedPanel === layout.openPanel && state.openPanel !== layout.openPanel)) {
      (layout.scroller ?? layout.list).scrollTop = state.top;
    } else if (!layout && state && this.matchesManualHeightLayout?.() && state.context===this.roomPlannerScrollContext()) {
      const scroller = this.manualHeightScroller?.();
      if (scroller) scroller.scrollTop=state.top;
    }
  },
  syncRoomPlannerScroller(rooms = this.shadowRoot.querySelector('.planner-rooms')) {
    const layout = rooms?._roomLayout;
    if (!layout) {
      const previous = this._roomPlannerScrollBinding;
      previous?.scroller.removeEventListener('scroll',previous.listener);
      this._roomPlannerScrollBinding = null;
      return;
    }
    const manual = rooms.classList.contains('manual-room-layout');
    const fallback = rooms.closest('ha-card')?.classList.contains('manual-height-overflow');
    const scroller = manual ? rooms.closest(fallback ? '.planner-content' : '.manual-main') ?? layout.list : layout.list;
    layout.scroller = scroller;
    if (this._roomPlannerScrollBinding?.layout === layout && this._roomPlannerScrollBinding.scroller === scroller) return;
    const previous = this._roomPlannerScrollBinding;
    previous?.scroller.removeEventListener('scroll',previous.listener);
    const listener = () => {
      if (!rooms.isConnected || rooms._roomLayout !== layout) return;
      this._roomPlannerScroll = this.captureRoomPlannerScroll(); this.positionModernPointer();
    };
    scroller.addEventListener('scroll',listener,{passive:true});
    this._roomPlannerScrollBinding = {layout,scroller,listener};
  },
  updateRoomPlannerLayout(rooms = this.shadowRoot.querySelector('.planner-rooms'), reference = false) {
    const observerKey = reference ? '_referenceRoomObserver' : '_roomLayoutObserver';
    if (!rooms) {
      this[observerKey]?.disconnect();
      if (!reference) this.syncRoomPlannerScroller();
      return;
    }
    const manual = !reference && !!this.matchesManualHeightLayout?.();
    const wide = (!this.hasAttribute('fixed-height') || manual) && getComputedStyle(rooms).getPropertyValue('--planner-wide').trim() === '1';
    let layout = rooms._roomLayout;
    const created = !layout;
    const returningToAutomatic = !reference && !!layout && rooms.classList.contains('manual-room-layout') && !manual;
    let focused = null;
    if (!wide || (!manual && layout && !layout.panels.querySelector('select,input,button'))) {
      if (!layout) { if (!reference) this.syncRoomPlannerScroller(); return; }
      if (!reference) focused = this.captureRoomPlannerFocus(rooms);
      if (!reference) this._roomPlannerScroll = this.captureRoomPlannerScroll();
      for (const room of [...layout.list.children]) {
        const panel = layout.panels.querySelector(`[id="${room.querySelector('[aria-controls]')?.getAttribute('aria-controls')}"]`);
        if (panel) { panel.removeAttribute('data-pointer-hidden'); room.append(panel); }
        rooms.append(room);
      }
      layout.list.remove(); layout.panels.remove(); layout.reference.remove(); layout.probe.remove();
      rooms.classList.remove('wide-room-layout','manual-room-layout');
      for (const key of ['--room-min-height','--manual-room-row-height']) rooms.style.removeProperty(key);
      delete rooms._roomLayout; this[observerKey]?.disconnect();
      if (!reference) { this.syncRoomPlannerScroller(); this.restoreRoomPlannerFocus(focused); }
      return;
    }
    if (!layout) {
      const entries = [...rooms.querySelectorAll(':scope>.room')];
      const panels = entries.map(room => room.querySelector(':scope>.fields')).filter(Boolean);
      if (!entries.length || (!manual && !panels.some(panel => panel.querySelector('select,input,button')))) return;
      if (!reference) focused = this.captureRoomPlannerFocus(rooms);
      this[observerKey]?.disconnect();
      const element = className => { const node = document.createElement('div'); node.className = className; return node; };
      const list = element('room-list'), panelArea = element('room-panels');
      const referenceArea = element('room-height-reference'), probe = element('room-tile-reference');
      for (const node of [referenceArea,probe]) { node.inert = true; node.setAttribute('aria-hidden','true'); }
      const seen = new Set();
      for (const panel of panels) {
        const copy = referenceCopy(panel), signature = copy.outerHTML;
        if (!seen.has(signature)) { seen.add(signature); referenceArea.append(copy); }
        panelArea.append(panel);
      }
      const measures = entries.map(room => {
        const head = room.querySelector('.room-head'), copy = referenceCopy(head);
        const panel = panels.find(panel => panel.id === room.querySelector('[aria-controls]')?.getAttribute('aria-controls'));
        // Plain rooms have no settings reference to reserve their natural size.
        // Read their minimum before wide layout replaces the head's CSS minimum.
        const naturalMinimum = !panel?.querySelector('select,input,button') ? getComputedStyle(head).minHeight : null;
        for (const marker of copy.querySelectorAll('.selection-circle')) marker.classList.replace('selection-circle','room-marker-measure');
        // Reserve both chevrons and every translated mode summary before opening.
        // Their different widths must not change wrapping or tile heights later.
        const chevron = copy.querySelector('.room-settings-toggle>span:last-child');
        if (chevron) {
          chevron.style.display = 'grid'; chevron.replaceChildren();
          for (const text of ['\u2303','\u203a']) {
            const span = document.createElement('span'); span.textContent = text; span.style.gridArea = '1/1'; chevron.append(span);
          }
        }
        const summary = copy.querySelector('.summary');
        const options = panel?.querySelector('select[data-setting="cleaning_mode"]')?.options ?? [];
        if (summary && options.length) {
          const texts = new Set([summary.textContent,...[...options].map(option => option.textContent)]);
          summary.style.display = 'grid'; summary.replaceChildren();
          for (const text of texts) {
            const span = document.createElement('span'); span.textContent = text; span.style.gridArea = '1/1'; summary.append(span);
          }
        }
        copy.className = `room-tile-measure${room.classList.contains('room-plain') ? ' room-plain' : ''}`; probe.append(copy);
        return {head,copy,naturalMinimum};
      });
      list.append(...entries);
      rooms.append(list,panelArea,referenceArea,probe); rooms.classList.add('wide-room-layout');
      const context = JSON.stringify([this.config.entity,this.adapter.id,this.adapter.roomContext(this._hass,this.config.entity,this.registry)]);
      layout = rooms._roomLayout = {list,panels:panelArea,reference:referenceArea,probe,measures,context};
      this[observerKey] ??= new ResizeObserver(() => {
        if (reference) this.refreshPlanningHeightLayout?.();
        else {
          const changed = this.updateRoomPlannerLayout(); this.positionModernPointer();
          if (changed && this.matchesManualHeightLayout?.() && !this._refreshingManualRoomLayout) {
            this._refreshingManualRoomLayout = true;
            try { this.updateManualHeightLayout?.(); } finally { this._refreshingManualRoomLayout = false; }
          }
        }
      });
      this[observerKey].observe(probe);
      for (const panel of referenceArea.children) this[observerKey].observe(panel);
    }
    rooms.classList.toggle('manual-room-layout',manual);
    layout.list.toggleAttribute('data-scrollable',!manual && layout.list.children.length > 5);
    if (!reference) this.syncRoomPlannerScroller(rooms);
    // Measure unconstrained copies at the narrower, open-panel column width.
    // Long names keep the same tile height when opening or closing settings.
    const scrollbar = Math.max(0,layout.list.offsetWidth-layout.list.clientWidth);
    const probeWidth = `calc(100% - ${scrollbar}px)`;
    if (layout.probe.style.width !== probeWidth) layout.probe.style.width = probeWidth;
    for (const {head,copy,naturalMinimum} of layout.measures) {
      if (manual && naturalMinimum) copy.style.minHeight = naturalMinimum;
      else copy.style.removeProperty('min-height');
      const css = getComputedStyle(head);
      for (const key of ['display','align-items','gap','padding','border-width','border-style']) {
        const value = css.getPropertyValue(key);
        if (copy.style.getPropertyValue(key) !== value) copy.style.setProperty(key,value);
      }
    }
    const minimumHeight = Math.ceil(layout.probe.getBoundingClientRect().height);
    const minimum = `${minimumHeight}px`;
    if (rooms.style.getPropertyValue('--room-min-height') !== minimum) rooms.style.setProperty('--room-min-height',minimum);
    let changed = false;
    if (manual) {
      const visibleRows = Math.max(3,Math.min(5,layout.list.children.length));
      const gap = parseFloat(getComputedStyle(layout.list).rowGap) || 0;
      const settingsHeight = Math.max(0,...[...layout.reference.children].map(panel=>panel.getBoundingClientRect().height));
      const rowHeight = Math.max(minimumHeight,(settingsHeight-(visibleRows-1)*gap)/visibleRows);
      changed = layout.rowHeight !== rowHeight;
      layout.rowHeight = rowHeight;
      const value = `${rowHeight}px`;
      if (rooms.style.getPropertyValue('--manual-room-row-height') !== value) rooms.style.setProperty('--manual-room-row-height',value);
    } else {
      delete layout.rowHeight; rooms.style.removeProperty('--manual-room-row-height');
    }
    if ((created || returningToAutomatic) && !reference) this.restoreRoomPlannerScroll();
    if (!reference) {
      const panel = layout.panels.querySelector('.fields:not([hidden])');
      const openPanel = panel?.id ?? null;
      const previousOpen = created && this._roomPlannerScroll?.context === layout.context ? this._roomPlannerScroll.openPanel : layout.openPanel;
      layout.openPanel = openPanel;
      if (manual && panel && openPanel !== previousOpen) {
        layout.revealedPanel = openPanel;
        const viewport = layout.scroller.getBoundingClientRect(), bounds = panel.getBoundingClientRect();
        const top = viewport.top + layout.scroller.clientTop, bottom = top + layout.scroller.clientHeight;
        const shift = bounds.top < top || bounds.height > bottom-top ? bounds.top-top : Math.max(0,bounds.bottom-bottom);
        if (shift) layout.scroller.scrollTop += shift;
      }
      this.restoreRoomPlannerFocus(focused);
    }
    return changed;
  },
};
