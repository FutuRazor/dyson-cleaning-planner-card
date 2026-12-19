# Integration adapters

Integration behavior is isolated behind internal adapters. The `dyson_spot_scrub` adapter is the recommended primary adapter, with the most extensive testing and the broadest feature coverage. Card **v1.12.1** supports the [experimental hass-dyson adapter](hass-dyson.md) as an alternative backend with integration selection, introduced in v1.5.0. Existing Spot+Scrub YAML and action payloads remain the compatibility baseline.

Current Spot+Scrub setup requires **UNsync3D Dyson Spot+Scrub integration v2.3.0
or newer**, including interactive map selection and map-scoped schedule
synchronization. The hass-dyson and generic HA adapters retain their separate
requirements; this minimum applies to the Spot+Scrub adapter.

## Boundaries

An `activityStatus` result can include an optional `notice` independently of its activity `text`. The card routes this notice to the header and keeps genuine robot/dock activity in the status row. Spot+Scrub uses this for `map_switching`, including when drying continues during selection.

- The [Dreame contract prototype](dreame-adapter-contract.md) is an isolated, unbundled source experiment. It builds offline descriptors and models unconfirmed background writes; it is not in `integrationAdapters` and is not available in the editor or Automatic selection as a specialized backend.
- `src/integration.js` supplies the configured adapter. Automatic initial selection prefers Spot+Scrub; an explicit robot selects its own backend. It never switches robots because an entity becomes unavailable.
- `src/adapters/spot-scrub.js` owns platform/unique-ID matching, room identity and draft validation, telemetry, backend capability checks, preference writes, session actions, zone readiness and action payloads.
- `src/adapters/hass-dyson.js` implements native-ID room selects, normalized options, separate save/start actions, optional images/consumables and standard session controls. It does not borrow Spot+Scrub custom actions or station entities.
- `src/adapters/dyson-planning.js` supplies the shared Dyson room field descriptors, mode-dependent visibility and summaries. The card renders those descriptors rather than interpreting Dyson modes or assuming four controls.
- `src/adapters/ha-rooms.js` implements the [generic HA area-cleaning contract](home-assistant-rooms.md). It reads the selected vacuum's persisted HA area mapping, offers entityless area rooms and rereads mapping/area registries before one `vacuum.clean_area` call. It uses standard vacuum states/features and no Dyson action, dock or map policy.
- `src/shared.js` contains configuration validation, display labels and generic helpers.
- `src/zone-geometry.js` contains image calibration validation, hashing and geometry/display helpers, without integration domains or service calls.
- Card and editor use `this.adapter`. Zone and session-map components receive that same adapter. Each card retains its own model, drafts, registry, request badges and timers. The Spot+Scrub in-flight room-action lock uses the configured vacuum entity; hass-dyson uses the resolved HA device ID so an entity rename cannot bypass the lock.
- `src/core.js` and `src/zone-core.js` retain compatibility exports so existing tests and module consumers exercise the moved implementation. They do not contain a second implementation of backend policy.

The adapter does not own DOM rendering, translations, editor previews, image decoding/fetch scheduling or pointer interaction. Home Assistant supplies registry transport and live states. Generic HA state/domain conventions remain usable in rendering; backend-specific identity, attributes and custom actions belong in the adapter.

## Current internal interface

The visual editor compares the final robot entity and resolved adapter ID before
resetting mappings. Changing between Automatic and the same explicit adapter,
or selecting the current robot again, preserves room order/exclusions and manual
camera, room, mode and start mappings. This applies to all three adapters and to
registry-backed identity while the robot is unavailable. HA entity metadata can
supply identity while the complete registry is still loading.

The integration-change guard and robot dropdown share the same selectable list.
It retains the configured, enabled registry entry when live capabilities such as
`CLEAN_AREA` disappear, including while its state is unavailable or missing.
This exception applies only to the same robot and resolved adapter; it does not
make other unsupported robots selectable. Removed or disabled identities in a
completed registry are not retained from stale HA entity metadata.

If the chosen integration requires another robot, that compatible replacement is
selected before the comparison. A different robot or resolved adapter resets
incompatible assignments and room preferences. Map visibility/order/rotation
preferences reset when the robot entity changes. Other display preferences keep
their existing handling.

