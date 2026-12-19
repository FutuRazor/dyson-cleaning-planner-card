# Changelog

## v1.12.1

- Add beta multi-zone planning with numbered rectangle selection, a compact add/select/delete bar and one ordered start or YAML action for up to 12 targets. Use one shared cleaning-settings set for all rectangles, without per-zone profiles. Enable multiple targets only when Spot+Scrub exposes `clean_zones` or hass-dyson advertises the proposed `rectangles` field; retain single-zone scripts, schedules and library access, together with the non-admin template guards.
- Allow non-admin accounts to view and run saved-zone script templates after one successful admin reconciliation. Share only allowlisted identity, cleaning mode and derived dimensions in a separate System Data namespace/catalog, without rectangle positions or executable configuration. Keep readable names/chips and Play while restricting editor loading, creation, editing and deletion to admins. Resolve the current script from a fresh registry snapshot and dispatch only `script.turn_on` with an identity-only target variable; generated v2 scripts check that target at runtime before the robot action. Retain map/readiness/access guards, request ownership and positive robot-cleaning confirmation, and cancel pending starts on shared-entry replacement or revocation. Keep legacy scripts visible with Play disabled for non-admins until an explicit admin Edit/Save upgrade; never rewrite them during reads. Reject old display schemas until admin republication. Document HA read-only viewing, arbitrary HA-editor guard changes and stale-label limits. Localize the new library messages in all five languages and document the live acceptance sequence.
- Share HA room and zone schedule details with non-admin sessions after one successful admin reconciliation. Backfill existing plans without resaving, update an already-open display through HA frontend System Data and retain published details after the admin dashboard closes. Support both Dyson adapters within their existing capabilities.
- Publish only validated, versioned display fields under each stable automation ID. Preserve weekdays/time, ordered room chips, zone labels, saved cleaning-mode colours, phase dots, active counts and the next-clean countdown. Keep zone coordinates, executable configuration and full cleaning settings out of shared records. Require a unique live automation, robot/map scope and current hass-dyson registry identity; omit missing or ambiguous metadata without interpreting automation names.
- Separate non-admin enable/disable control from administrator-only create/edit/delete actions. Hide HA edit menus on non-admin rows, retain readable content and target only the current automation with turn-on/turn-off services. Confirm the matching live state even when a service reply is lost, preserve pending feedback and reject changed contexts, denied control and timeouts without automatically retrying commands. Keep existing admin configuration comparisons and the localized explanation when a confirmed same-account map switch closes an unsaved HA editor.
- Invalidate shared details after a confirmed unsupported configuration or an available hass-dyson registry context proving a backend mismatch; preserve them through temporary read/registry gaps. Keep confirmed deletions pending across map changes. Use an append-only ID-only System Data catalog so later admin sessions can discover failed cleanup, requiring explicit protected config 404 and repeated live absence before clearing an orphan. Never apply a pending deletion clear to a restored live ID. Document that authenticated users can read the catalog and derive per-plan keys, together with the existing shared-data and HA-editor snapshot limits.
- Publish shared details in the background so storage requests cannot block config/live-state confirmation of admin edits. Coordinate generations across cards on one connection and revalidate the protected config after storage/catalog reads before changing a plan record. Document the remaining lack of cross-client atomicity and discovery of already-deleted uncataloged records.
- Shorten the non-admin overview hint to the administrator requirement for creating, editing and deleting plans in all five languages.
- Align current release metadata and documentation to v1.12.1. Validate with 594 unit tests, the generated-bundle smoke check and offline Edge browser regressions, including the combined multi-zone/non-admin planner, 16 cross-session schedule-display variants, 16 saved-zone access variants and the PR #63 review regressions. Bound the held-GET test waits with explicit start signals and deadlines. Maintainer feedback confirms the initial non-admin schedule setup notice and publication into an already-open schedule list after opening the card as admin; non-admin saved-zone execution and the remaining physical-device behavior retain their separate live acceptance scope.

## v1.12.0

