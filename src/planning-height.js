// A presentation-only reference shared by planning views. No second card instance,
// backend subscriptions or active controls are created by the measurement tree.
export const planningHeightStyles = `
ha-card.planning-height-matched{height:var(--planning-view-height)}
.planning-height-matched>.planner-content{display:flex;flex-direction:column;height:100%;min-height:0;overflow:hidden}
.planning-height-matched>.planner-content>:not(.schedules):not(dyson-planner-zone):not(.map-section){flex-shrink:0}
.planning-height-matched>.planner-content>dyson-planner-zone{flex:1;min-height:0}
.planning-height-matched .map-section{display:flex;flex-direction:column;flex:1;min-height:0}
.planning-height-matched .map-section>dyson-planner-map{flex:1;min-height:0}
.planning-height-matched>.planner-content:not(:has(.map-section))>.session-footer{margin-top:auto}
.planning-height-matched .schedules{display:flex;flex-direction:column;flex:1;min-height:0}
.planning-height-matched .schedules>:not(.schedule-list){flex-shrink:0}
.planning-height-matched .schedule-list{flex:1;min-height:0}
.planning-height-matched .schedule-list:empty{flex:none}
/* Exceptional diagnostics must remain readable even when they fill the viewport. */
.planning-height-matched.planning-height-overflow .schedules{overflow-y:auto;overscroll-behavior:contain}
.planning-height-overflow .schedule-list{flex:none;overflow:visible}
`;

const boxProperties = ['padding-top','padding-bottom','padding-left','padding-right',
  'border-top-width','border-bottom-width','border-left-width','border-right-width','border-style'];
const pixels = (css,key) => parseFloat(css.getPropertyValue(key)) || 0;