Maintainer live acceptance confirmed switching from Automatic to Spot+Scrub and
back while retaining the configured mappings. See the
[editor selection validation](../TESTING.md#editor-integration-selection-validation---5-december-2026).

The optional `cleaningPathColors(hass, entity, camera, registry)` read supplies a
validated palette or `null`. Only Spot+Scrub currently implements it, reading the
enabled same-device camera's `cleaning_path_colors`. Its `cleaningModeActions(mode)`
maps canonical room values to one action key or an ordered vacuum/mop pair. The
shared resolver receives the view's actions explicitly: planner draft/live preference,
schedule readback, or schedule-editor draft/readback. An unknown schedule mode
must never fall back to the live room mode. This optional capability gates the
editor choice without raising the requirements for Standard/Custom colours.
For sequential cleaning both action colours must be valid. The resolver returns
an ordered colour pair and a flat average accent; DOM code draws the split ring
or two phase dots without interpreting native cleaning modes.

All reads receive current HA/registry/model arguments rather than capturing a card or robot. `sendRoomDraft` resolves to a plan `{rooms, settings, sent}`, not the original HA action result. `rooms` records the requested room identities, `settings` contains the changed canonical card values, and `sent: false` denotes an empty Save that made no action call. Other write helpers forward or await their action call. Failures propagate without automatic command retries.

For hass-dyson, Save and Start are separate steps. If Save succeeds and a subsequent validation or Start call fails, the adapter reports a partial failure; the saved settings remain applied. A failed action call does not establish whether a robot command took effect when transport confirmation is missing. There is no rollback or transaction binding Start to a preference revision across external clients.

| Group | Methods / data |
|---|---|
| Identity | `id`, `vacuumEntries(registry, hass)`, `cameraEntries(registry, entity)`, `defaultEntity(hass)`, `trustedCamera(registry, entity, camera)`; generic eligibility reads the exact entity's live CLEAN_AREA feature |
| Editor metadata | `label`, `shortLabel`, `editorHint`; integration choices come from the adapter registry and the entity selector is labeled Robot; optional `supportsRoomSettings`, `supportsSessionMap`, `supportsIntegrationIcon`, `supportsZoneEditor` and `statusBarItems` limit the generic editor to useful controls |
| Room model | `discover(hass, registry, config, previousRooms)`, `roomContext(hass, entity, registry)`, `hasRoomList(hass, entity)`, `roomSelectionState(hass, roomEntity, room)` |
| Room capabilities | `roomPlanningState(hass, registry, config, model, draft, planningDraft, devices?)` returns `supportsSave`, `supportsStart`, `canSave`, `canStart`, `ordered`, and optional `notice`; supported actions remain visible while temporarily unavailable |
| Room presentation | `roomPresentation(room, draftValues, config)` returns `fields`, optional `summary` and optional `issue`; each field descriptor has `key`, `label`, `control` (`select`, `slider`, `segments`), optional `wide`, `omitted` and `optionLabels` |
| Optional global planning controls | `planningSettings(hass, registry, config)` returns descriptors with `key`, `label`, `value`, `options`, `available` and optional `hint`. The card reuses its stepped slider below the tiles; `planningDraft` is separate from native per-room `draft` |
| Room writes | `sendRoomDraft({hass, model, config, selected, draft, planningDraft, start, context, registry, getCurrent})`; optional `roomStartMessage` supplies pending feedback; `roomActionAvailable(hass, start)` remains a legacy Dyson compatibility helper |
| Status/readiness | `robotTelemetry(hass, entity, camera, registry)`, `cleaningView(hass, entity, pendingStart, registry)`, `activityStatus(hass, entity, pendingStart, registry)`, `dockActivity(hass, entity, registry)`, `dockBusy(hass, entity, registry)`, `dockBlocksStart(hass, entity, registry)`, `startBlockReason(hass, entity, registry)` |
| Positive session evidence | Optional `confirmsCleaning(hass, entity, registry)` and `completedCleaning(hass, entity, registry)` distinguish observed cleaning from retained display states and explicit completion from temporary inactivity. The generic fallback confirms connected cleaning/paused states. |
| Session controls | `canControl(hass, entity, action, registry)`, `controlCleaning(hass, entity, action, registry)`; optional `supportsRoomSkip(hass, entity, registry)` exposes the room-skip control, while `canControl` governs its current availability |
| Optional reads | `batteryStatus(hass, model)`; `dryingRemainingTime`/`dryingRemainingPercent(hass, entity, registry)`; `consumableStatus`, `robotSettings`, `stationSettings`, `stationActions` (each receives `hass, registry, entity`) |
| Optional writes | `changeRobotSetting`/`changeStationSetting(hass, registry, entity, key, value)`, `pressStationAction(hass, registry, entity, key)` |
| Map | `mapId(hass, vacuum, registry?)`, `mapPicture(hass, camera)`, `mapCalibration(hass, camera)`; optional `mapSelectionState(hass, registry, vacuum)` can expose `readOnly:true` for status chips |
| Zone | `supportsZoneDevice(registry, devices, entity, hass?)`, `zoneDeviceOptions(rooms)`, `zoneReady(hass, vacuum, camera, calibration, trusted, preview, registry?)`, `zoneSettingsPayload(mode, strategy, water, passes)`, `startZone(hass, request)` |
| Optional schedules | `scheduleState(hass, registry, entity)` returns capabilities (`createSupported`, `createReady`, `deleteSupported`), availability, normalized schedules, nullable `enabledCount`, sync state, whether room selection is known, and whether creation uses selected or stored rooms; `setSchedule({hass, registry, config, id, days, time, enabled, selected, draft, context, roomPlan, expectedRoomIds})` creates, edits or toggles; `expectedRoomIds` is the editor's opening selection snapshot, required by hass-dyson for existing room/settings edits; `deleteSchedule({hass, registry, config, id})` removes one known same-device schedule through the backend |
| Compatibility constants | `CONSUMABLES`, `ROBOT_FIELDS`, `STATION_FIELDS`, `STATION_ACTIONS`, `ZONE_CHOICES` |

`robotTelemetry` returns `{state, available, name, dockState, fault, faultCode, cleaning, bumperColor}`. `discover` retains the existing room model (`entity`, `name`, `context`, `roomId`, `settings`, `available`, `excluded`) and optional battery/charging/camera entity IDs, and may supply an explicit `key`. `roomKey(room)` uses that key or the legacy entity ID. Selection, display-order/exclusion configuration, rename reconciliation and schedule creation use these keys; a key must be a nonempty string unique within the robot/map context. `roomId` remains the native setting-draft identity. Entityless rooms may omit `entity`, and `roomSelectionState` receives the complete room as its third argument. Both Dyson adapters retain their actual entity IDs as keys, preserving existing YAML. They still resolve native room IDs and validate identity before dispatch.

Save and Start support are independent. A room-only adapter can return `supportsSave:false`, an empty field list, and no issue; the card then renders selectable room tiles without a Save button, settings expander or missing-Dyson-action warning. `ordered:false` uses checkmarks in Modern and unnumbered checkboxes in Classic. Spot+Scrub retains numbered selection; hass-dyson uses the optional device registry argument to enable numbering for live-confirmed models `804`/`RB05`, while unknown/other models remain unnumbered. The shared HA room editor follows the same capability. The card rechecks capability/readiness state before dispatch. This UI gate supplements adapter-side validation, which remains authoritative for stale maps, room IDs, edited values and multi-step writes. In particular, hass-dyson requires its Save action before Start only when settings are edited.

In v1.7.2, hass-dyson's multi-map fallback uses map-qualified button entity IDs as room keys. Its own current-map sensor drives read-only chips, room membership and rotation. `resetDraftOnContextChange:true` opts into clearing old selections/drafts when that adapter's reported context changes; this adds no cross-adapter dependency. Single-map hass-dyson settings and Spot+Scrub keep their existing entity-key configuration and action paths. See [fallback behavior and limits](hass-dyson.md#multiple-maps-reported-map-fallback).

Multi-map setting fields use `alwaysWrite:true`: available room selects supply the latest reported display values, but their unqualified identities cannot suppress an explicit write. Choices remain in the draft even when a select reports the same value. Unknown, unsupported or unavailable readings retain Keep saved setting. Successful backend readback takes precedence over delayed select publication through a connection/device/context-scoped confirmed display; it is not an optimistic HA-state mutation. A newer contradictory select publication replaces that confirmed value. The adapter can return `settingsConfirmed:true` after that verified write, allowing Save to complete without waiting for select publication. This flag must not be inferred from an arbitrary service acknowledgement. Map/lifecycle checks precede confirmation and the subsequent Start; other adapters retain their existing confirmation behavior. Selects carry no map ID and refresh independently of the current-map sensor, so their reported display values may temporarily belong to the previous map after a switch.

Execution-order numbers require confirmed behavior through an integration contract or scoped hardware evidence; preserving an array alone is insufficient. hass-dyson's scoped capability follows repeated maintainer forward/reverse tests, with its underlying `unorderedZones` wire behavior documented in the adapter guide. The generic HA adapter always reports `ordered:false`. Automatic uses a specialized platform match first, then the generic adapter for other registered platforms. Unknown/unsupported foreign entities receive a generic capability notice rather than Dyson actions. Robot lists pass `hass` to `integrationVacuumEntries` and deduplicate entity IDs, keeping specialized entries first. Existing default preference remains Spot+Scrub, then hass-dyson, then generic eligible entries; missing area mappings do not hide an otherwise eligible vacuum.

Global planning edits remain local, participate in dirty/external-change tracking and Discard, survive language/HA updates, and are cleared on successful Start or configuration changes. Adapters without `planningSettings` retain their existing UI and behavior. The HA adapter accepts only `fan_speed` in `planningDraft`: it validates feature/options/service, rereads areas before writing, and holds the same room-action lock across the optional `set_fan_speed` and `clean_area` calls. It revalidates lifecycle, readiness and persisted mappings after the setting command. Later failure reports the possible partial effect without rollback or automatic retry. No persistence or per-job restoration is implied.

`startZone` accepts `{vacuum, camera, calibration, trusted, preview, rect, rotation, mode, strategy, water, passes, registry?, devices?, backend?}` and builds the wire payload inside the adapter. The existing UI verifies image bytes, minimum rectangle size and offered options before dispatch; the adapter rechecks zone readiness and validates geometry/settings when constructing the action. Optional `zoneCameraEntity(registry, vacuum)` selects a calibrated planning image independently of the session image. hass-dyson normalizes its quarter-turn `map_transform` with a metric scale; shared geometry inverts the transform and composes the card's display rotation.

Optional `zoneCropContent:true` enables content framing of the verified PNG in the shared zone renderer. Currently only hass-dyson opts in. Pixel analysis supplies a padded display viewport; calibration, original PNG/hash, full-image selection coordinates and action/storage formats are unchanged. Analysis failures retain the full image, outlying restored targets expand the viewport, and interaction remains within the stable viewport. This capability never applies to session coverage images.

Optional `zonePlanContext`, `zonePlanMatches`, `zonePlanReady`, `zonePlanAction` and `zonePlanReadinessTemplate` keep hass-dyson identity, action construction and runtime policy in its adapter. HA zone scripts/automations persist a validated `backend` descriptor and use those hooks; absent descriptors preserve existing Spot+Scrub metadata and exact actions/templates. The zone view receives registry/device snapshots, and all map reads forward registry context. Native robot schedules retain their separate contracts.

`ha-schedule-display.js` projects only strictly parsed HA room/zone plans into versioned, per-ID frontend System Data records. Readers normalize these without coordinates or raw configurations, retaining `backend` for `zonePlanMatches` and `repeat: true` for shared week/countdown evaluation. Adapter, vacuum, map and registry checks precede display/control. Live automation states provide names, entity resolution and enable status. Non-admin control uses its own guarded service/confirmation path and never calls the config API; admin mutations retain the full-config comparison.

Publication runs in the background and cannot delay admin config/live-state confirmation or its deadline. Per-ID generations and storage queues coordinate cards sharing one connection. Before changing a per-plan value, the publisher rereads the protected raw config after storage/catalog reads and compares it with the validated snapshot. A confirmed unsupported config can invalidate a record; a supported hass-dyson plan with a mismatched available `zonePlanContext` also withdraws the previous value. A null registry context is inconclusive and preserves that record. Storage errors are separate from automation success and can be repaired on later admin reconciliation.

The append-only `dyson_cleaning_planner.schedule-index.v1` catalog stores only its schema version and managed automation IDs. Admins register IDs before writing plan records and use them to discover orphan cleanup across sessions; non-admins never read the catalog or use it as a row source. Both catalog and per-plan records are readable by any authenticated user with the keys, and catalog IDs reveal the per-plan keys. Orphan clearing requires an explicit protected config 404 plus repeated live absence; incomplete lists, transient failures or a live/restored ID cannot authorize a deletion retry. Pending successful deletions also survive map resets on the same connection. No CAS contract exists: the config recheck narrows the stale-response window without making independent-client writes atomic, and catalog read/merge/write cannot guarantee simultaneous cross-session additions. Already-deleted records whose IDs were never cataloged cannot be discovered automatically by a fresh session. See the [display contract](spot-scrub-schedules.md#shared-ha-schedules-for-non-admin-accounts) for initial admin reconciliation and the full lifecycle limits.

`saved-zone-display.js` applies that guarded storage protocol to administrator-validated `readHaZoneScript` results, using separate `dyson_cleaning_planner.saved-zone.v1.<id>` records and the ID-only `dyson_cleaning_planner.saved-zone-index.v1` catalog. Records now use schema version 2 with `startVersion: 0` for legacy v1 scripts or `1` for guarded v2 scripts; the reader rejects old cached version-1 records until admin republication. The projection includes adapter/vacuum/map identity, optional validated `backend`, clean type and derived width/height in centimetres; it includes no rectangle position, raw script, notes, executable sequence or full settings. Names come from live script entities. Both records and catalog are readable by authenticated users with the keys; the catalog reveals per-script keys. Protected freshness and orphan checks use the script configuration endpoint, with separate generation/queue ownership from schedule records. The same no-CAS and uncataloged-orphan limits apply.

Saved-zone library access is independent of admin editing permission. Non-admin sessions read/subscribe only to per-script records and can view a uniquely resolved live script for the configured adapter, robot and active map. Execution additionally requires a guarded v2 script and HA control rights; read-only accounts retain viewing access. Legacy v1 scripts remain available to admins and visible with disabled Play to non-admins until explicit admin Edit/Save upgrades them. Reads never migrate scripts. Non-admins cannot load geometry into the editor or mutate it. The separate `startSharedHaZoneScript` path captures the shared entry identity/revision, refreshes the registry and rechecks identity/readiness; replacement or revocation permanently cancels that pending attempt. Its only action is `script.turn_on({entity_id, variables: {dyson_planner_target}})`. The version-1 target contains stable ID, adapter, vacuum, map and all backend identity fields, without geometry/full settings. Generated v2 scripts compare it against their own literal target before the robot action. Calls omitting the variable preserve their existing map/readiness behavior. This guards cooperating generated scripts, not arbitrary HA edits removing/changing the guard or downgrading the same ID; labels can still be stale. No protected script configuration is read by this path. Administrator starts retain the existing raw baseline comparison. Both paths use the shared dispatched/accepted Zone request owner and positive robot-cleaning confirmation, including the 30-second deadline after acceptance. See [saved-zone account access and live acceptance](zone-cleaning.md#saved-zone-templates-for-non-admin-accounts).

For HA room plans, optional `supportsHaRoomSchedules(hass, registry, vacuum)`, `roomPlanReadinessTemplate(plan)` and `roomPlanActions(plan)` extend that descriptor and the existing shared room-automation codec. hass-dyson supplies same-map `scheduleRoomOptions` for the shared editor, a translated preference-write/check/start sequence and its own room-start readiness template. The shared UI checks native `roomSelectionKnown` independently: hass-dyson enables it only when `set_robot_schedule.fields` advertises `rooms`, as introduced in beta 8. Normalized rows may set `roomPlanEditable:false` when map/selection metadata cannot safely initialize an editor. `roomSelectionOrdered:false` keeps native schedule checkmarks independent of confirmed manual/HA room ordering. `roomSettingsKnown:false` and per-row `roomMapKnown:false` limit confirmation to published fields; complete ordered room IDs are still checked. No map identity or saved setting value is inferred from current preferences. Missing native write capability or `createSupported:false` selects HA creation when available. Spot+Scrub automation metadata/actions and already-saved hass-dyson zone templates retain their previous formats.

Native hass-dyson schedules with e616960's `map_id`/`active_map_id` descriptor are normalized to saved-map string IDs and filtered against that device's reported room-map identity. Rows, counts, countdowns, room options/colours and adapter write validation share that scope. Availability waits for valid complete map descriptors and matching schedule/current-map sensors; a malformed published identity cannot fall back to single-map inference. The sensor's numeric state remains a count across all stored maps and is not the active-map count. Native readback checks published map IDs as well as requested room IDs; builds without map metadata keep their prior compatibility behavior. The backend still lacks an expected-map argument, so wrong-map creation can be detected after dispatch rather than prevented atomically.

After a successful native write, `setSchedule` may return `{roomSelectionWritten:false}` to report that it omitted the selection from its payload. The shared UI then omits room-list/map expectations for that write, retaining schedule identity, context, time/day and any published settings checks. hass-dyson returns this payload fact for settings-only edits so a room added externally after preflight does not cause a false confirmation timeout. Creation and selection edits retain exact room confirmation; published schedule map identities are also compared. Legacy multi-map summaries with `roomMapKnown:false` cannot confirm the schedule's map, even if the room IDs match. Adapters without this result keep their existing behavior. This result is not proof of saved setting values; `roomSettingsKnown:false` still prevents inventing readback the integration does not publish.

The registry arguments above are required for hass-dyson to resolve device identity, map membership and dock sensors. The original Spot+Scrub implementation may ignore arguments it does not need. For a two-step room Start, the card supplies `getCurrent()`, returning `{hass, registry, config, active}` from the latest frontend state. The adapter calls it initially and again after Save. `active` remains false for that request after any card detachment, even when the same element is reattached before Save finishes. A changed configuration, inactive request, changed room/map identity or new readiness veto prevents the Start step while keeping already-saved settings.

Session buttons and dispatch also require the configured vacuum to belong to the selected adapter's enabled registry entries. Editor selection can use `hass.entities` while the full registry is loading; once loaded, even an empty registry is authoritative.

See the [integration contract](integration-contract.md) for exact entities, values, payloads and timing. This internal interface is already used by both adapters and may evolve as their supported capabilities grow.

Schedule rendering and dialog behavior live in `src/schedules.js`; each adapter owns its own sensor identities, capability detection, validation and action payloads. Spot+Scrub uses the [schedule contract](spot-scrub-schedules.md), including selected room IDs and `can_change`. Its optional `scheduleRoomOptions(hass, registry, config, schedule)` supplies same-map room choices; explicit `roomPlan` changes stay separate from planner drafts, normalized `roomSettings` supplies saved labels separately from write overrides, and missing saved settings remain unknown. The hass-dyson adapter retains its separate schedule sensor/actions and stored-selection warning. Missing sensors hide schedule UI, while read-only models can show their list without creation controls. Backend identities are not inferred from display names or borrowed from another integration.

## Regression acceptance

Positive session evidence is separate from view visibility. The hass-dyson
adapter confirms its explicit `FULL_CLEAN_CHARGING` state as an ongoing job;
ordinary return travel, station processing, faults and connection loss do not
confirm a new Start. Completion predicates report only current terminal facts.
The card additionally requires a locally observed job and return sequence, plus
identity with its own requested plan, before retiring that plan immediately.
Unexplained brief inactivity retains the existing five-second continuity grace.
These facts do not provide an upstream job/request ID or prove which concurrent
same-context command caused the activity.

`npm run check` runs syntax checks, the existing regression suite, new adapter boundary tests, bundle generation and a standalone-bundle registration/discovery smoke check. Browser fixtures exercise the generated bundle with simulated HA, including room actions, editor behavior, optional controls and rectangle dispatch. None of these calls a real robot.

For release validation, check both adapters in live Home Assistant:

1. Existing YAML loads unchanged; the same robot, rooms and optional entities appear in both themes.
2. Room selection/settings remain local until Save/Start; Save changes only edited fields, and Start sends the selected room IDs/settings once.
3. Pause, Resume, Home, readiness vetoes, dock phases, drying and retained-fault behavior match the previous card.
4. Station preferences/buttons, robot preferences, battery, consumables, map images and bumper appearance behave as before.
5. Zone rotation, image verification, settings, map changes, Start and room/zone draft retention work on desktop and mobile.
6. Reloading, renamed entities, unavailable entities and backend failures preserve the previous handling.

The maintainer reported successful Spot+Scrub live testing. The pre-existing zone Pause/Resume problem was corrected in the integration and both actions were subsequently confirmed live. hass-dyson Save/readback, room starts, Pause/Resume/Home, vacuum/mop coverage, dock status, drying countdown, the washing start interlock and starting during drying were also confirmed live. See the adapter guide for the current experimental supported scope.
