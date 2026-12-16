// Main planner only: the natural settings size owns the wide workspace height.
// Inline/mobile planners, dialogs and explicitly sized HA cards keep their layout.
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
  captureRoomPlannerScroll() {
    const layout = this.shadowRoot.querySelector('.planner-rooms')?._roomLayout;
    return layout ? {context:layout.context, top:layout.list.scrollTop} : null;
  },
  restoreRoomPlannerScroll(state = this._roomPlannerScroll) {
    const layout = this.shadowRoot.querySelector('.planner-rooms')?._roomLayout;
    if (layout && state?.context === layout.context) layout.list.scrollTop = state.top;
  },
  updateRoomPlannerLayout(rooms = this.shadowRoot.querySelector('.planner-rooms'), reference = false) {
    const observerKey = reference ? '_referenceRoomObserver' : '_roomLayoutObserver';
    if (!rooms) { this[observerKey]?.disconnect(); return; }
    const wide = !this.hasAttribute('fixed-height') && getComputedStyle(rooms).getPropertyValue('--planner-wide').trim() === '1';
    let layout = rooms._roomLayout;
    const created = !layout;
    if (!wide) {
      if (!layout) return;
      if (!reference) this._roomPlannerScroll = this.captureRoomPlannerScroll();
      for (const room of [...layout.list.children]) {
        const panel = layout.panels.querySelector(`[id="${room.querySelector('[aria-controls]')?.getAttribute('aria-controls')}"]`);
        if (panel) { panel.removeAttribute('data-pointer-hidden'); room.append(panel); }
        rooms.append(room);
      }
      layout.list.remove(); layout.panels.remove(); layout.reference.remove(); layout.probe.remove();
      rooms.classList.remove('wide-room-layout'); rooms.style.removeProperty('--room-min-height');
      delete rooms._roomLayout; this[observerKey]?.disconnect();
      return;
    }
    if (!layout) {
      const entries = [...rooms.querySelectorAll(':scope>.room')];
      const panels = entries.map(room => room.querySelector(':scope>.fields')).filter(Boolean);
      if (!panels.some(panel => panel.querySelector('select,input,button'))) return;
      this[observerKey]?.disconnect();
      const element = className => { const node = document.createElement('div'); node.className = className; return node; };
      const list = element('room-list'), panelArea = element('room-panels');
      const reference = element('room-height-reference'), probe = element('room-tile-reference');
      for (const node of [reference,probe]) { node.inert = true; node.setAttribute('aria-hidden','true'); }
      const seen = new Set();
      for (const panel of panels) {
        const copy = referenceCopy(panel), signature = copy.outerHTML;
        if (!seen.has(signature)) { seen.add(signature); reference.append(copy); }
        panelArea.append(panel);
      }
      const measures = entries.map(room => {
        const head = room.querySelector('.room-head'), copy = referenceCopy(head);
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
        const panel = panels.find(panel => panel.id === room.querySelector('[aria-controls]')?.getAttribute('aria-controls'));
        const options = panel?.querySelector('select[data-setting="cleaning_mode"]')?.options ?? [];
        if (summary && options.length) {
          const texts = new Set([summary.textContent,...[...options].map(option => option.textContent)]);
          summary.style.display = 'grid'; summary.replaceChildren();
          for (const text of texts) {
            const span = document.createElement('span'); span.textContent = text; span.style.gridArea = '1/1'; summary.append(span);
          }
        }
        copy.className = `room-tile-measure${room.classList.contains('room-plain') ? ' room-plain' : ''}`; probe.append(copy);
        return {head,copy};
      });
      list.append(...entries); list.toggleAttribute('data-scrollable', entries.length > 5);
      rooms.append(list,panelArea,reference,probe); rooms.classList.add('wide-room-layout');
      const context = JSON.stringify([this.config.entity,this.adapter.id,this.adapter.roomContext(this._hass,this.config.entity,this.registry)]);
      layout = rooms._roomLayout = {list,panels:panelArea,reference,probe,measures,context};
      if (!reference) list.addEventListener('scroll', () => {
        if (!rooms.isConnected || rooms._roomLayout?.list !== list) return;
        this._roomPlannerScroll = {context,top:list.scrollTop}; this.positionModernPointer();
      }, {passive:true});
      this[observerKey] ??= new ResizeObserver(() => {
        if (reference) this.refreshPlanningHeightLayout();
        else { this.updateRoomPlannerLayout(); this.positionModernPointer(); }
      });
      this[observerKey].observe(probe);
    }
    // Measure unconstrained copies at the narrower, open-panel column width.
    // Long names keep the same tile height when opening or closing settings.
    const scrollbar = Math.max(0,layout.list.offsetWidth-layout.list.clientWidth);
    const probeWidth = `calc(100% - ${scrollbar}px)`;
    if (layout.probe.style.width !== probeWidth) layout.probe.style.width = probeWidth;
    for (const {head,copy} of layout.measures) {
      const css = getComputedStyle(head);
      for (const key of ['display','align-items','gap','padding','border-width','border-style']) {
        const value = css.getPropertyValue(key);
        if (copy.style.getPropertyValue(key) !== value) copy.style.setProperty(key,value);
      }
    }
    const minimum = `${Math.ceil(layout.probe.getBoundingClientRect().height)}px`;
    if (rooms.style.getPropertyValue('--room-min-height') !== minimum) rooms.style.setProperty('--room-min-height',minimum);
    if (created && !reference) this.restoreRoomPlannerScroll();
  },
};