- Retire a locally accepted room request and its stored countdown after an observed return followed by explicit adapter completion, before a quick external follow-up can inherit its room chips. Reuse the Zone completion rule, retain the five-second tolerance for unexplained idle gaps, and preserve station/charging/paused continuity and HA Rooms behavior.
- Keep invalidated saved-Zone preflights withdrawn even after their map or robot state recovers. Separate strict checks before dispatch from ownership of an already sent result, preserving accepted dimensions and genuine errors through temporary map/connection loss without retries or premature fullscreen confirmation.
- Share card-owned response, deadline and feedback ownership across normal, fullscreen and saved Zone starts, including editor replacement. Respect adapter-confirmed hass-dyson mid-job charging and explicit return/completion boundaries; preserve brief idle continuity while retiring ended Zone metadata before a later external run. Keep command payloads and retry behavior unchanged.
- Preserve schedule scroll position through telemetry, toggles, dialogs and layout handovers using the actual list, diagnostic-section or manual scroll owner. Keep one active listener and use the same scrollport for menu clipping, with the existing natural-Mobile dashboard and gesture handling.
- Separate positive cleaning/paused confirmation from return, fault and unavailable presentation. Keep room Start deadlines through return travel, retain a sent Zone response after reopening an empty fullscreen workspace, and avoid false inactivity timeouts when cleaning is reported before map identity recovers. Keep map-based handoff checks and document the lack of upstream job correlation IDs.
- Transfer room scroll position when automatic and manually assigned heights change the physical scroll owner, including retained layouts and the whole-content fallback. Preserve keyboard focus through width-only room reassembly and manual wrapper moves. Switch matched schedules to one section scroller when diagnostics leave less than a usable natural row.
- Strengthen browser regression assertions with actual rendered map geometry, explicit expected layout modes, controlled polling deadlines and gated in-flight image responses. Verify new displayed images after release and zero geometry-related actions separately for each map adapter.
- Give automatic-height Modern Wide a shared dynamic height across Rooms, Schedules, Zone and Live cleaning. Derive the reference from the complete room settings at the available card width, including before Rooms is visited. Keep it independent of expanded settings, adapt to later room/font/width changes, distribute three to five room tiles evenly and scroll additional rooms without moving the surrounding controls.
- Fit the complete Zone and Live maps proportionally inside that reference height, preserving centering, calibration, pointer coordinates and the existing live-image refresh. Retain the cleaning view during Spot+Scrub's explicit return/finishing condition even when its main HA state already says idle or docked.
- Extend Modern's manual-height workspace to both Wide and Mobile using the actual HA-assigned slot. Keep one regular-card vertical scroller, with a whole-content fallback when a usable row or map cannot fit. Preserve natural control sizes and the preferred 120 CSS px shorter map side, bounded by the available width.
- Keep automatic-height Modern Mobile natural: show every room and schedule, retain inline room settings, use complete width-based maps and let the dashboard scroll. Select Wide/Mobile from the available content width at 480 px. Preserve local room edits and zone targets through width, orientation and height-only changes, without adding configuration options.
- Add shared interactive Zone and Live fullscreen workspaces in Modern. Preserve the zone draft, real target coordinates, settings, last image and single refresh owner; retain reachable actions and child dialogs. Restore dashboard/card position and focus on exit. A successful fullscreen Zone start changes the same overlay to Live only after matching cleaning/paused confirmation; external starts and reloads do not open it automatically.
- Harden fullscreen starts against stale saved-zone reads, disconnection, definite map changes and superseded attempts. Retire only the attempt's own pending state, plan and feedback on timeout; temporary missing map telemetry remains inconclusive. Keep rejected or unconfirmed drafts available without retrying commands.
- Keep an accepted fullscreen Zone request's 30-second confirmation lifetime active after the overlay closes. Timely cleaning retains its requested zone dimensions without reopening fullscreen; later external cleaning after expiry inherits neither those dimensions nor the expired attempt's warning. Retire owned metadata on definite context changes or card removal, wait through temporarily missing map reports, and preserve newer plans and unrelated feedback.
- Preserve schedule scroll intent through delayed restoration and manual per-view offsets through tab switches. Allow wheel and touch scrolling to chain to the dashboard in natural Mobile; retain contained scrolling in constrained layouts. Update the primary-adapter regression to use Modern's available-height list instead of the obsolete four-entry limit.
- Move the regular Zone fullscreen launcher between the two upper corners to clear the full 40 px resize target, with secondary size-label avoidance. Freeze its position during dragging and use extra clearance before returning right. Leave the fullscreen exit and map coordinate conversion unchanged.
- Restore keyboard focus to a room's current checkbox after room updates and layout assembly, and avoid handling the same physical room-scroll event twice in manual layouts.
- Restore Classic's existing live-map wrapper styling while Modern uses the card background around a proportionally fitted image. Update translated and accessible map labels through theme changes without replacing the map, image or its refresh owner.
- Align release metadata and current documentation to v1.12.0. Validate with 448 unit tests, the generated-bundle smoke check and focused offline Edge regressions for fullscreen lifecycle, scrolling, mouse/touch launcher interaction, keyboard focus and map themes. The maintainer reported successful desktop/iPhone checks of the four Modern width/height combinations and both fullscreen views before these review corrections; the newly added interaction edge cases retain offline acceptance scope.

## v1.11.1

- Add explicit native Dyson schedule room selection for hass-dyson v0.41.0-beta.8 through the existing room/settings editor. Detect the action's `rooms` field, send selected native IDs and translated settings in one schedule-only call, and preserve the legacy stored-selection path on older versions.
- Permit native creation with multiple reported maps. Keep room editing limited to complete selections with one unambiguous known map; preserve time/day editing, toggles, enabled state and unlisted settings elsewhere. Use checkmarks until physical native schedule order is verified.
- Confirm complete selected-room readback without inventing unpublished map IDs or saved settings. Reject changed frontend map/context and capability loss; document the unresolved stale-map/shared-room-ID backend gap and pending live map-assignment tests.
- Reject native hass-dyson room/settings edits if the reported room selection changed outside the editor. Preserve the local draft on conflict and omit unchanged room lists from settings-only writes. Confirm room/map selection only when that selection was submitted, avoiding a false timeout if another client adds a room after preflight. Retain context and published-field checks. Check actual missing-confirmation state/header feedback in the browser suite and qualify older integration restrictions in the documentation.
- Preserve weekdays/time-only editing for existing native schedules with a complete but empty room selection. Keep empty creation and explicitly emptied room edits blocked; document that legacy multi-map summaries without map identities cannot confirm the schedule's map.
- Consume hass-dyson e616960's per-schedule `map_id` and summary `active_map_id`. Filter native rows/countdowns/counts by the reported active map, match room colours and enable complete native room editors with multiple known maps. Wait for coherent map reports, reject inactive-map writes and withhold confirmation for wrong-map creation. Preserve legacy behavior when map metadata is absent; the integration's missing expected-map argument remains an acknowledged limitation.
- Align current release metadata and documentation to v1.11.1. Validate with 440 unit tests, the rebuilt bundle and smoke check, Modern/Classic 320/900 px map-aware and older-contract native schedule flows, HA room schedules and the primary adapter's map-schedule regressions. With the updated integration beta, maintainer live tests confirm creation, deletion, map switching and the active badge; editing also succeeds after one initial error cleared following an HA off/on cycle. Its cause is unconfirmed and existing checks remain enabled. The captured beta 8 cross-map synchronization failure is addressed upstream by e616960; physical execution and the detailed room/settings and synchronization matrix retain their pending live scope.

## v1.11.0

