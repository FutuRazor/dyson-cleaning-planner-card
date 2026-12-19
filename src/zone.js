import { getIntegrationAdapter } from './integration.js';
import { escapeHtml } from './core.js';
import { translate, UiError } from './localize.js';
import { mapMinimumHeight } from './map-minimum.js';
import { MAX_ZONE_COUNT, zoneDimensionText, adjustZone, zonePillPosition, zoneMinimumSize, zoneHasMinimumSize, fitZoneMinimum, validZoneCalibration, zoneSha256, zoneImageRectangle, zoneRobotRectangle, zoneContentBounds, zoneViewport } from './zone-geometry.js';

// Owns the frozen image and pointer interaction. HA updates never replace its DOM.
class DysonPlannerZone extends HTMLElement {
  get adapter() { return this.integrationAdapter ?? getIntegrationAdapter(); }
  // Selection never changes the order sent to the robot. Keep rect as the
  // active image-space rectangle for dragging and the single-zone editor.
  rects = [];
  activeIndex = 0;
  get rect() { return this.rects[this.activeIndex] ?? null; }
  set rect(value) {
    if (value) this.rects[this.activeIndex] = value;
    else { this.rects = []; this.activeIndex = 0; }
  }
  get multiAvailable() {
    return !this.editorOnly && !!this.adapter.supportsMultiZone?.(this.hass);
  }
  get zonesValid() {
    return this.rects.length > 0 && this.rects.length <= MAX_ZONE_COUNT
      && (this.rects.length === 1 || this.multiAvailable)
      && this.rects.every(rect => zoneHasMinimumSize(rect,this.calibration,this.rotation));
  }
  get canOpenSavedZones() {
    const readable=this.savedZonesReadable===undefined?this.haScheduleWritable===true:this.savedZonesReadable===true;
    return !!(this.haSchedules && readable && (this.rects?.length??0)<=1 && !this.editorOnly && !this.preview && this.hass && this.hass.connected!==false
      && !this.sending && !this.fullscreenPending);
  }
  constructor() {
    super(); this.attachShadow({ mode: 'open' }); this.language = 'en'; this.strategy = 'auto'; this.mode = 'vacuum'; this.water = 'low'; this.passes = 1;
    this.shadowRoot.innerHTML = `<style>
      :host{display:block;color:var(--primary-text-color);font:inherit}*{box-sizing:border-box}
      .intro,.toolbar,.message,.actions{margin:12px var(--dp-padding,20px)}
      .intro,.message{font-size:13px;color:var(--dp-muted);line-height:1.5}.message{min-height:20px}
      .toolbar,.actions{display:flex;gap:8px;flex-wrap:wrap}.actions{padding-bottom:14px}
      button{font:inherit;color:inherit;border:1px solid var(--dp-line);border-radius:12px;padding:8px 12px;min-height:44px;background:var(--dp-modern-surface,var(--dp-bg));cursor:pointer}
      button:disabled{opacity:.45;cursor:default}button:focus-visible{outline:2px solid var(--dp-accent);outline-offset:2px}
      .start{background:var(--dp-accent);color:var(--text-primary-color,#fff);flex:1}.back{flex:1}
      .map-frame{position:relative;padding:20px;overflow:visible}svg{display:block;width:100%;height:auto;background:var(--dp-bg);overflow:visible}
      /* Only the regular wide planner opts in. Keep its verified viewBox and
         let SVG's xMidYMid meet transform contain both image and zone overlay. */
      :host([fit-height]:not([editor-only])),:host([manual-height]:not([editor-only])){display:flex;flex-direction:column;min-height:0}
      :host([fit-height])>:not(.map-frame),:host([manual-height])>:not(.map-frame){flex-shrink:0}
      :host([fit-height]) .map-frame,:host([manual-height]) .map-frame{flex:1;min-height:0;padding-block:16px;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr);place-items:center}
      :host([fit-height]) .map-frame svg,:host([manual-height]) .map-frame svg{width:100%;height:100%;min-width:0;min-height:0}
      :host([manual-height]) .map-frame{min-height:var(--manual-map-min-height,0px)}
      .zone-fullscreen-open,.zone-fullscreen-exit{position:absolute;z-index:3;top:6px;right:6px;display:flex;align-items:center;justify-content:center;width:44px;height:44px;min-height:44px;padding:8px;border-radius:12px;background:var(--dp-modern-surface,var(--dp-bg));box-shadow:0 2px 8px #0003}
      .zone-fullscreen-open.launcher-left{left:6px;right:auto}
      .fullscreen-message{display:none}
      :host([fullscreen]){position:relative;display:flex;flex-direction:column;flex:1;align-self:stretch;width:100%;height:100%;min-width:0;min-height:0;overflow:hidden;background:var(--dp-bg)}
      :host([fullscreen])>:not(.map-frame){flex-shrink:0}
      /* Keep the caption (24 + 6 px) and the 40 px touch target outside the
         contained map. These screen-space clearances never scale with it. */
      :host([fullscreen]) .map-frame{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr);place-items:center;flex:1;min-width:0;min-height:0;padding:30px 24px}
      :host([fullscreen]) .map-frame svg{width:100%;height:100%;min-width:0;min-height:0}
      :host([fullscreen]) .fullscreen-message{display:block;margin:10px 64px 0 24px;font-size:13px;line-height:1.5;color:var(--dp-muted);overflow-wrap:anywhere}
      :host([fullscreen]) .actions{align-self:center;grid-template-columns:minmax(0,1fr) minmax(0,1fr);width:min(100% - 32px,620px);margin:0 16px;padding:8px 0;gap:10px}
      :host([fullscreen]) .actions button{min-height:44px}
      :host([fullscreen]) .actions .library{flex:0 0 44px}
      :host([fullscreen]) .settings-overlay{padding:12px;align-items:center;justify-content:center}
      :host([fullscreen]) .settings-panel{max-width:620px;max-height:100%}
      /* Match the room summary's bare 24px row, muted text and icons. Invisible
         touch targets extend into the surrounding gaps without adding bulk. */
      .zone-tools{display:flex;align-items:center;justify-content:center;gap:10px;width:max-content;max-width:calc(100% - 2 * var(--dp-padding,20px));height:24px;margin:0 auto;color:var(--dp-muted);font-size:13px}
      :host([fullscreen]) .zone-tools{margin-bottom:4px}
      .zone-tools button{position:relative;display:flex;align-items:center;justify-content:center;flex:0 0 24px;width:24px;height:44px;min-height:44px;padding:0;border:0;border-radius:8px;background:transparent;color:inherit}
      .zone-tools button::after{content:"";position:absolute;inset:0 -10px}
      .zone-tools button ha-icon{width:20px;height:20px;--mdc-icon-size:20px;pointer-events:none}
      .zone-tools button:not(:disabled):hover{color:var(--dp-accent)}
      .zone-tools select{font:inherit;font-variant-numeric:tabular-nums;color:inherit;background:transparent;border:0;padding:0 2px;max-width:100%;min-width:0;height:44px}
      .zone-tools option{color:var(--primary-text-color);background:var(--dp-bg)}
      .zone-tools select:disabled{opacity:1;color:var(--dp-muted);appearance:none;text-align:center}
      .zone-tools select:focus-visible{outline:2px solid var(--dp-accent);border-radius:8px}
      .zone-inactive{fill:color-mix(in srgb,var(--dp-accent) 9%,transparent);stroke:var(--dp-accent);stroke-dasharray:5 3;stroke-width:2;vector-effect:non-scaling-stroke;cursor:pointer;touch-action:none}
      .zone-number{cursor:pointer;touch-action:none}
      .zone-number circle{fill:#10252de6;stroke:white;stroke-width:1.5}
      .zone-number.selected circle{fill:var(--dp-accent)}
      .zone-number text{font:bold 12px sans-serif;fill:white;text-anchor:middle;dominant-baseline:central;paint-order:stroke;stroke:#0004;stroke-width:1px}
      .zone-number.selected{pointer-events:none}
      .area{fill:color-mix(in srgb,var(--dp-accent) 22%,transparent);stroke:var(--dp-accent);stroke-width:2;vector-effect:non-scaling-stroke;cursor:move;touch-action:none}
      .handle-hit{fill:transparent;cursor:nwse-resize;touch-action:none}.handle{pointer-events:none;filter:drop-shadow(0 1px 2px #0006);fill:var(--dp-accent);stroke:white;stroke-width:2;vector-effect:non-scaling-stroke;cursor:nwse-resize;touch-action:none}
      [tabindex]:focus{outline:none;stroke:white;stroke-width:3}.hint{fill:none;pointer-events:none;font:22px sans-serif}
      .settings-overlay{position:absolute;inset:0;z-index:5;background:#0005;padding:12px;display:flex;align-items:flex-start}
      :host([editor-only]) .actions .start,:host([editor-only]) .zone-settings-open,:host([editor-only]) .settings-panel header,:host([editor-only]) .yaml-export,:host([editor-only]) .settings-note{display:none}
      :host([editor-only]) .actions{display:none}
      .zone-retry{display:block;margin:10px var(--dp-padding,20px)}
      :host([editor-only]) .secondary-actions{flex:0 0 38px}
      .editor-message{font-size:13px;line-height:1.5;color:var(--dp-muted);margin:0 12px 10px}
      :host([editor-only]) .settings-overlay{position:static;background:transparent;padding:0;display:block}
      :host([editor-only]) .settings-panel{max-height:none;overflow:visible;padding:0;border:0;box-shadow:none;background:transparent}
      :host([editor-only]) .map-frame{padding:24px 12px 12px}
      :host([editor-only]) .map-frame svg{max-height:360px}
      .ha-schedule-create{margin-bottom:10px}
      .settings-panel{width:100%;max-height:min(100%,75vh);overflow-y:auto;overscroll-behavior:contain;background:var(--dp-bg);border:1px solid var(--dp-line);border-radius:14px;padding:18px;box-shadow:0 8px 30px #0003}
      .settings-panel header{display:flex;align-items:stretch;gap:8px;margin-bottom:20px}.settings-panel h3{flex:1;margin:0;align-self:center;font-size:16px;font-weight:500}
      .settings-panel [data-do=close-settings]{display:flex;align-items:center;justify-content:center;flex:0 0 42px;min-width:42px;padding:8px;min-height:42px;border-radius:9px;background:var(--dp-bg)}ha-icon{width:24px;height:24px}.settings-panel [data-do=close-settings] ha-icon{width:20px;height:20px;--mdc-icon-size:20px;flex-shrink:0}
      .settings-fields{padding:10px 14px;border:1px solid var(--dp-line);border-radius:14px;background:var(--dp-modern-surface,var(--dp-bg))}
      .settings-panel label{display:block;font-size:13px;color:var(--primary-text-color);margin:12px 0 4px}.settings-panel label:first-child{margin-top:0}
      .settings-panel select{width:100%;font:inherit;font-size:14px;min-height:34px;padding:6px 10px;border:1px solid var(--dp-modern-control-border,var(--dp-line));border-radius:9px;background:var(--dp-modern-control,var(--dp-bg));color:var(--dp-accent)}
      .unavailable{opacity:.5}.settings-note{font-size:12px;color:var(--dp-muted);margin:6px 0 10px}
      .segments{background:var(--dp-modern-control,var(--dp-bg));border-color:var(--dp-modern-control-border,var(--dp-line))}
      .actions{margin:14px var(--dp-padding,20px) 0;padding:12px 0 14px;border-top:1px solid var(--dp-line);gap:10px;flex-wrap:nowrap}
      .actions{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.secondary-actions{display:flex;gap:8px;min-width:0}.actions .library{flex:0 0 38px;padding:6px;display:flex;align-items:center;justify-content:center}.actions button{flex:1;min-width:0;min-height:38px;padding:6px 12px;border-radius:13px;font-size:13px}.back{background:var(--dp-modern-surface,var(--dp-bg))}
.stepped-slider{position:relative;height:24px}
.slider-ticks{position:absolute;inset:0 10px;pointer-events:none;color:var(--dp-muted)}
.slider-ticks::before{content:"";position:absolute;left:0;right:0;top:10.5px;height:3px;border-radius:2px;background:currentColor;opacity:.65}
.slider-tick{position:absolute;left:calc(var(--stop)*100%);top:12px;transform:translate(-50%,-50%);width:10px;height:10px;border-radius:50%;background:currentColor}
.stepped-slider input[type=range]{position:relative;z-index:1;display:block;appearance:none;-webkit-appearance:none;width:100%;height:24px;margin:0;padding:0;border:0;background:transparent;cursor:pointer}
.stepped-slider input::-webkit-slider-runnable-track{height:3px;background:transparent;border:0}
.stepped-slider input::-moz-range-track{height:3px;background:transparent;border:0}
.stepped-slider input::-moz-range-progress{background:transparent}
.stepped-slider input::-webkit-slider-thumb{-webkit-appearance:none;box-sizing:border-box;width:20px;height:20px;margin-top:-8.5px;border:3px solid #f4fbfd;border-radius:50%;background:var(--dp-accent);box-shadow:0 1px 3px #0003}
.stepped-slider input::-moz-range-thumb{box-sizing:border-box;width:20px;height:20px;border:3px solid #f4fbfd;border-radius:50%;background:var(--dp-accent);box-shadow:0 1px 3px #0003}
.stepped-slider.disabled{opacity:.45}
.stepped-slider input:disabled{cursor:default}
.slider-options{position:relative;min-height:28px;margin:0 10px}.slider-options button{position:absolute;left:calc(var(--stop)*100%);transform:translateX(-50%);width:30%}.slider-options button:first-child{left:-10px;transform:none;text-align:left;padding-left:0}.slider-options button:last-child{left:calc(100% + 10px);transform:translateX(-100%);text-align:right;padding-right:0}
.slider-options button{border:0;background:transparent;padding:2px 2px;min-height:28px;font-size:12px;color:var(--dp-muted);overflow-wrap:anywhere}
.slider-options button[aria-pressed=true]{color:var(--dp-accent);font-weight:650}
.segments{display:flex;gap:3px;padding:3px;border:1px solid var(--dp-line);border-radius:12px}
.segments button{flex:1;min-width:0;min-height:32px;border:0;background:transparent;padding:3px 8px;position:relative}
.segments button::after{content:"";position:absolute;inset:-6px 0}
.segments button[aria-pressed=true]{background:var(--dp-accent);color:var(--text-primary-color,#fff)}
      .zone-settings-open{display:flex;align-items:center;justify-content:space-between;gap:6px;text-align:left}.zone-mode-label{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.zone-settings-open ha-icon{display:flex;align-items:center;justify-content:center;line-height:0;align-self:center;flex:0 0 15px;width:15px;height:15px;--mdc-icon-size:15px}
      .yaml-export{margin-top:16px;padding-top:16px;border-top:1px solid var(--dp-line)}
      .settings-panel.yaml-panel{display:flex;flex-direction:column}.yaml-panel header{flex-shrink:0}
      .yaml-view{display:flex;flex-direction:column;min-height:0}.yaml-view>:not(.yaml-code){flex-shrink:0}
      .yaml-button{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;font-size:13px}
      .yaml-button ha-icon{flex:0 0 20px;width:20px;height:20px;--mdc-icon-size:20px}
      .settings-panel [data-do=back-settings]{flex:0 0 36px;padding:6px;min-width:36px;border-radius:9px}
      .settings-panel [data-do=back-settings] ha-icon{width:20px;height:20px;--mdc-icon-size:20px}
      .yaml-summary{font-size:13px;line-height:1.6;margin:0 0 14px;overflow-wrap:anywhere}.yaml-summary strong{display:block;font-weight:600}
      .yaml-code{display:block;box-sizing:border-box;width:100%;height:260px;max-height:38vh;min-height:120px;resize:vertical;overflow:auto;white-space:pre;padding:12px;border:1px solid var(--dp-line);border-radius:12px;background:var(--dp-modern-surface,var(--dp-bg));color:var(--primary-text-color);font:13px/1.6 ui-monospace,SFMono-Regular,Consolas,monospace;user-select:text}
      .yaml-code:focus-visible{outline:2px solid var(--dp-accent);outline-offset:2px}
      .yaml-view .settings-note{margin:12px 0}.yaml-copy{background:var(--dp-accent);color:var(--text-primary-color,#fff)}
      .yaml-status:empty{display:none}.yaml-status{margin:10px 0 0;font-size:12px;line-height:1.5;color:var(--dp-muted)}
      @media(max-width:400px){.yaml-code{font-size:16px;height:300px}}
      [hidden]{display:none!important}
    </style>
    <p class="fullscreen-message" role="status" aria-live="polite" hidden></p>
    <div class="map-frame"><svg hidden aria-label="Zone selection"><defs><clipPath id="zone-map-clip"><rect/></clipPath></defs><g clip-path="url(#zone-map-clip)"><image/></g><g class="other-zones"/><rect class="area" tabindex="0" role="button"/><g class="zone-numbers" aria-hidden="true"/><g class="zone-size" pointer-events="none"><rect fill="#10252de6"/><text fill="white" dominant-baseline="central" text-anchor="middle"></text></g><circle class="handle-hit" tabindex="0" role="button"/><circle class="handle"/><path class="hint" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="M-5 -5 L5 5 M0 5 H5 V0 M-5 0 V-5 H0"/></svg><button class="zone-fullscreen-open" data-do="fullscreen" aria-haspopup="dialog" hidden><ha-icon icon="mdi:fullscreen" aria-hidden="true"></ha-icon></button></div>
    <button class="zone-fullscreen-exit" data-do="exit-fullscreen" hidden><ha-icon icon="mdi:fullscreen-exit" aria-hidden="true"></ha-icon></button>
    <div class="zone-tools" hidden>
      <button type="button" data-do="add-zone"><ha-icon icon="mdi:plus" aria-hidden="true"></ha-icon></button>
      <select class="zone-index"></select>
      <button type="button" data-do="delete-zone" disabled><ha-icon icon="mdi:trash-can-outline" aria-hidden="true"></ha-icon></button>
    </div>
    <p class="editor-message" role="status" hidden></p><button class="zone-retry" data-do="refresh" hidden></button><div class="actions"><div class="secondary-actions"><button class="library" data-do="saved-zones" aria-haspopup="dialog" hidden><ha-icon icon="mdi:folder-open-outline" aria-hidden="true"></ha-icon></button><button class="zone-settings-open" data-do="settings" aria-haspopup="dialog"><span class="zone-mode-label"></span><ha-icon icon="mdi:cog" aria-hidden="true"></ha-icon></button></div><button class="start" data-do="start"></button></div>
    <div class="settings-overlay" hidden><section class="settings-panel" role="dialog" aria-modal="true" aria-labelledby="zone-settings-title"><header><button data-do="back-settings" hidden><ha-icon icon="mdi:chevron-left" aria-hidden="true"></ha-icon></button><h3 id="zone-settings-title" data-i18n="Settings"></h3><button data-do="close-settings" aria-label="Close"><ha-icon icon="mdi:close" aria-hidden="true"></ha-icon></button></header><div class="settings-content"><div class="settings-fields">
      <label for="zone-mode" data-i18n="Cleaning mode"></label><select id="zone-mode"><option value="vacuum" data-i18n="Vacuum"></option><option value="vacuumAndMop" data-i18n="Vacuum and Mop"></option><option value="mop" data-i18n="Mop"></option><option value="vacuumThenMop" data-i18n="Vacuum then Mop"></option></select>
      <div class="power-setting">
      <label for="zone-power" data-i18n="Vacuum Power"></label><div class="stepped-slider"><div class="slider-ticks" aria-hidden="true">${[0,1,2,3].map(i=>`<span class="slider-tick" style="--stop:${i/3}"></span>`).join('')}</div><input id="zone-power" class="zone-power" type="range" min="0" max="3" step="1" value="0"></div>
      <div class="slider-options">${['Auto','Boost','Quiet','Quick'].map((name,i)=>`<button type="button" data-power="${i}" style="--stop:${i/3}" data-i18n="${name}"></button>`).join('')}</div>
      </div><div class="water-setting"><label for="zone-water" data-i18n="Water level"></label>
      <div class="stepped-slider"><div class="slider-ticks" aria-hidden="true">${[0,1,2,3].map(i=>`<span class="slider-tick" style="--stop:${i/3}"></span>`).join('')}</div><input id="zone-water" type="range" min="0" max="3" step="1" value="1"></div>
      <div class="slider-options">${['Very Low','Low','Medium','High'].map((name,i)=>`<button type="button" data-water="${i}" style="--stop:${i/3}" data-i18n="${name}"></button>`).join('')}</div></div>
      <label class="repetitions-label"></label><div class="segments"><button type="button" data-passes="1" aria-pressed="true">1×</button><button type="button" data-passes="2" aria-pressed="false">2×</button></div>
      <p class="settings-note" data-i18n="Settings are sent only when you start the zone clean."></p>
    </div><div class="yaml-export"><button class="yaml-button ha-schedule-create" data-do="create-ha-schedule" disabled hidden><ha-icon icon="mdi:content-save-outline" aria-hidden="true"></ha-icon><span data-i18n="Save zone"></span></button><button class="yaml-button" data-do="export-yaml" disabled><ha-icon icon="mdi:xml" aria-hidden="true"></ha-icon><span data-i18n="YAML for automation"></span></button><p class="settings-note export-unavailable" data-i18n="Select a valid zone on a calibrated map to export YAML."></p></div></div>
    <div class="yaml-view" hidden><p class="yaml-summary"><strong></strong><span></span></p><textarea class="yaml-code" readonly spellcheck="false" autocapitalize="off"></textarea><p class="settings-note" data-i18n="Add this action to an automation or script."></p><button class="yaml-button yaml-copy" data-do="copy-yaml"><ha-icon icon="mdi:content-copy" aria-hidden="true"></ha-icon><span></span></button><p class="yaml-status" role="status" aria-live="polite"></p></div></section></div>`;
    this.dialog = this.shadowRoot.querySelector('.settings-overlay');
    this.dialog.addEventListener('keydown', event => {
      if (this.editorOnly) return;
      if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); this.closeSettings(); }
      if (event.key === 'Tab') {
        const items=[...this.dialog.querySelectorAll('button:not(:disabled),select:not(:disabled),input:not(:disabled),textarea:not(:disabled)')]
          .filter(el => el.tabIndex >= 0 && !el.closest('[hidden], [inert]') && el.getClientRects().length
            && getComputedStyle(el).visibility === 'visible');
        const first=items[0],last=items.at(-1),active=this.shadowRoot.activeElement;
        if (event.shiftKey && active===first) { event.preventDefault(); last?.focus({preventScroll:true}); }
        else if (!event.shiftKey && active===last) { event.preventDefault(); first?.focus({preventScroll:true}); }
      }
    });
    this.shadowRoot.querySelector('.zone-power').addEventListener('input', event => {
      if (this.sending) return;
      this.strategy = this.capabilities.strategy.options[Number(event.target.value)]?.[1]; this.labels(); this.draw();
    });
    this.shadowRoot.querySelector('#zone-mode').addEventListener('change', event => {
      if (this.sending) return;
      this.mode=event.target.value; event.target.blur(); this.labels(); this.draw();
    });
    this.shadowRoot.querySelector('#zone-water').addEventListener('input', event => {
      if (this.sending) return;
      this.water=this.capabilities.water.options[Number(event.target.value)]?.[1]; this.labels(); this.draw();
    });
    this.svg = this.shadowRoot.querySelector('svg');
    this.image = this.shadowRoot.querySelector('image');
    this.zoneTools = this.shadowRoot.querySelector('.zone-tools');
    this.zonePicker = this.zoneTools.querySelector('select');
    this.zonePicker.addEventListener('change', () => this.selectZone(Number(this.zonePicker.value)));
    this.area = this.shadowRoot.querySelector('.area');
    this.handle = this.shadowRoot.querySelector('.handle-hit');
    this.handleVisual = this.shadowRoot.querySelector('.handle');
    this.hint = this.shadowRoot.querySelector('.hint');
    this.shadowRoot.addEventListener('click', event => {
      if (event.target === this.dialog) { this.closeSettings(); return; }
      const power = event.target.closest('[data-power]');
      if (power && !power.disabled && !this.sending) { this.shadowRoot.querySelector('.zone-power').value=power.dataset.power; this.strategy=this.capabilities.strategy.options[Number(power.dataset.power)]?.[1]; this.labels(); this.draw(); return; }
      const water=event.target.closest('[data-water]'), passes=event.target.closest('[data-passes]');
      if (water && !water.disabled && !this.sending) { this.water=this.capabilities.water.options[Number(water.dataset.water)]?.[1]; this.labels(); this.draw(); return; }
      if (passes && !passes.disabled && !this.sending) { this.passes=Number(passes.dataset.passes); this.labels(); this.draw(); return; }
      const action = event.target.closest('button')?.dataset.do;
      if (!action || event.target.closest('button').disabled) return;
      if (action === 'add-zone') { this.addZone(); return; }
      if (action === 'delete-zone') { this.deleteZone(); return; }
      if (action === 'fullscreen' || action === 'exit-fullscreen') {
        event.preventDefault(); event.stopPropagation();
        if (!this.editorOnly && this.theme === 'modern') this.dispatchEvent(new CustomEvent('zone-fullscreen',{
          detail:{open:action === 'fullscreen'},bubbles:true,composed:true,
        }));
        return;
      }
      if (action === 'create-ha-schedule' && this.rects.length === 1 && this.haSchedules && this.haScheduleWritable && this.exportReady()) {
        const plan = this.scheduleZonePlan();
        this.closeSettings(false);
        this.dispatchEvent(new CustomEvent('zone-schedule-create',{detail:plan,bubbles:true,composed:true}));
        return;
      }
      if (action === 'refresh') this.load();
      if(action==='saved-zones' && this.canOpenSavedZones){
        this.dispatchEvent(new CustomEvent('zone-library-open',{bubbles:true,composed:true}));return;
      }
      if (action === 'settings') { this.setDialogView(false); this.dialog.hidden=false; this.shadowRoot.querySelector('[data-do="close-settings"]').focus({preventScroll:true}); }
      if (action === 'close-settings') this.closeSettings();
      if (action === 'export-yaml') this.openYaml();
      if (action === 'back-settings') { this.setDialogView(false); this.shadowRoot.querySelector('[data-do="export-yaml"]').focus({preventScroll:true}); }
      if (action === 'copy-yaml') this.copyYaml();
      if (action === 'start') this.start();
    });
    this.svg.addEventListener('pointerdown', event => this.pointerDown(event));
    this.svg.addEventListener('pointermove', event => this.pointerMove(event));
    for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) this.svg.addEventListener(name, () => {
      this.drag = null; this.updateFullscreenLauncher();
    });
    this.svg.addEventListener('keydown', event => {
      if (!this.rect || this.sending || this.fullscreenPending || !['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)) return;
      event.preventDefault();
      const step = event.shiftKey ? .05 : .01;
      this.adjust(this.rect, event.key === 'ArrowLeft' ? -step : event.key === 'ArrowRight' ? step : 0,
        event.key === 'ArrowUp' ? -step : event.key === 'ArrowDown' ? step : 0, event.target === this.handle);
    });
  }
  selectZone(index) {
    if (this.drag || this.sending || this.fullscreenPending || !this.rects[index]) return;
    this.activeIndex = index;
    this.draw();
  }
  addZone() {
    if (!this.multiAvailable || !this.rect || !this.calibration || this.controller || this.drag
        || this.sending || this.fullscreenPending || this.rects.length >= MAX_ZONE_COUNT) return;
    const [left,top,right,bottom] = this.viewport ?? [0,0,1,1];
    const [mw,mh] = zoneMinimumSize(this.calibration,this.rotation);
    if (mw > right-left || mh > bottom-top) return;
    // Prefer a free patch near the centre. Overlap remains legal, even if
    // every candidate is occupied. No assumptions about walkable floor.
    const w = Math.max(mw,(right-left)*.22), h = Math.max(mh,(bottom-top)*.22);
    let next, best = Infinity;
    for (let row=0; row<=8; row++) for (let column=0; column<=8; column++) {
      const x = left + (right-left-w)*column/8, y = top + (bottom-top-h)*row/8;
      const overlap = this.rects.reduce((sum,[x1,y1,x2,y2]) => sum
        + Math.max(0,Math.min(x+w,x2)-Math.max(x,x1))*Math.max(0,Math.min(y+h,y2)-Math.max(y,y1)),0);
      const score = overlap/(w*h) + .001*((row-4)**2 + (column-4)**2);
      if (score < best) { best = score; next = [x,y,x+w,y+h]; }
    }
    this.rects.push(next);
    this.selectZone(this.rects.length-1);
  }
  deleteZone() {
    if (this.rects.length < 2 || this.sending || this.controller || this.drag || this.fullscreenPending) return;
    this.rects.splice(this.activeIndex,1);
    this.selectZone(Math.min(this.activeIndex,this.rects.length-1));
  }
  snapshot() {
    return { strategy:this.strategy, mode:this.mode, water:this.water, passes:this.passes, calibration:this.calibration, rect:this.rect ? [...this.rect] : null,
      ...(this.rects?.length>1 ? {rects:this.rects.map(r=>[...r]),activeIndex:this.activeIndex} : {}),
      vacuum:this.vacuum, camera:this.camera, rotation:this.rotation,preserveSettings:!!this.preserveSettings };
  }
  scheduleZonePlan() {
    return {mapId:String(this.calibration.map_id),rectangle:zoneRobotRectangle(this.rect,this.calibration,this.rotation),
      ...(this.adapter.zonePlanContext ? {backend:this.adapter.zonePlanContext(this.hass,this.registry ?? [],this.vacuum)} : {}),
      settings:this.adapter.zoneSettingsPayload(this.mode,this.strategy,this.water,this.passes)};
  }
  validateSavedPlanSettings(plan) {
    const values={mode:plan.settings.clean_type,strategy:plan.settings.cleaning_strategy,water:plan.settings.water_level,passes:plan.settings.mop_passes};
    if(!this.settingsReady(values))throw new UiError('The saved zone’s cleaning settings are unavailable. Edit the saved zone or restore the missing options.');
    return values;
  }
  async loadSavedPlan(plan) {
    if(this.editorOnly || this.rects?.length>1 || this.sending || String(this.adapter.mapId(this.hass,this.vacuum,this.registry ?? []))!==plan.mapId)return false;
    const values=this.validateSavedPlanSettings(plan);
    this._savedEditorPlan=structuredClone(plan);
    this.preserveSettings=true;Object.assign(this,values);
    this.labels();await this.load();
    // Capabilities can change during the asynchronous camera read. Retain the
    // intended values and block Start rather than normalizing to other options.
    if(!this.settingsReady())throw new UiError('The saved zone’s cleaning settings are unavailable. Edit the saved zone or restore the missing options.');
    return this.exportReady();
  }
  closeSettings(focus = true) {
    this.dialog.hidden=true;
    this.setDialogView(false);
    if (focus) this.shadowRoot.querySelector('[data-do="settings"]').focus({preventScroll:true});
  }
  setDialogView(yaml) {
    clearTimeout(this.copyTimer);
    this.yamlOpen = yaml; this.copyBusy = false; this.copyState = '';
    if (!yaml) { this.yamlExport = null; this.shadowRoot.querySelector('.yaml-code').value = ''; }
    this.shadowRoot.querySelector('.settings-content').hidden = yaml;
    this.shadowRoot.querySelector('.yaml-view').hidden = !yaml;
    this.dialog.querySelector('.settings-panel').classList.toggle('yaml-panel',yaml);
    this.shadowRoot.querySelector('[data-do="back-settings"]').hidden = !yaml;
    this.shadowRoot.querySelector('#zone-settings-title').dataset.i18n = yaml ? 'YAML for automation' : 'Settings';
    this.yamlLabels();
    this.dialog.querySelector('.settings-panel').scrollTop = 0;
  }
  zoneRequest() {
    return { vacuum:this.vacuum, camera:this.camera, calibration:this.calibration, trusted:this.trusted, preview:this.preview,
      registry:this.registry ?? [],devices:this.devices ?? [],backend:this.adapter.zonePlanContext?.(this.hass,this.registry ?? [],this.vacuum),
      rect:this.rect, ...(this.rects.length>1 ? {rects:this.rects.map(r=>[...r])} : {}), rotation:this.rotation, mode:this.mode, strategy:this.strategy, water:this.water, passes:this.passes };
  }
  calibrationCurrent() {
    const current = this.adapter.mapCalibration(this.hass,this.camera), stored = this.calibration;
    return validZoneCalibration(current) && validZoneCalibration(stored)
      && ['version','map_id','units','image_width','image_height','pixels_per_metre','padding','min_x','max_y','world_to_image','image_sha256']
        .every(key => String(current[key]) === String(stored[key]));
  }
  exportReady() {
    const c = this.calibration;
    return !!(!this.sending && !this.controller && !this.preview && this.trusted && this.objectUrl
      && this.settingsReady() && typeof this.adapter.zoneAutomationYaml === 'function'
      && (!this.adapter.zonePlanContext || !!this.adapter.zonePlanContext(this.hass,this.registry ?? [],this.vacuum))
      && validZoneCalibration(c) && this.zonesValid
      && String(this.adapter.mapId(this.hass,this.vacuum,this.registry ?? [])) === String(c.map_id)
      && this.calibrationCurrent());
  }
  openYaml() {
    if (!this.exportReady()) return;
    const request = structuredClone(this.zoneRequest());
    this.yamlExport = { request, yaml:this.adapter.zoneAutomationYaml(request,this.hass),
      widthCm:(this.rect[2]-this.rect[0])*this.width/this.calibration.pixels_per_metre*100,
      heightCm:(this.rect[3]-this.rect[1])*this.height/this.calibration.pixels_per_metre*100 };
    this.shadowRoot.querySelector('.yaml-code').value = this.yamlExport.yaml;
    this.setDialogView(true);
    this.shadowRoot.querySelector('[data-do="back-settings"]').focus({preventScroll:true});
  }
  yamlLabels() {
    const root = this.shadowRoot, title = root.querySelector('#zone-settings-title');
    title.textContent = this.t(title.dataset.i18n);
    root.querySelector('[data-do="back-settings"]').setAttribute('aria-label',this.t('Back to settings'));
    root.querySelector('.yaml-code').setAttribute('aria-label',this.t('YAML for automation'));
    const copy = root.querySelector('[data-do="copy-yaml"]');
    copy.disabled = !!this.copyBusy || !this.yamlExport || !this.exportReady();
    copy.querySelector('span').textContent = this.t(this.copyState === 'copied' ? 'Copied ✓' : 'Copy YAML');
    copy.querySelector('ha-icon').setAttribute('icon',this.copyState === 'copied' ? 'mdi:check' : 'mdi:content-copy');
    const status = root.querySelector('.yaml-status'), message = this.copyState === 'failed'
      ? this.t('Copying failed. Select the YAML and copy it manually.') : this.copyState === 'copied' ? this.t('Copied ✓') : '';
    if (status.textContent !== message) status.textContent = message;
    if (!this.yamlExport) return;
    const { request:r, widthCm, heightCm } = this.yamlExport;
    const lengthUnit = this.dimensionUnit === 'inch' ? 'in' : this.dimensionUnit === 'cm' ? 'cm' : this.hass?.config?.unit_system?.length;
    root.querySelector('.yaml-summary strong').textContent = r.rects ? this.t('Zones') + ' · ' + r.rects.length : zoneDimensionText(widthCm,heightCm,lengthUnit);
    const label = (key,value) => this.t(this.capabilities?.[key]?.options.find(([,v]) => v === value)?.[0] ?? 'Unavailable');
    const details = [label('mode',r.mode)];
    if (r.mode !== 'mop') details.push(label('strategy',r.strategy));
    if (r.mode !== 'vacuum') details.push(`${this.t('Water level')}: ${label('water',r.water)}`);
    details.push(`${this.t(r.mode === 'vacuumThenMop' ? 'Mop repetitions' : 'Clean repetitions')}: ${r.passes}`);
    root.querySelector('.yaml-summary span').textContent = details.join(' · ');
  }
  async copyYaml() {
    const exported = this.yamlExport;
    if (!this.yamlOpen || !exported || this.copyBusy || !this.exportReady()) return;
    clearTimeout(this.copyTimer);
    this.copyBusy = true; this.copyState = ''; this.yamlLabels();
    const code = this.shadowRoot.querySelector('.yaml-code');
    const manualCopy = () => { code.focus({preventScroll:true}); code.select(); return document.execCommand('copy'); };
    let copied = false;
    try {
      if (globalThis.navigator?.clipboard?.writeText) {
        try { await navigator.clipboard.writeText(exported.yaml); copied = true; }
        catch { if (this.yamlExport === exported && this.yamlOpen && this.exportReady()) copied = manualCopy(); }
      } else copied = manualCopy();
    } catch { /* Leave the selectable text available for manual copying. */ }
    if (!this.isConnected || this.yamlExport !== exported || !this.yamlOpen) return;
    this.copyBusy = false; this.copyState = copied ? 'copied' : 'failed'; this.yamlLabels();
    if (copied) {
      this.shadowRoot.querySelector('[data-do="copy-yaml"]').focus({preventScroll:true});
      this.copyTimer = setTimeout(() => { this.copyState = ''; this.yamlLabels(); },2500);
    } else { code.focus({preventScroll:true}); code.select(); }
  }
  connectedCallback() {
    if (this._presentationMove) return;
    this.observer = new ResizeObserver(() => {
      if (!this.hasAttribute('manual-height') && !this.hasAttribute('fullscreen')) { this.draw(); return; }
      if (this._manualResizeFrame) return;
      this._manualResizeFrame = requestAnimationFrame(() => { this._manualResizeFrame = null; this.draw(); });
    }); this.observer.observe(this);
    if (this.hasAttribute('fit-height') || this.hasAttribute('manual-height') || this.hasAttribute('fullscreen')) this.observer.observe(this.shadowRoot.querySelector('.map-frame'));
    if (this.hasAttribute('manual-height')) {
      for (const element of this.shadowRoot.querySelectorAll('.actions,.zone-tools,.zone-retry,.editor-message')) this.observer.observe(element);
    }
  }
  // The card's fullscreen shell changes only presentation. Keep this editor's
  // frozen image, pointer handlers and observer while it is synchronously moved.
  movePresentation(callback) {
    this._presentationMove = (this._presentationMove || 0) + 1;
    try { return callback(); }
    finally {
      this._presentationMove--;
      if (!this._presentationMove && this.isConnected) this.draw();
    }
  }
  setFullscreen(enabled) {
    const fullscreen = !!enabled && !this.editorOnly && this.theme === 'modern';
    if (fullscreen === this.hasAttribute('fullscreen')) return;
    if (this.drag && this.svg.hasPointerCapture?.(this.drag.id)) this.svg.releasePointerCapture(this.drag.id);
    this.drag = null;
    this.toggleAttribute('fullscreen',fullscreen);
    const frame = this.shadowRoot.querySelector('.map-frame');
    if (fullscreen || this.hasAttribute('fit-height') || this.hasAttribute('manual-height')) this.observer?.observe(frame);
    else this.observer?.unobserve(frame);
    this.fullscreenLabels(); this.draw();
  }
  setFullscreenPending(enabled) {
    if (this.fullscreenPending===!!enabled) return;
    this.fullscreenPending=!!enabled;
    this.shadowRoot.querySelector('.map-frame').inert=this.fullscreenPending;
    this.labels(); this.draw();
  }
  setFullscreenNotice(message, error = false) {
    const text = message == null ? '' : String(message);
    if (text === this._fullscreenNotice && error === this._fullscreenNoticeError) return;
    this._fullscreenNotice = text;
    this._fullscreenNoticeError = error;
    this.updateFullscreenNotice();
  }
  updateFullscreenNotice(message = this.headerMessage ?? '') {
    const element = this.shadowRoot.querySelector('.fullscreen-message');
    const text = this._fullscreenNoticeError ? this._fullscreenNotice || message : message || this._fullscreenNotice;
    element.hidden = !this.hasAttribute('fullscreen') || !text;
    if (element.textContent !== text) element.textContent = text;
  }
  fullscreenLabels() {
    const fullscreen = this.hasAttribute('fullscreen');
    for (const [selector,label,hidden] of [
      ['.zone-fullscreen-open','Open fullscreen zone planner',this.editorOnly || this.theme !== 'modern' || fullscreen],
      ['.zone-fullscreen-exit','Exit fullscreen',!fullscreen],
    ]) {
      const button = this.shadowRoot.querySelector(selector);
      button.hidden = hidden;
      button.title = this.t(label); button.setAttribute('aria-label',this.t(label));
    }
  }
  updateFullscreenLauncher() {
    const button = this.shadowRoot.querySelector('.zone-fullscreen-open');
    if (this.drag || button.hidden || this.hasAttribute('fullscreen')) return;
    if (!this.calibration || !this.rect) { button.classList.remove('launcher-left'); return; }
    const frame = this.shadowRoot.querySelector('.map-frame');
    const bounds = frame.getBoundingClientRect(), current = button.getBoundingClientRect();
    if (!bounds.width || !current.width) return;
    // Measure both corners in the same screen coordinates as the SVG touch
    // target. The rectangle fill is deliberately not an obstacle.
    const inset = 6 * bounds.width / frame.offsetWidth;
    const corner = left => ({left:left ? bounds.left+inset : bounds.right-inset-current.width,
      right:left ? bounds.left+inset+current.width : bounds.right-inset,top:current.top,bottom:current.bottom});
    const hit = this.handle.getBoundingClientRect(), label = this.shadowRoot.querySelector('.zone-size');
    const caption = label.hasAttribute('hidden') ? null : label.getBoundingClientRect();
    const overlaps = (a,b,gap) => b && a.left < b.right+gap && a.right > b.left-gap
      && a.top < b.bottom+gap && a.bottom > b.top-gap;
    const left = corner(true), right = corner(false), onLeft = button.classList.contains('launcher-left');
    const hitLeft = overlaps(left,hit,6), hitRight = overlaps(right,hit,6);
    let useLeft = onLeft;
    if (onLeft) {
      // More clearance is needed to return than to leave the default corner.
      if ((!overlaps(right,hit,12) && !overlaps(right,caption,12)) || (hitLeft && !hitRight)) useLeft = false;
    } else if (hitRight && !hitLeft) useLeft = true;
    else if (!hitLeft && overlaps(right,caption,6) && !overlaps(left,caption,6)) useLeft = true;
    button.classList.toggle('launcher-left',useLeft);
  }
  setFitHeight(enabled) {
    const fit = !!enabled && !this.editorOnly;
    if (this.hasAttribute('fit-height') === fit) return;
    this.toggleAttribute('fit-height',fit);
    const frame = this.shadowRoot.querySelector('.map-frame');
    if (fit || this.hasAttribute('manual-height') || this.hasAttribute('fullscreen')) this.observer?.observe(frame); else this.observer?.unobserve(frame);
    this.draw();
  }
  setManualHeight(enabled) {
    const manual = !!enabled && !this.editorOnly;
    if (this.hasAttribute('manual-height') === manual) return;
    this.toggleAttribute('manual-height',manual);
    const frame = this.shadowRoot.querySelector('.map-frame');
    if (manual) {
      this.observer?.observe(frame);
      for (const element of this.shadowRoot.querySelectorAll('.actions,.zone-tools,.zone-retry,.editor-message')) this.observer?.observe(element);
    } else {
      cancelAnimationFrame(this._manualResizeFrame); this._manualResizeFrame = null;
      frame.style.removeProperty('--manual-map-min-height');
      if (!this.hasAttribute('fit-height') && !this.hasAttribute('fullscreen')) this.observer?.unobserve(frame);
      for (const element of this.shadowRoot.querySelectorAll('.actions,.zone-tools,.zone-retry,.editor-message')) this.observer?.unobserve(element);
      this._manualHeightMinimum = undefined;
    }
    this.updateManualHeightMinimum();
  }
  getManualHeightMinimum(extraWidth = 0) {
    const whole = this.updateManualHeightMinimum();
    if (this.hasAttribute('fullscreen')) return whole;
    if (!this.hasAttribute('manual-height') || !(Number.isFinite(extraWidth) && extraWidth > 0)) return whole;
    const frame = this.shadowRoot.querySelector('.map-frame'), css = getComputedStyle(frame);
    const edges = ['padding-left','padding-right','border-left-width','border-right-width'].reduce((sum,key)=>sum+(parseFloat(css.getPropertyValue(key)) || 0),0);
    const width = Math.max(0,frame.getBoundingClientRect().width-edges);
    const view = this.calibration ? this.svg.viewBox.baseVal : {width:0,height:0};
    const current = mapMinimumHeight(view.width,view.height,width);
    const expanded = mapMinimumHeight(view.width,view.height,width+extraWidth);
    return whole + Math.max(0,expanded-current);
  }
  updateManualHeightMinimum() {
    // Fullscreen never supplies a new minimum to the original dashboard slot.
    if (this.hasAttribute('fullscreen')) return this._manualHeightMinimum ?? 0;
    if (!this.hasAttribute('manual-height') || this.editorOnly) return 0;
    const frame = this.shadowRoot.querySelector('.map-frame'), css = getComputedStyle(frame);
    const pixels = (style,key) => parseFloat(style.getPropertyValue(key)) || 0;
    const horizontal = ['padding-left','padding-right','border-left-width','border-right-width'].reduce((sum,key)=>sum+pixels(css,key),0);
    const vertical = ['padding-top','padding-bottom','border-top-width','border-bottom-width'].reduce((sum,key)=>sum+pixels(css,key),0);
    // The verified SVG viewport already includes cropping and rotation. Read its
    // display aspect only; never alter calibration or real-world coordinates.
    const view = this.calibration ? this.svg.viewBox.baseVal : {width:0,height:0};
    const minimum = mapMinimumHeight(view.width,view.height,Math.max(0,frame.getBoundingClientRect().width-horizontal)) + vertical;
    const target = `${minimum}px`;
    if (frame.style.getPropertyValue('--manual-map-min-height') !== target) frame.style.setProperty('--manual-map-min-height',target);
    const host = getComputedStyle(this);
    let whole = ['padding-top','padding-bottom','border-top-width','border-bottom-width'].reduce((sum,key)=>sum+pixels(host,key),0);
    for (const element of this.shadowRoot.children) {
      const style = getComputedStyle(element);
      if (style.display === 'none' || ['absolute','fixed'].includes(style.position)) continue;
      whole += (element === frame ? minimum : element.getBoundingClientRect().height) + pixels(style,'margin-top') + pixels(style,'margin-bottom');
    }
    if (whole !== this._manualHeightMinimum) {
      this._manualHeightMinimum = whole;
      this.dispatchEvent(new CustomEvent('planner-layout',{bubbles:true,composed:true}));
    }
    return whole;
  }
  disconnectedCallback() {
    if (this._presentationMove) return;
    cancelAnimationFrame(this._manualResizeFrame); this._manualResizeFrame = null;
    this.closeSettings(false);
    this.controller?.abort(); this.controller = null; this.attempted = false;
    this.observer?.disconnect(); this.drag = null;
    if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
    this.objectUrl = null; this.calibration = null; this.contentBounds = null; this.viewport = null;
  }
  setOptions(options) {
    const changed = this.vacuum !== options.vacuum || this.camera !== options.camera || this.rotation !== options.rotation
      || this.hass?.connection !== options.hass.connection;
    const { adapter, ...viewOptions } = options;
    this.integrationAdapter = adapter;
    Object.assign(this, viewOptions);
    this.toggleAttribute('editor-only',!!this.editorOnly);
    if (this.editorOnly) { this.setManualHeight(false); this.setFitHeight(false); }
    if (this.editorOnly) this.dialog.hidden = false;
    if (changed && this.editorPlan) {
      this._savedEditorPlan = structuredClone(this.editorPlan);
      this.mode = this.editorPlan.settings.clean_type;
      this.strategy = this.editorPlan.settings.cleaning_strategy;
      this.water = this.editorPlan.settings.water_level;
      this.passes = this.editorPlan.settings.mop_passes;
    }
    const rawMapId = this.adapter.mapId(this.hass,this.vacuum,this.registry ?? []);
    const mapId = rawMapId == null ? null : String(rawMapId);
    const mapChanged = this._activeMapId !== undefined && this._activeMapId !== mapId;
    this._activeMapId = mapId;
    if (changed) {
      this.closeSettings(false);
      this.controller?.abort(); this.controller = null; this.attempted = false; this.clear();
      this._mapRefreshPending = true; this._mapRefreshSignature = null;
      const saved=options.draft;
      this.restoreDraft=saved?.vacuum===this.vacuum && saved?.camera===this.camera && saved?.rotation===this.rotation ? saved : null;
      this.preserveSettings=!!this.restoreDraft?.preserveSettings;
      this.strategy=this.restoreDraft?.strategy || 'auto';
      this.mode=this.restoreDraft?.mode || 'vacuum'; this.water=this.restoreDraft?.water || 'low'; this.passes=this.restoreDraft?.passes || 1;
      if (this._savedEditorPlan) {
        const settings=this._savedEditorPlan.settings;
        this.mode=settings.clean_type; this.strategy=settings.cleaning_strategy; this.water=settings.water_level; this.passes=settings.mop_passes;
      }
      this.shadowRoot.querySelector('.zone-power').value=['auto','boost','quiet','quick'].indexOf(this.strategy);
      this._labelsLanguage=null;
    }
    if (mapChanged) {
      this.controller?.abort(); this.controller = null; this.attempted = false;
      this.clear(); this.restoreDraft = null; this._savedEditorPlan=null;this.closeSettings(false);
      this.preserveSettings=false;
      this._mapRefreshPending = true; this._mapRefreshSignature = null;
      this.note = 'Loading calibrated map …';
    }
    const capabilitiesKey = JSON.stringify(this.capabilities);
    if (this._labelsLanguage !== this.language || this._capabilitiesKey !== capabilitiesKey || this._labelsTheme !== this.theme || this._labelsEditorOnly !== this.editorOnly) {
      this.labels(); this._labelsLanguage = this.language; this._capabilitiesKey = capabilitiesKey;
      this._labelsTheme = this.theme; this._labelsEditorOnly = this.editorOnly;
    }
    this.draw();
    const calibration = this.adapter.mapCalibration(this.hass,this.camera);
    const signature = validZoneCalibration(calibration) && String(calibration.map_id) === mapId
      ? JSON.stringify(calibration) : null;
    const freshReadback = this._mapRefreshPending && signature && signature !== this._mapRefreshSignature;
    if ((!this.attempted || freshReadback) && !this.controller && this.trusted && this.camera
        && /^\d+$/.test(mapId) && Number(mapId) > 0) {
      this._mapRefreshSignature = signature;
      this.load();
    }
  }
  t(key) { return translate(this.language, key); }
  labels() {

    for (const el of this.shadowRoot.querySelectorAll('[data-i18n]')) el.textContent = this.t(el.dataset.i18n);
    this.fullscreenLabels();
    this.yamlLabels();
    this.shadowRoot.querySelector('[data-do="close-settings"]').setAttribute('aria-label',this.t('Close'));
    const caps = this.capabilities;
    if (!caps) return;
    for (const key of ['mode','strategy','water','passes']) {
      const options = caps[key].options;
      if (!this.editorOnly && !this.preserveSettings && options.length && !options.some(([,value]) => value === this[key])) this[key] = options[0][1];
    }
    const put = (element, html) => { if (element._optionsHtml !== html) { element.innerHTML=html; element._optionsHtml=html; } };
    const modeSelect = this.shadowRoot.querySelector('#zone-mode');
    put(modeSelect, caps.mode.options.map(([label,value]) => `<option value="${value}">${escapeHtml(this.t(label))}</option>`).join('') || `<option>${escapeHtml(this.t('Unavailable'))}</option>`);
    modeSelect.value=this.mode;
    modeSelect.disabled=!!this.sending || !caps.mode.available;
    modeSelect.hidden=!caps.mode.supported;
    this.shadowRoot.querySelector('[for=zone-mode]').hidden=!caps.mode.supported;
    for (const [key, selector, attr] of [['strategy','.power-setting','power'],['water','.water-setting','water']]) {
      const group=this.shadowRoot.querySelector(selector), cap=caps[key], options=cap.options;
      group.hidden=!cap.supported || (key==='strategy' ? this.mode==='mop' : this.mode==='vacuum');
      const stops=options.map((_,i)=>options.length>1?i/(options.length-1):0);
      put(group.querySelector('.slider-ticks'), stops.map(stop=>`<span class="slider-tick" style="--stop:${stop}"></span>`).join(''));
      put(group.querySelector('.slider-options'), options.map(([label],i)=>`<button type="button" data-${attr}="${i}" style="--stop:${stops[i]}">${escapeHtml(this.t(label))}</button>`).join(''));
      const index=options.findIndex(([,value])=>value===this[key]), slider=group.querySelector('input');
      slider.max=Math.max(0,options.length-1); slider.value=Math.max(0,index);
      slider.disabled=!!this.sending || !cap.available || options.length<2;
      slider.setAttribute('aria-valuetext',this.t(options[index]?.[0] ?? 'Unavailable'));
      group.querySelector('.stepped-slider').classList.toggle('disabled',slider.disabled);
      for (const button of group.querySelectorAll('button')) {
        button.disabled=!!this.sending || !cap.available;
        button.setAttribute('aria-pressed',String(Number(button.dataset[attr])===index));
      }
    }
    const label=this.shadowRoot.querySelector('.repetitions-label'), segments=this.shadowRoot.querySelector('.segments');
    label.hidden=segments.hidden=!caps.passes.supported;
    label.textContent=this.t(this.mode==='vacuumThenMop'?'Mop repetitions':'Clean repetitions');
    for (const button of segments.querySelectorAll('[data-passes]')) {
      button.hidden=!caps.passes.options.some(([,value])=>value===Number(button.dataset.passes));
      button.disabled=!!this.sending || !caps.passes.available;
      button.setAttribute('aria-pressed',String(Number(button.dataset.passes)===this.passes));
    }
    for (const [action, label] of Object.entries({start:'Start clean'})) {
      this.shadowRoot.querySelector(`[data-do="${action}"]`).textContent = this.t(label);
    }
    this.shadowRoot.querySelector('[data-do="refresh"]').textContent=this.t('Try again');
    const library=this.shadowRoot.querySelector('[data-do="saved-zones"]');
    library.setAttribute('aria-label',this.t('Load saved zones'));library.title=this.t('Load saved zones');
    const modeLabel=this.t({vacuum:'Vacuum',vacuumAndMop:'Vacuum and Mop',mop:'Mop',vacuumThenMop:'Vacuum then Mop'}[this.mode]);
    this.shadowRoot.querySelector('.zone-mode-label').textContent=modeLabel;
    const settingsButton=this.shadowRoot.querySelector('[data-do="settings"]');
    settingsButton.setAttribute('aria-label',`${modeLabel} – ${this.t('Settings')}`);
    settingsButton.title=`${modeLabel} – ${this.t('Settings')}`;
    this.svg.setAttribute('aria-label', this.t('Zone selection'));
    this.area.setAttribute('aria-label', this.t('Move zone. Use the arrow keys.'));
    this.handle.setAttribute('aria-label', this.t('Resize zone. Use the arrow keys.'));
  }
  clear() {
    if (this.yamlOpen) this.closeSettings(false);
    this.calibration = null; this.rect = null; this.drag = null; this.contentBounds = null; this.viewport = null;
    if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
    this.objectUrl = null; this.image.removeAttribute('href');
  }
  readContentBounds(img) {
    if (!this.adapter.zoneCropContent || img.naturalWidth*img.naturalHeight > 16*1024*1024) return null;
    const canvas=document.createElement('canvas');
    try {
      canvas.width=img.naturalWidth; canvas.height=img.naturalHeight;
      const context=canvas.getContext('2d',{willReadFrequently:true});
      context.drawImage(img,0,0);
      return zoneContentBounds(context.getImageData(0,0,canvas.width,canvas.height));
    } catch { return null; } // A display optimisation must not block a verified map.
    finally { canvas.width=0; canvas.height=0; }
  }
  async load() {
    if (this.sending) return;
    const previous = this.calibration && this.rect ? this.snapshot() : this.restoreDraft;
    this.restoreDraft = null;
    this.controller?.abort(); this.clear(); this.attempted = true;this.loadFailed=false;
    const controller = new AbortController(); this.controller = controller;
    const timeout = setTimeout(() => controller.abort(), 12000);
    this.note = 'Loading calibrated map …'; this.draw();
    let objectUrl;
    try {
      if (!this.trusted) throw new Error('Camera must belong to the selected robot.');
      // A camera GET may publish its calibration after the image response arrives.
      // Retry reads only; a cleaning command is never retried automatically.
      for (let attempt = 0; attempt < 3; attempt++) {
        const picture = this.adapter.mapPicture(this.hass, this.camera);
        if (!this.adapter.mapPictureAllowed(picture)) throw new Error('Camera image unavailable.');
        const url = new URL(this.hass.hassUrl ? this.hass.hassUrl(picture) : picture, location.href);
        // Never request a resized proxy image: calibration hashes original bytes.
        url.searchParams.delete('width'); url.searchParams.delete('height');
        url.searchParams.set('_zone', String(Date.now()));
        const response = await fetch(url, { signal: controller.signal, cache: 'no-store', credentials: 'same-origin' });
        if (!response.ok) throw new Error('Camera image unavailable.');
        const blob = await response.blob();
        if (blob.size > 20 * 1024 * 1024) throw new Error('A calibrated PNG image is required.');
        const bytes = new Uint8Array(await blob.arrayBuffer());
        // HA cameras may retain their default JPEG content type for PNG bytes.
        if (![137,80,78,71,13,10,26,10].every((v,i) => bytes[i] === v)) throw new Error('A calibrated PNG image is required.');
        const hash = globalThis.crypto?.subtle
          ? [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))].map(v => v.toString(16).padStart(2,'0')).join('')
          : zoneSha256(bytes);
        for (let poll = 0; poll < 8; poll++) {
          if (controller.signal.aborted || this.controller !== controller || !this.isConnected) return;
          const c = this.adapter.mapCalibration(this.hass, this.camera);
          if (validZoneCalibration(c) && c.image_sha256 === hash
              && String(this.adapter.mapId(this.hass, this.vacuum,this.registry ?? [])) === String(c.map_id)) {
            objectUrl = URL.createObjectURL(new Blob([bytes], { type: 'image/png' }));
            const img = new Image(); img.src = objectUrl; await img.decode();
            if (controller.signal.aborted || this.controller !== controller || !this.isConnected) return;
            if (img.naturalWidth !== c.image_width || img.naturalHeight !== c.image_height) throw new Error('Image and calibration do not match. Reload the map.');
            this.calibration = structuredClone(c); this.calibration.map_id = String(c.map_id);
            this.objectUrl = objectUrl; objectUrl = null; this.image.setAttribute('href', this.objectUrl);
            this.contentBounds = this.readContentBounds(img);
            const view = zoneViewport(this.contentBounds,this.rotation);
            const initial = [view[0]+(view[2]-view[0])*.3,view[1]+(view[3]-view[1])*.3,
              view[0]+(view[2]-view[0])*.7,view[1]+(view[3]-view[1])*.7];
            const sameTransform = previous?.calibration && previous.rect && ['version','map_id','units','image_width','image_height','pixels_per_metre','padding','min_x','max_y','world_to_image']
              .every(key => String(previous.calibration[key]) === String(c[key]));
            if (sameTransform && previous.rects && !this._savedEditorPlan && !this.editorOnly) {
              this.rects = previous.rects.map(r => fitZoneMinimum(r,this.calibration,this.rotation));
              this.activeIndex = previous.activeIndex;
            } else this.rect = sameTransform ? previous.rect : initial;
            if (this._savedEditorPlan) {
              if (this._savedEditorPlan.mapId !== this.calibration.map_id) throw new Error('The zone schedule context changed. Reopen the editor.');
              this.rect = zoneImageRectangle(this._savedEditorPlan.rectangle,this.calibration,this.rotation);
              this._savedEditorPlan = null;
            }
            this.rect = fitZoneMinimum(this.rect,this.calibration,this.rotation);
            this.viewport = zoneViewport(this.contentBounds,this.rotation);
            for (const rect of this.rects) this.viewport = zoneViewport(this.viewport,0,rect);
            this._mapRefreshPending = false; this.note = ''; return;
          }
          await new Promise(resolve => setTimeout(resolve, 150));
        }
      }
      throw new Error(!this.adapter.mapCalibration(this.hass,this.camera) && this.adapter.zoneCalibrationNotice
        ? this.adapter.zoneCalibrationNotice : 'Image and calibration do not match. Reload the map.');
    } catch (error) {
      if (this._savedEditorPlan) this.rect=null;
      if(this.controller===controller){this.loadFailed=true;this.restoreDraft=previous;}
      if (this.controller === controller) this.note = controller.signal.aborted ? 'Map loading timed out. Reload the map.' : error.message;
    } finally {
      clearTimeout(timeout);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      if (this.controller === controller) { this.controller = null; this.draw(); }
    }
  }
  updateZoneTools() {
    const count = this.rects.length;
    this.zoneTools.hidden = !count || this.editorOnly || (!this.multiAvailable && count < 2);
    if (this.zoneTools.hidden) return;
    const busy = !!(this.sending || this.controller || this.fullscreenPending);
    const add = this.zoneTools.querySelector('[data-do="add-zone"]');
    const remove = this.zoneTools.querySelector('[data-do="delete-zone"]');
    add.disabled = busy || !this.multiAvailable || count >= MAX_ZONE_COUNT;
    remove.disabled = busy || count === 1;
    this.zonePicker.disabled = busy || count === 1;
    if (this.zonePicker.options.length !== count || this.pickerLanguage !== this.language) {
      this.pickerLanguage = this.language;
      for (const [el,key] of [[add,'Add zone'],[remove,'Delete selected zone'],[this.zonePicker,'Selected zone']]) {
        el.title = this.t(key);
        el.setAttribute('aria-label',el.title);
      }
      this.zonePicker.replaceChildren(...this.rects.map((_,i) =>
        new Option(this.t('Zone') + ' ' + (i+1) + (count>1 ? ' / ' + count : ''),String(i))));
    }
    if (this.zonePicker.selectedIndex !== this.activeIndex) this.zonePicker.selectedIndex = this.activeIndex;
  }
  drawZoneOrder(scale) {
    const areas = this.svg.querySelector('.other-zones'), badges = this.svg.querySelector('.zone-numbers');
    const count = this.rects.length > 1 ? this.rects.length : 0;
    // Keep nodes stable while dragging and on HA state updates.
    if (badges.childElementCount !== count) {
      areas.replaceChildren();
      badges.replaceChildren();
      const svg = tag => document.createElementNS('http://www.w3.org/2000/svg',tag);
      for (let i=0; i<count; i++) {
        const rect=svg('rect'), badge=svg('g'), circle=svg('circle'), text=svg('text');
        rect.classList.add('zone-inactive');
        badge.classList.add('zone-number');
        rect.dataset.index=badge.dataset.index=String(i);
        circle.setAttribute('r',11);
        text.textContent=String(i+1);
        badge.append(circle,text);
        areas.append(rect);
        badges.append(badge);
      }
    }
    for (let i=0; i<count; i++) {
      const area=areas.children[i], badge=badges.children[i], selected=i===this.activeIndex;
      const [x,y,x2,y2]=this.rects[i];
      area.toggleAttribute('hidden',selected);
      if (!selected) {
        area.setAttribute('x',x*this.width); area.setAttribute('y',y*this.height);
        area.setAttribute('width',(x2-x)*this.width); area.setAttribute('height',(y2-y)*this.height);
      }
      badge.classList.toggle('selected',selected);
      const dx=Math.min(14*scale,(x2-x)*this.width/2), dy=Math.min(14*scale,(y2-y)*this.height/2);
      badge.setAttribute('transform',`translate(${x*this.width+dx} ${y*this.height+dy}) scale(${scale})`);
    }
  }
  draw() {
    if (!this.svg) return;
    if (this.editorOnly) this.dialog.hidden=false;
    const c = this.calibration, rotated = this.rotation === 90 || this.rotation === 270;
    if (c && this.rect) this.rect = fitZoneMinimum(this.rect, c, this.rotation);
    // Safari can scroll a focused SVG back into view when its geometry is
    // rewritten. HA telemetry must not touch the frozen selection's DOM.
    const lengthUnit = this.dimensionUnit === 'inch' ? 'in' : this.dimensionUnit === 'cm' ? 'cm' : this.hass?.config?.unit_system?.length;
    this.updateZoneTools();
    const svgBox=this.svg.getBoundingClientRect();
    const geometry = JSON.stringify([c, this.rotation, this.viewport, this.rects, this.activeIndex, svgBox.width, svgBox.height, lengthUnit, this.dimensionUnit]);
    const geometryChanged = geometry !== this._geometry;
    this._geometry = geometry;
    if (geometryChanged) {
      this.svg.toggleAttribute('hidden', !c);
      if (c) {
        this.width = rotated ? c.image_height : c.image_width; this.height = rotated ? c.image_width : c.image_height;
        const [vx,vy,vx2,vy2]=this.viewport ?? [0,0,1,1];
        const view={x:vx*this.width,y:vy*this.height,width:(vx2-vx)*this.width,height:(vy2-vy)*this.height};
        this.svg.setAttribute('viewBox', `${view.x} ${view.y} ${view.width} ${view.height}`);
        const clip=this.svg.querySelector('clipPath rect');
        for (const [key,value] of Object.entries(view)) clip.setAttribute(key,value);
        this.image.setAttribute('width', c.image_width); this.image.setAttribute('height', c.image_height);
        const transform = this.rotation === 90 ? `translate(${c.image_height} 0) rotate(90)`
          : this.rotation === 180 ? `translate(${c.image_width} ${c.image_height}) rotate(180)`
          : this.rotation === 270 ? `translate(0 ${c.image_width}) rotate(270)` : '';
        this.image.setAttribute('transform', transform);
      }
      for (const el of [this.area,this.handle,this.handleVisual,this.hint,this.shadowRoot.querySelector('.zone-size')]) el.toggleAttribute('hidden', !this.rect);
      if (!this.rect) this.drawZoneOrder(1);
      if (c && this.rect) {
        const [x,y,x2,y2] = this.rect;
        const matrix=this.svg.getScreenCTM();
        const scale=matrix ? 1/(Math.hypot(matrix.a,matrix.b) || 1) : 1;
        this.drawZoneOrder(scale);
        for (const [key,value] of Object.entries({ x:x*this.width,y:y*this.height,width:(x2-x)*this.width,height:(y2-y)*this.height })) this.area.setAttribute(key,value);
        for (const [el,radius] of [[this.handle,20],[this.handleVisual,13]]) {
          el.setAttribute('cx',x2*this.width); el.setAttribute('cy',y2*this.height); el.setAttribute('r',radius*scale);
        }
        this.hint.setAttribute('transform',`translate(${x2*this.width} ${y2*this.height}) scale(${scale})`);
        const label=this.shadowRoot.querySelector('.zone-size'), text=label.querySelector('text'), bg=label.querySelector('rect');
        const cmWidth=(x2-x)*this.width/c.pixels_per_metre*100;
        const cmHeight=(y2-y)*this.height/c.pixels_per_metre*100;
        const caption=zoneDimensionText(cmWidth,cmHeight,lengthUnit);
        text.textContent=caption; text.style.fontSize=`${12*scale}px`;
        const pillWidth=text.getComputedTextLength()+16*scale,pillHeight=24*scale;
        const [vx,vy,vx2,vy2]=this.viewport ?? [0,0,1,1];
        const localRect=[(x-vx)/(vx2-vx),(y-vy)/(vy2-vy),(x2-vx)/(vx2-vx),(y2-vy)/(vy2-vy)];
        let [left,top]=zonePillPosition(localRect,(vx2-vx)*this.width,(vy2-vy)*this.height,pillWidth,pillHeight,6*scale,14*scale);
        if (this.hasAttribute('fullscreen') && matrix) {
          const exit = this.shadowRoot.querySelector('.zone-fullscreen-exit').getBoundingClientRect();
          const origin = new DOMPoint(left+vx*this.width,top+vy*this.height).matrixTransform(matrix);
          // Keep the floating corner control clear without changing the map,
          // selection, calibration or the normal planner's label placement.
          if (origin.x+pillWidth/scale>exit.left-6 && origin.x<exit.right+6
              && origin.y+pillHeight/scale>exit.top-6 && origin.y<exit.bottom+6) {
            left = new DOMPoint(exit.left-6-pillWidth/scale,origin.y).matrixTransform(matrix.inverse()).x-vx*this.width;
          }
        }
        label.toggleAttribute('hidden', this.dimensionUnit === 'off');
        label.setAttribute('transform',`translate(${left+vx*this.width} ${top+vy*this.height})`);
        text.setAttribute('x',pillWidth/2); text.setAttribute('y',pillHeight/2);
        bg.setAttribute('width',pillWidth); bg.setAttribute('height',pillHeight); bg.setAttribute('rx',12*scale);
        this.area.setAttribute('aria-label',`${this.t('Move zone. Use the arrow keys.')} ${caption}`);
      }
    }
    if (geometryChanged) this.updateFullscreenLauncher();
    const ready = this.settingsReady() && this.adapter.zoneReady(this.hass,this.vacuum,this.camera,c,this.trusted,this.preview,this.registry ?? []);
    const exportReady = this.exportReady();
    const create = this.shadowRoot.querySelector('[data-do="create-ha-schedule"]');
    create.hidden = !this.haSchedules;
    const multi = this.rects.length > 1;
    create.disabled = multi || !exportReady || !this.haScheduleWritable;
    create.title = multi ? this.t('Saved zones and schedules support one rectangle.') : this.haScheduleWritable ? '' : this.t('Administrator access is required to manage HA zone schedules.');
    const library=this.shadowRoot.querySelector('[data-do="saved-zones"]');
    library.hidden=this.editorOnly || !this.haSchedules;library.disabled=!this.canOpenSavedZones;
    library.title=this.t(multi ? 'Saved zones and schedules support one rectangle.' : 'Load saved zones');
    const staleCalibration = validZoneCalibration(c) && !this.calibrationCurrent();
    this.shadowRoot.querySelector('[data-do="refresh"]').hidden=!(this.loadFailed || staleCalibration) || !!this.controller;
    if (this.editorOnly) {
      const plan = exportReady ? this.scheduleZonePlan() : null;
      const signature = JSON.stringify(plan);
      if (signature !== this._editorSignature) {
        this._editorSignature = signature;
        this.dispatchEvent(new CustomEvent('zone-editor-change',{detail:plan,bubbles:true,composed:true}));
      }
    }
    this.shadowRoot.querySelector('[data-do="export-yaml"]').disabled = !exportReady;
    this.shadowRoot.querySelector('.export-unavailable').hidden = exportReady;
    if (this.yamlOpen) {
      if (!exportReady) this.closeSettings(false);
      else this.yamlLabels();
    }
    for (const action of ['settings','refresh','start']) {
      const button = this.shadowRoot.querySelector(`[data-do="${action}"]`);
      const disabled = !!this.sending || this.fullscreenPending
        || (action === 'start' && (!ready || !this.zonesValid || (multi && staleCalibration) || !!this.controller))
        || (action === 'refresh' && !!this.controller);
      if (button.disabled !== disabled) button.disabled = disabled;
    }
    const message = this.t(this.note || (!this.trusted ? 'Camera must belong to the selected robot.'
      : staleCalibration ? 'Image and calibration do not match. Reload the map.'
      : !c ? 'A calibrated map is required. Reload the map.'
      : multi && !this.multiAvailable ? 'Multiple zones are unavailable. Remove extra zones or check the integration.'
      : !ready && !this.editorOnly ? 'Zone start unavailable: check robot readiness, map and integration action.'
      : ''));
    const editorMessage=this.shadowRoot.querySelector('.editor-message');
    editorMessage.hidden=!this.editorOnly || !message;
    editorMessage.textContent=this.editorOnly ? message : '';
    this.updateFullscreenNotice(message);
    if (this.headerMessage !== message) {
      this.headerMessage = message;
      this.dispatchEvent(new CustomEvent('planner-notice', { bubbles: true, composed: true }));
    }
    this.updateManualHeightMinimum();
  }
  point(event) {
    const p = new DOMPoint(event.clientX,event.clientY).matrixTransform(this.svg.getScreenCTM().inverse());
    return [p.x/this.width,p.y/this.height];
  }
  pointerDown(event) {
    if (!this.rect || this.drag || this.sending || this.fullscreenPending || (event.pointerType === 'mouse' && event.button !== 0)) return;
    const inactive = event.target.closest('.zone-inactive,.zone-number');
    if (inactive) {
      event.preventDefault(); event.stopPropagation();
      this.selectZone(Number(inactive.dataset.index));
      return;
    }
    if (![this.area,this.handle].includes(event.target)) return;
    event.preventDefault(); event.stopPropagation(); this.drag = { id:event.pointerId,start:this.point(event),rect:[...this.rect],resize:event.target === this.handle };
    this.svg.setPointerCapture(event.pointerId);
  }
  pointerMove(event) {
    if (!this.drag || this.drag.id !== event.pointerId) return;
    event.preventDefault(); const p = this.point(event);
    this.adjust(this.drag.rect,p[0]-this.drag.start[0],p[1]-this.drag.start[1],this.drag.resize);
  }
  adjust(rect,dx,dy,resize) {
    this.rect=adjustZone(rect,dx,dy,resize,zoneMinimumSize(this.calibration,this.rotation),this.viewport ?? undefined);
    this.draw();
  }
  settingsReady(values=this) {
    if (!this.supported || !this.capabilities) return false;
    const keys=['mode','passes', ...(values.mode==='mop'?[]:['strategy']), ...(values.mode==='vacuum'?[]:['water'])];
    return keys.every(key=>this.capabilities[key].available && this.capabilities[key].options.some(([,value])=>value===values[key]));
  }
  async start() {
    if (this.editorOnly) return;
    if (this.sending || this.fullscreenPending || this.controller || !this.settingsReady() || !this.zonesValid
        || (this.rects.length>1 && !this.calibrationCurrent()) || !this.adapter.zoneReady(this.hass,this.vacuum,this.camera,this.calibration,this.trusted,this.preview,this.registry ?? [])) return;
    const dimensions = this.rects.length>1 ? {count:this.rects.length} : { widthCm:(this.rect[2]-this.rect[0])*this.width/this.calibration.pixels_per_metre*100,
      heightCm:(this.rect[3]-this.rect[1])*this.height/this.calibration.pixels_per_metre*100 };
    this.sending = true; this.labels(); this.note = 'Sending zone start …'; this.draw();
    const start = {};
    this.dispatchEvent(new CustomEvent('zone-starting',{detail:start,bubbles:true,composed:true}));
    try {
      await this.adapter.startZone(this.hass, this.zoneRequest());
      if (start.complete) start.complete(dimensions);
      else if (this.isConnected) this.dispatchEvent(new CustomEvent('zone-started',{detail:{...dimensions,...start},bubbles:true,composed:true}));
    } catch (error) {
      const current=start.reject ? start.reject(error) : true;
      if (current && this.isConnected) {
        this.note = error.message || 'Zone start failed. Check the robot before retrying.';
        if (!start.reject) this.dispatchEvent(new CustomEvent('zone-start-failed',{detail:start,bubbles:true,composed:true}));
      }
    } finally { this.sending = false; if (this.isConnected) { this.labels(); this.draw(); } }
  }
}
if (!customElements.get('dyson-planner-zone')) customElements.define('dyson-planner-zone', DysonPlannerZone);
