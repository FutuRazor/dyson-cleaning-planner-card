import { UiError } from '../localize.js';
import { available, roomKey, isSavedMapId } from '../shared.js';
import { dysonRoomPresentation } from './dyson-planning.js';
import { spotScrubAdapter } from './spot-scrub.js';
import { validZoneCalibration, zoneTargetPayload } from '../zone-geometry.js';

// Experimental RB05 adapter. No protocol commands or fabricated HA entities.
export const hassDysonAdapter = (() => {
const DOMAIN = 'hass_dyson';
const fields = {
  cleaning_mode: ['cleaning_mode', 'cleaning mode', { vacuum_only:'Vacuum', vacuum_and_mop:'Vacuum and Mop', mop_only:'Mop', vacuum_then_mop:'Vacuum then Mop' }],
  cleaning_strategy: ['vacuum_power', 'vacuum power', { auto:'Auto', boost:'Boost', quiet:'Quiet', quick:'Quick' }],
  water_level: ['hydration', 'hydration', { very_low:'Very Low', low:'Low', medium:'Medium', high:'High' }],
  mop_repetitions: ['wash_repetitions', 'wash repetitions', { '1x':'One Pass', '2x':'Two Passes' }],
};
const pending = new Set();
// Backend readback takes precedence while HA select publication lags. The
// selects otherwise supply the integration's latest reported room preferences.
const confirmedPreferences = new WeakMap();
function confirmedFields(hass, deviceId, context) {
  const connection = hass.connection && typeof hass.connection === 'object' ? hass.connection : hass;
  let devices = confirmedPreferences.get(connection);
  if (!devices) { devices = new Map(); confirmedPreferences.set(connection,devices); }
  let saved = devices.get(deviceId);
  if (saved?.context !== context) { saved = {context,fields:new Map()}; devices.set(deviceId,saved); }
  return saved.fields;
}
const settingSignature = state => JSON.stringify([state?.state,state?.last_updated,state?.last_changed,state?.attributes?.room_id]);
function multiMapSettings(hass, group = {}, id, confirmed) {
  const settings = {};
  for (const [key,candidates] of Object.entries(group)) {
    if (candidates.length !== 1) continue;
    const entry = candidates[0], state = hass.states[entry.entity_id], values = fields[key][2];
    const options = Array.isArray(state?.attributes?.options) ? state.attributes.options.filter(value => Object.hasOwn(values,value)).map(value => values[value]) : [];
    const ready = hass.connected !== false && available(state) && String(state.attributes?.room_id) === id;
    const signature = settingSignature(state), savedKey = `${id}:${key}`, saved = confirmed.get(savedKey);
    if (saved && (saved.entity !== entry.entity_id || (signature !== saved.signature && values[state?.state] !== saved.value))) confirmed.delete(savedKey);
    const verified = confirmed.get(savedKey);
    if (verified) verified.signature = signature;
    const value = verified?.value ?? values[state?.state];
    // The selects follow current-map preferences but carry no map ID. Display
    // their reported values; still write every explicit override so a delayed
    // publication cannot silently suppress a requested change on another map.
    settings[key] = {entity:entry.entity_id,value:ready && options.includes(value) ? value : undefined,
      alwaysWrite:true,options,available:ready};
  }
  return settings;
}
function vacuumEntries(registry) { return registry.filter(e => e.platform === DOMAIN && !e.disabled_by && e.entity_id.startsWith('vacuum.')); }
function deviceEntries(registry, entity) {
  const vacuum = vacuumEntries(registry).find(e => e.entity_id === entity);
  if (!vacuum?.device_id) return { entries:[], serial:'', deviceId:null };
  return { entries:registry.filter(e => e.platform === DOMAIN && e.device_id === vacuum.device_id), serial:String(vacuum.unique_id ?? '').replace(/_vacuum$/, ''), deviceId:vacuum.device_id };
}
function pick(entries, serial, domain, suffix) {
  const matches = entries.filter(e => !e.disabled_by && e.entity_id.startsWith(`${domain}.`) && e.unique_id === `${serial}_${suffix}`);
  return matches.length === 1 ? matches[0].entity_id : undefined;
}
function roomEntries(registry, entity) {
  const { entries, serial, deviceId } = deviceEntries(registry, entity), rooms = new Map();
  for (const e of entries) {
    if (e.disabled_by || !e.entity_id.startsWith('select.')) continue;
    for (const [key, [nativeKey]] of Object.entries(fields)) {
      const prefix = `${serial}_room_`, suffix = `_${nativeKey}`;
      if (!e.unique_id?.startsWith(prefix) || !e.unique_id.endsWith(suffix)) continue;
      const id = e.unique_id.slice(prefix.length, -suffix.length);
      if (!/^\d+$/.test(id)) continue;
      if (!rooms.has(id)) rooms.set(id, {});
      (rooms.get(id)[key] ??= []).push(e);
    }
  }
  return { entries, serial, deviceId, rooms };
}
function legacyRoomMap(registry, entity) {
  const { entries, serial, rooms } = roomEntries(registry, entity), maps = new Map();
  // Registry IDs are map-qualified upstream; never infer a map from display names.
  for (const e of entries) {
    const prefix = `${serial}_clean_zone_`;
    if (!e.entity_id.startsWith('button.') || !e.unique_id?.startsWith(prefix)) continue;
    const value = e.unique_id.slice(prefix.length), split = value.lastIndexOf('_');
    if (split < 1 || !/^\d+$/.test(value.slice(split + 1))) continue;
    const map = value.slice(0, split), id = value.slice(split + 1);
    if (!maps.has(map)) maps.set(map, new Set());
    maps.get(map).add(id);
  }
  const candidates = [...maps].filter(([, ids]) => rooms.size && [...rooms.keys()].every(id => ids.has(id)));
  // Upstream room selects do not expose their map. Until there is a verified
  // active-map contract, multiple stored maps cannot safely be joined to them.
  return maps.size === 1 && candidates.length === 1 ? candidates[0][0] : null;
}

// Names are display metadata only. Map/room identity always comes from the
// button's map-qualified unique_id, on the selected hass-dyson device.
function buttonNames(entry) {
  const original = entry.original_name;
  if (typeof original !== 'string' || !original.startsWith('Clean ')) return {};
  const label = original.slice(6);
  if (label.endsWith(')')) {
    let depth = 0;
    for (let i = label.length - 1; i >= 0; i--) {
      if (label[i] === ')') depth++;
      if (label[i] === '(' && --depth === 0 && label[i - 1] === ' ') {
        return {roomName:label.slice(0,i - 1),mapName:label.slice(i + 1,-1)};
      }
    }
  }
  return {roomName:label};
}
function mapCatalogue(hass, registry, entity) {
  const {entries,serial,deviceId} = deviceEntries(registry,entity), byMap = new Map();
  for (const entry of entries) {
    const prefix = `${serial}_clean_zone_`;
    if (entry.disabled_by || !entry.entity_id.startsWith('button.') || !entry.unique_id?.startsWith(prefix)) continue;
    const value = entry.unique_id.slice(prefix.length), split = value.lastIndexOf('_');
    const mapId = value.slice(0,split), roomId = value.slice(split + 1);
    if (split < 1 || !isSavedMapId(mapId) || !/^\d+$/.test(roomId)) continue;
    if (!byMap.has(mapId)) byMap.set(mapId,{map_id:mapId,names:new Set(),rooms:new Map()});
    const map = byMap.get(mapId), names = buttonNames(entry), state = hass?.states?.[entry.entity_id];
    if (names.mapName) map.names.add(names.mapName);
    if (!map.rooms.has(roomId)) map.rooms.set(roomId,[]);
    map.rooms.get(roomId).push({entry,roomId,name:names.roomName || `Room ${roomId}`,
      available:!!state && state.state !== 'unavailable' && !state.attributes?.restored});
  }
  const sensors = entries.filter(entry => !entry.disabled_by && entry.entity_id.startsWith('sensor.') && entry.unique_id === `${serial}_current_map`);
  const sensor = sensors.length === 1 ? sensors[0] : null, state = hass?.states?.[sensor?.entity_id];
  const rawId = state?.attributes?.map_id, id = rawId == null ? null : String(rawId);
  const currentId = available(state) && isSavedMapId(id) && byMap.has(id) ? id : null;
  const maps = [...byMap.values()].map(map => ({...map,
    name:map.map_id === currentId && typeof state.state === 'string' && state.state.trim() ? state.state
      : map.names.size === 1 ? [...map.names][0] : map.map_id}));
  return {maps,sensor,registered:sensors.length > 0,currentId,source:state?.attributes?.source,deviceId,
    multiMap:maps.length > 1,available:hass?.connected !== false && available(state) && available(hass?.states?.[entity])};
}
function reportedMapState(hass, registry, entity) {
  const catalogue = mapCatalogue(hass,registry,entity);
  return {supported:catalogue.registered,readOnly:true,canChange:false,
    entity:catalogue.sensor?.entity_id,uniqueId:catalogue.sensor?.unique_id,deviceId:catalogue.deviceId,
    currentId:catalogue.currentId,available:catalogue.available,source:catalogue.source,
    maps:catalogue.maps.filter(map => map.map_id === catalogue.currentId || [...map.rooms.values()].some(rows => rows.some(row => row.available)))
      .map(map => ({map_id:map.map_id,name:map.name,option:map.name}))};
}
function roomMap(hass, registry, entity) {
  const catalogue = mapCatalogue(hass,registry,entity);
  return catalogue.registered ? catalogue.currentId : legacyRoomMap(registry,entity);
}
function roomContext(hass, entity, registry = []) {
  // Include registry map topology and current-map preference membership. A change
  // during a two-step Start must not inherit the old draft's identity.
  const { entries, serial } = deviceEntries(registry, entity);
  const global = pick(entries, serial, 'select', 'cleaning_mode');
  const ids = Object.keys(hass?.states?.[global]?.attributes?.room_settings ?? {}).sort();
  const catalogue = mapCatalogue(hass,registry,entity);
  return JSON.stringify([DOMAIN, entity, roomMap(hass,registry,entity), ids, catalogue.multiMap,
    catalogue.sensor?.unique_id, catalogue.sensor?.entity_id]);
}
function cameraEntries(registry, entity) {
  return deviceEntries(registry, entity).entries.filter(e => !e.disabled_by && e.entity_id.startsWith('image.'));
}
function discover(hass, registry, config, previousRooms = []) {
  const { entries, serial, deviceId, rooms:groups } = roomEntries(registry, config.entity);
  const context = roomContext(hass, config.entity, registry), map = roomMap(hass,registry,config.entity);
  const catalogue = mapCatalogue(hass,registry,config.entity);
  const confirmed = confirmedFields(hass,deviceId,context);
  const issues = [];
  if (!deviceId) issues.push('The Dyson device was not found in the entity registry.');
  if (!groups.size && !catalogue.registered) issues.push('The Dyson room list is not currently available.');
  if (catalogue.registered && catalogue.multiMap) {
    const current = catalogue.maps.find(item => item.map_id === map);
    const rooms = [...(current?.rooms.values() ?? [])].filter(rows => rows.length === 1).map(([row]) => ({
      name:row.name,key:row.entry.entity_id,entity:row.entry.entity_id,roomId:row.roomId,mapId:map,context,
      settings:multiMapSettings(hass,groups.get(row.roomId),row.roomId,confirmed),multiMap:true,available:catalogue.available && row.available,
      excluded:config.excluded_rooms?.includes(row.entry.entity_id) ?? false}));
    const rank = room => { const i = config.room_order?.indexOf(room.key) ?? -1; return i < 0 ? Number.MAX_SAFE_INTEGER : i; };
    rooms.sort((a,b) => rank(a) - rank(b));
    const images = cameraEntries(registry,config.entity);
    return {rooms,issues,mapId:map,deviceId,multiMap:true,
      cameraEntity:config.camera_entity ? images.find(e => e.entity_id === config.camera_entity)?.entity_id
        : ['clean_coverage','floor_plan','dust_map'].map(s => pick(entries,serial,'image',s)).find(Boolean),
      startBlockReason:!map ? 'The room map is unavailable or ambiguous. Refresh rooms and check the integration.' : null,
      batteryEntity:pick(entries,serial,'sensor','robot_battery'),chargingEntity:pick(entries,serial,'binary_sensor','robot_battery_charging')};
  }
  const activeRooms = catalogue.maps.find(item => item.map_id === map)?.rooms;
  const rooms = [...groups].filter(([id]) => !catalogue.registered || activeRooms?.get(id)?.length === 1).map(([id, group]) => {
    const settings = {}, ids = new Set(); let name;
    for (const [key, candidates] of Object.entries(group)) {
      if (candidates.length !== 1) continue;
      const entry = candidates[0], state = hass.states[entry.entity_id], [, label, values] = fields[key];
      const liveId = state?.attributes?.room_id;
      if (liveId != null) ids.add(String(liveId));
      const prior = previousRooms.find(r => r.roomId === id && r.context === context)?.settings?.[key];
      const options = Array.isArray(state?.attributes?.options) ? state.attributes.options.filter(v => Object.hasOwn(values, v)).map(v => values[v]) : !available(state) ? prior?.options ?? [] : [];
      settings[key] = { entity:entry.entity_id, value:values[state?.state], options, available:hass.connected !== false && available(state) && String(liveId) === id };
      const original = entry.original_name;
      if (!name && typeof original === 'string' && original.endsWith(` ${label}`)) name = original.slice(0, -(label.length + 1));
    }
    // An actual select ID acts as the card's stable room key; no room switches
    // exist in this integration. All writes still use native room IDs.
    const modeEntries = entries.filter(e => e.entity_id.startsWith('select.') && e.unique_id === `${serial}_room_${id}_cleaning_mode`);
    const entity = settings.cleaning_mode?.entity ?? (modeEntries.length === 1 ? modeEntries[0].entity_id : Object.values(settings)[0]?.entity) ?? '';
    const valid = ids.size === 1 && ids.has(id);
    const button = activeRooms?.get(id)?.[0];
    return { name:button?.name || name || `Room ${id}`, key:entity, entity, roomId:valid ? id : undefined, context, mapId:map, settings,
      available:valid && !!entity && Object.values(settings).some(f => f.available) && (!catalogue.registered || (catalogue.available && button?.available)), excluded:config.excluded_rooms?.includes(entity) ?? false };
  });
  const rank = id => { const i = config.room_order?.indexOf(id) ?? -1; return i < 0 ? Number.MAX_SAFE_INTEGER : i; };
  rooms.sort((a,b) => rank(a.entity) - rank(b.entity));
  const images = cameraEntries(registry, config.entity);
  const cameraEntity = config.camera_entity ? images.find(e => e.entity_id === config.camera_entity)?.entity_id
    : ['clean_coverage','floor_plan','dust_map'].map(s => pick(entries, serial, 'image', s)).find(Boolean);
  return { rooms, issues, cameraEntity, startBlockReason:groups.size && !map ? 'The room map is unavailable or ambiguous. Refresh rooms and check the integration.' : null,
    batteryEntity:pick(entries, serial, 'sensor', 'robot_battery'),
    chargingEntity:pick(entries, serial, 'binary_sensor', 'robot_battery_charging'), deviceId, mapId:map };
}
function dockState(hass, entity, registry = []) {
  const { entries, serial } = deviceEntries(registry, entity);
  const sensor = hass?.states?.[pick(entries, serial, 'sensor', 'robot_dock_state')];
  return available(sensor) ? sensor.state : null;
}
function dockActivity(hass, entity, registry = []) {
  if (hass?.connected === false || !available(hass?.states?.[entity])) return null;
  const phase = dockState(hass, entity, registry);
  const labels = { WASHING_MOP:['Cleaning mop roller','mdi:waves'], COLLECTING_DUST:['Emptying dust bin','mdi:delete-empty-outline'], DRYING_MOP:['Drying mop roller','mdi:weather-windy'] };
  if (!Object.hasOwn(labels, phase)) return null;
  return { text:labels[phase][0], icon:labels[phase][1], drying:phase === 'DRYING_MOP', remaining:phase === 'DRYING_MOP' || phase === 'WASHING_MOP' };
}
function dryingRemainingTime(hass, entity, registry = [], now = Date.now()) {
  if (!dockActivity(hass, entity, registry)?.remaining) return null;
  const { entries, serial } = deviceEntries(registry, entity);
  const timer = hass?.states?.[pick(entries, serial, 'sensor', 'robot_dock_timer_end')];
  const value = typeof timer?.state === 'string' ? timer.state.trim() : '';
  // Require an explicit timezone; never interpret a naive time in the browser's zone.
  if (!available(timer) || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(value)) return null;
  const end = Date.parse(value);
  if (!Number.isFinite(end) || !Number.isFinite(now)) return null;
  const minutes = Math.ceil(Math.max(0, end - now) / 60000);
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}
function startBlockReason(hass, entity, registry = []) {
  const state = hass?.states?.[entity];
  if (hass?.connected === false || !available(state)) return 'Robot disconnected';
  if (state.attributes?.ready_to_start === false) return 'The integration is not ready to start a new clean';
  const dock = dockState(hass, entity, registry);
  if (dock === 'WASHING_MOP') return 'Cleaning mop roller';
  if (dock === 'COLLECTING_DUST') return 'Emptying dust bin';
  // A new room job may be started while the dock is drying. The integration
  // owns the transition; do not send an unverified cancel-drying command.
  if (!['IDLE','DRYING_MOP'].includes(dock)) return 'Waiting for the robot to be ready';
  const raw = state.attributes?.raw_state;
  // FULL_CLEAN_FINISHED means the job ended, not that the return trip ended.
  // Require resting/charging telemetry and a compatible HA state together.
  if (!['INACTIVE_CHARGED','INACTIVE_CHARGING','INACTIVE_DISCHARGING'].includes(raw)) return 'Waiting for the robot to be ready';
  return ['docked','idle'].includes(state.state) ? null : 'Waiting for the robot to be ready';
}
function confirmsCleaning(hass, entity) {
  const state = hass?.states?.[entity];
  if (hass?.connected === false || !available(state)
      || ['FULL_CLEAN_FINISHED','FULL_CLEAN_ABORTED'].includes(state.attributes?.raw_state)) return false;
  return spotScrubAdapter.confirmsCleaning(hass,entity)
    || (['idle','docked'].includes(state.state) && state.attributes?.raw_state === 'FULL_CLEAN_CHARGING');
}
function completedCleaning(hass, entity, registry = []) {
  const state = hass?.states?.[entity];
  if (hass?.connected === false || !available(state) || !['idle','docked'].includes(state.state)) return false;
  // A finished job is distinct from permission to start another. Otherwise use
  // the existing explicit inactive/raw/dock facts, including legacy readiness.
  return state.attributes?.raw_state === 'FULL_CLEAN_FINISHED' || !startBlockReason(hass,entity,registry);
}
function cleaningView(hass, entity, pendingStart = false, registry = []) {
  // A finished job can still be returning to the dock. Keep that session
  // visible, but never use its old completion telemetry to confirm a new Start.
  const state = hass?.states?.[entity];
  if (available(state) && hass?.connected !== false && (state.attributes?.raw_state === 'FULL_CLEAN_FINISHED' || !startBlockReason(hass, entity, registry))) {
    if (pendingStart) return { active:true, title:'Starting clean', detail:'Waiting for the robot to report its status.', live:false };
    return state.state === 'returning'
      ? {...spotScrubAdapter.cleaningView(hass, entity), live:false}
      : { active:false, live:false };
  }
  if (available(state) && hass?.connected !== false && state.attributes?.raw_state === 'FULL_CLEAN_CHARGING') return { active:true, title:'Cleaning session active', detail:'', live:true };
  return spotScrubAdapter.cleaningView(hass, entity, pendingStart);
}
async function sendRoomDraft({ hass, model, config, selected = [], draft = {}, start = false, registry = [], context = roomContext(hass, config.entity, registry), getCurrent }) {
  const fail = () => { throw new UiError('A room in your draft is unavailable or ambiguous. Review or discard the draft.'); };
  const current = () => {
    if (getCurrent) {
      const now = getCurrent();
      if (!now || now.active === false || now.config !== config) fail();
      hass = now.hass; registry = now.registry;
    }
    if (context !== roomContext(hass, config.entity, registry)) fail();
    if (hass?.connected === false || !available(hass.states[config.entity])) throw new UiError('The robot is unavailable.');
    const latest = discover(hass, registry, config);
    if (!latest.deviceId || latest.deviceId !== model.deviceId) fail();
    return latest;
  };
  const live = current();
  const resolve = id => {
    const matches = live.rooms.filter(r => r.roomId === id);
    if (matches.length !== 1 || !matches[0].available || matches[0].excluded) fail();
    return matches[0];
  };
  const settings = {}, native = {};
  for (const [id, values] of Object.entries(draft)) {
    const room = resolve(id);
    for (const [key, value] of Object.entries(values)) {
      const field = room.settings[key], mapping = fields[key];
      if (!field?.available || !field.options.includes(value) || !mapping) fail();
      if (field.value === value && !field.alwaysWrite) continue;
      const option = Object.keys(mapping[2]).find(v => mapping[2][v] === value);
      if (option === undefined) fail();
      (settings[id] ??= {})[key] = value;
      (native[id] ??= {})[mapping[0]] = key === 'mop_repetitions' ? Number(option.slice(0,-1)) : option;
    }
  }
  const rooms = start ? selected.map(entity => {
    const room = live.rooms.find(r => roomKey(r) === entity);
    if (!room?.roomId) fail();
    return resolve(room.roomId);
  }) : [];
  if (start && (!rooms.length || new Set(rooms.map(r => r.roomId)).size !== rooms.length)) throw new UiError('Select at least one room without duplicates.');
  if (start && !live.mapId) throw new UiError('The room map is unavailable or ambiguous. Refresh rooms and check the integration.');
  if (live.multiMap && Object.keys(native).length && startBlockReason(hass, config.entity, registry)) throw new UiError(startBlockReason(hass, config.entity, registry));
  if (start && startBlockReason(hass, config.entity, registry)) throw new UiError(startBlockReason(hass, config.entity, registry));
  const hasSettings = Object.keys(native).length > 0;
  const requireAction = service => { if (!hass.services?.[DOMAIN]?.[service]) throw new UiError('Update the Dyson integration: {action} is unavailable.', { action:`${DOMAIN}.${service}` }); };
  if (start) requireAction('start_zone_clean');
  if (hasSettings) requireAction('set_room_cleaning_modes');
  const lockKey = live.deviceId;
  if (pending.has(lockKey)) throw new UiError('An action for this Dyson is already running in this browser.');
  if (!start && !hasSettings) return { rooms:[], settings, sent:false };
  pending.add(lockKey);
  let saved = false;
  try {
    if (hasSettings) {
      await hass.callService(DOMAIN, 'set_room_cleaning_modes', { device_id:live.deviceId, room_modes:native });
      saved = true;
      if (live.multiMap) {
        const fresh = current(), confirmed = confirmedFields(hass,live.deviceId,context);
        for (const [id,values] of Object.entries(settings)) for (const [key,value] of Object.entries(values)) {
          const field = fresh.rooms.find(room => room.roomId === id)?.settings?.[key];
          if (field?.entity) confirmed.set(`${id}:${key}`,{entity:field.entity,value,signature:settingSignature(hass.states[field.entity])});
        }
      }
    }
    if (start) {
      // Backend Save performs robot readback. HA select publication may lag, so
      // do not turn that into an arbitrary frontend delay or a duplicate write.
      const fresh = current();
      if (fresh.mapId !== live.mapId || rooms.some(r => !fresh.rooms.some(n => n.roomId === r.roomId && n.entity === r.entity && n.available && !n.excluded))) fail();
      const blocked = startBlockReason(hass, config.entity, registry);
      if (blocked) throw new UiError(blocked);
      requireAction('start_zone_clean');
      await hass.callService(DOMAIN, 'start_zone_clean', { device_id:live.deviceId, zones:rooms.map(r => r.roomId), map:live.mapId });
    }
  } catch (error) {
    if (start && saved) throw new UiError('Settings were saved, but cleaning did not start. Review the robot status before retrying. {error}', { error });
    throw error;
  } finally { pending.delete(lockKey); }
  return { rooms:rooms.map(r => ({ entity_id:r.entity, room_id:r.roomId, name:r.name })), settings, sent:true,
    settingsConfirmed:!!(live.multiMap && saved) };
}
function supportsZoneDevice(registry, devices, entity, hass) {
  const {deviceId} = deviceEntries(registry,entity);
  return !!deviceId && !!hass?.services?.[DOMAIN]?.start_target_clean
    && /^(804[A-Z]?|RB05)$/i.test(String(devices.find(device => device.id === deviceId)?.model ?? ''));
}
function zoneCameraEntity(registry, entity) {
  const {entries,serial} = deviceEntries(registry,entity);
  return pick(entries,serial,'image','floor_plan');
}
function mapCalibration(hass, image) {
  const attributes = hass?.states?.[image]?.attributes;
  const c = attributes?.map_calibration ?? attributes?.map_transform;
  if (!c) return undefined;
  const normalized = {...c,map_id:String(c.map_id)};
  if (c.world_to_image) normalized.pixels_per_metre = Math.hypot(c.world_to_image[0],c.world_to_image[3]);
  return validZoneCalibration(normalized) ? normalized : undefined;
}
function zoneStartReady(hass, registry, entity) {
  const state=hass?.states?.[entity];
  return !!(hass?.connected !== false && available(state) && state.attributes?.ready_to_start !== false
    && ['docked','idle'].includes(state.state)
    && ['INACTIVE_CHARGED','INACTIVE_CHARGING','INACTIVE_DISCHARGING'].includes(state.attributes?.raw_state)
    && ['IDLE','DOCKED','DRYING_MOP'].includes(dockState(hass,entity,registry))
    && hass.services?.[DOMAIN]?.start_target_clean);
}
function zoneReady(hass, vacuum, camera, calibration, trusted, preview, registry = []) {
  return !!(!preview && trusted && zoneStartReady(hass,registry,vacuum)
    && zonePlanContext(hass,registry,vacuum)
    && camera && camera === zoneCameraEntity(registry,vacuum) && available(hass?.states?.[camera])
    && validZoneCalibration(calibration) && roomMap(hass,registry,vacuum) === String(calibration.map_id)
    && JSON.stringify(mapCalibration(hass,camera)) === JSON.stringify(calibration));
}
function zonePlanContext(hass, registry, entity) {
  const {entries,serial,deviceId} = deviceEntries(registry,entity);
  const mapEntity=pick(entries,serial,'sensor','current_map'), dockEntity=pick(entries,serial,'sensor','robot_dock_state');
  return deviceId && mapEntity && dockEntity ? {integration:DOMAIN,deviceId,mapEntity,dockEntity} : null;
}
function zonePlanMatches(hass, registry, plan) {
  return !!plan.backend && JSON.stringify(zonePlanContext(hass,registry,plan.vacuum)) === JSON.stringify(plan.backend);
}
function zonePlanReady(hass, registry, plan) {
  return zonePlanMatches(hass,registry,plan) && zoneStartReady(hass,registry,plan.vacuum)
    && roomMap(hass,registry,plan.vacuum) === plan.mapId;
}
function supportsMultiZone(hass) {
  // The proposed list field is absent from the single-target service in beta.9.
  return Object.hasOwn(hass?.services?.[DOMAIN]?.start_target_clean?.fields ?? {}, 'rectangles');
}
function targetAction(backend, mapId, target, s) {
  return {action:`${DOMAIN}.start_target_clean`,data:{device_id:backend.deviceId,map_id:mapId,...target,
    cleaning_mode:s.clean_type,vacuum_power:s.cleaning_strategy,water_level:s.water_level,mop_passes:s.mop_passes,dry_passes:s.dry_passes}};
}
function zonePlanAction(plan) {
  return targetAction(plan.backend, plan.mapId, {rectangle:plan.rectangle}, plan.settings);
}
function planReadinessTemplate(plan, rooms = false) {
  const {deviceId,mapEntity,dockEntity}=plan.backend, vacuum=plan.vacuum;
  // Current hass-dyson also reports a fully charged docked robot as discharging.
  const raw="['INACTIVE_CHARGED', 'INACTIVE_CHARGING', 'INACTIVE_DISCHARGING']";
  const dock=rooms ? "['IDLE', 'DRYING_MOP']" : "['IDLE', 'DOCKED', 'DRYING_MOP']";
  return `{{ device_id('${vacuum}') == '${deviceId}' and device_id('${mapEntity}') == '${deviceId}' and device_id('${dockEntity}') == '${deviceId}' and states('${vacuum}') in ['docked', 'idle'] and state_attr('${vacuum}', 'raw_state') in ${raw} and state_attr('${vacuum}', 'ready_to_start') != false and states('${mapEntity}') not in ['unknown', 'unavailable'] and state_attr('${mapEntity}', 'map_id') | string == '${plan.mapId}' and states('${dockEntity}') in ${dock} }}`;
}
function zonePlanReadinessTemplate(plan) { return planReadinessTemplate(plan); }
function roomPlanReadinessTemplate(plan) { return planReadinessTemplate(plan,true); }
function supportsHaRoomSchedules(hass, registry, entity) {
  return !!zonePlanContext(hass,registry,entity) && !!hass?.services?.[DOMAIN]?.set_room_cleaning_modes
    && !!hass?.services?.[DOMAIN]?.start_zone_clean;
}
function scheduleRoomOptions(hass, registry, config, schedule) {
  if (!schedule?.mapId || schedule.mapId !== roomMap(hass,registry,config.entity)) return null;
  const model=discover(hass,registry,config);
  return model.rooms.filter(room=>room.available && !room.excluded && room.roomId
    && model.rooms.filter(other=>other.roomId===room.roomId).length===1);
}
function roomPlanActions(plan) {
  const room_modes=Object.fromEntries(plan.roomIds.map(id=>[id,Object.fromEntries(Object.entries(plan.roomSettings[id]).map(([key,value])=>{
    const field=fields[key], option=field && Object.keys(field[2]).find(native=>field[2][native]===value);
    if (option === undefined) throw new UiError('Choose a name, weekdays, time and valid rooms with cleaning settings.');
    return [field[0],key==='mop_repetitions'?Number(option.slice(0,-1)):option];
  }))]));
  return [
    {action:`${DOMAIN}.set_room_cleaning_modes`,data:{device_id:plan.backend.deviceId,room_modes}},
    {condition:'template',value_template:roomPlanReadinessTemplate(plan)},
    {action:`${DOMAIN}.start_zone_clean`,data:{device_id:plan.backend.deviceId,map:plan.mapId,zones:plan.roomIds}},
  ];
}
function zoneActionData(request, hass) {
  const backend=request.backend;
  if (backend?.integration !== DOMAIN || !backend.deviceId) throw new UiError('The Dyson device was not found in the entity registry.');
  const target=zoneTargetPayload(request);
  if (target.rectangles && !supportsMultiZone(hass)) throw new UiError('This action is not available for the current robot state.');
  return targetAction(backend, String(request.calibration.map_id), target,
    spotScrubAdapter.zoneSettingsPayload(request.mode,request.strategy,request.water,request.passes));
}
function zoneAutomationYaml(request, hass) {
  const action=zoneActionData(request,hass);
  return [`action: ${action.action}`,'data:',...Object.entries(action.data).map(([key,value]) => `  ${key}: ${JSON.stringify(value)}`)].join('\n');
}
async function startZone(hass, request) {
  const {vacuum,camera,calibration,trusted,preview,registry=[],devices=[]}=request;
  if (!supportsZoneDevice(registry,devices,vacuum,hass) || !zoneReady(hass,vacuum,camera,calibration,trusted,preview,registry))
    throw new UiError('This action is not available for the current robot state.');
  const backend=zonePlanContext(hass,registry,vacuum);
  if (!backend) throw new UiError('The room map is unavailable or ambiguous. Refresh rooms and check the integration.');
  const action=zoneActionData({...request,backend},hass), key=backend.deviceId;
  if (pending.has(key)) throw new UiError('An action for this Dyson is already running in this browser.');
  pending.add(key);
  try { return await hass.callService(DOMAIN,'start_target_clean',action.data); }
  finally { pending.delete(key); }
}
function canControl(hass, entity, action, registry = []) {
  if (!vacuumEntries(registry).some(entry => entry.entity_id === entity)) return false;
  if (action === 'cancel_drying') return false;
  if (['WASHING_MOP','COLLECTING_DUST','DRYING_MOP'].includes(dockState(hass, entity, registry))) return false;
  return spotScrubAdapter.canControl(hass, entity, action);
}
async function controlCleaning(hass, entity, action, registry = []) {
  if (!canControl(hass, entity, action, registry)) throw new UiError('This action is not available for the current robot state.');
  await hass.callService('vacuum', action, { entity_id:entity });
}
function consumableStatus(hass, registry, entity) {
  const { entries, serial } = deviceEntries(registry, entity);
  return spotScrubAdapter.CONSUMABLES.map(([type, name]) => {
    const refill = type === 'cleaningSolution';
    const id = pick(entries, serial, refill ? 'binary_sensor' : 'sensor', refill ? 'cleaning_solution' : `${type}_life`);
    const state = hass?.states?.[id], live = hass?.connected !== false && available(state);
    if (refill) {
      const refillStatus = live ? state.state === 'on' ? 'refill_required' : state.state === 'off' ? 'ok' : null : null;
      return { type, name, supported:!!id, remaining:null, level:'unknown', refillStatus, text:refillStatus === 'ok' ? 'Ready to use' : refillStatus === 'refill_required' ? 'Refill required' : 'Unavailable' };
    }
    const raw = state?.state, value = typeof raw === 'string' && raw.trim() !== '' ? Number(raw) : NaN;
    const remaining = live && Number.isFinite(value) && value >= 0 && value <= 100 ? Math.round(value * 10) / 10 : null;
    return { type, name, supported:!!id, remaining, level:remaining === null ? 'unknown' : remaining <= 10 ? 'low' : remaining <= 25 ? 'medium' : 'high', text:remaining === null ? 'Unavailable' : `${remaining}% remaining` };
  });
}
function robotTelemetry(hass, entity, camera, registry = []) {
  const state = hass?.states?.[entity];
  return { state:state?.state, available:available(state), name:state?.attributes?.friendly_name,
    cleaning:hass?.connected !== false && state?.state === 'cleaning' && dockState(hass, entity, registry) === 'IDLE', fault:undefined, faultCode:undefined, dockState:dockState(hass, entity, registry), bumperColor:undefined };
}
const unsupported = () => { throw new UiError('This action is not available for the current robot state.'); };
// Robot schedules are discovered by registry identity, never by translated names.
const scheduleDays = ['mon','tue','wed','thu','fri','sat','sun'];
const scheduleMapIdentity = value => {
  const id = typeof value === 'string' || (typeof value === 'number' && Number.isSafeInteger(value)) ? String(value) : '';
  return isSavedMapId(id) ? id : null;
};
function scheduleState(hass, registry, entity) {
  const { entries, serial, deviceId } = deviceEntries(registry, entity);
  const sensor = pick(entries, serial, 'sensor', 'jdm_schedules');
  const state = hass?.states?.[sensor];
  const supported = !!sensor && !!hass?.services?.[DOMAIN]?.set_robot_schedule;
  const explicitRooms = Object.hasOwn(hass?.services?.[DOMAIN]?.set_robot_schedule?.fields ?? {}, 'rooms');
  const raw = state?.attributes?.schedules;
  const valid = Array.isArray(raw) && raw.every(s => s && Number.isSafeInteger(s.schedule_id) && s.schedule_id >= 0
    && typeof s.enabled === 'boolean' && Array.isArray(s.days) && s.days.length > 0
    && s.days.every(d => scheduleDays.includes(d)) && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(s.time)
    && Array.isArray(s.rooms) && s.rooms.every(name => typeof name === 'string'))
    && new Set(raw.map(s => s.schedule_id)).size === raw.length;
  const catalogue = mapCatalogue(hass,registry,entity);
  const currentMap = roomMap(hass,registry,entity), attrs = state?.attributes ?? {};
  // New builds publish both the map of the summary and each order's map. Wait
  // for matching sensors; never apply another map's sync result or fall back
  // to an inferred identity when a partially published descriptor is present.
  const mapScoped = Object.hasOwn(attrs,'active_map_id') || (Array.isArray(raw) && raw.some(s => s && Object.hasOwn(s,'map_id')));
  const scopeReady = !mapScoped || (currentMap && scheduleMapIdentity(attrs.active_map_id) === currentMap
    && valid && raw.every(s => scheduleMapIdentity(s.map_id)));
  const readable = supported && hass?.connected !== false && available(state) && valid && !!scopeReady;
  const inSync = readable ? attrs.in_sync : undefined;
  const scheduleMapId = catalogue.multiMap ? null : currentMap;
  const visible = readable ? raw.filter(s => !mapScoped || scheduleMapIdentity(s.map_id) === currentMap) : [];
  return { supported, available:readable, writable:readable && !!deviceId && available(hass?.states?.[entity]),
    ...(mapScoped ? {mapId:currentMap} : {}),
    createSupported:explicitRooms || !catalogue.multiMap,
    createReady:readable && !!deviceId && available(hass?.states?.[entity]) && !!roomMap(hass,registry,entity)
      && inSync !== false,
    deleteSupported:supported && !!hass?.services?.[DOMAIN]?.delete_robot_schedule,
    schedules:visible.map(s => {
      // Older versions list every preference row. Trust selected-room names
      // only with the new, paired IDs and explicit completeness metadata.
      const known = typeof s.room_selection_complete === 'boolean' && Array.isArray(s.room_ids)
        && s.room_ids.length === s.rooms.length && s.room_ids.every(id => Number.isSafeInteger(id) && id >= 0)
        && new Set(s.room_ids).size === s.room_ids.length && s.rooms.every(name => name.trim());
      const mapId = mapScoped ? scheduleMapIdentity(s.map_id) : scheduleMapId;
      return { id:s.schedule_id, enabled:s.enabled, days:[...s.days], time:s.time, rooms:[...s.rooms], repeat:s.repeat,
        roomSelectionKnown:known, roomSelectionComplete:known ? s.room_selection_complete : undefined,
        roomIds:known ? s.room_ids.map(String) : undefined, mapId, roomMapKnown:!!mapId,
        roomPlanEditable:explicitRooms && known && s.room_selection_complete && !!mapId };
    }),
    inSync, robotTotal:readable ? attrs.robot_total : undefined,
    enabledCount:readable && inSync === true ? visible.filter(schedule => schedule.enabled).length : null,
    // Detect the action contract, not the integration's version or read metadata.
    // Saved per-room settings remain unpublished in both action generations.
    roomSelectionKnown:explicitRooms, creationUsesSelectedRooms:explicitRooms, creationUsesStoredRooms:!explicitRooms,
    roomSettingsKnown:false, roomSelectionOrdered:false, context:roomContext(hass,entity,registry), deviceId };
}
async function setSchedule({ hass, registry, config, id, days, time, enabled, selected = [], draft = {}, context, roomPlan, expectedRoomIds }) {
  const state = scheduleState(hass, registry, config.entity);
  if (!state.writable) throw new UiError('Schedules are unavailable. Check the robot connection and integration.');
  const data = { device_id:state.deviceId };
  if (id !== undefined) {
    if (!Number.isSafeInteger(id) || !state.schedules.some(s => s.id === id)) throw new UiError('This schedule is no longer available. Refresh the schedule list.');
    data.schedule_id = id;
  }
  if (days !== undefined || time !== undefined || id === undefined) {
    if (!Array.isArray(days) || !days.length || days.some(d => !scheduleDays.includes(d))
        || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) throw new UiError('Choose at least one weekday and a valid time.');
    data.days = scheduleDays.filter(d => days.includes(d)); data.time = time;
  }
  if (enabled !== undefined) {
    if (typeof enabled !== 'boolean') throw new UiError('Invalid schedule state.');
    data.enabled = enabled;
  }
  if (id === undefined || roomPlan !== undefined) {
    if (!state.createSupported) throw new UiError('Schedule creation is unavailable with multiple maps. Use MyDyson.');
    if (roomPlan !== undefined && !state.roomSelectionKnown) throw new UiError('The room plan changed. Close the dialog and review your room settings.');
    if (context !== roomContext(hass, config.entity, registry)) throw new UiError('The room plan changed. Close the dialog and review your room settings.');
    const schedule = state.schedules.find(s => s.id === id);
    if (id !== undefined && (!schedule.roomPlanEditable || !scheduleRoomOptions(hass,registry,config,schedule))) throw new UiError('The room plan changed. Close the dialog and review your room settings.');
    if (id !== undefined && (!Array.isArray(expectedRoomIds) || JSON.stringify(expectedRoomIds) !== JSON.stringify(schedule.roomIds))) {
      throw new UiError("The schedule's room selection changed outside the card. Reopen the schedule before saving.");
    }
    const model = discover(hass, registry, config);
    if (!model.mapId || !model.rooms.length) throw new UiError('The room map is unavailable or ambiguous. Refresh rooms and check the integration.');
    const resolve = roomId => {
      const matches = model.rooms.filter(r => r.roomId === roomId);
      const room = matches.length === 1 && matches[0];
      if (!room?.available || room.excluded) throw new UiError('A room in your draft is unavailable or ambiguous. Review or discard the draft.');
      return room;
    };
    let roomIds;
    if (state.roomSelectionKnown) {
      if (state.inSync === false) throw new UiError('The schedule list may be incomplete. Turn each schedule off and on in MyDyson while the integration is connected.');
      roomIds = id !== undefined ? roomPlan?.roomIds : selected.map(key => {
        const room = model.rooms.find(room => roomKey(room) === key);
        return room?.roomId;
      });
      if (!Array.isArray(roomIds) || !roomIds.length || roomIds.some(roomId => typeof roomId !== 'string' || !/^\d+$/.test(roomId))
          || new Set(roomIds).size !== roomIds.length) throw new UiError('Select at least one room without duplicates.');
      for (const roomId of roomIds) if (id === undefined || !schedule.roomIds.includes(roomId)) resolve(roomId);
      // Settings-only edits must preserve a selection changed by another client,
      // including a change after the frontend snapshot check above.
      if (id === undefined || JSON.stringify(roomIds) !== JSON.stringify(expectedRoomIds)) data.rooms = [...roomIds];
    }
    const native = {};
    for (const [roomId, values] of Object.entries(id === undefined ? draft : roomPlan.settings ?? {})) {
      if (roomIds && !roomIds.includes(roomId)) throw new UiError('A room in your draft is unavailable or ambiguous. Review or discard the draft.');
      const room = resolve(roomId);
      for (const [key, value] of Object.entries(values)) {
        const field = room.settings[key], mapping = fields[key];
        if (!mapping || !field?.available || !field.options.includes(value)) throw new UiError('A room in your draft is unavailable or ambiguous. Review or discard the draft.');
        const option = Object.keys(mapping[2]).find(v => mapping[2][v] === value);
        if (option === undefined) throw new UiError('A room in your draft is unavailable or ambiguous. Review or discard the draft.');
        (native[roomId] ??= {})[mapping[0]] = key === 'mop_repetitions' ? Number(option.slice(0,-1)) : option;
      }
    }
    if (Object.keys(native).length) data.room_modes = native;
  }
  if (pending.has(state.deviceId)) throw new UiError('An action for this Dyson is already running in this browser.');
  pending.add(state.deviceId);
  try {
    await hass.callService(DOMAIN, 'set_robot_schedule', data);
    return {roomSelectionWritten:Object.hasOwn(data,'rooms')};
  }
  finally { pending.delete(state.deviceId); }
}
async function deleteSchedule({ hass, registry, config, id }) {
  const state = scheduleState(hass, registry, config.entity);
  if (!state.writable) throw new UiError('Schedules are unavailable. Check the robot connection and integration.');
  if (!state.deleteSupported) throw new UiError('Update the Dyson integration: {action} is unavailable.', {action:`${DOMAIN}.delete_robot_schedule`});
  if (!Number.isSafeInteger(id) || !state.schedules.some(s => s.id === id)) throw new UiError('This schedule is no longer available. Refresh the schedule list.');
  if (pending.has(state.deviceId)) throw new UiError('An action for this Dyson is already running in this browser.');
  pending.add(state.deviceId);
  try { await hass.callService(DOMAIN, 'delete_robot_schedule', {device_id:state.deviceId, schedule_id:id}); }
  finally { pending.delete(state.deviceId); }
}
function roomPlanningState(hass, registry, config, model, draft = {}, planningDraft = {}, devices = []) {
  const saveAvailable = !!hass?.services?.[DOMAIN]?.set_room_cleaning_modes;
  const startAvailable = !!hass?.services?.[DOMAIN]?.start_zone_clean;
  const ready = hass?.connected !== false && available(hass?.states?.[config.entity])
    && vacuumEntries(registry).some(entry => entry.entity_id === config.entity);
  const blocked = model.startBlockReason || startBlockReason(hass, config.entity, registry);
  // Repeated maintainer runs confirmed both forward and reverse zones order on
  // Spot+Scrub AI (804/RB05). Other models retain unnumbered selection.
  const {deviceId}=deviceEntries(registry,config.entity);
  const ordered=!!deviceId && /^(804|RB05)$/i.test(String(devices.find(device=>device.id===deviceId)?.model ?? ''));
  return { supportsSave:true, supportsStart:true, ordered,
    canSave:ready && saveAvailable && (!model.multiMap || !blocked),
    canStart:ready && startAvailable && !blocked && (!Object.keys(draft).length || saveAvailable),
    notice:model.startBlockReason || (((!model.multiMap || Object.keys(draft).length > 0) && !saveAvailable) || !startAvailable
      ? 'The updated Dyson integration actions are not available. Reload the integration and refresh this dashboard.' : null) };
}

return Object.freeze({ id:DOMAIN, infoTabs:['consumables'], mapEntityLabel:'Map image',
  label:'hass-dyson (experimental)', shortLabel:'hass-dyson', deviceLabel:'Dyson device',
  editorHint:'Rooms are sent in the selected order. Changed settings are saved before cleaning starts.',
  roomStartMessage:'Sending room settings and start request …',
  roomPlanningState, roomPresentation:(room,draft,config) => {
    const presentation = dysonRoomPresentation(room,draft,config);
    if (room.multiMap && !(draft?.cleaning_mode ?? room.settings?.cleaning_mode?.value)) presentation.summary = 'Uses saved room settings';
    return presentation;
  },
  resetDraftOnContextChange:true, mapSelectionState:reportedMapState,
  scheduleState, setSchedule, deleteSchedule, supportsHaRoomSchedules, scheduleRoomOptions, roomPlanActions, roomPlanReadinessTemplate,
  usesDockTimer:true, supportsDryingCancellation:false,
  vacuumEntries, cameraEntries, roomContext, discover, sendRoomDraft,
  defaultEntity:hass => vacuumEntries(Object.values(hass.entities ?? {}))[0]?.entity_id ?? '',
  roomSelectionState:() => 'off', hasRoomList:() => true,
  roomActionAvailable:(hass, start) => !!hass?.services?.[DOMAIN]?.[start ? 'start_zone_clean' : 'set_room_cleaning_modes'],
  startBlockReason, cleaningView, confirmsCleaning, completedCleaning, robotTelemetry, canControl, controlCleaning, consumableStatus,
  batteryStatus:spotScrubAdapter.batteryStatus,
  activityStatus:(hass, entity, pendingStart, registry = []) => {
    if (hass?.connected === false || !available(hass?.states?.[entity])) return { text:'Robot unavailable', icon:'mdi:alert-circle-outline', drying:false };
    const activity = dockActivity(hass, entity, registry);
    if (activity) return activity;
    const view = cleaningView(hass, entity, pendingStart, registry);
    return view.active ? { text:({cleaning:'Cleaning', paused:'Paused', returning:'Returning / mapping', error:'Robot needs attention'})[hass?.states?.[entity]?.state] ?? view.title, icon:'mdi:robot-vacuum', drying:false } : null;
  },
  dockBusy:(hass, entity, registry) => !!dockActivity(hass, entity, registry),
  dockBlocksStart:(hass, entity, registry) => ['WASHING_MOP','COLLECTING_DUST'].includes(dockState(hass, entity, registry)) && !!dockActivity(hass, entity, registry), dockActivity,
  dryingRemainingTime, dryingRemainingPercent:() => null,
  stationSettings:() => [], stationActions:() => [], robotSettings:() => [],
  changeStationSetting:unsupported, pressStationAction:unsupported, changeRobotSetting:unsupported,
  supportsZoneDevice, supportsMultiZone, zoneReady, startZone, zoneCameraEntity, zonePlanContext, zonePlanMatches, zonePlanReady, zonePlanAction, zonePlanReadinessTemplate, zoneAutomationYaml,
  zoneCalibrationNotice:'Map calibration is unavailable. Run a new clean on the current map, then try again.',
  zoneCropContent:true,
  zoneSettingsPayload:spotScrubAdapter.zoneSettingsPayload,
  zoneDeviceOptions:spotScrubAdapter.zoneDeviceOptions,
  trustedCamera:(registry, entity, image) => cameraEntries(registry, entity).some(e => e.entity_id === image),
  mapId:(hass,entity,registry = []) => roomMap(hass,registry,entity), mapCalibration,
  mapPicture:(hass, entity) => hass?.states?.[entity]?.attributes?.entity_picture,
  mapPictureAllowed:picture => typeof picture === 'string' && picture.startsWith('/api/image_proxy/'),
});
})();