- Add experimental hass-dyson rectangle cleaning through the existing zone editor, with calibrated floor plans, all quarter-turn orientations and the target-clean action. Support hass-dyson v0.41.0-beta.5 or newer; recommend beta 7 for persistent calibration and prompt floor-plan updates after map changes.
- Extend YAML export, saved-zone scripts and HA zone schedules to hass-dyson with explicit device/map identities and runtime readiness checks. Keep the combined vacuum/mop coverage image for cleaning sessions.
- Add Home Assistant room schedules to the hass-dyson planner through the shared Dyson/HA source picker. Store explicit room/settings snapshots and apply them before starting on the saved map, independently of native robot schedule restrictions or floor-plan calibration.
- Show reported room-select values in multi-map summaries and controls, retain the saved-setting fallback for missing values, and write only explicit overrides. Number room and HA room-plan selection for registry models `804`/`RB05`, following repeated live confirmation of selected-order cleaning on the tested Spot+Scrub AI.
- Frame the hass-dyson zone floor plan around visible image content with a small margin. Preserve original image bytes, calibration and metric targets, retain disconnected content, expand for outlying saved zones and fall back to the full view when needed.
- Remove the permanent hass-dyson room-order/settings footer explanation in both themes; keep editor guidance and shared header feedback.
- Follow Home Assistant's `locale.first_weekday` throughout schedule overviews, weekday descriptions and create/edit dialogs. Support explicit weekdays and regional language defaults while preserving stored cleaning days and execution behavior.
- Reject stale backend sensor identities during asynchronous HA zone/script saves and replace progress with a visible error when their preflight read invalidates the plan. Preserve newer dialogs and header feedback. Offer Reload after same-map calibration changes, preserving targets for hash-only updates, and fit restored legacy targets to the current minimum size before framing the map.
- Validate with 419 unit tests, the rebuilt bundle and smoke check, plus offline mobile/desktop browser coverage. Maintainer live reports confirm the exercised target/script/automation/YAML workflows, selected-order room cleaning, initial map framing and regional weekday display. Detailed live coverage and remaining edge cases are recorded in TESTING.md; hass-dyson support remains experimental.

## v1.10.2

- Add Czech (`cs`) to the card and visual editor, including automatic selection for Czech Home Assistant locales, translated controls, messages and validation guidance. Thanks to @Digisolcze for the translation.
- Offer Čeština in the interactive preview and document the new language in the README, configuration contract and translation guide.
- Align package metadata, current documentation and the generated distribution bundle to v1.10.2.

## v1.10.1

- Prevent duplicate HA room/zone schedules and saved-zone scripts after a lost creation response. Reserve an ID when opening the draft and check that same key before creation, after a failed response and on manual retry. Reuse an identical saved configuration without another write; reject conflicting configurations or inconclusive reads.
- Confirm HA schedule and saved-zone changes by the affected ID. An unrelated unreadable automation or script keeps its list warning without falsely marking a successful change as unconfirmed. Rediscovered automations confirm their preserved enabled or disabled state; genuinely new creations still require enabled readback. Failed target reads and stale entities still block confirmation.
- Accept personal notes before or after the single card metadata block in HA schedule and saved-zone descriptions. Preserve notes during edits, retain strict metadata/action validation and restore corrected entries automatically without reloading.
- Identify unreadable HA automations by name with links to their Home Assistant editor and separate unsupported configurations from read failures. Keep the active schedule count visible as a minimum while the list is incomplete; restore the exact count after recovery.
- Preserve scheduler configuration dialog scroll, nested zone-editor focus and the Save button position during background HA updates, including while Save is being pressed.
- Retain room order, hidden rooms and manual camera/room/mode/start mappings when switching between Automatic and the same resolved adapter for the same robot. Keep the configured registry-backed robot selectable when live capabilities disappear. Continue clearing incompatible assignments when the robot or effective adapter changes.
- Validate with 384 unit tests, the generated-bundle smoke check and browser regressions for Modern/Classic at mobile/desktop widths. Maintainer live testing confirmed the exercised schedule, saved-zone, description, dialog-scroll and editor-selection workflows and reported no errors during the subsequent PR #56 correction test. Exact injected lost-response/readback-outage scenarios remain covered by simulation.

## v1.10.0

- Close the saved-zone library and cancel pending loads when session view takes over, keeping Pause/Home usable after an external cleaning start.
- Reject saved-zone loads with unavailable cleaning options before changing the current draft. Preserve imported values if capabilities change during or after image loading, including across planning tabs, and block Start until valid options are restored or explicitly selected.
- Confirm native schedule creation only from new native rows, so a concurrent matching HA room plan cannot falsely confirm a Dyson write or make its confirmation ambiguous.
- Prefill editable HA schedule names with a common `clean-` prefix, weekdays/time and the selected rooms or zone. Preserve manual names, including external HA alias changes, and offer a restore icon for the current automatic name. Give HA zone schedules a separate editable chip label, defaulting to current dimensions in centimetres, with its own restore control. Preserve v1 names/labels and stable automation identities through v2 naming metadata; keep saved-zone scripts on their existing naming interface. Add nine unit cases and Modern/Classic browser coverage at 320/900 px. Maintainer live testing on 5 December confirmed creation, renaming, switching back and forth during the naming workflow, and starting, with no incorrect behavior observed.
- Add **Dyson / Home Assistant** to the room schedule creation dialog, defaulting to Dyson. HA room plans are named automations with complete selected-room settings snapshots, fixed storage type on edit, normal coloured room chips and shared active-map toggle/Edit/Delete/countdown behavior. Explain that execution applies the saved values to general room preferences. Check map/readiness in HA before the existing room start action; document its expected-map API limitation. Add nine unit cases and Modern/Classic browser coverage at 320/900 px; live HA room schedule acceptance is pending.
- Add administrator-managed HA zone schedules from the zone settings. Reuse the schedule dialog with a required name, the calibrated editable rectangle and its cleaning settings. Store real HA automations with fixed robot/map identities and runtime map/readiness checks; keep automatic map switching out of this change.
- Combine HA zone plans and native Dyson room schedules in the active-map overview, with an HA/Dyson label above each unchanged selection circle, one zone-name chip for HA zone plans and shared toggle/Edit/Delete behavior. Preserve enabled state during editing, close zone editors on external map changes and rediscover plans from HA after remounts.
- Use the saved HA zone cleaning mode for its name-chip marker when cleaning-mode colours are selected, sharing Dyson's palette, ordered Vacuum then Mop dots and standard-colour fallback.
- Add **Save zone** with a Schedule/Saved zone choice. Persist named on-demand zones as real HA scripts, with fixed map identities and runtime readiness checks. Keep edit types fixed and saved zones outside schedule counts/countdowns.
- Replace the permanent Zone reload button with an icon-only folder library. Load a saved rectangle/settings into the local planner or start its script with Play; edit/delete through its menu, including confirmed HA script/entity removal. Offer **Try again** after a map-loading error and retain matching drafts on retry.
- Add persistent-config validation, permission/context/concurrent-edit guards, English/German/Dutch/French text, an in-memory preview API and unit/browser coverage. Validated with 320 unit tests, the generated-bundle smoke check and browser coverage, including four PR #55 regression cases. On 5 December 2026, maintainer live testing confirmed HA zone schedule creation/display, cleaning at the configured time, bidirectional enabled-state synchronization, changed-zone editing and automation deletion. Saved-zone script creation, direct starts via Play, bidirectional name synchronization, editing and deletion including the HA script are also confirmed, together with active-map filtering for schedules and scripts. Runtime skip cases, reload/restart persistence and clock changes still need separate live checks.

