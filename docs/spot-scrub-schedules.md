# Spot+Scrub robot schedules

The current card requires [UNsync3D Dyson Spot+Scrub v2.3.0 or newer](https://github.com/UNsync3D/ha-dyson-spot-scrub), including map-scoped schedule synchronization. The original schedule interface was introduced in integration v2.2.0 on 24 November 2026. Schedule writes are supported for Spot+Scrub AI / RB05; R1/R2 currently expose a read-only list. The card detects entities, services and model capabilities at runtime instead of relying on the version label alone.

## Regional week start

The shared schedule overview, weekday descriptions and all schedule creation/edit dialogs follow `hass.locale.first_weekday`. This applies to native Spot+Scrub and hass-dyson plans and Home Assistant room/zone automations. An explicit weekday preference takes precedence. With `language`, the week starts according to `hass.locale.language` (for example, Sunday for `en-US` and Monday for `en-GB` or `de-DE`), independently of the card's translation override. Missing or invalid preferences retain Monday. Changes to the HA preference update open views and dialogs while preserving selected days and local edits.

Modern and legacy browser week-info APIs are supported, with a CLDR region fallback where week data is unavailable. These are display preferences: native weekday IDs, stored automation conditions, automatic names and cleaning execution retain their existing formats. Initial focus in a native schedule form follows the first displayed weekday. No extra card option is required. See the [HA frontend preference](https://github.com/home-assistant/frontend/blob/dev/src/common/datetime/first_weekday.ts) and [CLDR week data](https://github.com/unicode-org/cldr/blob/main/common/supplemental/supplementalData.xml).

## Interface and capability detection

- Sensor: enabled `sensor.*` on the configured vacuum's device and `dyson_spot_scrub` platform, unique ID `<serial>_schedules`.
- Attributes: `schedules`, `known`, `on`, `in_sync`, `unknown` and `can_change`.
- Each schedule provides `schedule_id`, `enabled`, `days`, `time`, `repeat`, `map_id`, ordered `room_ids`, corresponding `rooms`, and optional `room_settings` keyed by selected room ID. Saved settings use the labels accepted by `set_schedule`; unknown values are omitted by the integration.
- The integration filters schedule room rows by selection flag `[8]` and orders them by `[10]`. The card displays these selected room names, not every room's stored preferences.
- `can_change: true` is required for native writes. Integration v2.3.0 enables writes for RB05; other models can expose a read-only list. Missing/disabled/ambiguous sensors do not expose native schedule controls. HA room schedules use separate capability detection below.
- `set_schedule` and `delete_schedule` are the only schedule actions used. Each call explicitly targets one vacuum with `entity_id`; no entities or actions are borrowed from hass-dyson.

The sensor can retain known schedules while the robot is offline. Those rows remain readable but cannot authorize a write. An incomplete list (`in_sync: false`) displays the existing explanation to save or toggle schedules in MyDyson while HA is connected. No unknown schedule entries are invented.

## Saved-map schedule behavior

[Spot+Scrub integration v2.3.0](https://github.com/UNsync3D/ha-dyson-spot-scrub) retains orders for all maps while exposing the selected map through the Schedules sensor and calendar. `map_id`, `known`, `on`, `unknown` and `in_sync` are scoped to that map; `known_all_maps` counts retained orders across maps. Individual schedule switches retain their identities and on/off values but become unavailable on another map or while no saved map is reported. Actions also reject changes to another map's schedules. An old global checksum is discarded on upgrade without deleting orders; per-map counts/checksums and post-edit baselines are persisted independently.

The card filters rows, enabled badge and next-clean countdown by each schedule's persistent `map_id`, never by room name. A scoped sensor summary must match the vacuum's map before it is used. Confirmed empty B shows "No schedules for this map." without an instruction to synchronize A's schedules. Genuine same-map discrepancies still show the sync warning. With older unscoped metadata, known rows can be filtered but a global mismatch involving other maps cannot be attributed to the selected map.

An app-initiated map change closes an obsolete schedule editor and cancels its local confirmation feedback. Disappearance from the filtered list cannot confirm deletion. Card-originated map changes also lock schedule controls. Returning to A restores A's retained schedules. Other adapters keep their existing schedule behavior.

The temporary map-switch start interlock is a dismissible header notice in Schedules as well as Rooms/Zone. It does not replace actual drying/return activity or appear as a second start-block line in that row. Schedule create/save/delete results and request failures already use the header. Availability, synchronization and empty-list notes remain in the schedule list, while editor-specific explanations/errors stay in the dialog. Other shared readiness fallbacks retain their existing activity-row presentation.

Offline regressions cover A with five schedules / empty B, plans on both maps, equal counts with different checksums, missed changes, upgrade/restart, delayed and reordered replies, transient map ID `0`, schedule switch availability and backend action locks. `tests/map-schedules-browser.mjs` checks both themes at 375/900 px, list/count/countdown changes, empty-map text, real warnings and an in-flight deletion across a map change. On 26 November 2026, the maintainer confirmed successful live switching: schedules and availability follow the selected map cleanly in both the integration and Lovelace card. Further app edits, reconnect and actual scheduled execution remain separate checks.

## Creating a schedule from room planning

1. Select at least one room in the room planner and set the desired room options locally.
2. Click the calendar-plus button beside Save. **Dyson** is selected by default;
   administrators can choose **Home Assistant** to save an HA room automation
   instead (see [HA room schedules](#home-assistant-room-schedules)).
3. Review or adjust the numbered room selection and cleaning settings, choose weekdays and a local start time, and confirm.

Creating a **Dyson** plan sends a single `dyson_spot_scrub.set_schedule` call:

```yaml
entity_id: vacuum.your_dyson
days: [tue, thu]
time: '10:00'
room_ids: ['13', '11']
room_settings:
  '13':
    cleaning_mode: Mop
    water_level: High
```

`room_ids` contains the selected native IDs in the card's order. `room_settings` contains the local draft's validated labels and is omitted if empty. The integration stores settings in the schedule's own room plan. The card does not call Save or Start, modify live room preferences, or consume the local draft. Creation validates current map context, live room identities, exclusions, duplicate selection and offered setting values immediately before dispatch. No map switch or raw MQTT write is performed.

The new schedule defaults to enabled as defined by the integration. The frontend submits room order; actual robot execution order still needs live verification.

## Managing existing schedules

A compact text line immediately above the rows shows the time until the next enabled weekly schedule. It uses Home Assistant's configured time zone independently of the browser's zone and updates locally without commands or full list rerenders. The tooltip includes the planned date/time and zone. Incomplete lists or enabled one-time plans without an execution date qualify the result as the next known cleaning; with no calculable start, the line distinguishes no active schedules from unknown/unavailable data. Missing/invalid HA time zones never fall back to the browser zone. Local-time conversion accounts for the target date's offset, choosing the earlier occurrence of an overlapping clock time and moving a nonexistent clock time forward by the gap. This is a nominal frontend prediction; the robot's actual clock-change policy remains unverified.

The shared Schedules tab follows Rooms and Zone when both are available. Each entry is a rounded card with a prominent time, seven weekday badges and selected room chips using the room planner's color palette. Enabled days use the accent color; scheduled days in disabled entries remain marked in grey. A selection circle centered vertically on the left toggles the schedule, including the surrounding space across the card's height. It uses the room planner's checkmark appearance without order numbers; pending confirmation shows a spinner inside the circle. The rest of the card is one button, including its time, weekday badges, room chips and the three-dot icon at the far right, opening the existing Edit/Delete menu. Weekday badges are informational; editing remains in the dialog. The menu supports keyboard navigation and stays within card bounds outside the scrolling list. Narrow cards wrap the weekdays beneath the time. Classic keeps its four-entry scroll limit. Modern Wide with automatic height uses the available room-planner reference height; exceptionally long diagnostics share one section scroller with the list. Modern Mobile with automatic height displays every entry and lets the dashboard scroll. Assigned Modern heights use the available workspace or whole-content fallback. Updates and toggles preserve the actual scrollport position as content permits, while newer user movement takes priority. The contained time picker and deletion confirmation are retained. Both adapters share this overview, while hass-dyson keeps its explicit missing-room-selection notice. A raised green count badge on the Schedules tab shows enabled schedules, with a grey zero, without taking up layout width. Counts above 99 display as 99+ with the exact count in the tooltip and accessible name. Complete confirmed lists supply the count directly; Spot+Scrub can also supply its robot-reported summary count when the list is incomplete. If no reliable count is available, the badge is omitted rather than showing a false zero.

- Toggle: `set_schedule` with only `entity_id`, `schedule_id` and `enabled`.
- Edit days/time: `set_schedule` with only `entity_id`, `schedule_id`, `days` and `time`.
- Edit rooms: the same action additionally carries ordered `room_ids` and only explicitly changed `room_settings`.
- Delete: `delete_schedule` with only `entity_id` and `schedule_id`, after confirmation.

Editing days/time and toggling do not inherit the room planner's selection or draft. The backend preserves the existing schedule's map, selected rooms and own settings when those fields are omitted. The schedule editor reuses the room planner layout and cleaning controls with its own isolated draft. All available rooms are shown. Selection circles display the cleaning order: selecting appends a room, deselecting removes it, and deselecting/reselecting moves it to the end. Room settings open from the name/mode tile. The Modern theme uses the same power/water sliders and repetition buttons as room planning; Classic keeps its select controls. Settings appear beside the list on wide overlays and below the open room on narrow overlays. Separate move/remove buttons and the add-room dropdown are no longer needed. The Discard/Save footer matches the planner button heights. At least one room is required. Editing requires the schedule's map to match the active map. Existing schedule editing never imports the room planner's selection or setting draft. Creation starts from a snapshot of the planner selection/settings that can be changed independently in the dialog. Unselected room overrides are kept locally for reselection but omitted from the submitted payload.

Integration v2.3.0 exposes each schedule's own saved cleaning mode, vacuum power, water level and repetitions. The editor displays them in the room summary and preselects them in its controls. It snapshots this readback separately from explicit changes: simply opening or saving weekdays/time never resends the saved settings. Restoring a field to its saved value removes that override. General room preferences are never used as a substitute for schedule settings.

Older feature builds and partially decoded settings remain supported. Missing fields show "Keep stored setting" with an explanatory note; missing rooms show "Stored settings not reported". A reported label absent from the live select's options is displayed but never implicitly sent. Added rooms have no settings readback until Home Assistant reports their saved schedule plan. Only explicitly changed, currently valid labels are submitted.

Schedule feedback is shared by both adapters. Toggle requests show a local loading indicator at that switch until HA reports the requested state, then finish silently. Create/save/delete progress uses the header; after the authoritative schedule metadata matches the requested fields, a short success notice disappears automatically after three seconds. Service completion alone is not treated as readback confirmation. Missing confirmation after ten seconds produces a persistent warning without retrying the write; a later matching HA update clears that warning. Errors remain dismissible and failed dialogs also retain their error inside the modal. Feedback timers are cancelled on configuration changes or removal, and an expired success timer cannot erase a newer message.

The schedule editor and room summaries follow the selected cleaning mode: Vacuum hides water level, Mop hides vacuum power, and combined modes show both. Repetitions remain available in either mode. `always_show_all_settings: true` shows all supported settings, as in room planning. Hidden settings are retained; hidden local overrides are omitted from schedule writes and reappear if the user switches back before saving. If the mode is unreported, all supported fields remain available.

Native mutations share the adapter's room-action lock. State changes wait for HA; errors, including backend time conflicts, are shown without automatic retries. Editor previews send no schedule actions. Time is interpreted in HA's time zone; execution across daylight-saving changes remains unverified.

While a schedule editor is open, background HA updates retain its scroll
position and focused control. The loaded zone map stays mounted during form
updates, so image loading cannot briefly collapse the dialog and move Save out
from under the pointer. This applies to native and HA room schedules, HA zone
schedules and saved-zone editors. Closing and opening an editor starts the new
dialog at the top.

Maintainer live testing confirmed the scroll correction without unexpected
behavior. Deleting an automation directly in Home Assistant was also confirmed
to remove its entry from the card without an error or other notification.

## HA schedule save recovery and confirmation

New HA room and zone schedule drafts reserve a random automation ID when opened.
That identity stays with the open draft, including changes between Dyson and HA
storage for room schedules. Before creating an automation, the card reads that
ID: only an explicit HTTP 404 permits a new write. An identical stored managed
configuration is accepted without another POST; a different or customized
configuration produces a conflict instead of being overwritten.

If a creation POST fails after HA may have saved it, the card reads the same ID
again. Matching configuration continues through normal entity-state confirmation.
An unavailable read leaves the draft and its ID intact. A later manual Save uses
the same identity and first checks for the original save. Writes are never
retried automatically.

Rediscovering an identical automation preserves and confirms its existing enabled
or disabled state without toggling it. This applies both to immediate recovery
after a lost response and to a later manual retry. A genuinely new creation still
requires enabled entity readback.

Confirmation uses the affected ID's configuration and entity state. An unreadable
or customized unrelated automation can keep the list warning active, including
on another map or robot, without invalidating a successful change. A failed read
of the target still blocks confirmation, and deletion waits for the target
configuration and entity to disappear. Counts and next-clean predictions retain
their existing incomplete-list qualifications.

## HA schedule description notes and diagnostics

Recognized HA room and zone automations can contain personal notes before or
after their marked metadata block in `description`. Both v1 and v2 formats are
supported, including formatted JSON. Keep the marker and metadata intact and use
one marked block per automation. The card preserves surrounding text when
editing; toggling does not rewrite the description. Notes added or changed in HA
while the card editor is open trigger the existing stale-change protection.

Extra actions, conditions, triggers or unsupported metadata still place an
automation outside the simple editor's supported format. It remains in HA and
is not overwritten. The schedule warning lists affected automations by name,
with a link opening each one in the HA editor. Unsupported configurations and
failed configuration reads have distinct explanations; if no name is available,
the entity or stable automation ID identifies the entry. Other plans remain
independently manageable.

When a full active count cannot be established, the badge shows the number of
known active plans as a lower bound, such as **≥3**, with an amber background and
an explanatory tooltip/accessibility label. It uses only available, map-scoped
readback. Resolving the problematic entries restores the exact count. If no
source is available, no count is invented. The next-clean countdown retains its
existing incomplete-list qualification. Saved-zone scripts also retain
surrounding notes; see [saved zones](zone-cleaning.md#saved-zones).

## Automatic HA schedule names and zone labels

New HA room and zone schedules prefill **Name in Home Assistant**, for example
`clean-mo-1600-flur-küche` or `clean-mo-1600-zone-180x120cm`. The common `clean-`
prefix groups them in HA. Days use fixed `mo/di/mi/do/fr/sa/so` abbreviations in
weekday order, independently of the card language; time uses `HHmm`. Room names
follow the selected cleaning order. Spaces/punctuation become hyphens, Unicode
letters such as umlauts are retained, and names are limited to 100 characters.

Automatic names follow days, time and target changes in the editor. Typing in
the name field switches that field to manual mode. A restore icon with **Use
automatic name** returns it to the currently applicable generated name, including
any changes made since creation. Empty manual names still require correction or
reset before saving. Changing between Dyson and HA during creation retains the
local HA name choice; it never creates or renames an automation until Save.

HA zone schedules additionally have an independent **Zone name** for their chip.
It defaults to the metric rectangle's side lengths, rounded to whole centimetres,
such as **180 × 120 cm**. Moving the zone keeps those dimensions; resizing updates
them while this field is automatic. A custom label such as **Flur-Entrance**
remains unchanged when the rectangle changes. **Use zone dimensions** restores
the current size. An automatic HA name incorporates that label, for example
`clean-mo-1600-zone-flur-entrance`; a manual HA name stays fixed. Room schedules
retain their usual room-name chips. Saved-zone scripts keep their existing
single-name interface and are not given schedule names.

Naming modes and the independent zone label are stored in the version-2 managed
description metadata. Automation IDs and entity IDs are retained when names
change. External HA alias changes are recognized as manual names and preserve
the independent v2 zone label. Discovery performs no background rename or
migration. Version-1 entries remain readable with their existing alias and chip
text treated as manual; their first edit/save writes v2 naming metadata while
preserving both values. The restore controls also let existing entries opt in.
Readback confirmation checks the saved naming modes and zone label as well as
the execution plan. The scheduled actions and map/readiness checks are unchanged.

`tests/ha-schedule-names.test.mjs` covers formatting, Unicode/length limits,
dimensions, v1/v2 recognition, external aliases, strict metadata handling,
editor modes, room order, independent label confirmation and script isolation.
`tests/ha-schedule-names-browser.mjs` checks Modern/Classic at 320/900 px:
prefilled names, independent labels, manual overrides, current-value resets,
geometry, room order, external HA renames, stable IDs, v1 preservation/remount
and retained keyboard focus. These are simulated HA checks. Maintainer live
testing on **5 December 2026** additionally confirmed creation, renaming,
switching back and forth during the naming workflow, and starting, with no
incorrect behavior observed. See the [live validation record](../TESTING.md#automatic-ha-naming-validation---5-december-2026)
for the scope of that report.

## Home Assistant room schedules

For Spot+Scrub, the room schedule creation dialog offers **Dyson / Home Assistant**
above the existing controls. Dyson remains the default when native creation is
available. HA adds a prefilled, editable name (up to 100 characters), while preserving room
selection/order, cleaning settings, weekdays and time. Switching this choice
only changes the local creation draft. Existing plans retain their storage type
while editing. Other adapters keep their existing native schedule interface.

Creating, editing and deleting HA room schedules require administrator access to HA's automation configuration
API, `dyson_spot_scrub.start_rooms_with_settings`, stable room IDs and a known
active map. This capability is independent of native schedule write permission
and zone support; if only HA creation is available, HA is selected and Dyson is
disabled. The card validates current room identities and offered settings before
saving. Missing rooms, invalid settings or unavailable configuration access
cannot silently become another plan or fall back to a native write.

Each plan is a real HA automation, stored through
`GET`/`POST`/`DELETE config/automation/config/<id>`. IDs use
`dyson_planner_rooms_` plus a random 128-bit value; a versioned description records
the robot, map, ordered room IDs/names and cleaning settings. This is a separate
format from zone schedules. Only recognized configurations are managed by the
card. Adding custom actions or conditions in HA takes the automation outside
the card's supported format; it remains in HA and is not overwritten.
Discovery, stale-write checks, strict handling of manual customizations,
same-session locking and readback use the existing HA schedule infrastructure.
Name changes in the HA alias are reflected in the card, and editing retains the
automation's enabled state. Deletion waits for configuration and entity removal.

HA room plans appear in the shared active-map overview, enabled badge and
next-clean countdown. They use **HA** above the unchanged selection circle and
normal room-name chips, including colours from each room's saved mode. Toggle,
Edit and Delete behave like other schedules. Their name identifies the HA
automation; it does not replace the room chips. They do not appear in MyDyson.

Saving captures all relevant displayed settings for each selected room, including
values the user did not change. Later general room-preference changes therefore
do not alter the stored plan. A scheduled HA run calls
`dyson_spot_scrub.start_rooms_with_settings` once with explicit `entity_id`,
ordered `room_ids` and the complete relevant `room_settings` snapshot. The robot
may choose its actual execution order. This service writes the robot's general
room preferences before starting, unlike native schedules' independent settings;
the HA editor explains this difference. Saving/editing/deleting the automation
does not itself change room preferences or start cleaning.

HA executes the time trigger and weekday condition in its configured time zone.
The saved map and literal `ready_to_start: true` are checked both in the top-level
conditions and immediately before the action, including manual runs that skip
top-level conditions. A non-ready robot or wrong map skips the run, without map
switching, catch-up, queue or retry. HA must be running; the dashboard may be closed.

The current room service has no expected `map_id` input. It checks readiness,
fresh room IDs and that its map remains unchanged during its own request, but
cannot compare that map with the automation's saved map. Consequently a map
change between HA's last condition and the integration capturing its active map
cannot be made atomic by this card. An expected-map parameter and corresponding
backend check would be needed to close that boundary completely. The card uses
the existing API without sending unsupported fields. Relevant integration source:
[service schema](https://github.com/UNsync3D/ha-dyson-spot-scrub/blob/main/custom_components/dyson_spot_scrub/services.yaml),
[room start](https://github.com/UNsync3D/ha-dyson-spot-scrub/blob/main/custom_components/dyson_spot_scrub/dyson_mqtt.py).

`tests/ha-room-schedules.test.mjs` covers persistence, complete snapshots, strict
ownership, validation, permissions/context/concurrency, mixed map/robot discovery,
native defaults, stored-versus-live values, capability separation and confirmed
deletion. `tests/ha-room-schedules-browser.mjs` covers Modern/Classic at 320/900 px:
storage choice, fixed edit types, required name, settings/order, colour chips,
bidirectional toggles, alias changes, edit/delete, map filtering, remount,
external-map editor cancellation and rejected writes. It also dispatches the
persisted service action in the simulation. These checks do not execute HA's
time/Jinja engine. Actual timed HA room execution, preference effects, wrong-map/
non-ready skips and reload/restart persistence remain live acceptance checks.

## Home Assistant zone schedules

The Spot+Scrub zone settings provide **Save zone** above the YAML export; select
**Schedule** at the top of the shared creation dialog.
The existing schedule dialog keeps its weekdays, time picker, footer and
confirmation behavior. HA zone plans add a prefilled, editable HA name (up to 100 characters)
and a separate zone-name field for the chip,
and **Zone** replaces selectable rooms with the calibrated map, movable/resizable
rectangle and cleaning settings. The editor has no Start action or map selector.
Creating, saving or deleting a plan does not send robot commands.

The alternative **Saved zone** creates an on-demand HA script without days/time.
It belongs to the Zone tab's folder library, outside this schedule overview,
enabled count and countdown. Existing entries cannot change type during editing.
See [saved zones](zone-cleaning.md#saved-zones).

The Schedules overview combines native Dyson room plans, HA room plans and HA zone
plans for the **currently active map**, using stable map IDs. The source label
HA/Dyson is independently positioned above the existing centered selection
circle, preserving the click target and menu behavior. HA zone entries contain one
zone-name chip, independently of their automation alias. In cleaning-mode colour mode, its marker uses the schedule's saved
zone cleaning mode and the same trusted palette as Dyson room chips. Vacuum
then Mop displays the ordered vacuum/mop pair; missing or incomplete colour
metadata uses the same standard-colour fallback. Planner drafts and the current
robot activity do not change a saved plan's mode. Counts and next-clean predictions include both sources when their
metadata is complete. An HA plan hidden by another map remains enabled in HA;
visibility is not an activation condition.

### Persistence, execution and permissions

Plans are real HA automations, saved through the same configuration API used by
the HA automation editor (`GET`/`POST`/`DELETE config/automation/config/<id>`).
The automation integration and writable UI-managed automation configuration must
be available. HA enforces administrator access to this API. Administrators read
the complete configuration for discovery, editing, deletion and protected
configuration comparisons. Non-admin display and switching use the separate
[shared display contract](#shared-ha-schedules-for-non-admin-accounts) below; Dyson
capabilities remain independently determined by their integration. No separate
token or browser-local schedule database is used. Automation IDs use the
`dyson_planner_zone_` prefix plus a random 128-bit value; a versioned description
records robot, map and zone metadata. Only these recognized configurations are
managed by the card, and they remain visible in HA's regular automation editor.

The administrator overview reads authoritative automation configuration and actual entity
on/off state. Toggling uses `automation.turn_on`/`automation.turn_off`; turning
off also cancels a currently preparing automation run, without issuing a vacuum
Stop command. Editing retains the current enabled state. Discovery repeats on
entity updates, reconnection/remount and a 30-second read-only refresh. Failed or
uncertain writes are not retried automatically. Missing confirmation is reported
after ten seconds. A pre-write configuration read rejects stale or manually
customized configurations; unsupported managed automations produce a notice
rather than having their extra actions/conditions removed. Same-session writes
to one automation are mutually exclusive. The HA config API has no compare-and-
swap contract, so edits from separate clients cannot be made fully atomic.

### Shared HA schedules for non-admin accounts

Accounts without administrator rights can view published HA room/zone schedules
and control their automations with HA's usual permissions. Sessions can run in
separate browser profiles on the same device or on different devices connected
to the same HA instance.

This applies to both `dyson_spot_scrub` and the experimental `hass_dyson`
adapter within their existing room/zone capabilities. The automation remains
the execution source of truth. No integration changes, helpers, tokens or YAML
setup are required; native Dyson schedules, saved-zone scripts and manual
multi-zone cleaning keep their existing contracts.

An administrator must open the updated card and complete one successful config
read to backfill existing plans. No resave is necessary. A successful strict
room/zone parser read queues an explicitly allowlisted display object under
`dyson_cleaning_planner.schedule.v1.<automationId>`, using HA's stable
`attributes.id`, never an alias or mutable entity ID. The object contains its
schema version, kind, adapter, robot/map identity, weekdays/time, and either
ordered room IDs/names with each cleaning mode, or the resolved zone label and
clean type. hass-dyson also retains its device/map/dock identity descriptor for
the existing current-registry check. Automatic dimension labels, manual zone
names and legacy name fallbacks are resolved by the admin parser before sharing.
There are **no coordinates, raw configuration, notes, templates, actions or
full cleaning settings** in this record.

A separate append-only catalog at `dyson_cleaning_planner.schedule-index.v1`
contains only its schema version and managed automation IDs. An admin registers
the ID before writing a per-plan record; IDs remain in the catalog after the
details are cleared. This lets a later admin session discover cleanup work after
a failed clear or a closed browser. Non-admin sessions never read this catalog
or use it to create schedule rows.

**Both the per-plan details and the ID catalog are readable by authenticated HA
users who know their keys.** System Data has no per-entity read restriction.
The catalog exposes managed automation IDs, from which the per-plan keys can be
derived. It contains no names, coordinates or executable configuration. The card
only displays a per-plan record
after matching it to exactly one currently visible automation and the configured
adapter, robot, registry context and active map. It does not derive robot, map,
rooms or times from an automation's name. Missing/corrupt metadata, an unknown
map or ambiguous identity can omit a row. Stored records alone never create a
row. Name, availability and on/off state come from the live automation entity;
renaming that entity does not change the metadata key.

The protocol uses `frontend/set_system_data` for admin writes, keyed
`frontend/get_system_data` reads and `frontend/subscribe_system_data`
subscriptions, including their initial `{value}` event. This contract was
source-checked against [HA Core 2026.12.2](https://github.com/home-assistant/core/blob/2026.12.2/homeassistant/components/frontend/storage.py).
On older HA versions without subscriptions the card falls back to keyed reads
at refresh (including the existing 30-second refresh). If the shared API itself
is unavailable, shared HA rows are omitted with an explanatory note; native
plans and admin configuration management retain their separate paths. No
earliest supported HA version is claimed for System Data.

Records persist in HA after the admin dashboard closes. Other sessions receive
published changes without reloading and toggle status directly from HA states.
Unchanged reconciliation and enable/disable operations do not write metadata.
An unsupported configuration successfully read back under the requested ID
invalidates only that display record with `null`; it does not delete the HA
automation. A supported hass-dyson plan whose backend differs from the available
current registry context also withdraws the old record. A missing registry
context is inconclusive and preserves the record.

Successful local deletions stay pending across map changes on the same HA
connection. Cataloged IDs let a later admin session finish a failed clear after
the deleting session closes. Cleanup clears an orphan's details only after its
protected config GET explicitly returns 404 and repeated live-state checks show
that the ID is still absent. A pending deletion retry is blocked if cleanup
observes a live ID, including a restored ID, before dispatching its clear.
Its next supported config read can publish fresh details; a confirmed unsupported
config can invalidate them. A failed config GET for a live ID never authorizes
clearing its record.
Timeouts, permission/read failures, malformed responses, incomplete lists and
map changes are not deletion evidence by themselves.

Shared-storage publication runs in the background, independently of admin
config/live-state confirmation and its deadline. A pending storage request does
not keep a confirmed admin edit open. Storage errors have their own status; a
later successful admin reconciliation can repair the record without recreating
or blindly repeating the automation operation. An unreadable admin row is not
editable until a valid config read succeeds, while another non-admin session may
retain its last published details.

Cards sharing one connection coordinate per-ID read generations and storage
writes, so a confirmed local mutation retires older pending publications. Before
changing a per-plan record, the publisher rereads the protected raw config after
its storage/catalog reads and requires it to match the validated snapshot. For
orphan cleanup, that final protected check must return 404 with live absence
still confirmed. These checks reduce delayed-snapshot rollbacks, but HA provides
no compare-and-swap contract for either configuration or System Data. Changes
from independent clients cannot be made fully atomic. An already-dispatched
`null` write can arrive after another connection restores the same automation or
script ID and publishes fresh details. The shared row and controls can disappear
until an admin republishes; the actual HA automation or script remains intact.
This applies to schedules and saved zones. The catalog's
read/merge/write sequence can also lose simultaneous additions from separate
connections, so cross-session catalog completeness is not guaranteed.

Existing records are cataloged when an admin next encounters their live plans.
A fresh session cannot automatically discover an already-deleted record whose
ID was never cataloged, including records deleted before catalog support was
introduced. Such an undiscovered record still cannot produce a row without a
matching live automation.

Changes made in HA's editor can remain stale until a successful admin read.
Non-admin users cannot compare the current executable configuration with the
published snapshot. Their toggle trusts the last admin-validated record and the
current live identity, not a fresh protected config read. This is a deliberate
limit of the frontend-only design, not an atomic synchronization guarantee.
The administrator's normal 30-second config reconciliation runs while its card
is open. Non-admin sessions can continue using published schedule data after
the admin card closes, and the automations continue to run independently.

Viewing, control and editing are independent. Non-admin HA rows keep readable
chips/time/day content without a three-dot menu. A toggle rechecks connection,
preview state, pending work, access/context, plan kind, map and a unique live
ID, then targets only that entity with `automation.turn_on` or
`automation.turn_off` (including `stop_actions: true`). HA enforces entity
control permissions. No trigger or cleaning service is called. A service reply
alone is not success: the same automation must report the requested state in
the same context. Rejection, timeout and disconnect do not retry the command.
Subscription cleanup and context guards prevent old data/late callbacks from
being adopted across account, rights, robot, adapter, map or connection changes;
admin raw configs are discarded on rights loss.

The service call carries the mutable `entity_id`, not the stable automation ID.
If an admin renames that automation and reuses its former entity ID before HA
resolves the request, the call can reach the replacement if the account can
control it; `stop_actions: true` may stop its running actions. This boundary also
applies to admin toggles. Later confirmation can withhold success but cannot undo
the call. The card cannot make this check and dispatch atomic, and does not retry.

#### Admin and non-admin account live acceptance

The automated tests use simulated HA sessions. Maintainer live feedback confirms
the initial non-admin setup notice and publication into an already-open schedule
list after opening the card as admin. Enable/disable control, closed-admin
reload and actual scheduled robot execution remain separate live acceptance
work. Device-specific checks, for example on a Shelly Wall Display, also remain
separate.

Use two signed-in sessions on the same HA instance: one with an administrator
account and one with an account without admin rights. Separate browser profiles
on one device or sessions on different devices both support this workflow.

1. Open the card with the non-admin account. If plan details have not yet been
   published, verify the setup notice. Then open the updated card as admin on
   the same robot/map and wait for discovery. Compare an existing room/zone
   plan's time, weekdays, chips, colours, active count and countdown in both
   sessions. Confirm that the non-admin account has no HA edit/delete menu.
2. Create and edit one room plan and one zone plan as admin, trying an automatic
   dimension label and a manual zone name. Verify the already-open non-admin
   session updates without a reload. Close the admin card, reload the non-admin
   session and verify the plans still appear.
3. Switch one plan off and on from the non-admin session. Verify its live
   automation state, count and countdown in HA; no immediate cleaning should
   start. Repeat with a read-only account and verify rejection without a
   success notice.
4. Repeat on a second map/robot, reconnect the non-admin session, and verify that
   no foreign plans appear. With the admin card closed, change a plan in HA's
   editor; expect possibly stale details until reopening the admin card.
   A confirmed unsupported change should remove that shared entry; a temporary
   config-read outage should preserve its last published data.
5. Delete the test plans as admin and verify they disappear from the non-admin
   session and HA. Leave other plans and native schedules intact.

**Optional device check:** repeat this account-based sequence in the HA frontend
used by a Shelly Wall Display or another kiosk device to check that environment.
The same account workflow applies to any supported frontend.

HA executes the time trigger in its configured time zone with the saved weekday
condition, even while the dashboard is closed. It checks the vacuum's active
`map_id` and literal `ready_to_start: true`, then calls
`dyson_spot_scrub.clean_zone` once with that explicit map and rectangle. The
integration revalidates readiness and map identity. A wrong map or non-ready
robot skips that occurrence; there is no map switch, catch-up, queue or retry.
The card does not install a separate per-robot scheduler. Runtime arbitration
with other HA/native jobs remains the integration's responsibility.

Zones are stored in robot metres and reprojected onto the currently verified
camera image, accounting for changed image bounds and display rotation. No
camera token, PNG or pixel coordinates are persisted. An out-of-image zone is
rejected rather than silently moved. Remapping requires reviewing/recreating
the plan even if a map ID is reused. An external map change closes the editor
without saving and immediately filters the list to the new map. A physically
correct robot location is still required; map selection is not localization.

### Validation

`tests/ha-zone-schedules.test.mjs` covers persistent payloads, strict ownership,
invalid inputs, stale/concurrent changes, permission/context checks, map/robot
scope, metric reprojection and authoritative confirmation. The browser suite
`node tests/ha-zone-schedules-browser.mjs` exercises Modern/Classic at 375/900 px:
creation, editing, geometry/settings changes, required fields, source/circle
placement, name chips and saved-mode colours (including two phase dots and
palette updates), toggle/delete, remount discovery, config failures,
external map changes and lost admin permissions. The preview simulates the HA
configuration API; these checks never access a real HA instance.

Maintainer live acceptance on **5 December 2026** confirmed:

- Creating a zone schedule in the card creates the corresponding HA automation.
- The new zone schedule appears in the shared Schedules overview.
- The robot cleans the zone at the configured time.
- Enabled-state changes synchronize in both directions: HA automation to card,
  and card to HA automation.
- Editing a schedule with a changed zone works.
- Deleting the schedule in the card also deletes its HA automation.
- Switching maps shows only schedules and saved-zone scripts belonging to the
  active map.

These are maintainer-reported live results, separate from the simulated tests.
The schedule workflow was reconfirmed after adding saved-zone scripts. Map
filtering in the UI is confirmed independently of the runtime wrong-map guard.
Remaining live checks: skips for a different active map and a non-ready robot,
external map changes during editing, disabled-state persistence and discovery
after dashboard reload/HA restart, and execution around clock changes.

## Native schedule validation

`tests/spot-schedules.test.mjs` checks source-shaped metadata, selected IDs/order, exact action payloads, draft isolation, identity/map validation, read-only models, missing services and shared locking. `node tests/spot-schedules-browser.mjs` checks both themes at 375/900 px, all three planning tabs, selected-room display, creation, edit/toggle/delete, numbered selection/reselection, explicit setting overrides, saved-value display and preselection, readback after reopening, legacy/partial metadata and unknown-setting placeholders, map mismatch, empty-plan prevention, header dismissal, sync warnings, scroll limits, errors and offline/read-only states. These use simulated HA and send no real commands.

Maintainer live tests during development confirmed creation with selected rooms and cleaning settings, toggling, deletion, days/time editing and room/settings editing. The subsequent planner-style editor and responsive overview were also reviewed in live Home Assistant. These checks do not establish actual scheduled execution, robot room execution order or behavior across daylight-saving changes.

For a final live regression with integration v2.3.0 or newer: create a schedule for two selected rooms with different settings and check its selected rooms/settings and weekdays/time in MyDyson, then toggle, edit and delete it. Confirm general room preferences and the card's draft are unchanged. Change room order, deselect a room, select another and change one setting. Check that untouched settings and another schedule remain unchanged. Reopen the editor and compare saved values with MyDyson. Repeat after reload and with another app-created schedule present. Verify actual scheduled execution and room execution order separately.
