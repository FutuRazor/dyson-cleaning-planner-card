import { escapeHtml, ROOM_FIELDS, ROOM_COLORS, roomKey } from './shared.js';
import { uiMessage } from './localize.js';
import { newHaRoomId } from './ha-room-schedules.js';

const weekdays = ['mon','tue','wed','thu','fri','sat','sun'];
const weekdayNames = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];

const scheduleAncestors = element => {
  const ancestors = [];
  for (let node=element;node;node=node.parentElement ?? node.getRootNode()?.host) ancestors.push(node);
  return ancestors;
};
const scheduleCssValue = (element, key, value) => {
  if (element.style.getPropertyValue(key)!==value) element.style.setProperty(key,value);
};

// Match HA's first_weekday preference without changing canonical schedule data.
export function scheduleWeekdayOrder(locale = {}, language = 'en') {
  let first = weekdayNames.indexOf(locale?.first_weekday);
  if (first < 0 && locale?.first_weekday === 'language') {
    try {
      const regionLocale = new Intl.Locale(locale.language ?? language);
      const firstDay = (regionLocale.getWeekInfo?.() ?? regionLocale.weekInfo)?.firstDay;
      if (Number.isInteger(firstDay) && firstDay >= 1 && firstDay <= 7) first = firstDay - 1;
      else {
        // CLDR regional fallback for browsers with Intl.Locale but no week info.
        const region = regionLocale.maximize().region;
        if (region === 'MV') first = 4;
        else if ('AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY'.split(' ').includes(region)) first = 5;
        else if ('AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN IS JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW'.split(' ').includes(region)) first = 6;
      }
    } catch { /* Missing or malformed locale retains HA's Monday fallback. */ }
  }
  if (first < 0) first = 0;
  return [...weekdays.slice(first),...weekdays.slice(0,first)];
}