export const planningHeightCardMethods = {
  planningCardWidth() {
    const card = this.shadowRoot?.querySelector('ha-card');
    if (!card) return 0;
    const css = getComputedStyle(card);
    const edges = ['padding-left','padding-right','border-left-width','border-right-width'].reduce((sum,key)=>sum+pixels(css,key),0);
    return pixels(css,'width') - (css.boxSizing === 'border-box' ? edges : 0);
  },
  matchesWidePlanningLayout() {
    return this.config?.theme==='modern' && !this.hasAttribute('fixed-height') && this.planningCardWidth()>=480;
  },
  matchesMobilePlanningLayout() {
    if (this.config?.theme!=='modern') return false;
    const width = this.planningCardWidth();
    return width>0 && width<480;
  },
  clearPlanningHeightLayout() {
    this._planningHeightObserver?.disconnect(); this._referenceRoomObserver?.disconnect();
    this._planningReference?.host.remove(); this._planningReference = null;
    const card = this.shadowRoot?.querySelector('ha-card');
    card?.classList.remove('planning-height-matched','planning-height-overflow');
    card?.style.removeProperty('--planning-view-height');
    this.shadowRoot?.querySelector('#planning-panel-zones')?.setFitHeight?.(false);
    this.shadowRoot?.querySelector('dyson-planner-map')?.setFitHeight?.(false);
  },
  refreshPlanningHeightLayout() {
    if (this._zoneFullscreen) return;
    if (this.matchesManualHeightLayout?.()) { this.updateManualHeightLayout(); return; }
    if (this._manualHeightLayout) this.clearManualHeightLayout();
    if (['zone','session'].includes(this._paintedView)) this.updatePlanningHeightLayout();
    else this.updateScheduleListLayout();
  },
  updatePlanningHeightLayout(styles = this._planningStyles) {
    if (styles) this._planningStyles = styles;
    if (this._zoneFullscreen) return true;
    if (this.matchesManualHeightLayout?.()) {
      if (this._planningReference || this.shadowRoot.querySelector('ha-card')?.classList.contains('planning-height-matched')) this.clearPlanningHeightLayout();
      return this.updateManualHeightLayout();
    }
    if (this._manualHeightLayout) this.clearManualHeightLayout();
    const zoneView = this._paintedView === 'zone', sessionView = this._paintedView === 'session';
    if ((!zoneView && !sessionView && this._paintedView !== 'schedules') || !this.matchesWidePlanningLayout()) {
      this.clearPlanningHeightLayout(); return false;
    }
    const card = this.shadowRoot.querySelector('ha-card'), content = card.querySelector('.planner-content');
    const section = content.querySelector(sessionView ? '.session-footer' : zoneView ? '#planning-panel-zones' : '.schedules');
    if (!section || !styles) return false;
    let ref = this._planningReference;
    if (!ref) {
      const host = document.createElement('div'); host.inert = true; host.setAttribute('aria-hidden','true');
      host.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden;pointer-events:none;height:max-content;font:inherit;color:inherit';
      const root = host.attachShadow({mode:'closed'});
      const sheet = document.createElement('style'); sheet.textContent = styles;
      const box = document.createElement('div');
      box.style.cssText = 'display:block;position:relative;overflow:hidden;container-type:inline-size;box-sizing:border-box';
      const measure = document.createElement('div'); measure.className = 'planner-content';
      const prefix = document.createElement('div'), body = document.createElement('div');
      prefix.style.display = body.style.display = 'contents';
      measure.append(prefix,body); box.append(measure); root.append(sheet,box); this.shadowRoot.append(host);
      ref = this._planningReference = {host,box,prefix,body,prefixHtml:null,bodyHtml:null};
      this._planningHeightObserver ??= new ResizeObserver(()=>this.refreshPlanningHeightLayout());
      this._planningHeightObserver.observe(box);
    }
    const css = getComputedStyle(card), inherited = getComputedStyle(this);
    if (ref.host.getAttribute('data-theme') !== this.config.theme) ref.host.setAttribute('data-theme',this.config.theme);
    // Inherit live theme variables; forward any overrides scoped to ha-card.
    for (const key of css) if (key.startsWith('--dp-')) {
      const value = css.getPropertyValue(key) === inherited.getPropertyValue(key) ? 'inherit' : css.getPropertyValue(key);
      if (ref.host.style.getPropertyValue(key) !== value) ref.host.style.setProperty(key,value);
    }
    const horizontal = ['padding-left','padding-right','border-left-width','border-right-width'].reduce((sum,key)=>sum+pixels(css,key),0);
    const width = `${pixels(css,'width') + (css.boxSizing === 'border-box' ? 0 : horizontal)}px`;
    if (ref.host.style.width !== width) ref.host.style.width = width;
    for (const key of boxProperties) {
      const value = css.getPropertyValue(key);
      if (ref.box.style.getPropertyValue(key) !== value) ref.box.style.setProperty(key,value);
    }
    const before = sessionView ? [content.querySelector('header')]
      : [...content.children].slice(0,[...content.children].indexOf(section)).filter(node=>!node.hidden);
    // A session has no planning navigation. Reconstruct the configured room
    // prefix even on a fresh dashboard, rather than adding guessed tab/chip sizes.
    const prefixHtml = before.map(node=>{
      // The reference is always the room planner, even when Zone has another
      // title whose wrapping differs from the configured room-planning title.
      if ((zoneView || sessionView) && node.tagName === 'HEADER') {
        const copy = node.cloneNode(true);
        const title = copy.querySelector('.header-title h2');
        title.textContent = this.config.title || this.t('Plan a clean');
        title.classList.remove('session-title');
        return copy.outerHTML;
      }
      return node.outerHTML;
    }).join('') + (sessionView ? `${this.statusHtml()}${this.planningTabsHtml()}` : '');
    if (ref.prefixHtml !== prefixHtml) {
      ref.prefix.innerHTML = prefixHtml; ref.prefixHtml = prefixHtml;
      if (sessionView) {
        // The Modern room planner has a compact status row at rest. Live
        // status text, countdown and transient notices must not redefine it.
        const status = ref.prefix.querySelector('.activity-status');
        status.hidden = false; status.classList.add('compact-status');
      }
    }
    const bodyHtml = this.roomPlannerContent(true).html;
    if (ref.bodyHtml !== bodyHtml) {
      this._referenceRoomObserver?.disconnect();
      ref.body.innerHTML = bodyHtml; ref.bodyHtml = bodyHtml;
    }
    this.updateRoomPlannerLayout(ref.body.querySelector('.planner-rooms'),true);
    const height = ref.box.getBoundingClientRect().height;
    if (!(height > 0)) return false;
    const target = `${height}px`;
    if (card.style.getPropertyValue('--planning-view-height') !== target) card.style.setProperty('--planning-view-height',target);
    card.classList.add('planning-height-matched');
    if (sessionView) {
      card.classList.remove('planning-height-overflow');
      content.querySelector('dyson-planner-map')?.setFitHeight(true);
      return true;
    }
    if (zoneView) {
      card.classList.remove('planning-height-overflow');
      section.setFitHeight(true);
      return true;
    }
    // Keep at least one natural row usable. Diagnostics and the list share one
    // section scroller when the remaining list viewport would be smaller.
    const list = section.querySelector('.schedule-list'), cssSection = getComputedStyle(section);
    const children = [...section.children].filter(node=>!node.hidden && node.getClientRects().length);
    const fixed = children.filter(node=>node!==list).reduce((sum,node)=>{
      const child = getComputedStyle(node);
      return sum+node.getBoundingClientRect().height+pixels(child,'margin-top')+pixels(child,'margin-bottom');
    },pixels(cssSection,'padding-top')+pixels(cssSection,'padding-bottom')+Math.max(0,children.length-1)*pixels(cssSection,'row-gap'));
    const row = list.querySelector('.schedule-row'), cssList = getComputedStyle(list);
    const rowCss = row && getComputedStyle(row);
    const minimum = (row ? row.getBoundingClientRect().height+pixels(rowCss,'margin-top')+pixels(rowCss,'margin-bottom') : 0)
      + ['padding-top','padding-bottom','border-top-width','border-bottom-width','margin-top','margin-bottom'].reduce((sum,key)=>sum+pixels(cssList,key),0);
    const overflow = fixed + minimum > section.clientHeight + 1;
    card.classList.toggle('planning-height-overflow',overflow);
    if (overflow) section.setAttribute('tabindex','0'); else section.removeAttribute('tabindex');
    return true;
  },
};