## v1.9.2

- Preserve requested room names and selection order across same-tab reloads for matching Spot+Scrub cleaning sessions. Share the countdown storage and identity checks, but retain room chips independently of time-estimate availability, including repeated-pass plans. Clear the saved request at session end; do not infer progress or rooms for external starts.

- Validated with 280 unit tests, bundle smoke checks and browser reload tests with and without a countdown. Maintainer confirmed room-chip persistence in live Home Assistant.

## v1.9.1

- Display selected-room chips for hass-dyson schedules when the integration provides paired room names/IDs and selection-completeness metadata, as introduced in hass-dyson v0.40.1-beta.3. Keep the MyDyson fallback for older or malformed metadata, mark partial selections and distinguish complete empty selections.
- Match schedule room colours only with an unambiguous single-map identity; retain reported names with fallback colours when multiple maps are registered. Schedule room selection remains read-only, and creation continues to inherit the robot's stored selection.
- Add English, German, Dutch and French selection notices, regression coverage and updated adapter documentation. All 279 unit tests, the generated-bundle smoke check and the schedule browser flow passed. Maintainer live testing confirmed selected rooms display correctly in Lovelace.

## v1.9.0

- Hold active countdowns across observed HA disconnections without charging offline time after reconnect. Persist a held checkpoint so a disconnect immediately before a hard reload does not erase the countdown; restore only for matching session identity. Prevent backward system-clock adjustments from counting an interval twice.

- Add an approximate cleaning duration beside the selected-room count, using the active map's room areas from the Spot+Scrub integration. Support all four cleaning modes and mixed-mode room plans with one pass; hide estimates when required data is missing or repetitions are unsupported.
- Show a local remaining-time countdown and slim progress bar between room badges and the cleaning map for supported card-started room plans. Hold the estimate during interruptions and show an overrun message rather than treating zero as completion.
- Restore the countdown after a reload in the same browser tab when the robot, map and reported session still match. Wait for HA connection and registry initialization, tolerate equivalent timestamp formats, and preserve the snapshot during temporary startup mismatches.
- Translate the estimate in English, German, Dutch and French. Add unit and browser coverage for timing, pause/resume, responsive layout and reload recovery. Maintainer live tests confirmed planning estimates closely match MyDyson and the countdown survives Ctrl+F5.

- Add an offline Dreame v2.0.3 contract prototype, source-shaped fixtures and an executable delayed-save-rejection demonstration. Validate map-qualified room identity, exact native profile values and companion-value preservation; do not equate optimistic HA updates or service completion with robot confirmation. The prototype is not bundled or exposed as a supported adapter.
- Correct optimistic humidity-control publication in the offline Dreame fixture and derive its self-repair veto from published detailed state/status, including water checks reported as docked in HA. These corrections do not register or bundle the prototype.

## v1.8.1

- Add **YAML for automation** below the zone settings. Show the current zone dimensions/settings and the exact Spot+Scrub start payload in the same overlay, with Back, Close, selectable YAML, clipboard fallback and brief copy confirmation. Keep export local, allow it independently of momentary start readiness, and clear stale exports and pending copy feedback on context changes. Translate the new controls in all four languages.
- Use the `</>` export icon consistently in Home Assistant and the preview.

## v1.8.0

- Show Vacuum then Mop with a sharp diagonal two-colour ring and two schedule dots in vacuum-then-mop order. Keep the centre and number/checkmark neutral, use a flat average for borders/backgrounds, and add phase dots beside Classic planner checkboxes. Require both phase colours or fall back for the entire marker; keep two dots even when the phase colours are equal.

- Offer Cleaning mode colours only when the adapter supplies a valid camera palette. Read Spot+Scrub's `cleaning_path_colors` without extra polling, follow planner drafts and each schedule's own room settings, and use standard colours for missing values. Preserve a saved mode selection across palette loss/recovery and custom preferences across mode changes.

- Add Standard and Custom room colours to the visual editor, with compact pickers and per-room reset buttons in the existing visibility/order list. Apply preferences to the planner, schedule room dots and schedule room editor across supported adapters. Keep custom values when switching modes and scope them to the robot, map and room. Selected circles use a coloured ring around a neutral centre with readable theme text. See [the implementation notes](docs/room-colors.md).

- Extend the interactive preview with three simulated integration path-colour controls. Demonstrate live palette updates without sending robot actions, retain the palette across map/offline changes, and reset it with the demo profile. Custom room colours remain available through the real card editor with all three adapters.

## v1.7.3

- Avoid an outside-settings warning after a submitted cleaning job when delayed Home Assistant readback changes room selections or settings. Preserve the submitted room order and outstanding submitted values across a later draft edit; matching readback advances only its own comparison entries, while unrelated changes and unsubmitted drafts remain protected across external cleaning sessions.

- Add a blue icon-only Skip current room button when the Spot+Scrub backend exposes the action. Group Skip and Pause/Resume in the left half of the session footer, with Home in the right half. Preserve translated accessibility text, backend room-job validation, single-call dispatch and telemetry-driven status; keep the existing layout for other adapters and older backends.

- Track simulated job kinds so Skip rejects non-room jobs, and preserve the next room's cleaning mode when skipping while paused before Resume.

- Expand the interactive preview with adapter/situation selectors, map-scoped Spot+Scrub schedules and preferences, two calibrated sample maps, hass-dyson's passive map display and generic HA area/fan controls. Group appearance/layout options, retain the real card editor, add Reset demo and collapse the action log. All demo actions remain browser-local.
- Require **UNsync3D Dyson Spot+Scrub integration v2.3.0 or newer** in current setup documentation. Replace development-branch installation guidance with the merged upstream map/schedule interface; retain older feature-introduction and test records as historical context.
- Expose each schedule's selected rooms, or its missing-room-selection notice, as the menu button's accessible description while retaining the action, time and weekdays in its accessible name.
- Replace schedule switches with vertically centered room-style checkmark circles and full-height selection targets. Open the existing Edit/Delete menu from the remaining card area, with the three-dot icon at the far right, and show pending confirmation inside the circle.

