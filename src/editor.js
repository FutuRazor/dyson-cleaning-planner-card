import { roomKey } from './shared.js';
import { orderedSavedMaps } from './map-selection.js';
import { integrationAdapters, getIntegrationAdapter } from './integration.js';
// Bundled after card.js; uses the same registry connection and identity matching.
class DysonCleaningPlannerEditor extends DysonRegistryElement {
  get selectableRegistry() {
    if (this._registryLoaded) return this.registry;
    const known = new Set(this.registry.map(entry => entry.entity_id));
    return [...this.registry, ...Object.values(this._hass?.entities ?? {}).filter(entry => !known.has(entry.entity_id))];
  }
  selectableVacuums(config = this.config) {
    const registry=this.selectableRegistry,entries=integrationVacuumEntries(config,registry,this._hass);
    const current=registry.find(entry=>entry.entity_id===this.config.entity && !entry.disabled_by && entry.entity_id.startsWith('vacuum.'));
    // Retain the configured identity across missing live capabilities, but
    // still require eligible robots when switching to a different adapter.
    if(current && config.entity===this.config.entity && !entries.some(entry=>entry.entity_id===current.entity_id)
      && getIntegrationAdapter(this.config,registry,this._hass).id===getIntegrationAdapter(config,registry,this._hass).id)entries.push(current);
    return entries;
  }
  constructor() {
    super();
    const previewInteraction = event => {
      const el = event.target.closest('input, select, button');
      if (!el) return;
      if (el.dataset.key === 'zone_dimension_unit') { this.setSessionPreview(false, true); return; }
      if (['show_camera', 'camera_entity', 'camera_rotation'].includes(el.dataset.key) || el.dataset.mapRotation) this.setSessionPreview(true);
      else if (['unsupported_settings', 'always_show_all_settings'].includes(el.dataset.key)
        || ['map_selector_style', 'room_color_mode'].includes(el.dataset.key) || el.dataset.roomColor || el.dataset.resetRoomColor || el.dataset.includeMap || el.dataset.orderMap || el.dataset.include || el.dataset.order
        || ['refresh','refresh-maps'].includes(el.dataset.action)) this.setSessionPreview(false);
    };
    for (const type of ['pointerdown', 'click', 'change', 'keydown']) {
      this.shadowRoot.addEventListener(type, event => {
        if (type !== 'keydown' || ['Enter', ' ', 'ArrowDown', 'ArrowUp', 'F4'].includes(event.key)) previewInteraction(event);
      });
    }
    this.shadowRoot.addEventListener('input', event => {
      const el = event.target;
      if (this.config && el.dataset.key === 'title') this.commit({ ...this.config, title: el.value });
    });
    this.shadowRoot.addEventListener('change', event => {
      const el = event.target;
      if (!this.config || el.dataset.key === 'title') return;
      if (el.dataset.roomColor) { this.changeRoomColor(el.dataset.roomColor, el.value); return; }
      const next = { ...this.config };
      if (el.dataset.key) {
        next[el.dataset.key] = el.type === 'checkbox' ? el.checked : el.dataset.key === 'camera_rotation' ? Number(el.value) : el.value;
        if (el.dataset.key === 'integration' && !this.selectableVacuums(next).some(e => e.entity_id === next.entity)) {
          next.entity = defaultIntegrationEntity(this._hass, next, this.registry, !!this._registryLoaded);
        }
        if (el.dataset.key === 'entity' || el.dataset.key === 'integration') {
          const robotChanged=next.entity !== this.config.entity;
          const registry=this.selectableRegistry;
          const adapterChanged=getIntegrationAdapter(this.config,registry,this._hass).id !== getIntegrationAdapter(next,registry,this._hass).id;
          // Auto and an explicit choice may resolve to the same adapter. Only
          // clear identity-dependent mappings after an actual context change.
          if (robotChanged || adapterChanged) {
            delete next.mode_entity; delete next.start_entity; delete next.room_entities; delete next.camera_entity;
            next.excluded_rooms = []; next.room_order = [];
            if (robotChanged) { next.excluded_maps = []; next.map_order = []; next.map_rotations = {}; }
          }
        }
      } else if (el.dataset.mapRotation) {
        next.map_rotations = {...next.map_rotations};
        if (el.value === 'default') delete next.map_rotations[el.dataset.mapRotation];
        else next.map_rotations[el.dataset.mapRotation] = Number(el.value);
      } else if (el.dataset.statusItem) {
        const hidden = new Set(next.hidden_status_items ?? []);
        if (el.checked) hidden.delete(el.dataset.statusItem);
        else hidden.add(el.dataset.statusItem);
        next.hidden_status_items = [...hidden];
      } else if (el.dataset.includeMap) {
        const excluded = new Set(next.excluded_maps ?? []);
        if (el.checked) excluded.delete(el.dataset.includeMap);
        else excluded.add(el.dataset.includeMap);
        next.excluded_maps = [...excluded];
      } else if (el.dataset.include) {
        next.excluded_rooms = (next.excluded_rooms ?? []).filter(id => id !== el.dataset.include);
        if (!el.checked) next.excluded_rooms.push(el.dataset.include);
      } else return;
      this.commit(next);
    });
    this.shadowRoot.addEventListener('click', event => {
      const el = event.target.closest('button');
      if (['refresh','refresh-maps'].includes(el?.dataset.action)) { this.loadRegistry(true); return; }
      if (el?.dataset.resetRoomColor) {
        const key = el.dataset.resetRoomColor;
        this.changeRoomColor(key, null);
        [...this.shadowRoot.querySelectorAll('[data-room-color]')].find(input => input.dataset.roomColor === key)?.focus({preventScroll:true});
        return;
      }
      if (!el?.dataset.order && !el?.dataset.orderMap) return;
      const maps = !!el.dataset.orderMap;
      const ids = maps ? this.maps.map(map => map.map_id) : this.model.rooms.map(roomKey).filter(Boolean);
      const i = ids.indexOf(el.dataset.orderMap ?? el.dataset.order), j = i + Number(el.dataset.direction);
      if (i >= 0 && j >= 0 && j < ids.length) {
        [ids[i], ids[j]] = [ids[j], ids[i]];
        this.commit({ ...this.config, [maps ? 'map_order' : 'room_order']: ids });
      }
    });
  }
  connectedCallback() {
    this._previewDialog = cardEditorDialog(this);
    super.connectedCallback();
  }
  disconnectedCallback() {
    this.setSessionPreview(false);
    this._previewDialog = null;
    super.disconnectedCallback();
  }
  setSessionPreview(active, zone = false) {
    const dialog = this._previewDialog;
    if (!dialog) return;
    if (active) sessionPreviewOwners.set(dialog, this);
    else sessionPreviewOwners.delete(dialog);
    if (zone) zonePreviewOwners.set(dialog, this);
    else zonePreviewOwners.delete(dialog);
    dialog.dispatchEvent(new Event(previewViewChanged));
  }
  setConfig(config) { this.config = { ...config }; this.update(); }
  commit(config) {
    this.config = config;
    this.dispatchEvent(new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true }));
    this.update();
  }
  changeRoomColor(key, value) {
    if (this.config.room_color_mode !== 'custom' || !key
        || !this.model.rooms.some(room => this.colorKeyForRoom(room) === key)
        || (value !== null && (typeof value !== 'string' || !/^#[0-9a-f]{6}$/i.test(value)))) return;
    const colors = {...this.config.room_colors};
    if (value === null) delete colors[key];
    else colors[key] = value.toLowerCase();
    this.commit({...this.config, room_colors:colors});
  }
  roomListHtml() {
    const h = escapeHtml, custom = this.config.room_color_mode === 'custom';
    const visible = this.model.rooms.filter(room => !room.excluded);
    const rows = this.model.rooms.map((room, index) => {
      const key = roomKey(room), colorKey = this.colorKeyForRoom(room);
      const rank = visible.indexOf(room);
      const color = this.colorForRoom(room, rank < 0 ? index : rank);
      const reset = Object.hasOwn(this.config.room_colors ?? {}, colorKey);
      return `<div class="entry room-editor-entry"><label><input type="checkbox" data-focus="include-${index}" data-include="${h(key)}" ${!room.excluded ? 'checked' : ''} ${!key ? 'disabled' : ''}><span>${h(room.name)}</span></label>
        ${custom ? `<div class="room-color-controls"><input type="color" value="${color}" data-room-color="${h(colorKey)}" data-focus="room-color-${index}" aria-label="${this.ht('Colour for {name}',{name:room.name})}" title="${this.ht('Colour for {name}',{name:room.name})}" ${!colorKey ? 'disabled' : ''}><button data-reset-room-color="${h(colorKey)}" data-focus="reset-room-color-${index}" aria-label="${this.ht('Reset colour for {name}',{name:room.name})}" title="${this.ht('Reset colour for {name}',{name:room.name})}" ${!colorKey || !reset ? 'disabled' : ''}><ha-icon icon="mdi:restore" aria-hidden="true"></ha-icon></button></div>` : ''}
        <button data-order="${h(key)}" data-direction="-1" ${index === 0 || !key ? 'disabled' : ''} aria-label="${this.ht('Move {name} up',{name:room.name})}">↑</button><button data-order="${h(key)}" data-direction="1" ${index === this.model.rooms.length - 1 || !key ? 'disabled' : ''} aria-label="${this.ht('Move {name} down',{name:room.name})}">↓</button></div>`;
    }).join('');
    return `<style>
      :host{container-type:inline-size}
      .entry.room-editor-entry{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:8px}
      .room-editor-entry label{min-width:0;min-height:42px}.room-editor-entry label span{overflow-wrap:anywhere}.room-editor-entry input[type=checkbox]{flex-shrink:0}
      .room-color-controls{grid-row:2;grid-column:1/-1;display:flex;gap:8px;align-items:center;justify-content:flex-end}
      .room-color-controls input[type=color]{width:48px;height:42px;padding:3px;border:1px solid var(--dp-line);border-radius:8px;background:var(--dp-bg);cursor:pointer}
      .room-color-controls button{display:flex;align-items:center;justify-content:center;padding:8px}
      @container(min-width:420px){.entry.room-editor-entry{grid-template-columns:minmax(0,1fr) auto auto auto}.room-color-controls{grid-column:auto;grid-row:auto}}
    </style>${rows}`;
  }
  roomColorModeHtml(config) {
    const palette = this.cleaningPathColors, selected = config.room_color_mode ?? 'default';
    const integration = palette || selected === 'cleaning_mode'
      ? `<option value="cleaning_mode" ${selected === 'cleaning_mode' ? 'selected' : ''} ${!palette ? 'disabled' : ''}>${this.ht(palette ? 'Cleaning mode colours' : 'Cleaning mode colours (unavailable)')}</option>` : '';
    return `<label>${this.ht('Room colours')}<select data-key="room_color_mode" data-focus="room-color-mode"><option value="default" ${selected === 'default' ? 'selected' : ''}>${this.ht('Standard')}</option><option value="custom" ${selected === 'custom' ? 'selected' : ''}>${this.ht('Custom room colours')}</option>${integration}</select></label>
      ${selected === 'cleaning_mode' && !palette ? `<p class="notice room-colour-fallback">${this.ht('Cleaning mode colours are unavailable. Standard room colours are shown.')}</p>` : ''}`;
  }
  update() {
    if (!this.config || !this._hass) return;
    const h = escapeHtml;
    const vacuums = this.selectableVacuums();
    const adapterLabel = entity => getIntegrationAdapter({ ...this.config, entity }, this.selectableRegistry, this._hass).shortLabel;
    const config = { ...this.config, excluded_rooms: this.config.excluded_rooms ?? [], room_order: this.config.room_order ?? [] };
    this.model = config.entity ? this.adapter.discover(this._hass, this.registry, config) : { rooms: [], issues: [] };
    const mapState = this.adapter.mapSelectionState?.(this._hass,this.registry,config.entity);
    this.maps = orderedSavedMaps(mapState?.maps ?? [], config.map_order);
    const mapRotations = mapState?.supported && this.maps.length ? `<section class="map-rotation-options"><h3>${this.ht('Rotation per map')}</h3><p class="notice">${this.ht('Per-map values override Map rotation. The preview shows the active map.')}</p>
      ${this.maps.map(map => `<label><span>${h(map.option)}<small class="map-editor-id">${map.map_id}</small></span><select data-map-rotation="${map.map_id}" data-focus="map-rotation-${map.map_id}" aria-label="${this.ht('Map rotation: {name}',{name:map.option})}"><option value="default" ${!Object.hasOwn(config.map_rotations ?? {}, map.map_id) ? 'selected' : ''}>${this.ht('Default ({rotation}°)',{rotation:config.camera_rotation ?? 0})}</option>${[0,90,180,270].map(rotation => `<option value="${rotation}" ${config.map_rotations?.[map.map_id] === rotation ? 'selected' : ''}>${rotation}°</option>`).join('')}</select></label>`).join('')}</section>` : '';
    // Use the complete catalogue so every hidden map can be enabled again.
    const mapsEditor = mapState?.supported && mapState.maps.length >= 2 ? `<section class="map-options"><h3>${this.ht('Maps in this card')}</h3>
      ${mapState.readOnly ? `<p>${this.ht('Maps are display-only. Change the active map in MyDyson.')}</p>` : `<label>${this.ht('Map selector style')}<select data-key="map_selector_style" data-focus="map-selector-style"><option value="menu" ${(config.map_selector_style ?? 'menu') === 'menu' ? 'selected' : ''}>${this.ht('Header button')}</option><option value="chips" ${config.map_selector_style === 'chips' ? 'selected' : ''}>${this.ht('Map chips')}</option></select></label>`}
      <p>${this.ht('Choose which saved maps to show. Hidden maps remain available in MyDyson.')} ${this.ht('Use the arrows to change the display order.')}</p>
      ${this.maps.map((map, i) => `<div class="entry"><label><input type="checkbox" data-include-map="${map.map_id}" data-focus="include-map-${map.map_id}" ${!config.excluded_maps?.includes(map.map_id) ? 'checked' : ''}><span>${h(map.option)}<small class="map-editor-id">${map.map_id}</small></span></label><button data-order-map="${map.map_id}" data-direction="-1" data-focus="map-up-${map.map_id}" ${i === 0 ? 'disabled' : ''} aria-label="${this.ht('Move {name} up', {name:map.option})}">↑</button><button data-order-map="${map.map_id}" data-direction="1" data-focus="map-down-${map.map_id}" ${i === this.maps.length - 1 ? 'disabled' : ''} aria-label="${this.ht('Move {name} down', {name:map.option})}">↓</button></div>`).join('')}
      <button data-action="refresh-maps" data-focus="refresh-maps">${this.ht('Refresh maps')}</button><p class="notice">${this.ht('New maps appear automatically. Visibility and order are stored by map ID.')}</p></section>` : '';
    const field = (key, label) => {
      const entries = this.adapter.cameraEntries(this.registry, config.entity);
      return `<label>${label}<select data-focus="${key}" data-key="${key}"><option value="">${this.ht("Auto-detect")}</option>${entries.map(e => `<option value="${h(e.entity_id)}" ${config[key] === e.entity_id ? 'selected' : ''}>${h(e.name || e.original_name || e.entity_id)}</option>`).join('')}</select></label>`;
    };
    this.paint(`<style>${styles}:host{padding:8px}label{display:grid;gap:8px;margin:0 0 16px;font-size:14px}input[type=text]{padding:12px;border:1px solid var(--dp-line);border-radius:8px;background:var(--dp-bg);color:inherit;width:100%}.entry{display:flex;gap:8px;align-items:center;margin:8px 0}.entry label{display:flex;align-items:center;flex:1;margin:0}.entry button{min-width:42px}h3{font-size:15px;margin-top:24px}.status-options{margin:12px 0 0;padding:8px 0 0 12px;border:0;border-top:1px solid var(--dp-line);min-width:0}.status-options:disabled{opacity:.5}.battery-percentage-option{padding-left:24px}.battery-percentage-option:has(input[disabled]){opacity:.5}</style>
      <label>${this.ht('Integration')}<select data-key="integration" data-focus="integration">${[['auto',this.t('Automatic')],...integrationAdapters.map(adapter => [adapter.id,this.t(adapter.label)])].map(([id,label]) => `<option value="${id}" ${(config.integration ?? 'auto') === id ? 'selected' : ''}>${h(label)}</option>`).join('')}</select></label>
      <label>${this.ht("Robot")}<select data-key="entity" data-focus="entity"><option value="">${this.ht("Select a device")}</option>${vacuums.map(e => `<option value="${h(e.entity_id)}" ${config.entity === e.entity_id ? 'selected' : ''}>${h(this._hass.states[e.entity_id]?.attributes?.friendly_name || e.entity_id)} · ${h(adapterLabel(e.entity_id))}</option>`).join('')}</select></label>
      <label>${this.ht("Title")}<input type="text" data-key="title" data-focus="title" placeholder="${this.ht('Plan a clean')}" value="${h(config.title ?? '')}"></label>
      <label>${this.ht("Language")}<select data-key="language" data-focus="language"><option value="auto" ${!config.language || config.language === 'auto' ? 'selected' : ''}>${this.ht("Automatic")}</option><option value="en" ${config.language === 'en' ? 'selected' : ''}>English [en]</option><option value="de" ${config.language === 'de' ? 'selected' : ''}>Deutsch [de]</option><option value="nl" ${config.language === 'nl' ? 'selected' : ''}>Nederlands [nl]</option><option value="fr" ${config.language === 'fr' ? 'selected' : ''}>Français [fr]</option><option value="cs" ${config.language === 'cs' ? 'selected' : ''}>Čeština [cs]</option></select></label>
      <label>${this.ht("Theme")}<select data-key="theme" data-focus="theme"><option value="classic" ${config.theme === 'classic' ? 'selected' : ''}>${this.ht("Classic")}</option><option value="modern" ${config.theme !== 'classic' ? 'selected' : ''}>${this.ht("Modern")}</option></select></label>
      ${this.adapter.supportsIntegrationIcon !== false ? `<label>${this.ht("Header icon style")}<select data-key="header_icon_style" data-focus="header-icon-style"><option value="home_assistant" ${config.header_icon_style === 'home_assistant' ? 'selected' : ''}>Home Assistant</option><option value="integration" ${(config.header_icon_style ?? 'integration') === 'integration' ? 'selected' : ''}>${this.ht("Integration")}</option></select></label>` : ''}
      ${this.adapter.supportsRoomSettings !== false ? `<div class="entry"><label><input type="checkbox" data-key="always_show_all_settings" data-focus="all-settings" ${config.always_show_all_settings === true ? 'checked' : ''}>${this.ht("Always show all settings")}</label></div>` : ''}
      <p>${this.ht(this.adapter.editorHint)}</p>
      <h3>${this.ht("Status bar")}</h3>
      <div class="entry"><label><input type="checkbox" data-key="show_status_bar" data-focus="show-status-bar" ${config.show_status_bar !== false ? 'checked' : ''}>${this.ht("Show status bar")}</label></div>
      <fieldset class="status-options" aria-label="${this.ht("Visible status indicators")}" ${config.show_status_bar === false ? 'disabled' : ''}>
        ${(this.adapter.statusBarItems ?? STATUS_BAR_ITEMS).map(([key, label]) => `<div class="entry"><label><input type="checkbox" data-status-item="${key}" data-focus="status-${key}" ${!config.hidden_status_items?.includes(key) ? 'checked' : ''}>${this.ht(label)}</label></div>`).join('')}
        <div class="entry battery-percentage-option"><label><input type="checkbox" data-key="show_battery_percentage" data-focus="show-battery-percentage" ${config.show_battery_percentage === true ? 'checked' : ''} ${config.hidden_status_items?.includes('battery') ? 'disabled' : ''}>${this.ht("Show battery percentage")}</label></div>
      </fieldset>
      ${this.adapter.supportsSessionMap !== false ? `<h3>${this.ht("Cleaning map")}</h3><div class="entry"><label><input type="checkbox" data-key="show_camera" data-focus="show-camera" ${config.show_camera !== false ? 'checked' : ''}>${this.ht("Show camera during a cleaning session")}</label></div>
      <p class="notice">${this.ht("Turning this off removes the map and stops image requests from this card.")}</p>
      ${field('camera_entity', this.ht(this.adapter.mapEntityLabel ?? 'Map camera'), 'camera')}
      <label>${this.ht("Map rotation")}<select data-key="camera_rotation" data-focus="camera-rotation">${[0, 90, 180, 270].map(deg => `<option value="${deg}" ${(config.camera_rotation ?? 0) === deg ? 'selected' : ''}>${deg}°</option>`).join('')}</select></label>${mapRotations}` : ''}
      ${this.adapter.supportsZoneEditor !== false ? `<h3>${this.ht("Zone cleaning")}</h3>
      <label>${this.ht("Dimension display")}<select data-key="zone_dimension_unit" data-focus="zone-dimension-unit">${[['auto','Automatic'],['cm','Centimeters'],['inch','Inches'],['off','Off']].map(([value,label]) => `<option value="${value}" ${(config.zone_dimension_unit ?? 'auto') === value ? 'selected' : ''}>${this.ht(label)}</option>`).join('')}</select></label>` : ''}
      ${mapsEditor}
      <h3>${this.ht("Rooms in this card")}</h3><p>${this.ht("Choose which rooms to show. Arrows change the display order, not the robot cleaning order.")}</p>
      ${this.roomColorModeHtml(config)}
      ${config.room_color_mode === 'custom' ? `<p class="notice">${this.ht('Custom colours are saved per room and map.')}</p>` : ''}
      ${this.roomListHtml()}
      <button data-action="refresh" data-focus="refresh-rooms">${this.ht("Refresh rooms")}</button>
      <p class="notice">${this.ht("Rooms disabled in Home Assistant are not offered. New rooms appear automatically.")}</p><p class="notice error">${this.registryError ? this.ht(this.registryError) : this.model.issues.map(issue => this.ht(issue)).join(' ')}</p>`);
  }
}
if (!customElements.get('dyson-cleaning-planner-card-editor')) customElements.define('dyson-cleaning-planner-card-editor', DysonCleaningPlannerEditor);
