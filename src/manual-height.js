// Manual HA sizing is independent of the automatic room-planner reference.
// Only one base-content scroller is enabled, with a whole-content fallback.
export const manualHeightStyles = `
.manual-height>.planner-content{display:flex;flex-direction:column;height:100%;min-height:0;overflow:hidden}
.manual-height>.planner-content>:not(.manual-main){flex-shrink:0}
.manual-height .manual-main{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain}
.manual-height .manual-wrapper{position:relative;scrollbar-gutter:stable}
.manual-height .schedules.manual-main{scrollbar-gutter:stable}
.manual-height .schedules .schedule-list{max-height:none;overflow:visible;flex:none}
.manual-height .map-section.manual-main{display:flex;flex-direction:column;overflow:visible}
.manual-height dyson-planner-zone.manual-main{overflow:visible}
.manual-height .map-section>dyson-planner-map{flex:1;min-height:0}
.manual-height-overflow>.planner-content{overflow-y:auto;overscroll-behavior:contain}
.manual-height-overflow .manual-main{flex:0 0 auto;min-height:var(--manual-main-min-height,0px);overflow:visible}
/* Natural-height lists have no inner scrolling; preserve their gutter so text
   wrapping stays identical when the outer content takes over scrolling. */
.manual-height-overflow .manual-wrapper,.manual-height-overflow .schedules.manual-main{overflow:hidden}
.manual-height-overflow.manual-height-outer-gutter .manual-wrapper,.manual-height-overflow.manual-height-outer-gutter .schedules.manual-main{scrollbar-gutter:auto}
`;

const manualPixels = (css,key) => parseFloat(css.getPropertyValue(key)) || 0;
const manualOuterHeight = node => {
  if (!node || node.hidden || !node.getClientRects().length) return 0;
  const css = getComputedStyle(node);
  return node.getBoundingClientRect().height + manualPixels(css,'margin-top') + manualPixels(css,'margin-bottom');
};