## v1.7.2

- Follow hass-dyson's same-device `<serial>_current_map` sensor and map-qualified room buttons for multi-map room discovery. Keep rooms with reused native IDs separate and use the button metadata for names.
- Show read-only floor chips, with per-card map visibility/order and per-map rotation. Reset old room selections and drafts when the reported map context changes.
- Allow individual multi-map room overrides for cleaning mode, vacuum power, water and repetitions. Default to Keep saved setting, always write explicit choices and use the backend's verified readback for Save confirmation while HA selects lag. Clear local confirmed values with the reported map context.
- Start selected rooms with one `hass_dyson.start_zone_clean` call carrying an explicit map ID, after any override Save and a fresh map/lifecycle/readiness check. Unedited settings stay on the robot. Schedule creation remains unavailable with multiple maps; existing single-map Save/Start behavior remains supported.
- Accept the last map reported by hass-dyson, including its observed 5–10 second delay, without cross-adapter reads, artificial waiting, map-switch actions or automatic retries. Upstream schedule synchronization remains separate.

## v1.7.1

- Add optional wrapping map chips above Rooms, Zone and Schedules through `map_selector_style: chips`; keep the header menu as the default.
- Make map chips slightly flatter without changing label size. Remove checkmarks and their reserved space; center the pending spinner without changing chip dimensions.
- Remove draft-discard reminders from map chips and the header menu while retaining the automatic reset after confirmed switching.
- Add `excluded_maps` using stable string IDs. Ignore deleted IDs, preserve exclusions after renames and show new maps by default. Hide unnecessary selectors while retaining a return path from an app-selected hidden map, or a notice when all maps are hidden.
- Add `map_order` using stable string IDs and editor up/down arrows. Apply the same order to chips and the header menu, append unlisted maps in integration order, and reset the preference when selecting another robot.
- Add `map_rotations` and per-map editor controls, including explicit 0° and a Default option. Follow the active map's angle in session images and Zone selection, retaining the global rotation as fallback and the existing inverse transform for zone commands.
- Add visual-editor style and visibility controls using the complete map list, refresh support and map IDs. Reset exclusions when selecting another robot and translate controls, hints and validation in English, German, Dutch and French.
- Allow map switching directly with a local room draft. Retain it until matching select/vacuum readback confirms the target, then automatically reset the old map's selection and unsaved settings. Rejection/timeouts on the original map preserve the draft; late confirmation preserves newer target-map edits and newer feedback. No room settings are saved automatically.
- Reuse existing map confirmation, lifecycle/request locks and error handling for both presentations. Preserve Zone/Schedules selection and verified floor-plan loading. No companion integration changes are required for these display options.

## v1.7.0

**Saved-map switching for Spot+Scrub**

This release combines the adapter work developed under v1.6.1 with saved-map selection and schedules per map. Maintainer live tests confirmed map switching and schedule availability in the integration and Lovelace card, plus the Zone tab remaining selected and loading the new floor plan after a map change.