// Treat schedule times as HA-local wall times, independently of the browser zone.
// At clock changes use compatible disambiguation: earlier overlap, forward gap.
// This predicts the nominal weekly plan, not the robot's execution/UTC-offset policy.
export function nextScheduledClean(state, timeZone, now = Date.now()) {
  const result = {timestamp:null, id:null, knownOnly:state.inSync !== true, reason:'unknown'};
  if (!state.available || !Number.isFinite(now)) return {...result, reason:'unavailable'};
  let format;
  try {
    if (!timeZone) return {...result, reason:'timezone'};
    format = new Intl.DateTimeFormat('en-GB', {timeZone, calendar:'gregory', numberingSystem:'latn',
      year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23'});
  } catch { return {...result, reason:'timezone'}; }
  const wall = timestamp => {
    const parts = Object.fromEntries(format.formatToParts(timestamp).filter(part => part.type !== 'literal').map(part => [part.type,Number(part.value)]));
    return Date.UTC(parts.year,parts.month-1,parts.day,parts.hour,parts.minute,parts.second);
  };
  const local = new Date(wall(now));
  const today = Date.UTC(local.getUTCFullYear(),local.getUTCMonth(),local.getUTCDate());
  const enabled = state.schedules.filter(schedule => schedule.enabled);
  if (!enabled.length && !result.knownOnly) return {...result, reason:'inactive'};
  if (enabled.some(schedule => schedule.repeat !== true)) result.knownOnly = true;
  for (const schedule of enabled) {
    // One-time schedules expose no execution date through the normalized interface.
    if (schedule.repeat !== true || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(schedule.time) || !Array.isArray(schedule.days)) continue;
    const [hour,minute] = schedule.time.split(':').map(Number);
    for (let day = 0; day <= 7; day++) {
      const date = today + day*86400000;
      if (!schedule.days.includes(weekdays[(new Date(date).getUTCDay()+6)%7])) continue;
      const target = date + hour*3600000 + minute*60000;
      const offsets = new Set([-86400000,0,86400000].map(delta => wall(target+delta)-(target+delta)));
      const candidates = [...offsets].map(offset => ({timestamp:target-offset, local:wall(target-offset)}));
      const exact = candidates.filter(candidate => candidate.local === target).sort((a,b) => a.timestamp-b.timestamp);
      const after = candidates.filter(candidate => candidate.local > target).sort((a,b) => a.local-b.local);
      const timestamp = (exact[0] ?? after[0])?.timestamp;
      if (timestamp > now && (result.timestamp === null || timestamp < result.timestamp)) {
        result.timestamp = timestamp; result.id = schedule.id; result.reason = 'next';
      }
    }
  }
  return result;
}

export function scheduleCountdownDuration(timestamp, now, language) {
  const minutes = Math.max(0,Math.ceil((timestamp-now)/60000));
  const unit = (value,name) => new Intl.NumberFormat(language,{style:'unit',unit:name,unitDisplay:'narrow'}).format(value);
  if (minutes <= 1) return `${timestamp-now < 60000 ? '< ' : ''}${unit(1,'minute')}`;
  if (minutes >= 1440) return `${unit(Math.floor(minutes/1440),'day')} ${unit(Math.floor(minutes%1440/60),'hour')}`;
  if (minutes >= 60) return `${unit(Math.floor(minutes/60),'hour')} ${unit(minutes%60,'minute')}`;
  return unit(minutes,'minute');
}

// A resolved service call is not yet a reflected HA state. Confirm only fields
// the selected adapter exposes, and do not guess which of several new entries is ours.
export function scheduleRequestConfirmed(state, request) {
  if (request.context !== undefined && request.context !== state.context) return false;
  if (request.source === 'ha') {
    if (request.access !== undefined && request.access !== state.haAccess) return false;
    // An unrelated unreadable automation only makes the list incomplete.
    // Confirmation depends on this ID's readback, not the whole list.
    if (!state.haAvailable || state.haFailedIds?.includes(request.id)) return false;
    const schedule=state.schedules.find(row => row.source === 'ha' && row.id === request.id);
    if (request.kind === 'delete') return !schedule && !state.haEntities?.includes(request.id);
    if (request.kind === 'toggle') return !!schedule && schedule.enabledKnown !== false
      && schedule.enabled === request.enabled && (!request.entity || schedule.entity === request.entity)
      && (!request.targetKind || schedule.targetKind === request.targetKind)
      && (!request.mapId || schedule.mapId === request.mapId);
    return !!schedule?.writable && (request.enabled === undefined || schedule.enabled === request.enabled)
      && (!request.naming || JSON.stringify(schedule.naming)===JSON.stringify(request.naming))
      && (!request.roomIds || (schedule.targetKind==='rooms' && (schedule.raw?.alias ?? schedule.name)===request.name && schedule.time===request.time
        && JSON.stringify(schedule.days)===JSON.stringify(request.days) && schedule.mapId===request.mapId
        && JSON.stringify(schedule.backend)===JSON.stringify(request.backend)
        && JSON.stringify(schedule.roomIds)===JSON.stringify(request.roomIds)
        && Object.entries(request.roomSettings).every(([id,settings])=>Object.entries(settings).every(([key,value])=>schedule.roomSettings?.[id]?.[key]===value))))
      && (!request.zone || ((schedule.raw?.alias ?? schedule.name)===request.name && schedule.time===request.time
        && JSON.stringify(schedule.days)===JSON.stringify(request.days)
        && JSON.stringify(schedule.rectangle)===JSON.stringify(request.zone.rectangle)
        && JSON.stringify(schedule.settings)===JSON.stringify(request.zone.settings)
        && JSON.stringify(schedule.backend)===JSON.stringify(request.zone.backend)));
  }
  if (!state.available) return false;
  if (request.kind === 'delete') return (state.nativeInSync ?? state.inSync) !== false && !state.schedules.some(schedule => schedule.id === request.id);
  const matches = schedule => {
    if (request.enabled !== undefined && schedule.enabled !== request.enabled) return false;
    if (request.time !== undefined && schedule.time !== request.time) return false;
    if (request.days && weekdays.some(day => schedule.days.includes(day) !== request.days.includes(day))) return false;
    if (request.roomIds && (schedule.roomSelectionKnown === false || schedule.roomSelectionComplete === false
      || JSON.stringify(schedule.roomIds) !== JSON.stringify(request.roomIds)
      || (schedule.roomMapKnown !== false && schedule.mapId !== request.mapId))) return false;
    return state.roomSettingsKnown === false || Object.entries(request.roomSettings ?? {}).every(([id,settings]) =>
      Object.entries(settings).every(([key,value]) => schedule.roomSettings?.[id]?.[key] === value));
  };
  if (request.kind === 'create') return state.schedules.filter(schedule => (schedule.source??'dyson')==='dyson'
    && !request.previousIds.includes(schedule.id) && matches(schedule)).length === 1;
  const schedule = state.schedules.find(schedule => schedule.id === request.id);
  return !!schedule && matches(schedule);
}
export const scheduleStyles = `
.actions.with-schedules{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);flex-direction:row}
.room-secondary-actions{display:flex;gap:8px;min-width:0}.actions .schedule-create{flex:0 0 38px;padding:6px;display:flex;align-items:center;justify-content:center}
.room-secondary-actions button{min-width:0}.schedule-create ha-icon{--mdc-icon-size:22px}
.schedules{padding:8px var(--dp-padding,24px) 18px;container:dyson-schedules / inline-size}
.schedule-countdown{margin:0 0 6px;font-size:12px;line-height:1.4;color:var(--dp-muted);font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.schedule-row{display:grid;grid-template-columns:minmax(44px,15%) minmax(0,1fr);border:1px solid var(--dp-line);border-radius:18px;background:var(--dp-modern-surface,var(--dp-soft));flex-shrink:0;min-width:0;box-sizing:border-box}
.schedule-copy{display:block;min-width:0;container:dyson-schedule-copy / inline-size}.schedule-main{display:flex;align-items:center;gap:16px;min-width:0}
.schedule-time-value{font-size:30px;font-weight:700;line-height:1.2;font-variant-numeric:tabular-nums;letter-spacing:-.6px;white-space:nowrap;padding-right:16px;border-right:1px solid var(--dp-line)}
.schedule-weekdays{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;flex:1;width:100%;max-width:316px;min-width:0}
.schedule-day{display:flex;align-items:center;justify-content:center;min-height:32px;min-width:0;padding:2px;border:1px solid var(--dp-line);border-radius:8px;font-size:13px;white-space:nowrap;color:var(--dp-muted);box-sizing:border-box}
.schedule-day.selected{background:color-mix(in srgb,var(--dp-muted) 38%,var(--dp-bg));color:var(--dp-text)}
.schedule-row.enabled .schedule-day.selected{background:var(--dp-accent);border-color:var(--dp-accent);color:var(--text-primary-color,#fff)}
.schedule-room-selection{display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:12px 0 0;padding:0;font-size:13px;color:var(--dp-muted);overflow-wrap:anywhere}
.schedule-room-chip{display:inline-flex;align-items:center;gap:7px;max-width:100%;padding:4px 9px;border:1px solid var(--dp-line);border-radius:9px;background:color-mix(in srgb,var(--dp-muted) 8%,transparent);color:var(--dp-text);box-sizing:border-box}
.schedule-room-chip::before{content:'';width:9px;height:9px;flex:none;border-radius:50%;background:var(--room-color)}
.schedule-room-chip.has-phase-dots::before{display:none}
.schedule-room-chip span{min-width:0;overflow-wrap:anywhere}
.schedule-toggle-target{position:relative;display:flex;align-items:center;justify-content:center;align-self:stretch;min-width:44px;min-height:44px;cursor:pointer}
.schedule-source{position:absolute;bottom:calc(50% + 20px);inset-inline:0;text-align:center;font-size:10px;line-height:12px;color:var(--dp-muted);pointer-events:none}
.schedule-name{display:block;margin:16px 0;font-size:13px}.schedule-name span{display:block;margin-bottom:6px}.schedule-name input{width:100%;min-width:0;font:inherit;font-size:16px;padding:8px 10px;color:var(--primary-text-color);background:var(--dp-bg);border:1px solid var(--dp-line);border-radius:8px}
.schedule-name label{display:block;margin-bottom:6px}.schedule-name-controls{display:flex;align-items:center;gap:6px}.schedule-name-controls input{flex:1}.schedule-name-controls button{display:flex;align-items:center;justify-content:center;flex:0 0 42px;padding:6px;min-height:42px}
.schedule-zone-heading{margin:16px 0 0;font-size:14px}.schedule-zone-note{margin-top:8px}
.schedule-toggle-target input[type=checkbox]{position:absolute;width:1px;height:1px;margin:0;opacity:0}
.schedule-toggle-target input:checked+.selection-circle{background:var(--dp-bg);border:3px solid ${ROOM_COLORS[0]};color:var(--primary-text-color)}
.schedule-toggle-target input:focus-visible+.selection-circle{outline:2px solid var(--dp-accent);outline-offset:4px}
.schedule-toggle-target:has(input:disabled){cursor:default}.schedule-toggle-target input:disabled+.selection-circle{opacity:.5}
.schedule-toggle-spinner{position:absolute;width:19px;height:19px;border:2px solid var(--dp-line);border-top-color:var(--dp-accent);border-radius:50%;animation:schedule-spin .7s linear infinite;pointer-events:none}
@keyframes schedule-spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.schedule-toggle-spinner{animation:none;border-right-color:var(--dp-accent)}}
.schedule-row .schedule-menu-trigger{display:grid;grid-template-columns:minmax(0,1fr) 24px;align-items:center;gap:12px;min-width:0;min-height:44px;padding:18px 4px 18px 0;border:0;border-radius:0;border-top-right-radius:inherit;border-bottom-right-radius:inherit;background:transparent;text-align:left;white-space:normal}
.schedule-menu-trigger svg{display:block;width:24px;height:24px;fill:currentColor}
.schedule-row .schedule-readonly{grid-template-columns:minmax(0,1fr);padding-inline-end:12px;color:var(--dp-text)}
.schedule-list{display:flex;flex-direction:column;gap:12px;overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable}
.schedule-list.mobile-natural-schedules{max-height:none;overflow:visible;overscroll-behavior:auto;scrollbar-gutter:auto}
.schedule-menu-overlay{position:absolute;inset:0;z-index:12;border-radius:inherit}
.schedule-menu-panel{position:absolute;min-width:160px;max-width:calc(100% - 16px);padding:5px;background:var(--dp-modern-surface,var(--dp-bg));border:1px solid var(--dp-line);border-radius:12px;box-shadow:0 5px 20px #0004;box-sizing:border-box}
.schedule-menu-panel button{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:8px 12px;border:0;border-radius:7px;background:transparent;text-align:left}
.schedule-menu-panel button:hover,.schedule-menu-panel button:focus-visible{background:var(--dp-soft)}
.schedule-menu-panel.mobile-schedule-menu{max-width:var(--mobile-menu-width);max-height:var(--mobile-menu-height);overflow-y:auto;overscroll-behavior:contain}
@container dyson-schedules (max-width:600px){.schedule-row{border-radius:15px}.schedule-row .schedule-menu-trigger{padding-top:14px;padding-bottom:14px;gap:8px}.schedule-main{gap:10px}.schedule-time-value{font-size:25px;padding-right:12px}.schedule-room-selection{margin-top:10px;font-size:12px}.schedule-room-chip{padding:4px 7px}}
@container dyson-schedule-copy (max-width:296px){.schedule-main{display:grid}.schedule-time-value{padding:0;border:0}.schedule-weekdays{gap:4px}}
.schedule-delete{color:var(--error-color,#b3261e)}.schedule-dialog .schedule-delete-confirm{background:var(--error-color,#b3261e);border-color:transparent;color:var(--text-primary-color,#fff)}
.schedule-note{font-size:13px;line-height:1.5;overflow-wrap:anywhere}.schedule-warning{padding:10px;border:1px solid var(--warning-color,#b87900);border-radius:10px;background:var(--dp-soft)}
.ha-schedule-issues{margin:8px 0 0;padding-inline-start:20px}.ha-schedule-issues li+li{margin-top:8px}.ha-schedule-issues a{color:var(--dp-accent);text-underline-offset:2px}
.schedule-overlay{position:absolute;inset:0;z-index:20;background:#0007;padding:12px;display:flex;align-items:flex-start;justify-content:center;overflow:auto;border-radius:var(--ha-card-border-radius,12px)}
.schedule-dialog{background:var(--dp-modern-surface,var(--dp-bg));border:1px solid var(--dp-line);border-radius:14px;padding:16px;width:100%;max-width:480px;box-sizing:border-box}
.schedule-dialog header{display:flex;align-items:center;justify-content:space-between;padding:0;gap:8px}.schedule-dialog h3{margin:0;font-size:17px}.schedule-dialog header button{padding:6px;display:flex}
.schedule-dialog fieldset{border:0;padding:0;margin:16px 0}.schedule-dialog legend{font-size:13px;margin-bottom:8px}.schedule-days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}
.schedule-days label{display:flex;flex-direction:column;align-items:center;gap:5px;font-size:12px;min-width:0}.schedule-time{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:13px}
.schedule-time button{display:flex;align-items:center;gap:8px;min-width:0;font-variant-numeric:tabular-nums}
.schedule-time-picker{box-sizing:border-box;max-width:100%;min-width:0;margin-top:12px;padding:12px;border:1px solid var(--dp-line);border-radius:10px;background:var(--dp-bg)}
.schedule-time-columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.schedule-time-column{min-width:0;font-size:13px}.schedule-time-column>span{display:block;margin-bottom:6px}
.schedule-time-options{position:relative;max-height:160px;overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable;border:1px solid var(--dp-line);border-radius:8px;padding:4px}
.schedule-time-options button{display:block;width:100%;min-height:36px;padding:5px;border:0;border-radius:6px;background:transparent;font-variant-numeric:tabular-nums}
.schedule-time-options button[aria-pressed=true]{background:var(--dp-accent);color:var(--text-primary-color,#fff)}
.schedule-time-picker .actions{flex-direction:row;gap:8px}.schedule-time-picker .actions button{min-height:40px;padding:7px;font-size:13px}
.schedule-dialog .actions{display:flex;margin-top:16px}.schedule-dialog .actions button{min-width:0}.schedule-dialog [role=status]:empty{display:none}
.schedule-overlay:has(>.schedule-room-editor){padding:4px}
.schedule-overlay.mobile-schedule-overlay{inset:auto;top:var(--mobile-dialog-top);left:var(--mobile-dialog-left);width:var(--mobile-dialog-width);height:var(--mobile-dialog-height);box-sizing:border-box;overscroll-behavior:contain}
/* Use the same card container/breakpoint as the planner, not a narrower inner container. */
.schedule-dialog.schedule-room-editor{max-width:none}
.schedule-room-heading{font-size:14px;margin:16px 0 8px}
:host .schedule-dialog .schedule-room-list{padding:0;margin:10px 0 0;list-style:none}
:host([data-theme=modern]) .schedule-dialog .schedule-room-list{padding:0}
.schedule-room-list .pick{position:relative;flex:0 0 44px;min-width:44px;min-height:44px;justify-content:center;cursor:pointer}
.schedule-room-list .pick input{position:absolute;width:1px;height:1px;opacity:0}
.schedule-room-list .room-settings-toggle{flex:1;min-width:0;display:flex;align-items:center;justify-content:space-between;gap:8px;text-align:left;white-space:normal;padding:0 4px;border:0;background:transparent}
.schedule-room-summary strong,.schedule-room-summary small{display:block}.schedule-room-summary small{font-size:12px;font-weight:normal;color:var(--dp-muted);margin-top:4px}
.schedule-room-list .fields{min-width:0}.schedule-room-list .field{min-width:0}
:host([data-theme]) .schedule-dialog footer.schedule-footer{margin:16px 0 0;padding:12px 0 0}
.schedule-dialog .schedule-footer .actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin-top:0}
`;

// Shared schedule UI. Native plans use their adapter; HA room/zone plans use the config API.
export const scheduleCardMethods = {
  scheduleScroller() {
    if (this._paintedView !== 'schedules' || (this.matchesMobilePlanningLayout?.() && !this.hasAttribute('fixed-height'))) return null;
    if (this._manualHeightLayout?.view === 'schedules') {
      const manual = this.manualHeightScroller?.();
      if (manual) return manual;
    }
    const root = this.shadowRoot;
    return root.querySelector('ha-card')?.classList.contains('planning-height-overflow')
      ? root.querySelector('.schedules') : root.querySelector('.schedule-list');
  },
  trackScheduleScroll() {
    if (this._scheduleScrollListener) return;
    // Capture follows the current physical owner through list/section/manual
    // swaps. The listener belongs to this shadow root, never the dashboard.
    this._scheduleScrollListener = event => {
      const scroller = this.scheduleScroller();
      if (!scroller?.isConnected || event.target !== scroller) return;
      this.scheduleScrollTop = scroller.scrollTop; this.updateScheduleMenu();
    };
    this.shadowRoot.addEventListener('scroll',this._scheduleScrollListener,{capture:true,passive:true});
  },
  mobileScheduleBounds() {
    const card = this.shadowRoot.querySelector('ha-card');
    if (!card) return null;
    const win = this.ownerDocument.defaultView, viewport = win.visualViewport;
    const left = viewport?.offsetLeft ?? 0, top = viewport?.offsetTop ?? 0;
    const visible = {left,top,right:left+(viewport?.width ?? win.innerWidth),bottom:top+(viewport?.height ?? win.innerHeight)};
    const bounds = card.getBoundingClientRect();
    visible.left=Math.max(visible.left,bounds.left); visible.top=Math.max(visible.top,bounds.top);
    visible.right=Math.min(visible.right,bounds.right); visible.bottom=Math.min(visible.bottom,bounds.bottom);
    for (const ancestor of scheduleAncestors(card).slice(1)) {
      // Root overflow clips the visual viewport, not a second scrolled box.
      if (ancestor===this.ownerDocument.scrollingElement) continue;
      const css = getComputedStyle(ancestor), box = ancestor.getBoundingClientRect();
      if (/^(auto|scroll|hidden|clip)$/.test(css.overflowX)) {
        visible.left=Math.max(visible.left,box.left+ancestor.clientLeft);
        visible.right=Math.min(visible.right,box.left+ancestor.clientLeft+ancestor.clientWidth);
      }
      if (/^(auto|scroll|hidden|clip)$/.test(css.overflowY)) {
        visible.top=Math.max(visible.top,box.top+ancestor.clientTop);
        visible.bottom=Math.min(visible.bottom,box.top+ancestor.clientTop+ancestor.clientHeight);
      }
    }
    return visible;
  },
  clearMobileScheduleViewport({discardReturn=false} = {}) {
    const state = this._mobileScheduleViewport;
    if (state) {
      cancelAnimationFrame(state.frame);
      for (const target of state.targets) target.removeEventListener('scroll',state.changed,true);
      state.win.removeEventListener('resize',state.changed);
      state.win.visualViewport?.removeEventListener('resize',state.changed);
      state.observer.disconnect();
      state.overlay?.classList.remove('mobile-schedule-overlay');
      state.menu?.classList.remove('mobile-schedule-menu');
      for (const key of ['--mobile-dialog-top','--mobile-dialog-left','--mobile-dialog-width','--mobile-dialog-height']) state.overlay?.style.removeProperty(key);
      for (const key of ['--mobile-menu-width','--mobile-menu-height']) state.menu?.style.removeProperty(key);
    }
    this._mobileScheduleViewport = null;
    if (discardReturn) {
      this._mobileScheduleReturn = null;
      cancelAnimationFrame(this._mobileScheduleRestore?.frame); this._mobileScheduleRestore=null;
    }
  },
  captureMobileScheduleScroll() {
    const win = this.ownerDocument.defaultView, card = this.shadowRoot.querySelector('ha-card');
    return {config:this.config,view:this._paintedView,win,x:win.scrollX,y:win.scrollY,
      ancestors:scheduleAncestors(card).filter(node=>node!==this.ownerDocument.body && node!==this.ownerDocument.documentElement)
        .map(node=>[node,node.scrollLeft,node.scrollTop])};
  },
  queueMobileScheduleScroll(saved) {
    cancelAnimationFrame(this._mobileScheduleRestore?.frame);
    const state = this._mobileScheduleRestore = {saved,frame:null};
    const restore = () => {
      if (this._mobileScheduleRestore!==state || !this.isConnected || saved.config!==this.config || saved.view!==this._paintedView) return;
      for (const [node,x,y] of saved.ancestors) if (node.isConnected) { node.scrollLeft=x; node.scrollTop=y; }
      saved.win.scrollTo(saved.x,saved.y);
    };
    // A gesture after this immediate restoration owns the subsequent offsets.
    restore();
    const baseline = {x:saved.win.scrollX,y:saved.win.scrollY,
      ancestors:saved.ancestors.filter(([node])=>node.isConnected).map(([node])=>[node,node.scrollLeft,node.scrollTop])};
    state.frame=requestAnimationFrame(()=>{
      const unchanged = saved.win.scrollX===baseline.x && saved.win.scrollY===baseline.y
        && baseline.ancestors.every(([node,x,y])=>node.isConnected && node.scrollLeft===x && node.scrollTop===y);
      if (unchanged) restore();
      if(this._mobileScheduleRestore===state)this._mobileScheduleRestore=null;
    });
  },
  restoreMobileScheduleScroll() {
    const saved = this._mobileScheduleReturn;
    this._mobileScheduleReturn = null;
    if (!saved || !this.isConnected || saved.config!==this.config) return;
    this.queueMobileScheduleScroll(saved);
  },
  syncMobileScheduleViewport() {
    if (!this.scheduleDialog && this._mobileScheduleReturn) this.restoreMobileScheduleScroll();
    const overlay = this.shadowRoot.querySelector('.schedule-overlay');
    const menu = this.shadowRoot.querySelector('.schedule-menu-panel');
    const mobile = !this._zoneFullscreen && this.matchesMobilePlanningLayout?.();
    if (!mobile || (!overlay && !menu)) {
      this.clearMobileScheduleViewport();
      return;
    }
    const card = this.shadowRoot.querySelector('ha-card'), win = this.ownerDocument.defaultView;
    if (this.scheduleDialog && !this._mobileScheduleReturn) {
      this._mobileScheduleReturn = this.captureMobileScheduleScroll();
    }
    let state = this._mobileScheduleViewport;
    if (!state || state.overlay!==overlay || state.menu!==menu) {
      this.clearMobileScheduleViewport();
      state = this._mobileScheduleViewport = {overlay,menu,win,frame:null};
      state.changed = () => {
        if (this._mobileScheduleViewport!==state || !this.isConnected || state.frame) return;
        state.frame=requestAnimationFrame(()=>{
          state.frame=null;
          if (this._mobileScheduleViewport!==state || !this.isConnected) return;
          this.syncMobileScheduleViewport(); this.updateScheduleMenu();
        });
      };
      state.targets = [...new Set([this.ownerDocument,this.shadowRoot,win.visualViewport,...scheduleAncestors(card)])].filter(Boolean);
      for (const target of state.targets) target.addEventListener('scroll',state.changed,{capture:true,passive:true});
      win.addEventListener('resize',state.changed,{passive:true});
      win.visualViewport?.addEventListener('resize',state.changed,{passive:true});
      state.observer=new ResizeObserver(state.changed);
      for (const node of [card,overlay?.querySelector('.schedule-dialog'),menu].filter(Boolean)) state.observer.observe(node);
    }
    if (overlay) {
      const visible = this.mobileScheduleBounds(), bounds = card.getBoundingClientRect();
      overlay.classList.add('mobile-schedule-overlay');
      for (const [key,value] of Object.entries({top:Math.max(0,visible.top-bounds.top-card.clientTop),
        left:Math.max(0,visible.left-bounds.left-card.clientLeft),width:Math.max(1,visible.right-visible.left-2),height:Math.max(1,visible.bottom-visible.top-2)})) {
        scheduleCssValue(overlay,`--mobile-dialog-${key}`,`${value}px`);
      }
    }
  },
  nativeScheduleState() {
    return this.adapter.scheduleState?.(this._hass, this.registry, this.config.entity) ?? { supported:false, schedules:[] };
  },
  getScheduleState() {
    const native=this.nativeScheduleState(),ha=this.haZoneScheduleState?.();
    if (!ha?.supported) return native;
    const nativeKnown=!native.supported || native.inSync===true;
    const nativeCountKnown=!native.supported || (native.available && Number.isSafeInteger(native.enabledCount) && native.enabledCount>=0);
    const countComplete=nativeCountKnown && ha.complete && ha.schedules.every(row=>row.enabledKnown!==false);
    const countAvailable=native.available || ha.available;
    const nativeCount=!native.supported || !native.available ? 0 : nativeCountKnown ? native.enabledCount : (native.schedules??[]).filter(row=>row.enabled).length;
    const haCount=ha.available ? ha.schedules.filter(row=>row.enabled).length : 0;
    return {...native,supported:native.supported || ha.supported,available:native.available || ha.available,
      writable:native.writable || ha.writable,context:this.adapter.roomContext(this._hass,this.config.entity,this.registry),
      mapId:String(this.adapter.mapId(this._hass,this.config.entity,this.registry) ?? ''),
      inSync:nativeKnown && ha.complete ? true : false,
      nativeAvailable:native.available,nativeInSync:native.inSync,haAvailable:ha.available,haComplete:ha.complete,
      haAccess:this.haScheduleAccessKey?.(),
      haEntities:ha.entities,haFailedIds:ha.failedIds,
      schedules:[...(native.schedules ?? []).map(row => ({...row,source:'dyson'})),...ha.schedules],
      enabledCount:countAvailable ? nativeCount+haCount : null,
      enabledCountIsMinimum:!!countAvailable && !countComplete};
  },
  updateScheduleCountdown() {
    const line = this.shadowRoot.querySelector('.schedule-countdown');
    if (!line) return;
    const state = this.getScheduleState(), timeZone = this._hass?.config?.time_zone, now = Date.now();
    const signature = JSON.stringify([timeZone,state.available,state.inSync,state.schedules.map(({id,enabled,days,time,repeat}) => [id,enabled,days,time,repeat])]);
    let cached = this._scheduleCountdown;
    if (!cached || cached.signature !== signature || now < cached.checkedAt || (cached.next.timestamp !== null && cached.next.timestamp <= now)) {
      cached = this._scheduleCountdown = {signature, checkedAt:now, next:nextScheduledClean(state,timeZone,now)};
    }
    const next = cached.next;
    let text, title;
    if (next.timestamp !== null) {
      text = this.t(next.knownOnly ? 'Next known cleaning in {duration}' : 'Next cleaning in {duration}',
        {duration:scheduleCountdownDuration(next.timestamp,now,this.language)});
      const date = new Intl.DateTimeFormat(this.language,{timeZone,weekday:'long',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZoneName:'short'}).format(next.timestamp);
      title = `${text}\n${date} (${timeZone})\n${this.t('Calculated from reported weekly schedules; actual execution may differ.')}`;
    } else {
      text = this.t(next.reason === 'inactive' ? 'No active schedules' : next.reason === 'unknown' ? 'Next cleaning unknown' : 'Next cleaning unavailable');
      title = next.reason === 'timezone' ? this.t('The Home Assistant time zone is unavailable.') : text;
    }
    if (line.textContent !== text) line.textContent = text;
    if (line.title !== title) { line.title = title; line.setAttribute('aria-label',title); }
  },
  canOfferScheduleCreation() {
    const state = this.nativeScheduleState();
    return (state.supported && state.createSupported !== false) || !!this.haRoomScheduleSupport?.();
  },
  scheduleCreationReady() {
    const state = this.nativeScheduleState();
    return (state.createSupported !== false && state.writable && (state.creationUsesSelectedRooms ? state.createReady && this.selected.length > 0 : !!this.model?.mapId))
      || (!!this.haRoomScheduleWritable?.() && /^[1-9]\d*$/.test(String(this.adapter.mapId(this._hass,this.config.entity,this.registry))) && this.selected.length>0);
  },
  scheduleWeekdays() {
    return scheduleWeekdayOrder(this._hass?.locale, this._hass?.language ?? this.language);
  },
  scheduleDaysText(days) {
    const format = new Intl.DateTimeFormat(this.language, { weekday:'short', timeZone:'UTC' });
    return this.scheduleWeekdays().filter(d => days.includes(d)).map(d => format.format(new Date(Date.UTC(2024,0,1 + weekdays.indexOf(d))))).join(', ');
  },
  scheduleWeekdaysHtml(schedule) {
    const short = new Intl.DateTimeFormat(this.language,{weekday:'short',timeZone:'UTC'});
    const long = new Intl.DateTimeFormat(this.language,{weekday:'long',timeZone:'UTC'});
    return `<span class="schedule-weekdays" role="img" aria-label="${escapeHtml(this.scheduleDaysText(schedule.days))}">${this.scheduleWeekdays().map(day => {
      const date = new Date(Date.UTC(2024,0,1+weekdays.indexOf(day)));
      return `<span class="schedule-day ${schedule.days.includes(day) ? 'selected' : ''}" aria-hidden="true" title="${escapeHtml(long.format(date))}">${escapeHtml(short.format(date).replace(/\.$/,'').slice(0,2))}</span>`;
    }).join('')}</span>`;
  },
  scheduleRoomChipsHtml(schedule, state) {
    if (schedule.source === 'ha' && schedule.targetKind!=='rooms') {
      const mode=this.adapter.ZONE_CHOICES?.mode.find(([,value])=>value===schedule.settings?.clean_type)?.[0] ?? null;
      const sameMap=schedule.mapId!=null && String(schedule.mapId)===String(this.roomColorMapId);
      const appearance=this.colorsForRoom(null,0,schedule.mapId,sameMap ? mode : null);
      return `<span class="schedule-room-selection" id="schedule-rooms-${schedule.id}" role="list"><span class="schedule-room-chip${appearance.colors.length===2 ? ' has-phase-dots' : ''}" role="listitem" style="--room-color:${appearance.color}">${this.phaseDotsHtml(appearance.colors)}<span>${escapeHtml(schedule.zoneLabel??schedule.name)}</span></span></span>`;
    }
    if (!(schedule.roomSelectionKnown ?? state.roomSelectionKnown)) return `<span class="schedule-room-selection" id="schedule-rooms-${schedule.id}">${this.ht('Selected rooms are not reported by this integration. Check them in MyDyson.')}</span>`;
    const rooms = this.model.rooms.filter(room => !room.excluded);
    const sameMap = schedule.roomMapKnown !== false && (schedule.mapId == null || String(schedule.mapId) === String(this.roomColorMapId));
    const note = schedule.roomSelectionComplete === false ? 'The selected room list is incomplete. Check it in MyDyson.'
      : schedule.roomSelectionComplete === true && !schedule.rooms.length ? 'No rooms selected.' : null;
    return `<span class="schedule-room-selection" id="schedule-rooms-${schedule.id}" role="list">${schedule.rooms.map((name,index) => {
      const matches = sameMap ? this.model.rooms.filter(room => schedule.roomIds?.[index] ? room.roomId === schedule.roomIds[index] : room.name === name) : [];
      const room = matches.length === 1 ? matches[0] : undefined;
      const match = rooms.indexOf(room);
      const rank = match >= 0 ? match : [...name].reduce((sum,char) => sum + char.codePointAt(0),0);
      const mode = schedule.roomSettings?.[schedule.roomIds?.[index]]?.cleaning_mode ?? null;
      const appearance = this.colorsForRoom(room, rank, schedule.mapId ?? this.roomColorMapId, sameMap ? mode : null);
      return `<span class="schedule-room-chip${appearance.colors.length === 2 ? ' has-phase-dots' : ''}" role="listitem" style="--room-color:${appearance.color}">${this.phaseDotsHtml(appearance.colors)}<span>${escapeHtml(name)}</span></span>`;
    }).join('')}${note ? `<span role="listitem">${this.ht(note)}</span>` : ''}</span>`;
  },
  scheduleMenuHtml(state) {
    const schedule = state.schedules.find(schedule => schedule.id === this.scheduleMenu);
    if (this.scheduleMenu == null || this.scheduleDialog || this.consumablesOpen || !this.scheduleCanEdit(schedule)
        || !state.schedules.some(schedule => schedule.id === this.scheduleMenu)) { this.scheduleMenu = null; return ''; }
    const id = this.scheduleMenu;
    return `<div class="schedule-menu-overlay"><div class="schedule-menu-panel" id="schedule-actions-${id}" role="menu" aria-labelledby="schedule-menu-${id}">
      <button role="menuitem" data-schedule-edit="${id}" data-focus="schedule-edit-${id}"><ha-icon icon="mdi:pencil-outline" aria-hidden="true"></ha-icon>${this.ht('Edit schedule')}</button>
      ${this.scheduleCanDelete(schedule) ? `<button role="menuitem" class="schedule-delete" data-schedule-delete="${id}" data-focus="schedule-delete-${id}"><ha-icon icon="mdi:trash-can-outline" aria-hidden="true"></ha-icon>${this.ht('Delete schedule')}</button>` : ''}
    </div></div>`;
  },
  closeScheduleMenu(focus = false) {
    const id = this.scheduleMenu; this.scheduleMenu = null;
    const overlay = this.shadowRoot.querySelector('.schedule-menu-overlay');
    if (overlay) { overlay.remove(); this._html = null; }
    const trigger = this.shadowRoot.querySelector(`[data-schedule-menu="${id}"]`);
    trigger?.setAttribute('aria-expanded','false');
    if (focus) trigger?.focus({preventScroll:true});
    this.syncMobileScheduleViewport();
  },
  updateScheduleMenu() {
    this.syncMobileScheduleViewport();
    const panel = this.shadowRoot.querySelector('.schedule-menu-panel');
    if (!panel) return;
    const trigger = this.shadowRoot.querySelector(`[data-schedule-menu="${this.scheduleMenu}"]`);
    if (!trigger || trigger.disabled) { this.closeScheduleMenu(); return; }
    const card = this.shadowRoot.querySelector('ha-card').getBoundingClientRect(), anchor = trigger.getBoundingClientRect();
    const list = (this.scheduleScroller() ?? this.shadowRoot.querySelector('.schedule-list')).getBoundingClientRect();
    if (anchor.bottom <= list.top || anchor.top >= list.bottom) { this.closeScheduleMenu(); return; }
    if (this._mobileScheduleViewport) {
      const visible = this.mobileScheduleBounds();
      if (anchor.bottom<=visible.top || anchor.top>=visible.bottom || visible.right<=visible.left) { this.closeScheduleMenu(); return; }
      panel.classList.add('mobile-schedule-menu');
      scheduleCssValue(panel,'--mobile-menu-width',`${Math.max(1,visible.right-visible.left-16)}px`);
      scheduleCssValue(panel,'--mobile-menu-height',`${Math.max(1,visible.bottom-visible.top-16)}px`);
      const width=panel.offsetWidth, height=panel.offsetHeight;
      const left=Math.max(visible.left+8,Math.min(anchor.right-width,visible.right-width-8));
      const below=anchor.bottom+4;
      const top=Math.max(visible.top+8,Math.min(below+height<=visible.bottom-8 ? below : anchor.top-height-4,visible.bottom-height-8));
      panel.style.left=`${left-card.left}px`; panel.style.top=`${top-card.top}px`;
      return;
    }
    const width = panel.offsetWidth, height = panel.offsetHeight;
    panel.style.left = `${Math.max(8,Math.min(anchor.right-card.left-width,card.width-width-8))}px`;
    const below = anchor.bottom-card.top+4;
    panel.style.top = `${Math.max(8,Math.min(below+height <= card.height-8 ? below : anchor.top-card.top-height-4,card.height-height-8))}px`;
  },
  scheduleTimePickerHtml() {
    const picker = this.scheduleDialog?.timePicker;
    if (!picker) return '';
    return `<section class="schedule-time-picker" role="group" aria-label="${this.ht('Choose time')}"><div class="schedule-time-columns">${[['hour','Hour',24],['minute','Minute',60]].map(([part,label,count]) => `<div class="schedule-time-column"><span id="schedule-time-${part}-label">${this.ht(label)}</span><div class="schedule-time-options" role="group" aria-labelledby="schedule-time-${part}-label">${Array.from({length:count},(_,value) => `<button data-schedule-time-part="${part}" data-schedule-time-value="${value}" data-focus="schedule-time-${part}-${value}" aria-pressed="${picker[part] === value}" tabindex="${picker[part] === value ? 0 : -1}">${String(value).padStart(2,'0')}</button>`).join('')}</div></div>`).join('')}</div><div class="actions"><button data-schedule-action="time-cancel" data-focus="schedule-time-cancel">${this.ht('Cancel')}</button><button class="start" data-schedule-action="time-apply" data-focus="schedule-time-apply">${this.ht('Apply time')}</button></div></section>`;
  },
  updateScheduleTimePicker() {
    const picker = this.scheduleDialog?.timePicker;
    if (!picker) return;
    for (const list of this.shadowRoot.querySelectorAll('.schedule-time-options')) {
      for (const option of list.querySelectorAll('[data-schedule-time-part]')) {
        const selected = Number(option.dataset.scheduleTimeValue) === picker[option.dataset.scheduleTimePart];
        option.setAttribute('aria-pressed', String(selected)); option.tabIndex = selected ? 0 : -1;
        option.disabled = !!this.scheduleSending;
      }
      if (!list.dataset.positioned) {
        const selected = list.querySelector('[aria-pressed="true"]');
        list.scrollTop = selected.offsetTop - (list.clientHeight - selected.offsetHeight) / 2;
        list.dataset.positioned = 'true';
      }
    }
  },
  chooseScheduleTime(part, value) {
    const picker = this.scheduleDialog?.timePicker;
    if (!picker || this.scheduleSending || !['hour','minute'].includes(part)
        || !Number.isInteger(value) || value < 0 || value >= (part === 'hour' ? 24 : 60)) return;
    picker[part] = value; this.updateScheduleTimePicker();
  },
  scheduleTimeAction(action) {
    const dialog = this.scheduleDialog;
    if (!dialog || this.scheduleSending) return;
    if (action === 'time-open') {
      const [hour,minute] = (dialog.time || '09:00').split(':').map(Number);
      dialog.timePicker = {hour,minute}; this.render();
      this.shadowRoot.querySelector(`[data-schedule-time-part="hour"][aria-pressed="true"]`)?.focus({preventScroll:true});
      this.shadowRoot.querySelector('.schedule-time-picker')?.scrollIntoView({block:'nearest'});
      return;
    }
    if (!dialog.timePicker) return;
    if (action === 'time-apply') {
      dialog.time = [dialog.timePicker.hour,dialog.timePicker.minute].map(value => String(value).padStart(2,'0')).join(':');
      dialog.error = '';
    }
    dialog.timePicker = null; this.render();
    this.shadowRoot.querySelector('[data-schedule-time]')?.focus({preventScroll:true});
  },
  scheduleDeleteOverlayHtml(dialog) {
    return `<div class="schedule-overlay"><section class="schedule-dialog" role="dialog" aria-modal="true" aria-labelledby="schedule-dialog-title" aria-describedby="schedule-delete-description" tabindex="-1">
      <header><h3 id="schedule-dialog-title">${this.ht(dialog.zoneKind==='saved'?'Delete saved zone':'Delete schedule')}</h3><button data-schedule-action="close" data-focus="schedule-close" aria-label="${this.ht('Close')}" ${this.scheduleSending ? 'disabled' : ''}><ha-icon icon="mdi:close" aria-hidden="true"></ha-icon></button></header>
      <p class="schedule-note">${dialog.zoneKind==='saved'?this.ht('Delete saved zone {name}?',{name:dialog.name}):this.ht('Delete schedule {time} ({days})?', {time:dialog.time, days:this.scheduleDaysText(dialog.days)})}</p>
      <p class="schedule-note" id="schedule-delete-description">${this.ht(dialog.zoneKind==='saved'?'This also removes its script from Home Assistant.':dialog.source === 'ha' ? 'This removes the schedule automation from Home Assistant.' : 'This removes the schedule from the robot and MyDyson.')}</p>
      <p class="schedule-note error schedule-dialog-message" role="status" aria-live="polite">${this.ht(dialog.error ?? '')}</p>
      <div class="actions"><button data-schedule-action="close" data-focus="schedule-cancel" ${this.scheduleSending ? 'disabled' : ''}>${this.ht('Cancel')}</button><button class="schedule-delete-confirm" data-schedule-action="confirm" data-focus="schedule-confirm">${this.ht(dialog.zoneKind==='saved'?(this.scheduleSending?'Deleting saved zone …':'Delete saved zone'):this.scheduleSending ? 'Deleting schedule …' : 'Delete schedule')}</button></div>
    </section></div>`;
  },
  scheduleSettingVisible(key, mode) {
    return this.config.always_show_all_settings || !((mode === 'Vacuum' && key === 'water_level')
      || (mode === 'Mop' && key === 'cleaning_strategy'));
  },
  scheduleRoomPlanPayload() {
    const dialog = this.scheduleDialog, plan = structuredClone(dialog.roomPlan);
    plan.settings = Object.fromEntries(Object.entries(plan.settings).flatMap(([id,settings]) => {
      if (!plan.roomIds.includes(id)) return [];
      const mode = settings.cleaning_mode ?? dialog.schedule.roomSettings?.[id]?.cleaning_mode;
      const values = Object.fromEntries(Object.entries(settings).filter(([key]) => this.scheduleSettingVisible(key,mode)));
      return Object.keys(values).length ? [[id,values]] : [];
    }));
    return plan;
  },
  scheduleEditorRooms() {
    const dialog = this.scheduleDialog;
    const options = this.adapter.scheduleRoomOptions?.(this._hass,this.registry,this.config,dialog.schedule);
    const rooms = (options ?? []).filter(room => /^\d+$/.test(room.roomId)).map(room => ({...room,editable:true}));
    for (const id of dialog.schedule.roomIds) if (!rooms.some(room => room.roomId === id)) {
      rooms.push({roomId:id,name:dialog.roomNames[id] ?? id,settings:{},editable:false});
    }
    return {options,rooms};
  },
  scheduleRoomPlanEditable(dialog=this.scheduleDialog) {
    return !!dialog?.roomPlan && (dialog.source==='ha' || !!this.nativeScheduleState().roomSelectionKnown);
  },
  scheduleRoomsHtml() {
    const dialog = this.scheduleDialog;
    if (!this.scheduleRoomPlanEditable(dialog)) return '';
    const {options,rooms} = this.scheduleEditorRooms();
    const disabled = !!this.scheduleSending || !this.scheduleDialogWritable() || !options;
    const modern = this.config.theme === 'modern';
    const ordered=(dialog.source==='ha' || this.nativeScheduleState().roomSelectionOrdered!==false) && this.getRoomPlanningState?.()?.ordered !== false;
    const rows = rooms.map((room,index) => {
      const id = room.roomId, selected = dialog.roomPlan.roomIds.includes(id);
      const values = {...dialog.schedule.roomSettings?.[id],...dialog.roomPlan.settings[id]};
      const open = dialog.expandedRoom === id;
      const fields = Object.entries(ROOM_FIELDS).flatMap(([key,label]) => {
        const field = room.settings[key];
        const omitted = !this.scheduleSettingVisible(key,values.cleaning_mode);
        if (!field?.options?.length || (omitted && !modern)) return [];
        const current = values[key] ?? '';
        if (modern && key !== 'cleaning_mode') {
          const control = this.modernControl(key,this.t(label),room,field,current,disabled || !field.available,`schedule-${id}`,'schedule');
          return omitted ? `<div class="mode-spacer" inert aria-hidden="true">${control}</div>` : control;
        }
        return `<label class="field ${key === 'cleaning_mode' ? 'mode' : ''}"><span>${this.ht(label)}</span><select data-schedule-room-setting="${key}" data-schedule-room="${id}" data-focus="schedule-room-${id}-${key}" ${disabled || !field.available ? 'disabled' : ''}><option value="" ${!current ? 'selected' : ''}>${this.ht('Keep stored setting')}</option>${current && !field.options.includes(current) ? `<option value="${escapeHtml(current)}" selected disabled>${this.ht(current)}</option>` : ''}${field.options.map(value => `<option value="${escapeHtml(value)}" ${current === value ? 'selected' : ''}>${this.ht(value)}</option>`).join('')}</select></label>`;
      }).join('');
      const appearance = this.colorsForRoom(room, index, dialog.schedule.mapId ?? this.roomColorMapId, values.cleaning_mode ?? null);
      return `<section class="room ${selected ? 'selected' : ''} ${open ? 'open' : ''}" role="listitem" ${appearance.colors.length === 2 ? 'data-room-split' : ''} data-schedule-plan-room="${id}" style="${this.roomColorStyle(appearance)};--room-row:${index+1}"><div class="room-head">
        <label class="pick"><input type="checkbox" data-schedule-room-toggle="${id}" data-focus="schedule-room-select-${id}" aria-label="${this.ht('Select {name}',{name:room.name})}" ${selected ? 'checked' : ''} ${disabled || (!room.editable && !selected) ? 'disabled' : ''}><span class="selection-circle" aria-hidden="true">${selected ? ordered ? dialog.roomPlan.roomIds.indexOf(id)+1 : '&#10003;' : ''}</span></label>
        <button class="room-settings-toggle schedule-room-summary" data-schedule-room="${id}" data-schedule-room-action="expand" data-focus="schedule-room-${id}" aria-expanded="${open}" aria-controls="schedule-room-fields-${id}" ${disabled || !room.editable ? 'disabled' : ''}><span class="room-settings-copy"><strong class="name">${escapeHtml(room.name)}</strong><small class="summary">${this.ht(values.cleaning_mode || 'Stored settings not reported')}</small></span><span aria-hidden="true">${open ? '&#8963;' : '&#8250;'}</span></button>
        </div><div class="fields schedule-room-fields" id="schedule-room-fields-${id}" ${open ? '' : 'hidden'}>${fields}</div></section>`;
    }).join('');
    const incomplete = dialog.roomPlan.roomIds.some(id => Object.keys(ROOM_FIELDS).some(key =>
      this.scheduleSettingVisible(key,dialog.roomPlan.settings[id]?.cleaning_mode ?? dialog.schedule.roomSettings?.[id]?.cleaning_mode)
        && !dialog.schedule.roomSettings?.[id]?.[key]));
    return `<div class="schedule-room-area"><h4 class="schedule-room-heading">${this.ht('Rooms and cleaning settings')}</h4>${incomplete ? `<p class="schedule-note">${this.ht('Some stored settings are not reported. Unchanged settings will be preserved.')}</p>` : ''}
      ${!options ? `<p class="schedule-note schedule-warning">${this.ht('Room editing requires the schedule map to be active. You can still change weekdays and time.')}</p>` : ''}
      <div class="rooms ${modern ? 'modern-rooms' : ''} schedule-room-list" role="list" style="--room-count:${rooms.length}">${rows}</div></div>`;
  },
  scheduleRoomAction(action, id) {
    const dialog = this.scheduleDialog;
    if (!dialog?.roomPlan || this.scheduleSending || !this.scheduleDialogWritable() || action !== 'expand') return;
    const room = this.adapter.scheduleRoomOptions?.(this._hass,this.registry,this.config,dialog.schedule)?.find(room => room.roomId === id);
    if (!room) return;
    dialog.expandedRoom = dialog.expandedRoom === id ? null : id;
    this.render();
    this.shadowRoot.querySelector(`[data-focus="schedule-room-${id}"]`)?.focus({preventScroll:true});
  },
  updateSchedulePlanChanged() {
    const dialog = this.scheduleDialog;
    dialog.roomsChanged = JSON.stringify(dialog.roomPlan.roomIds) !== JSON.stringify(dialog.schedule.roomIds)
      || Object.keys(this.scheduleRoomPlanPayload().settings).length > 0;
  },
  haScheduleNameFieldsHtml(dialog) {
    if(dialog.zoneKind==='saved')return `<label class="schedule-name"><span>${this.ht('Zone name')}</span><input type="text" data-schedule-name data-focus="schedule-name" maxlength="100" required value="${escapeHtml(dialog.name)}" ${this.scheduleSending?'disabled':''}></label>`;
    const field=(zone=false)=>{
      const key=zone?'zone-label':'name',label=zone?'Zone name':'Name in Home Assistant',reset=zone?'Use zone dimensions':'Use automatic name';
      const value=zone?dialog.zoneLabel:dialog.name,mode=zone?dialog.zoneLabelMode:dialog.nameMode;
      return `<div class="schedule-name"><label for="schedule-${key}-input">${this.ht(label)}</label><div class="schedule-name-controls"><input id="schedule-${key}-input" type="text" ${zone?'data-schedule-zone-label':'data-schedule-name'} data-focus="schedule-${key}" maxlength="100" required value="${escapeHtml(value??'')}" ${this.scheduleSending?'disabled':''}><button data-schedule-name-reset="${key}" data-focus="schedule-${key}-reset" title="${this.ht(reset)}" aria-label="${this.ht(reset)}" ${mode==='manual'?'':'hidden'} ${this.scheduleSending?'disabled':''}><ha-icon icon="mdi:restore" aria-hidden="true"></ha-icon></button></div></div>`;
    };
    return field()+(dialog.targetKind==='rooms'?'':field(true));
  },
  scheduleOverlayHtml() {
    const dialog = this.scheduleDialog;
    if (!dialog) return '';
    if (dialog.mode === 'delete') return this.scheduleDeleteOverlayHtml(dialog);
    this.syncHaScheduleNames?.();
    const state = this.nativeScheduleState();
    const haZone=dialog.source==='ha' && dialog.targetKind!=='rooms';
    return `<div class="schedule-overlay"><section class="schedule-dialog ${dialog.roomPlan || dialog.source === 'ha' ? 'schedule-room-editor' : ''}" role="dialog" aria-modal="true" aria-labelledby="schedule-dialog-title" tabindex="-1">
      <header><h3 id="schedule-dialog-title">${this.ht(haZone && !dialog.id?'Save zone':dialog.zoneKind==='saved'?'Edit saved zone':dialog.id === undefined ? 'Create schedule' : 'Edit schedule')}</h3><button data-schedule-action="close" data-focus="schedule-close" aria-label="${this.ht('Close')}" ${this.scheduleSending ? 'disabled' : ''}><ha-icon icon="mdi:close" aria-hidden="true"></ha-icon></button></header>
      ${haZone && !dialog.id?`<div class="zone-kind-picker" role="group" aria-label="${this.ht('Save as')}">${[['schedule','Schedule'],['saved','Saved zone']].map(([kind,label])=>`<button data-zone-kind="${kind}" aria-pressed="${dialog.zoneKind===kind}" ${this.scheduleSending?'disabled':''}>${this.ht(label)}</button>`).join('')}</div>`:''}
      ${dialog.id===undefined && dialog.targetKind==='rooms' && this.haRoomScheduleSupport?.()?`<div class="zone-kind-picker" role="group" aria-label="${this.ht('Save in')}">${[['dyson','Dyson',!!state.writable && state.createSupported!==false],['ha','Home Assistant',this.haRoomScheduleWritable()]].map(([source,label,available])=>`<button data-schedule-source="${source}" data-focus="schedule-source-${source}" aria-pressed="${dialog.source===source}" ${this.scheduleSending||!available?'disabled':''}>${this.ht(label)}</button>`).join('')}</div>`:''}
      ${dialog.source === 'ha' ? this.haScheduleNameFieldsHtml(dialog) : ''}
      ${dialog.source==='ha' && dialog.targetKind==='rooms'?`<p class="schedule-note">${this.ht('When this HA schedule runs, its saved settings update the robot’s general room preferences.')}</p><p class="schedule-note">${this.ht('This schedule runs only when its saved map is active and the robot is ready.')}</p>`:''}
      ${dialog.source !== 'ha' && dialog.id === undefined && state.creationUsesStoredRooms ? `<p class="schedule-note schedule-warning">${this.ht("The integration reuses the robot's stored room selection. This card cannot change it. Check the selected rooms in MyDyson after creating the schedule.")}</p>` : ''}
      ${dialog.source !== 'ha' && dialog.id === undefined && state.creationUsesSelectedRooms && !dialog.roomPlan ? `<p class="schedule-note">${this.ht('Selected rooms: {rooms}', {rooms:dialog.rooms.join(', ')})}</p>` : ''}
      ${dialog.zoneKind!=='saved'?`<fieldset aria-label="${this.ht('Weekdays')}" ${this.scheduleSending ? 'disabled' : ''}><div class="schedule-days">${this.scheduleWeekdays().map(day => `<label><span>${escapeHtml(this.scheduleDaysText([day]))}</span><input type="checkbox" data-schedule-day="${day}" data-focus="schedule-${day}" ${dialog.days.includes(day) ? 'checked' : ''}></label>`).join('')}</div></fieldset>
      <div class="schedule-time"><span id="schedule-start-time-label">${this.ht('Start time')}</span><button data-schedule-time data-schedule-action="time-open" data-focus="schedule-time" aria-labelledby="schedule-start-time-label schedule-time-value" aria-expanded="${!!dialog.timePicker}" aria-controls="schedule-time-selection" ${this.scheduleSending ? 'disabled' : ''}><span id="schedule-time-value">${dialog.time ? escapeHtml(dialog.time) : this.ht('Choose time')}</span><ha-icon icon="mdi:clock-outline" aria-hidden="true"></ha-icon></button></div>
      <div id="schedule-time-selection">${this.scheduleTimePickerHtml()}</div>
      <p class="schedule-note">${this.ht('Times use the Home Assistant time zone: {zone}.', {zone:this._hass.config?.time_zone ?? this.t('Unavailable')})}</p>`:''}
      ${haZone ? `<h4 class="schedule-zone-heading">${this.ht('Zone')}</h4><p class="schedule-note schedule-zone-note">${this.ht(dialog.zoneKind==='saved'?'This zone can start only when its saved map is active and the robot is ready.':'This schedule runs only when its saved map is active and the robot is ready.')}</p><dyson-planner-zone data-schedule-zone></dyson-planner-zone>` : this.scheduleRoomsHtml()}
      <p class="schedule-note error schedule-dialog-message" role="status" aria-live="polite">${this.ht(dialog.error ?? '')}</p>
      <footer class="schedule-footer"><div class="actions"><button data-schedule-action="close" data-focus="schedule-cancel" ${this.scheduleSending ? 'disabled' : ''}>${this.ht('Discard')}</button><button class="start" data-schedule-action="confirm" data-focus="schedule-confirm">${this.ht(dialog.zoneKind==='saved'?(this.scheduleSending?'Saving zone …':'Save zone'):this.scheduleSending ? 'Sending schedule …' : dialog.id === undefined ? 'Create schedule' : 'Save schedule')}</button></div></footer>
    </section></div>`;
  },
  updateScheduleDialog() {
    this.syncMobileScheduleViewport();
    this.updateScheduleZoneEditor?.();
    this.syncHaScheduleNames?.();
    this.shadowRoot.querySelector('.planner-content')?.toggleAttribute('inert', !!this.scheduleDialog || !!this.consumablesOpen || !!this.savedZonesOpen);
    const confirm = this.shadowRoot.querySelector('[data-schedule-action="confirm"]');
    if (confirm) confirm.disabled = !!this._previewDialog || !!this.scheduleSending || !this.scheduleDialogWritable()
      || (this.scheduleDialog.mode === 'delete' ? !this.scheduleCanDelete(this.scheduleByToken(this.scheduleDialog.id))
        : (this.scheduleDialog.zoneKind!=='saved' && (!!this.scheduleDialog.timePicker || !this.scheduleDialog.days.length || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(this.scheduleDialog.time)))
          || (this.scheduleDialog.source === 'ha' && (this.scheduleDialog.targetKind==='rooms'? !this.haRoomDialogReady():!this.scheduleDialog.name.trim() || !this.scheduleDialog.zoneReady
            || (this.scheduleDialog.zoneKind!=='saved' && !this.scheduleDialog.zoneLabel?.trim())))
          || ((this.scheduleDialog.id === undefined || this.scheduleDialog.roomsChanged) && this.scheduleRoomPlanEditable() && !this.scheduleDialog.roomPlan.roomIds.length)
          || ((this.scheduleDialog.roomsChanged || this.scheduleDialog.id === undefined) && this.scheduleRoomPlanEditable() && !this.adapter.scheduleRoomOptions?.(this._hass,this.registry,this.config,this.scheduleDialog.schedule)));
    this.updateScheduleTimePicker();
    if (this.scheduleDialog?.roomPlan) this.positionModernPointer();
    const panel = this.shadowRoot.querySelector('.schedule-dialog');
    if (panel && (this.scheduleSending || !panel.contains(this.shadowRoot.activeElement))) {
      (panel.querySelector('button:not(:disabled)') ?? panel).focus({preventScroll:true});
    }
  },
  scheduleInput(event) {
    const dialog = this.scheduleDialog, el = event.target;
    if (!dialog || this.scheduleSending) return;
    // Keep the native slider mounted until the drag is committed, as in the planner.
    if (event.type === 'input' && el.type === 'range') return;
    if (el.hasAttribute('data-schedule-name')){dialog.name=el.value;if(dialog.zoneKind!=='saved')dialog.nameMode='manual';}
    else if(el.hasAttribute('data-schedule-zone-label')){dialog.zoneLabel=el.value;dialog.zoneLabelMode='manual';}
    else if (el.dataset.scheduleDay) dialog.days = weekdays.filter(d => d === el.dataset.scheduleDay ? el.checked : dialog.days.includes(d));
    else if (el.matches('[data-schedule-room-toggle], [data-schedule-room-setting]')) {
      const options = this.adapter.scheduleRoomOptions?.(this._hass,this.registry,this.config,dialog.schedule);
      const id = el.dataset.scheduleRoomToggle ?? el.dataset.scheduleRoom, room = options?.find(room => room.roomId === id);
      if (!this.scheduleDialogWritable() || !options || !dialog.roomPlan) return;
      if (el.hasAttribute('data-schedule-room-toggle')) {
        if (el.checked && (!room || dialog.roomPlan.roomIds.includes(id))) return;
        dialog.roomPlan.roomIds = dialog.roomPlan.roomIds.filter(roomId => roomId !== id);
        if (el.checked) { dialog.roomPlan.roomIds.push(id); dialog.roomNames[id] = room.name; }
      } else {
        const key = el.dataset.scheduleRoomSetting;
        const field = room?.settings[key];
        const value = el.dataset.option ?? (el.type === 'range' ? field?.options[Number(el.value)] : el.value);
        if (!field?.available || !this.scheduleSettingVisible(key,dialog.roomPlan.settings[id]?.cleaning_mode ?? dialog.schedule.roomSettings?.[id]?.cleaning_mode) || (value && !field.options.includes(value))) return;
        if (value && value !== dialog.schedule.roomSettings?.[id]?.[key]) (dialog.roomPlan.settings[id] ??= {})[key] = value;
        else { delete dialog.roomPlan.settings[id]?.[key]; if (!Object.keys(dialog.roomPlan.settings[id] ?? {}).length) delete dialog.roomPlan.settings[id]; }
      }
      this.updateSchedulePlanChanged(); dialog.error = ''; this.render(); return;
    } else return;
    dialog.error = '';
    const message = this.shadowRoot.querySelector('.schedule-dialog-message');
    if (message) message.textContent = '';
    this.updateScheduleDialog();
  },
  openSchedule(id, mode = 'edit') {
    if (this.scheduleByToken(id)?.source === 'ha') {
      if(this.scheduleByToken(id).targetKind==='rooms')this.openHaRoomSchedule(id,mode);else this.openHaZoneSchedule(id,undefined,mode);return;
    }
    if (this._previewDialog || this.busy || this._mapRequest || this.scheduleSending || this.view.active || !this.isConnected) return;
    const state = this.getScheduleState(), schedule = state.schedules.find(s => s.id === id);
    if ((!this.nativeScheduleState().writable && !(id===undefined && this.haRoomScheduleWritable?.())) || (id !== undefined && !schedule) || (mode === 'delete' && (!schedule || !this.nativeScheduleState().deleteSupported))) return;
    if (id === undefined && !this.scheduleCreationReady()) return;
    const context = this.adapter.roomContext(this._hass,this.config.entity,this.registry);
    if (id === undefined && this.draftContext !== context) {
      this.message = uiMessage('A room in your draft is unavailable or ambiguous. Review or discard the draft.');
      this.error = true; this._dismissedNotice = ''; this.render(); return;
    }
    this.closeScheduleMenu();
    this.scheduleDialog = { id, source:'dyson',targetKind:'rooms',name:'',nameMode:'auto',mode, days:schedule ? [...schedule.days] : [], time:schedule?.time ?? '',
      requiresNativeRoomSelection:!!state.creationUsesSelectedRooms && mode!=='delete' && (id===undefined || schedule?.roomPlanEditable!==false),
      ...(id===undefined && this.haRoomScheduleSupport?.()?{haCreateId:newHaRoomId()}:{}),
      selected:[...this.selected], rooms:this.selected.map(entity => this.model.rooms.find(room => roomKey(room) === entity)?.name ?? entity),
      draft:structuredClone(this.settingDraft), context:id === undefined ? this.draftContext : context, config:this.config };
    if (schedule?.roomIds && schedule.roomPlanEditable !== false && this.adapter.scheduleRoomOptions && this.nativeScheduleState().roomSelectionKnown) {
      Object.assign(this.scheduleDialog, {schedule:structuredClone(schedule), roomPlan:{roomIds:[...schedule.roomIds],settings:{}},
        roomNames:Object.fromEntries(schedule.roomIds.map((roomId,index) => [roomId,schedule.rooms[index]])), roomsChanged:false});
    } else if (id === undefined && (state.creationUsesSelectedRooms || this.haRoomScheduleSupport?.()) && this.adapter.scheduleRoomOptions) {
      const rooms = this.model.rooms.filter(room => room.roomId);
      const roomIds = this.selected.map(entity => rooms.find(room => roomKey(room) === entity)?.roomId).filter(Boolean);
      Object.assign(this.scheduleDialog, {schedule:{roomIds:[...roomIds],mapId:String(this.adapter.mapId(this._hass,this.config.entity,this.registry)),
        roomSettings:Object.fromEntries(rooms.map(room => [room.roomId,Object.fromEntries(Object.entries(room.settings).flatMap(([key,field]) => field.options.includes(field.value) ? [[key,field.value]] : []))]))},
        roomPlan:{roomIds,settings:structuredClone(this.settingDraft)},roomNames:Object.fromEntries(rooms.map(room => [room.roomId,room.name])),
        roomEntities:Object.fromEntries(rooms.map(room => [room.roomId,roomKey(room)])),roomsChanged:false});
    }
    if(id===undefined && (!this.nativeScheduleState().writable || this.nativeScheduleState().createSupported===false)
      && this.haRoomScheduleWritable?.())this.scheduleDialog.source='ha';
    this.render();
    this.shadowRoot.querySelector(mode === 'delete' ? '[data-focus="schedule-cancel"]' : '[data-schedule-day]')?.focus({preventScroll:true});
  },
  closeSchedule() {
    if (this.scheduleSending) return;
    const id = this.scheduleDialog?.id;
    const saved=this.scheduleDialog?.zoneKind==='saved' && id;
    this.scheduleDialog = null;
    if(saved){this.savedZonesOpen=true;this._savedListContext=this.savedZoneState().context;}
    this.render();
    this.shadowRoot.querySelector(saved ? `[data-saved-zone-menu="${id}"]` : id === undefined ? '[data-action="schedule-create"]' : `[data-schedule-menu="${id}"]`)?.focus({preventScroll:true});
  },
  scheduleKeydown(event) {
    const menuTrigger = event.target.closest('[data-schedule-menu]');
    if (menuTrigger && !menuTrigger.disabled && ['ArrowDown','ArrowUp'].includes(event.key)) {
      event.preventDefault();
      if (this.scheduleMenu == null) menuTrigger.click();
      const items = this.shadowRoot.querySelectorAll('.schedule-menu-panel button');
      (event.key === 'ArrowUp' ? items[items.length-1] : items[0])?.focus({preventScroll:true});
      return true;
    }
    if (this.scheduleMenu != null) {
      if (event.key === 'Escape' || event.key === 'Tab') {
        if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); }
        this.closeScheduleMenu(true); return true;
      }
      if (['ArrowDown','ArrowUp','Home','End'].includes(event.key)) {
        event.preventDefault();
        const items = [...this.shadowRoot.querySelectorAll('.schedule-menu-panel button')];
        const index = items.indexOf(this.shadowRoot.activeElement);
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length-1
          : (index + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        items[next]?.focus(); return true;
      }
    }
    if (!this.scheduleDialog) return false;
    const option = event.target.closest('[data-schedule-time-part]');
    if (option && ['ArrowUp','ArrowDown','Home','End'].includes(event.key)) {
      event.preventDefault();
      const part = option.dataset.scheduleTimePart, count = part === 'hour' ? 24 : 60;
      const value = event.key === 'Home' ? 0 : event.key === 'End' ? count-1
        : (Number(option.dataset.scheduleTimeValue) + (event.key === 'ArrowDown' ? 1 : -1) + count) % count;
      this.chooseScheduleTime(part,value);
      const next = this.shadowRoot.querySelector(`[data-schedule-time-part="${part}"][data-schedule-time-value="${value}"]`);
      next.focus({preventScroll:true}); next.scrollIntoView({block:'nearest'});
    }
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); this.scheduleDialog.timePicker ? this.scheduleTimeAction('time-cancel') : this.closeSchedule(); }
    if (event.key === 'Tab') {
      const panel=this.shadowRoot.querySelector('.schedule-dialog');
      const items=[...panel.querySelectorAll('*')].flatMap(el => el.matches('[data-schedule-zone]') ? [...el.shadowRoot.querySelectorAll('button,input,select,[tabindex]')] : [el])
        .filter(el => el.tabIndex>=0 && !el.disabled && !el.closest('fieldset:disabled,[hidden]') && el.getClientRects().length);
      const active=this.shadowRoot.activeElement?.shadowRoot?.activeElement ?? this.shadowRoot.activeElement;
      if (!items.length) { event.preventDefault(); this.shadowRoot.querySelector('.schedule-dialog')?.focus(); }
      else if (event.shiftKey && active === items[0]) { event.preventDefault(); items.at(-1)?.focus(); }
      else if (!event.shiftKey && active === items.at(-1)) { event.preventDefault(); items[0]?.focus(); }
    }
    return true;
  },
  scheduleClick(event) {
    if (event.target.classList?.contains('schedule-menu-overlay')) { this.closeScheduleMenu(true); return true; }
    if (event.target.classList?.contains('schedule-overlay')) { this.closeSchedule(); return true; }
    const el = event.target.closest('button');
    if(el?.dataset.scheduleNameReset && this.scheduleDialog?.source==='ha' && this.scheduleDialog.zoneKind!=='saved'){
      if(!el.disabled && !this.scheduleSending){
        const zone=el.dataset.scheduleNameReset==='zone-label';
        if(zone && this.scheduleDialog.targetKind==='rooms')return true;
        this.scheduleDialog[zone?'zoneLabelMode':'nameMode']='auto';this.scheduleDialog.error='';this.updateScheduleDialog();
        this.shadowRoot.querySelector(zone?'[data-schedule-zone-label]':'[data-schedule-name]')?.focus({preventScroll:true});
      }
      return true;
    }
    if(el?.dataset.scheduleSource && this.scheduleDialog?.targetKind==='rooms' && this.scheduleDialog.id===undefined){
      const source=el.dataset.scheduleSource;
      if(!el.disabled && !this.scheduleSending && ((source==='ha' && this.haRoomScheduleWritable()) || (source==='dyson' && this.nativeScheduleState().writable && this.nativeScheduleState().createSupported!==false))){
        this.scheduleDialog.source=source;this.scheduleDialog.error='';this.render();
      }
      return true;
    }
    if(el?.dataset.zoneKind && this.scheduleDialog?.source==='ha' && this.scheduleDialog.targetKind!=='rooms' && !this.scheduleDialog.id){
      if(!el.disabled && !this.scheduleSending && ['schedule','saved'].includes(el.dataset.zoneKind)){
        if(el.dataset.zoneKind!==this.scheduleDialog.zoneKind){
          const dialog=this.scheduleDialog;
          if(el.dataset.zoneKind==='saved'){
            dialog.scheduleName={name:dialog.name,nameMode:dialog.nameMode};dialog.name=dialog.savedZoneName??(dialog.nameMode==='manual'?dialog.name:'');
          }else{dialog.savedZoneName=dialog.name;Object.assign(dialog,dialog.scheduleName??{name:'',nameMode:'auto'});}
        }
        this.scheduleDialog.zoneKind=el.dataset.zoneKind;this.scheduleDialog.timePicker=null;this.scheduleDialog.error='';this.render();
      }
      return true;
    }
    if (el?.dataset.scheduleMenu !== undefined) {
      if (!el.disabled) {
        const id = this.scheduleByToken(el.dataset.scheduleMenu)?.id;
        if (this.scheduleMenu === id) this.closeScheduleMenu(true);
        else { this.scheduleMenu = id; this.render(); this.shadowRoot.querySelector('.schedule-menu-panel button')?.focus({preventScroll:true}); }
      }
      return true;
    }
    if (el?.dataset.scheduleRoomAction) { if (!el.disabled) this.scheduleRoomAction(el.dataset.scheduleRoomAction,el.dataset.scheduleRoom); return true; }
    if (el?.dataset.scheduleRoomSetting && el.dataset.option !== undefined) { if (!el.disabled) this.scheduleInput({target:el}); return true; }
    if (el?.dataset.scheduleTimePart) {
      if (!el.disabled) this.chooseScheduleTime(el.dataset.scheduleTimePart, Number(el.dataset.scheduleTimeValue));
      return true;
    }
    if (el?.dataset.scheduleAction) {
      if (!el.disabled) {
        if (el.dataset.scheduleAction.startsWith('time-')) this.scheduleTimeAction(el.dataset.scheduleAction);
        else el.dataset.scheduleAction === 'confirm' ? this.submitSchedule() : this.closeSchedule();
      }
      return true;
    }
    if (this.scheduleDialog) return true;
    if (el?.dataset.action === 'schedule-create') { if (!el.disabled) this.openSchedule(); return true; }
    if (el?.dataset.scheduleEdit !== undefined) { if (!el.disabled) this.openSchedule(this.scheduleByToken(el.dataset.scheduleEdit)?.id); return true; }
    if (el?.dataset.scheduleDelete !== undefined) { if (!el.disabled) this.openSchedule(this.scheduleByToken(el.dataset.scheduleDelete)?.id,'delete'); return true; }
    return false;
  },
  clearScheduleNotice(clearMessage = false) {
    clearTimeout(this._scheduleNoticeTimer); this._scheduleNoticeTimer = null;
    if (clearMessage && this.message === this._scheduleNotice) this.message = '';
    this._scheduleNotice = null;
  },
  showScheduleSuccess(kind) {
    if (kind === 'toggle') return;
    this.clearScheduleNotice();
    const notice = uiMessage(kind === 'create' ? 'Schedule created.' : kind === 'delete' ? 'Schedule deleted.' : 'Schedule saved.');
    this._scheduleNotice = notice; this.message = notice; this.error = false; this._dismissedNotice = '';
    this._scheduleNoticeTimer = setTimeout(() => {
      if (this._scheduleNotice !== notice) return;
      this._scheduleNoticeTimer = null; this._scheduleNotice = null;
      if (this.message === notice) { this.message = ''; if (this.isConnected) this.updateHeaderNotice(); }
    },3000);
    this.updateHeaderNotice();
  },
  cancelScheduleFeedback() {
    this.clearScheduleNotice(true);
    const operation = this.scheduleSending;
    if (operation) {
      operation.cancelled = true;
      if (operation.progress && this.message === operation.progress) { this.message = ''; this.error = false; }
      operation.confirm?.('cancelled');
    }
    this._scheduleConfirmation = null; this._scheduleUnconfirmed = null;
  },
  reconcileScheduleConfirmation() {
    const state = this.getScheduleState();
    const belongsHere = request => (request.context === undefined || request.context === state.context)
      && (request.access === undefined || request.access === state.haAccess);
    if (this.scheduleSending && !belongsHere(this.scheduleSending.request)) this.cancelScheduleFeedback();
    if (this.scheduleDialog && this.adapter.id === 'dyson_spot_scrub'
        && this.scheduleDialog.context !== state.context) {
      const haEditor=this.scheduleDialog.source==='ha';
      this.scheduleDialog = null; this.scheduleMenu = null;
      if(haEditor){this.message=uiMessage('The active map changed. The schedule editor was closed without saving.');this.error=false;}
    }
    if (this._scheduleUnconfirmed && !belongsHere(this._scheduleUnconfirmed.request)) this.cancelScheduleFeedback();
    const operation = this._scheduleConfirmation;
    if (operation && !operation.cancelled && (operation.confirmed?.() ?? scheduleRequestConfirmed(this.getScheduleState(),operation.request))) operation.confirm?.('confirmed');
    const late = this._scheduleUnconfirmed;
    if (late && this.config === late.config && this._detachRevision === late.detach
        && this.message === late.notice && (late.confirmed?.() ?? scheduleRequestConfirmed(this.getScheduleState(),late.request))) {
      this._scheduleUnconfirmed = null; this.message = ''; this.error = false;
      if(late.request.source==='ha_saved')this.showSavedZoneSuccess(late.request.kind);else this.showScheduleSuccess(late.request.kind);
    }
  },
  waitForScheduleConfirmation(operation) {
    if (operation.confirmed?.() ?? scheduleRequestConfirmed(this.getScheduleState(),operation.request)) return Promise.resolve('confirmed');
    return new Promise(resolve => {
      this._scheduleConfirmation = operation;
      operation.confirm = result => {
        clearTimeout(operation.confirmTimer); operation.confirm = null;
        if (this._scheduleConfirmation === operation) this._scheduleConfirmation = null;
        resolve(result);
      };
      operation.confirmTimer = setTimeout(() => operation.confirm?.('timeout'),10000);
    });
  },
  async submitSchedule(id, enabled) {
    if(this.scheduleDialog?.zoneKind==='saved')return this.submitSavedZone();
    if (this.scheduleDialog?.source === 'ha' || this.scheduleByToken(id)?.source === 'ha') return this.submitHaZoneSchedule(id,enabled);
    if (this._previewDialog || this.busy || this._mapRequest || this.scheduleSending || this.view.active || !this.isConnected) return;
    const dialog = enabled === undefined ? this.scheduleDialog : null;
    if (!dialog && enabled === undefined) return;
    if (dialog && !this.scheduleDialogWritable()) return;
    const useRoomPlan=this.scheduleRoomPlanEditable(dialog);
    if (dialog?.mode !== 'delete' && (dialog?.timePicker || (useRoomPlan && (dialog.id === undefined || dialog.roomsChanged) && !dialog.roomPlan.roomIds.length))) return;
    if (dialog && dialog.config !== this.config) return;
    const config = this.config, detach = this._detachRevision, state = this.getScheduleState();
    const request = {kind:!dialog ? 'toggle' : dialog.mode === 'delete' ? 'delete' : dialog.id === undefined ? 'create' : 'edit',id:dialog?.id ?? id,
      ...(state.context === undefined ? {} : {context:state.context})};
    if (!dialog) request.enabled = enabled;
    else if (request.kind !== 'delete') {
      request.days = [...dialog.days]; request.time = dialog.time;
      if (request.kind === 'create') { request.previousIds = state.schedules.map(schedule => schedule.id); request.enabled = true; }
      if (dialog.roomPlan && (dialog.roomsChanged || request.kind === 'create') && state.roomSelectionKnown) {
        const plan = this.scheduleRoomPlanPayload();
        request.roomIds = plan.roomIds; request.roomSettings = plan.settings; request.mapId = dialog.schedule.mapId;
      }
    }
    this.clearScheduleNotice(); this._scheduleUnconfirmed = null;
    const progress = dialog ? uiMessage(request.kind === 'delete' ? 'Deleting schedule …' : 'Saving schedule …') : null;
    const operation = {request,config,detach,progress}; this.scheduleSending = operation;
    const current = () => this.config === config && this._detachRevision === detach && this.isConnected && !operation.cancelled;
    this.message = progress ?? ''; this.error = false;
    this._dismissedNotice = '';
    if (dialog) dialog.error = '';
    this.render();
    try {
      const written = dialog?.mode === 'delete'
        ? await this.adapter.deleteSchedule({hass:this._hass, registry:this.registry, config, id:dialog.id})
        : await this.adapter.setSchedule({hass:this._hass, registry:this.registry, config,
        ...(dialog ? {id:dialog.id, days:[...dialog.days], time:dialog.time,
          selected:dialog.id === undefined && useRoomPlan ? dialog.roomPlan.roomIds.map(roomId => dialog.roomEntities[roomId]) : dialog.selected,
          draft:dialog.id === undefined && useRoomPlan ? this.scheduleRoomPlanPayload().settings : dialog.draft, context:dialog.context,
          ...(useRoomPlan && dialog.roomsChanged ? {roomPlan:this.scheduleRoomPlanPayload(),
            expectedRoomIds:[...dialog.schedule.roomIds]} : {})} : {id, enabled})});
      if (!current()) return;
      // Some adapters preserve an unchanged selection rather than writing it.
      // Confirm only that write's fields; retain context and exposed settings checks.
      if (written?.roomSelectionWritten === false) { delete request.roomIds; delete request.mapId; }
      this.scheduleDialog = null;
      this.render();
      const result = await this.waitForScheduleConfirmation(operation);
      if (!current() || result === 'cancelled') return;
      if (result === 'confirmed') this.showScheduleSuccess(request.kind);
      else {
        const notice = uiMessage('The change has not been confirmed by Home Assistant. Check the schedule in MyDyson before trying again.');
        this._scheduleUnconfirmed = {request,config,detach,notice};
        this.message = notice; this.error = true;
      }
    } catch (error) {
      if (!current()) return;
      const message = uiMessage('Schedule request failed. Check the schedule in MyDyson before trying again. {error}', {error});
      if (dialog) dialog.error = message;
      this.message = message; this.error = true;
    } finally {
      if (this.scheduleSending === operation) {
        this.scheduleSending = null;
        if (this.isConnected && this.config === config && this._detachRevision === detach) {
          this.render();
          if (!this.scheduleDialog) {
            const target = dialog ? dialog.mode === 'delete' ? '.planning-tabs [aria-selected="true"]'
              : dialog.id === undefined ? '[data-action="schedule-create"]' : `[data-schedule-menu="${dialog.id}"]`
              : `[data-schedule-toggle="${id}"]`;
            this.shadowRoot.querySelector(target)?.focus({preventScroll:true});
          }
        }
      }
    }
  },
  updateScheduleListLayout(scrollTop) {
    const list = this.shadowRoot.querySelector('.schedule-list');
    if (!list) return;
    this.trackScheduleScroll();
    // Read before changing overflow: the old owner can be clamped as soon as
    // the measured layout hands scrolling to its list or section.
    const top = scrollTop ?? this.scheduleScroller()?.scrollTop;
    const natural = this.matchesMobilePlanningLayout?.() && !this.hasAttribute('fixed-height');
    list.classList.toggle('mobile-natural-schedules',!!natural);
    const matched = this.updatePlanningHeightLayout?.();
    if (natural) {
      list.style.removeProperty('max-height'); list.removeAttribute('tabindex');
      list.scrollTop=0; this.scheduleScrollTop=0;
      this.updateScheduleMenu(); return;
    }
    if (matched) {
      list.style.removeProperty('max-height');
      const scrollable = this.scheduleScroller() === list && list.scrollHeight > list.clientHeight + 1;
      if (scrollable) list.setAttribute('tabindex','0'); else list.removeAttribute('tabindex');
    } else {
      const rows = [...list.querySelectorAll('.schedule-row')];
      const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
      const height = rows.length > 4 ? `${Math.ceil(rows.slice(0,4).reduce((total,row) => total + row.getBoundingClientRect().height,0) + 3*gap)}px` : '';
      if (list.style.maxHeight !== height) list.style.maxHeight = height;
      if (rows.length > 4) list.setAttribute('tabindex','0'); else list.removeAttribute('tabindex');
    }
    const scroller = this.scheduleScroller();
    if (scroller && top !== undefined && scroller.scrollTop !== top) scroller.scrollTop = top;
    this.scheduleScrollTop = scroller?.scrollTop ?? 0;
    this.updateScheduleMenu();
  },
  renderSchedules(styles) {
    this._planningStyles = styles;
    const previousHtml = this._html;
    const state = this.getScheduleState();
    const pendingToggle = this.scheduleSending?.request?.kind === 'toggle' ? this.scheduleSending.request.id : null;
    const disabled = this.scheduleSending || this._previewDialog;
    const previousList = this.shadowRoot.querySelector('.schedule-list');
    const natural = this.matchesMobilePlanningLayout?.() && !this.hasAttribute('fixed-height');
    const sameView = this._paintedView==='schedules';
    const returning = !this.scheduleDialog && this._mobileScheduleReturn;
    const dashboard = natural && !this._zoneFullscreen && sameView
      ? returning || this.captureMobileScheduleScroll() : null;
    if (dashboard && this.scheduleDialog && !this._mobileScheduleReturn) this._mobileScheduleReturn=dashboard;
    const scrollTop = natural ? 0 : sameView
      ? this.scheduleScroller()?.scrollTop ?? this.scheduleScrollTop ?? 0
      : this.scheduleScrollTop ?? 0;
    const previousHeight = !natural && state.schedules.length > 4 ? previousList?.style.maxHeight ?? '' : '';
    const menu = this.scheduleMenuHtml(state);
    const rows = state.schedules.slice().sort((a,b) => a.time.localeCompare(b.time) || String(a.id).localeCompare(String(b.id))).map(schedule => {
      const readOnly=schedule.source==='ha' && !this.scheduleCanEdit(schedule);
      const copy=`<span class="schedule-copy"><span class="schedule-main"><time class="schedule-time-value" datetime="${escapeHtml(schedule.time)}">${escapeHtml(schedule.time)}</time>${this.scheduleWeekdaysHtml(schedule)}</span>${this.scheduleRoomChipsHtml(schedule,state)}</span>`;
      return `<section class="schedule-row ${schedule.enabled ? 'enabled' : ''}" data-schedule-id="${schedule.id}" data-schedule-source="${schedule.source ?? 'dyson'}" title="${escapeHtml(schedule.name ?? '')}">
      <label class="schedule-toggle-target ${pendingToggle === schedule.id ? 'pending' : ''}"><input type="checkbox" data-schedule-toggle="${schedule.id}" data-focus="schedule-toggle-${schedule.id}" ${schedule.enabled ? 'checked' : ''} ${disabled || !this.scheduleCanWrite(schedule) ? 'disabled' : ''} aria-busy="${pendingToggle === schedule.id}" aria-label="${this.ht('Enable schedule {time} ({days})', {time:schedule.time, days:this.scheduleDaysText(schedule.days)})}"><span class="selection-circle" aria-hidden="true">${pendingToggle === schedule.id ? '' : schedule.enabled ? '✓' : ''}</span><span class="schedule-source">${schedule.source === 'ha' ? 'HA' : 'Dyson'}</span>${pendingToggle === schedule.id ? `<span class="schedule-toggle-spinner" role="status" aria-label="${this.ht('Updating schedule …')}"></span>` : ''}</label>
      ${readOnly ? `<div class="schedule-menu-trigger schedule-readonly">${copy}</div>` : `<button class="schedule-menu-trigger" id="schedule-menu-${schedule.id}" data-schedule-menu="${schedule.id}" data-focus="schedule-menu-${schedule.id}" aria-haspopup="menu" aria-expanded="${this.scheduleMenu === schedule.id}" aria-controls="schedule-actions-${schedule.id}" aria-describedby="schedule-rooms-${schedule.id}" ${disabled || !this.scheduleCanEdit(schedule) ? 'disabled' : ''} aria-label="${this.ht('Schedule actions {time} ({days})', {time:schedule.time, days:this.scheduleDaysText(schedule.days)})}">${copy}<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg></button>`}</section>`;
    }).join('');
    this.paint(`<style>${styles}</style><ha-card><div class="planner-content">${this.headerHtml()}${this.statusHtml()}${this.planningTabsHtml()}<div id="planning-panel-rooms" role="tabpanel" aria-labelledby="planning-tab-rooms" hidden></div>${this.supportsZone ? '<div id="planning-panel-zones" role="tabpanel" aria-labelledby="planning-tab-zones" hidden></div>' : ''}<section id="planning-panel-schedules" role="tabpanel" aria-labelledby="planning-tab-schedules" class="schedules">
      ${!state.available ? `<p class="schedule-note">${this.ht('Schedules are unavailable. Check the robot connection and integration.')}</p>` : ''}
      ${(state.nativeInSync ?? state.inSync) === false && this.nativeScheduleState().supported ? `<p class="schedule-note schedule-warning">${this.ht('The schedule list may be incomplete. Turn each schedule off and on in MyDyson while the integration is connected.')}</p>` : ''}
      ${this.haScheduleSupport() && this._hass.user?.is_admin !== true ? `<p class="schedule-note">${this.ht('Creating, editing and deleting HA schedules require administrator access.')}</p>${!state.haComplete ? `<p class="schedule-note schedule-warning">${this.ht('Some HA schedule details are unavailable. An administrator must open this card once to publish existing schedules.')}</p>` : ''}` : ''}
      ${this._haDisplayWriteError ? `<p class="schedule-note schedule-warning">${this.ht('Could not synchronize shared HA schedule details. Automations remain saved; synchronization will be retried.')}</p>` : ''}
      ${this.haScheduleIssuesHtml()}
      <p class="schedule-countdown"></p>
      <div class="schedule-list${natural?' mobile-natural-schedules':''}" role="region" aria-label="${this.ht('Schedules')}" ${!natural && state.schedules.length > 4 ? 'tabindex="0"' : ''} style="max-height:${previousHeight}">${rows}</div>
      ${!rows && state.available ? `<p class="schedule-note">${this.ht(state.mapId && state.inSync === true && (state.robotTotal === 0 || state.haComplete)
        ? 'No schedules for this map.' : 'No known schedules. Create one from the room planner, or turn existing schedules off and on in MyDyson.')}</p>` : ''}
    </section></div>${this.consumablesHtml()}${menu}${this.scheduleOverlayHtml()}</ha-card>`, 'schedules');
    this.updateBattery(); this.updateConsumables(); this.updateStatus(''); this.updateScheduleDialog();
    this.updateScheduleCountdown();
    this.updateScheduleListLayout(scrollTop);
    if (dashboard && (previousHtml!==this._html || returning)) this.queueMobileScheduleScroll(dashboard);
  },
};