export const manualHeightCardMethods = {
  matchesManualHeightLayout() {
    if (this.config?.theme !== 'modern' || !this.hasAttribute?.('fixed-height')) return false;
    return this.planningCardWidth()>0;
  },
  queueManualHeightLayout() {
    if (this._zoneFullscreen) return;
    if (this._manualHeightFrame || !this.isConnected) return;
    this._manualHeightFrame = requestAnimationFrame(() => {
      this._manualHeightFrame = null;
      if (this.isConnected) this.refreshPlanningHeightLayout();
    });
  },
  manualHeightScroller() {
    const layout = this._manualHeightLayout;
    return layout?.main.isConnected ? layout.card.classList.contains('manual-height-overflow') ? layout.content : layout.main : null;
  },
  clearManualHeightLayout() {
    cancelAnimationFrame(this._manualHeightFrame); this._manualHeightFrame = null;
    this._manualHeightObserver?.disconnect();
    const previous = this._manualHeightLayout;
    const mountedRooms = previous?.view === 'planner' && this._paintedView === 'planner' && previous.main.isConnected;
    const focused = mountedRooms ? this.captureRoomPlannerFocus() : null;
    if (mountedRooms) {
      const state = this.captureRoomPlannerScroll(), scroller = this.manualHeightScroller();
      // Removing an explicit HA height may already expand the old scrollport.
      // Its last saved position remains meaningful until the automatic list owns it.
      const saved = this._roomPlannerScroll;
      const clamped = saved && state && saved.context === state.context && saved.top > scroller.scrollHeight-scroller.clientHeight;
      if (state && !clamped) this._roomPlannerScroll = state;
    }
    previous?.main.removeEventListener('scroll',previous.scrolled);
    previous?.content.removeEventListener('scroll',previous.scrolled);
    this._manualHeightLayout = null;
    const card = this.shadowRoot?.querySelector('ha-card');
    card?.classList.remove('manual-height','manual-height-overflow','manual-height-outer-gutter');
    card?.style.removeProperty('--manual-main-min-height');
    const content = card?.querySelector('.planner-content');
    content?.removeAttribute('tabindex');
    for (const main of content?.querySelectorAll(':scope>.manual-main') ?? []) {
      main.classList.remove('manual-main'); main.removeAttribute('tabindex');
      if (main.classList.contains('manual-wrapper')) main.replaceWith(...main.childNodes);
      else if (main.classList.contains('manual-spacer')) main.remove();
    }
    card?.querySelector('dyson-planner-zone')?.setManualHeight?.(false);
    card?.querySelector('dyson-planner-map')?.setManualHeight?.(false);
    this.restoreRoomPlannerFocus(focused);
  },
  updateManualHeightLayout() {
    if (this._zoneFullscreen) return true;
    if (this._updatingManualHeight) return !!this._manualHeightLayout;
    if (!this.matchesManualHeightLayout() || !['planner','schedules','zone','session'].includes(this._paintedView)) {
      if (this._manualHeightLayout) this.clearManualHeightLayout();
      return false;
    }
    this._updatingManualHeight = true;
    try {
      const card = this.shadowRoot.querySelector('ha-card'), content = card.querySelector('.planner-content');
      const enteringRooms = this._paintedView === 'planner' && !content.querySelector(':scope>.manual-wrapper');
      const roomScroll = enteringRooms ? this.captureRoomPlannerScroll() ?? this._roomPlannerScroll : null;
      const focused = enteringRooms ? this.captureRoomPlannerFocus() : null;
      card.classList.add('manual-height');
      let main;
      if (this._paintedView === 'planner') {
        main = content.querySelector(':scope>.manual-wrapper');
        if (!main) {
          main = document.createElement('div'); main.className = 'manual-wrapper';
          const nodes = [...content.children].filter(node=>node.matches('.planner-rooms,.planning-settings,.empty'));
          content.insertBefore(main,nodes[0] ?? content.querySelector('footer'));
          main.append(...nodes);
        }
      } else if (this._paintedView === 'schedules') main = content.querySelector('.schedules');
      else if (this._paintedView === 'zone') main = content.querySelector('#planning-panel-zones');
      else {
        main = content.querySelector('.map-section,.manual-spacer');
        if (!main) {
          main = document.createElement('div'); main.className = 'manual-spacer'; main.setAttribute('aria-hidden','true');
          content.insertBefore(main,content.querySelector('.session-footer'));
        }
      }
      if (!main) return false;
      main.classList.add('manual-main');
      let layout = this._manualHeightLayout;
      const created = !layout || layout.main !== main;
      const changingView = !!layout && layout.view!==this._paintedView;
      if (created) {
        this._manualHeightObserver?.disconnect();
        layout?.main.removeEventListener('scroll',layout.scrolled);
        layout?.content.removeEventListener('scroll',layout.scrolled);
        layout = this._manualHeightLayout = {card,content,main,view:this._paintedView,observed:[]};
        const scrolled = event => {
          if (this._manualHeightLayout !== layout || event.currentTarget !== this.manualHeightScroller()) return;
          if (layout.view === 'schedules') {
            this.scheduleScrollTop = this.manualHeightScroller().scrollTop;
            this.updateScheduleMenu();
          } else if (layout.view === 'planner') {
            const binding = this._roomPlannerScrollBinding;
            // Wide rooms already bind their active physical scroller. Mobile
            // rooms use this generic handler, including the outer fallback.
            if (binding?.scroller === event.currentTarget
                && binding.layout === main.querySelector('.planner-rooms')?._roomLayout) return;
            this._roomPlannerScroll=this.captureRoomPlannerScroll(); this.positionModernPointer();
          }
        };
        layout.scrolled = scrolled;
        main.addEventListener('scroll',scrolled,{passive:true});
        content.addEventListener('scroll',scrolled,{passive:true});
      }
      if (changingView) {
        // The outer fallback node survives tab changes. Do not inherit its
        // previous view's offset before applying view-specific saved scrolling.
        content.scrollTop=0; main.scrollTop=0;
      }
      const zone = content.querySelector('dyson-planner-zone'), map = content.querySelector('dyson-planner-map');
      zone?.setManualHeight?.(true); map?.setManualHeight?.(true);
      const outerGutter = Math.max(0,content.offsetWidth-content.clientWidth);
      let minimum = 0;
      let restoredMobileRooms = false;
      if (layout.view === 'planner') {
        const previousRoomLayout = main.querySelector('.planner-rooms')?._roomLayout;
        this.updateRoomPlannerLayout();
        const rooms = main.querySelector('.planner-rooms');
        restoredMobileRooms = !rooms?._roomLayout && (created || !!previousRoomLayout);
        minimum = rooms?._roomLayout?.rowHeight || manualOuterHeight(rooms?.querySelector('.room-head'));
        if (!minimum) minimum = manualOuterHeight(main.querySelector('.planning-setting,.empty'));
      } else if (layout.view === 'schedules') {
        const list = main.querySelector('.schedule-list');
        list.style.removeProperty('max-height'); list.removeAttribute('tabindex');
        const css = getComputedStyle(main);
        minimum = manualOuterHeight(list.querySelector('.schedule-row'))
          || manualOuterHeight([...main.children].find(node=>manualOuterHeight(node)>0));
        minimum += manualPixels(css,'padding-top') + manualPixels(css,'padding-bottom');
      } else if (layout.view === 'zone') minimum = zone.getManualHeightMinimum(outerGutter);
      else if (map) {
        const css = getComputedStyle(main);
        minimum = map.getManualHeightMinimum(outerGutter) + manualPixels(css,'padding-top') + manualPixels(css,'padding-bottom');
      }
      const value = `${Math.ceil(minimum)}px`;
      if (card.style.getPropertyValue('--manual-main-min-height') !== value) card.style.setProperty('--manual-main-min-height',value);
      const chrome = [...content.children].filter(node=>node!==main).reduce((sum,node)=>sum+manualOuterHeight(node),0);
      const mainCss = getComputedStyle(main);
      const margins = manualPixels(mainCss,'margin-top') + manualPixels(mainCss,'margin-bottom');
      const fallback = chrome + margins + minimum > content.clientHeight + 1;
      const oldScroller = this.manualHeightScroller(), top = oldScroller?.scrollTop ?? 0;
      const changed = card.classList.contains('manual-height-overflow') !== fallback;
      card.classList.toggle('manual-height-overflow',fallback);
      card.classList.toggle('manual-height-outer-gutter',fallback && content.offsetWidth-content.clientWidth > 1);
      this.syncRoomPlannerScroller?.();
      const scroller = this.manualHeightScroller();
      if (changed) {
        if (scroller !== main) main.scrollTop = 0;
        else content.scrollTop = 0;
        scroller.scrollTop = top;
      }
      if (roomScroll) this.restoreRoomPlannerScroll(roomScroll);
      else if (restoredMobileRooms) this.restoreRoomPlannerScroll();
      this.restoreRoomPlannerFocus(focused);
      for (const node of [content,main]) {
        if (node===scroller && node.scrollHeight>node.clientHeight+1) node.setAttribute('tabindex','0');
        else node.removeAttribute('tabindex');
      }
      const observed = [content,...content.children].filter(node=>!node.hidden);
      const unit = main.querySelector('.schedule-row,.planning-setting,.empty');
      if (unit) observed.push(unit);
      if (layout.view==='planner') {
        for (const node of main.querySelectorAll('.planner-rooms,.planning-settings,.empty')) observed.push(node);
        const head = main.querySelector('.room-head'); if (head) observed.push(head);
      }
      if (observed.length!==layout.observed.length || observed.some((node,i)=>node!==layout.observed[i])) {
        this._manualHeightObserver ??= new ResizeObserver(()=>this.queueManualHeightLayout());
        this._manualHeightObserver.disconnect();
        for (const node of observed) this._manualHeightObserver.observe(node);
        layout.observed = observed;
      }
      return true;
    } finally { this._updatingManualHeight = false; }
  },
};