During development, saved-map controls required the [map-switching integration development branch](https://github.com/FutuRazor/ha-dyson-spot-scrub/tree/feat/map-switching); the implementation is now merged upstream in v2.3.0. Integrations without the matching map select keep these optional controls hidden; upstream v2.2.0 alone does not expose them. Integration-provided fault descriptions, including the new English texts for 2509/2510, retain their current language behavior; localization is a follow-up.

- Revalidate the card lifecycle immediately before generic HA fan-speed and area-cleaning calls, closing the promise gap after asynchronous room validation.
- Preserve native room checkbox/label activation when dismissing the saved-map menu, including single-click selection and deselection.
- Clear a cancelled schedule request's own progress message immediately while preserving newer feedback, including app-driven map changes during deletion.

- Keep the Zone tab selected across saved-map changes and automatically load the new calibrated floor plan. Discard the old rectangle, handle delayed camera calibration without manual Reload, and preserve the loaded zone component when the header/map menu updates.

- Document the companion integration updates for stationless camera bounds, fresh-room discovery, explicit empty room lists and retained placement warnings 2509/2510. These require the updated integration branch; card readiness checks remain unchanged.
- Add troubleshooting for the known Dyson stationless cleaning -> Pause -> Home search, also observed in MyDyson, with confirmed recovery by pausing and manually placing the robot on its station.

- Hide the saved-map switch button when fewer than two valid map options are available. Close an open menu when the list shrinks to one map, and restore the button when another map is reported.

- Show the map-switch start interlock in the header across Rooms, Zone and Schedules. Keep actual dock/robot activity in the status row, including drying time, and avoid repeating the map notice there. Localize the notice in all four languages.

- Keep Spot+Scrub schedule rows, enabled counts and countdowns on the reported active map. Use matching map-scoped integration summaries, show confirmed empty maps without a sync instruction, and cancel obsolete editors/action feedback when the map changes. Integration changes developed on the map-switching branch retain schedules and checksum baselines per map and make other maps' schedule switches unavailable.

- Clear an earlier saved-map switch error once matching late HA telemetry confirms the requested map. Record the integration corrections for immediate JDM map reports and static-map images when the active map is unknown.

- Add an optional saved-map menu to the Spot+Scrub header, using the matching integration map select on the same robot. Confirm switches through HA readback, retain the existing room updates, and keep map creation, editing and deletion in MyDyson. At implementation time, the feature required the map-switching integration development branch; upstream v2.2.0 alone did not expose this select. The interface is now included upstream in v2.3.0.

- Show a local spinner on Station and Robot switches until the requested state is reflected by the same Home Assistant entity. Keep preference writes locked during confirmation, report missing readback after ten seconds without retries, clear warnings on late confirmation, and cancel obsolete feedback after reconfiguration or removal.
- Exclude Spot+Scrub's known cleaning-mode options from the generic suction slider: its fan-speed API selects vacuum/mop modes rather than suction intensity. Document hass-dyson's missing standard fan capability and retain area-only starts for these devices.
- Add an optional shared suction slider below HA area tiles when the exact vacuum exposes FAN_SPEED, native options and the set-fan-speed action. Keep edits local until Start, set only changed values, revalidate before area cleaning, and retain drafts with explicit partial-effect feedback instead of retrying or rolling back. Explain that suction is a global robot preference and may persist after the job.
- Add a generic Home Assistant area-cleaning adapter (`ha_rooms`) for entities reporting CLEAN_AREA. Discover only the robot's mapped HA areas, preserve selection locally, revalidate persisted mappings before one targeted `vacuum.clean_area` call, and support standard session controls without promising room order.
- Prefer specialized adapters in Automatic, deduplicate eligible robots and keep unknown platforms from falling back to Dyson. Localize setup/errors in four languages and hide unavailable room settings, map/zone, preference and info controls for the generic adapter. Foreign-robot live acceptance remains pending.
- Record a successful maintainer live test of the generic HA mode with a Dyson: multiple area starts, Pause/Resume/Home, battery display and browser-local requested-room chips. Clarify that these chips are local request snapshots rather than shared robot telemetry.
- Move room-planning capabilities, field presentation and editor metadata behind the existing Dyson adapters. Hide unsupported room actions/settings, gate dispatch with current adapter readiness, retain legacy entity-based YAML keys and allow room selection without a dedicated HA entity.
- Show hass-dyson selections without execution-order numbers, since its integration controls room order. Preserve Spot+Scrub's numbered selection and existing action payloads.
- Add room-capability regression tests and an entityless-room browser fixture. The maintainer reports successful live checks for both Dyson adapters; document a non-blocking cross-integration Resume exception when both integrations control the same robot.

- Block hass-dyson room starts while returning after normal cleaning completion, matching the existing aborted-return interlock. Keep the return session visible and require resting/charging telemetry before a new job, including revalidation after Save. Preserve starts during drying once the robot is ready. The maintainer confirmed the return interlock in a live retest with the updated bundle.
- Size the Modern drying progress track to the translated status and remaining-time text, ending at the time label with the cancel control alongside it. Keep the time readable on narrow cards by truncating the status label when necessary, and retain the fixed status-row height. The maintainer confirmed the resulting appearance.
- Add compatibility regressions for existing Dyson YAML, native action payloads and adapter selection in mixed households. Record the Dyson-focused review and allow slower local preview navigation in the schedule browser test without changing interaction timeouts or application behavior.

## v1.6.0

- Match the Info overlay's outer inset to the schedule room editor at 4 px.
- Shorten the Info supplies tab labels in all four languages to fit narrow cards, retaining the full localized consumables label as a tooltip.
- Preserve scrolling within an open schedule editor and keep supported session controls usable while schedule transport/readback is pending. Do not confirm deletion from an explicitly incomplete list, and reject schedule creation from stale room-map drafts without discarding them.
- Show a compact local countdown above the schedule list for the next enabled weekly plan in Home Assistant's time zone. Identify incomplete/unknown data, handle clock changes in the calculation and preserve menus and scrolling during refresh.
- Add weekly schedule management for the Spot+Scrub integration v2.2.0: create from room planning, enable/disable, edit days/time and delete individual schedules after confirmation. Detect model capabilities and keep unsupported models read-only.
- Create and edit Spot+Scrub schedules with explicit selected rooms, submitted room order and per-room cleaning settings. Display the schedule's own saved settings and preserve unchanged or unreported values independently of general room preferences.
- Reuse the room planner's tiles, numbered selection circles and cleaning controls in the schedule editor. Keep its draft isolated, match the planner's responsive two-column layout and footer heights, and hide mode-irrelevant water/power settings.
- Introduce a responsive schedule overview with prominent times, a vertical separator, seven weekday chips, matching room colors and an accessible three-dot Edit/Delete menu. Adapt chip spacing to card width and show four entries before scrolling.
- Show a compact active-count badge on the Schedules tab without increasing tab width or wrapping labels. Use confirmed counts, indicate zero in grey and omit unknown counts.
- Replace native time popups with a picker contained inside the card, with explicit Apply/Cancel controls and keyboard navigation.
- Confirm schedule changes from Home Assistant metadata. Keep toggle feedback local, automatically dismiss confirmed create/save/delete notices after three seconds, and retain errors or missing-confirmation warnings without retrying commands.
- Preserve Home Assistant's mounted card during schedule updates so asynchronous rendering does not close menus immediately. Retain list scrolling and open dialogs across state updates.
- Allow deletion of a known schedule even when its reported room plan is empty; room-selection validation applies to creation and editing.
- Add experimental hass-dyson schedule creation, toggling, days/time editing and deletion. Explain its stored-room-selection limitation and avoid presenting unfiltered room names as selected rooms.
- Localize schedule controls in English, German, Dutch and French, and extend adapter, confirmation, accessibility and responsive browser coverage.

## v1.5.0

- Introduce integration adapters while preserving existing Spot+Scrub configuration and action payloads.
- Add experimental hass-dyson support for Spot+Scrub room discovery, all four room settings, Save and room Start, standard Pause/Resume/Home controls, battery/charging, consumables and refill status.
- Add automatic integration selection with Spot+Scrub priority for initial discovery, plus explicit integration selection in the visual editor and YAML. Keep the configured robot authoritative when offline.
- Display hass-dyson's complete two-panel vacuum/mop coverage image and allow same-device image selection.
- Show dock activity and a local countdown from the dock timer's timezone-aware end timestamp, including during retained robot faults. Hide missing washing time instead of showing Unavailable.
- Block room starts during roller washing and dust collection while allowing a ready robot to start during drying. Revalidate current HA state between hass-dyson's separate Save and Start actions and report partial failures without automatic retries.
- Document the experimental adapter's single-map requirement, integration-controlled room order and unsupported station/robot settings, rectangular zones and drying cancellation.
- Extend adapter, dock, countdown and standalone-bundle regression coverage. Simplify Marketplace and HACS installation to direct catalog search.
- Harden hass-dyson starts against finished-job telemetry, device aliases and transient card removal; validate session-control ownership and explicit map domains. Preserve editor selections while the registry loads and show independent readiness warnings during drying.

- Add French (Français [fr]) for the card and editor, including automatic selection for French Home Assistant locales. Use Dyson France terminology where publicly documented.

## v1.4.0

- Follow the integration camera's bumper colour during cleaning; pulse the bumper in the Pause colour when paused or red on errors, with neutral idle/offline colours and reduced-motion support.

- Add Rooms and Zone planning tabs with independent local drafts.
- Select one movable, resizable rectangle on a verified camera snapshot, including rotated maps and touch controls.
- Add zone settings for all four cleaning modes, vacuum power, water level and repetitions. Vacuum then Mop exposes mop repetitions and keeps one vacuum pass.
- Use the Spot+Scrub hardware-verified repetition counter, including two-pass vacuum zone cleaning.
- Keep the resize handle reachable at image edges and preserve scrolling during map selection.
- Require matching map calibration and robot readiness before sending a single zone-start action.
- Normalize build line endings for reproducible Windows/Linux bundles.
- Refresh planner/session screenshots, add a zone screenshot, and require Dyson integration v2.1.0 or newer.

- Add Dutch translations and native language names with language codes in the editor.
- Hide unsupported room/zone settings, station controls and consumables by device capability, while keeping temporarily unavailable controls visible and disabled. Support mop-pad consumables when provided by the integration.
- Organize Info into Station, Robot and Consumables tabs. Add voice prompts, stepped volume, child lock and Do Not Disturb controls, with dependent controls disabled when their parent setting is off.
- Highlight the Consumables tab when supplies need attention and allow Info and zone-settings overlays to close when clicking outside them.
- Add a configurable header robot illustration, enabled by default, with a dock indicator and an active-cleaning beam without changing header dimensions.
- Keep a permanent compact status area in Modern, including idle/docked states and drying time/progress. Overlay robot faults and temporary notices on the header without resizing the card; allow dismissed robot faults to be reopened from the warning icon.
- Return to planning for an error state when the integration explicitly reports that a new clean is allowed.
- Align Modern cleaning-map spacing with zone planning and reserve space for room badges or the requested zone dimensions.
- Replace the zone resize button with a corner-centered circular handle and larger touch target. Move dimensions into a floating badge and enforce a card-side minimum of 55 cm on each side. Reachability still depends on the robot and obstacles.
- Add automatic cm/inch display and a zone_dimension_unit override. Off hides only the selection badge; session dimensions then follow Home Assistant's units.

- Improve keyboard navigation for planning and Info tabs, exclude hidden overlay controls from the focus order, and restore focus to a visible control after dismissing header messages.
- Preserve planner warnings and their dismissed state during status updates, and clear stale Robot-tab action errors when reopening the overlay or changing devices.
- Recheck zone-start availability as readiness changes and protect room starts and drafts against robot or map context changes without retrying accepted commands.
- Prefer device-specific unique IDs when discovering consumable entities.
- Update Dutch browser checks and make the browser channel configurable for local validation.

Zone cleaning has been hardware-tested on the Spot+Scrub AI. Other models still need hardware confirmation.

## v1.3.0

- Add English and German translations for the card, visual editor, station settings, consumables, status messages and tooltips.
- Follow the Home Assistant user language by default, with per-card language overrides and English fallback for unsupported languages.
- Preserve room/device names, custom titles, local drafts and original integration option values when changing language.
- Bundle translations into the distribution file and document how to add more languages.

Validation: 39 automated tests, language/layout/scroll/editor browser checks and GitHub validation passed. The maintainer confirmed the language feature in live Home Assistant without clipped or incorrectly formatted text.

## v1.2.0

- Default to Modern while preserving an explicitly selected Classic theme.
- Refine Modern surfaces, stepped sliders and label alignment; center Info beside the title and subtitle and remove the repeated settings heading.
- Keep split-view height stable across cleaning modes, distribute three controls with extra bottom space, and align exactly five compact room tiles with the settings panel without reducing tile gaps.

- Separate Modern room selection (number circle) from opening settings (room text), reduce repetition button height, and reserve omitted controls only in split view to prevent mode changes from resizing the card.

- Compact Modern room settings, keep room rows evenly spaced and enable the two-column layout from 480 px of available card width.

- Add Classic and Modern themes with shared room drafts and ordered cleaning actions. Modern provides responsive room settings, a cyan outline and pointer for the open room, discrete power/water sliders and repetition buttons.
- Compact the Info overlay by placing the close button beside the tabs and removing the heading and version badge.

## v1.0.0

- Prepare the first stable release, requiring Dyson Spot+Scrub integration v1.5.0 or newer.
- Move the version badge from the planner and cleaning headers to the shared Info overlay heading.
- Show the README as the repository description in HACS.
- Align package versions, generated bundle, test expectations and release documentation.

## v0.4.1

- Show Enabled/Disabled below Cleaning solution using the station switch, independently of refill status. Use a red Refill required chip and a neutral subtitle when the switch is unavailable.

- Refine consumables into two-column rows with stacked labels and compact, rounded remaining-life bars.
- Use the Home Assistant accent for normal life levels while preserving warning and low-life colors.
- Replace the cleaning-solution OK label with a non-interactive Ready to use status chip, with distinct refill and unavailable states.
- Preserve station actions, room drafts and integration interfaces.

## v0.4.0

- Remove the unused legacy start adapter, its global mode/start-button discovery, and obsolete preparation helpers.
- Keep room planning and execution exclusively on the existing batch actions; retain room-switch discovery and all station/session controls.
- Continue accepting old `mode_entity` and `start_entity` configuration keys as ignored values.
- Replace legacy-only tests with batch regression coverage and update documentation and the compiled bundle.

## v0.3.6b

- Open Info on Station settings, followed by Consumables. Keep station actions quiet on success and show only failures.

- Add native Home Assistant Press buttons for Empty dust bin and Wash mop roller below the station settings.
- Discover dock actions and the drying sensor by device and stable unique ID, including renamed entities.
- Prefer the dedicated drying sensor for remaining time and progress; retain legacy vacuum attributes only when no matching sensor is registered.
- Preserve room drafts and respect entity availability; report action failures without retrying.

## v0.3.6a

- Use Home Assistant’s native `ha-switch` component for station switches, including its theme, keyboard focus and disabled states. The standalone preview uses a separate mock component.
- Align station dropdowns to the right of their labels on the same row, including narrow cards.
- Preserve immediate entity actions and all station-setting behavior.

## v0.3.6

- Add Consumables and Station settings tabs to the Info overlay.
- Detect four station switches and two selects by registry identity on the selected Dyson device; retain live option labels from Home Assistant.
- Send station changes directly through HA switch/select actions, independently of room drafts. Disable missing or unavailable settings and show service errors without retrying.
- Support keyboard navigation and focus containment in the tabbed overlay, retaining the consumables warning indicator.


## v0.3.5

- Show the integration's current fault explanation below Robot needs attention without changing fault handling, view transitions or start readiness.
- Move Refresh rooms into the visual editor below room ordering. Refresh the connected card preview without changing configuration or local drafts.
- Replace the planner's bottom button row with a compact discard icon before Local draft. Keep the summary row height unchanged; hide the icon without a draft and disable it during requests.
- Validated both changes in live Home Assistant using the v0.3.4a and v0.3.4b test builds.

## v0.3.4

- Honor the integration's `ready_to_start` veto before starting a clean and show its reason below the header.
- Keep Start disabled while returning or finishing cleanup, washing the mop roller, or emptying the dust bin. Allow planning and preserve local drafts throughout these phases.
- Allow starting during roller drying when the integration permits it. Retain dock-state checks for older integrations without readiness attributes.
- Validated return status and start availability after dust collection and roller washing in live Home Assistant tests using the v0.3.3a test build.

## v0.3.3

- Close room-setting dropdowns after selection on iOS by releasing focus before rendering.
- Preserve the planner's scroll position when selecting rooms, expanding settings or changing options in a fixed-height card.
- Keep the original session rendering path and start at the top when switching between planner and cleaning views.
- Show a theme-colored remaining drying time bar below the subtitle, ending before the cancel button. Use confirmed remaining/total seconds and hide the bar when timing data is missing or invalid.
- Validated the combined changes on multiple devices in a live Home Assistant installation.

## v0.3.2

- Enable the drying cancel button when the integration exposes `cancel_drying`.
- Show robot-reported remaining drying time as a small muted hh:mm subtitle.
- Preserve local drafts and wait for telemetry to confirm cancellation; missing timing data is shown as unavailable.

## v0.3.1

- Raise the default minimum dashboard width to 9 columns.
- Keep automatic height as the default and support manual height with scrollable content.
- Preserve the internal planner/session layout and keep the consumables overlay within the card.

## v0.3.0

- Remove the Not selected suffix from room summaries, retaining selection order badges.
- Rename Mop repetitions to Clean repetitions and make it available in every cleaning mode. Keep the integration key `mop_repetitions` unchanged.
- Show live cleaning and dock activity below the header, including roller washing, drying and dust collection.
- Preserve single-room session badges through brief idle/docked transitions.
- Add a consumables overlay with remaining-life bars and a subtle low-life indicator.
- Allow starting during roller drying and correct doubled planner padding in Home Assistant.
- Update documentation screenshots and link to the interactive preview.

## v0.2.3

- Update the title preview on every keystroke, preserving the editing cursor.
- Rename Cleaning strategy to Vacuum Power without changing entity or service payload keys.
- Show room settings according to the live or draft cleaning mode; add `always_show_all_settings` (default false). Hidden values remain in the local draft.
- Use live cleaning/paused states for the session header and orange Pause / green Resume controls; keep Home red.
- Remove verbose session explanations and move the refresh caption above the map.
- Preserve room chips, batch Save/Start, battery status, map rotation and mounted camera updates.

Repository maintenance: the published v0.2.3 bundle was already current, but
several source, test, metadata and workflow files had not been synchronized to
GitHub. Those files were restored from the matching v0.2.3 project source; this
does not introduce a new card version.

Validation: 30 core/batch tests and three isolated Edge browser suites passed with simulated HA entities. Real robot testing remains necessary for integration Pause/Resume support.

## v0.2.2

- Add independent per-room cleaning mode, strategy, water level and mop repetitions using live select options.
- Keep edits in a local draft and submit all changed settings through one save action, or together with selected room IDs through one start action.
- Replace the UI's legacy select/switch/button sequence with the integration batch actions; missing actions never trigger a fallback.
- Preserve selected rooms after saving, retain drafts on service/confirmation errors, and follow renamed rooms by native room ID.
- Show unsupported settings disabled or hidden. Retain battery, camera and active-session controls.
- Translate the README, testing checklist and integration contract into English.

Validation: 28 core tests and two isolated Edge browser suites with simulated HA entities. Real integration and robot verification remains a user test. The transmitted room list does not guarantee robot execution order.


## v0.2.1

- Add a colored battery icon and percentage in the upper-right card header in both planning and session views. Detect the battery and charging sensors through the selected Dyson device's registry identities, including renamed entity IDs.
- Show a lightning bolt only when the charging sensor reports `on`. Display an unavailable battery as a neutral dash; do not infer charging from docking or battery percentage.
- Scale the complete rotated camera image to the card's full inner width, with proportional height. Remove the fixed image frame and side gutters without cropping or distorting the image.
- Preserve the existing auto-detection, legacy start and Stop/Home behavior.

Validation: 20 unit tests and an isolated Edge browser test, including all four rotations at 900/390/320-pixel viewport widths, battery updates, charging states and unavailable values. The v0.2.1 changes still need testing in a real Home Assistant dashboard.

## v0.2.0

- Replace room selection with a status view while the vacuum reports cleaning, paused, returning, an error or an unavailable state.
- Show requested rooms for sessions started from this card. Do not infer an external session's room list from room switches.
- Add an optional floor-map camera, automatic device-based discovery, a camera selector and 0°/90°/180°/270° rotation in the visual editor.
- Fit the complete camera image into a fixed 4:3 frame within the card. Pause image requests when hidden; stop them when disabled or removed.
- Add feature-aware Stop and Home actions. Home delegates to the integration without clearing room switches or claiming to cancel the queue. Pause/resume remains pending integration support.
- Preserve the legacy start button and local-selection enablement. Unrelated unavailable room switches still do not block a start.

Validation: 17 unit tests and an isolated Edge browser test with simulated Home Assistant entities. Physical robot behavior and a real dashboard installation of these new functions remain to be verified.
