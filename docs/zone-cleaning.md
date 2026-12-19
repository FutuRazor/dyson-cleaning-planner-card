# Zone cleaning

Available through the Spot+Scrub adapter with
[UNsync3D Dyson Spot+Scrub v2.3.0 or newer](https://github.com/UNsync3D/ha-dyson-spot-scrub),
which provides `dyson_spot_scrub.clean_zone`, the vacuum's `map_id` and
`ready_to_start`, and the camera's `map_calibration` attributes.

The experimental [hass-dyson adapter](hass-dyson.md#rectangular-target-cleaning) also supplies this workflow against **v0.41.0-beta.5**, including YAML, saved zones and HA schedules. It uses `hass_dyson.start_target_clean` and the separate `image.*` floor plan, accepts both `map_calibration` and quarter-turn `map_transform`, and checks its own registry/map/dock contract. The two-panel coverage image remains a session view. Calibration availability and live validation limitations are documented in the adapter guide; the Spot+Scrub action examples below retain their original contract.

## Use

1. Choose the **Zone** tab below the header and status messages. The existing room draft is kept.
2. Wait for the verified camera snapshot. A blue zone appears automatically.
3. Drag the rectangle to move it. Drag its bottom-right handle to resize it.
   Mouse, touch and keyboard arrow controls are supported; Shift increases the
   keyboard step. Multi-zone controls appear when the integration supports them.
4. Open the mode/settings button to choose the cleaning mode, power, water level
   and repetitions. Only relevant controls appear for each mode. In a multi-zone
   draft, these settings apply to every rectangle.
5. Press **Start clean** to send the local zone settings without saving or changing
   room settings. The normal cleaning-session view follows.

**Rooms** returns to the room planner. Returning to **Zone** verifies a fresh
snapshot and preserves the selection only if its map and transform still match.
The folder icon at the bottom left opens saved zones while no multi-zone draft
is selected; **Try again** appears only
after a map-loading failure. The camera selected in the card editor is used even
if the session camera display is hidden. Its configured 0/90/180/270° rotation
also applies to zone selection. The camera must belong to the selected robot.

Changing the saved map in the card or MyDyson keeps **Zone** selected. The old
rectangles are discarded and the new floor plan loads automatically. Start stays
disabled until the image and calibration match the new active map and the robot
is ready. Session status temporarily overrides the selected tab, as for Schedules;
once ready, the card returns to Zone. Starting a zone clean from this card still
leaves the editor and opens the normal session view.

Normal, fullscreen and saved Zone starts share card-owned response tracking.
Replacing the editor while a command is in flight does not discard its result.
Only the current robot, adapter, map context and card attachment may accept it;
older responses cannot overwrite a newer request. An accepted start with no
reported cleaning expires after 30 seconds, retires only its own requested
dimensions and leaves a warning that is withdrawn on a later genuine session.
Timely confirmation retains the requested dimensions. After observed return
travel, explicit adapter completion retires the old Zone information before a
new independent clean; ambiguous brief idle transitions keep the existing grace.

### Multi-zone beta

The **+** button below the floor plan adds a rectangle and selects it. Only
the selected rectangle has a resize handle. Numbers show cleaning order.
Tap a rectangle or use the selector between the buttons to reach an overlapping
one. The trash button deletes the selected rectangle and renumbers the rest.
It is disabled when only one remains.

Start and YAML export use one action with shared cleaning settings in insertion
order. Repeated coordinates are preserved. The beta allows up to 12 entries
based on an RB05 test with three rectangles repeated four times. The device's
actual limit is unknown. Zone numbers identify selection and order, not separate
cleaning profiles. Saved-zone scripts and schedules remain single-zone. While
more than one rectangle is selected, the folder and **Save zone** actions are
disabled for all accounts. Remove extra rectangles to use those workflows.

| Adapter | When the controls appear | Action for two or more rectangles |
| --- | --- | --- |
| Spot+Scrub | The experimental `clean_zones` service is registered alongside `clean_zone` | `dyson_spot_scrub.clean_zones` with `rectangles` |
| hass-dyson | `start_target_clean` advertises a `rectangles` field | `hass_dyson.start_target_clean` with `rectangles` ([proposed contract](https://github.com/cmgrayb/hass-dyson/issues/557#issuecomment-7847779320)) |

If support disappears while planning, start and export stay disabled for the
multi-zone draft. Remove extra rectangles to return to the original single-zone
action. The planner never issues a sequence of individual starts.

For an offline Spot+Scrub demo, run `npm run preview` and open
[`/preview/index.html?multizone=1`](http://127.0.0.1:8766/preview/index.html?multizone=1).

### Fullscreen zone planning

In **Modern**, press the fullscreen icon near the upper right of the floor-plan
area to open an interactive workspace over the dashboard. In the regular Zone
planner, it moves to the upper left to keep the full resize target reachable,
and also avoids the size label when the opposite corner is free. The icon stays
in its chosen corner during dragging and can return right after release when
there is enough clearance. The fullscreen exit keeps its usual position.
This works from wide and narrow cards with either automatic or manually assigned
HA height. It fills the available browser/app area without enabling native
browser fullscreen. The dashboard underneath is temporarily blocked and cannot
scroll.

Only the floor plan, its zone selections, the bottom actions and an exit
button are shown. The image remains complete, centered and proportional, using
the configured map rotation. The action bar stays reachable and has a bounded
width on large screens. A 30 CSS px clearance above and below the map protects
the dimension badge and resize target; mobile safe areas are also respected.
Loading/error notices receive additional height only while present. No permanent
message strip is reserved.

The regular and fullscreen presentations share the same zone editor, verified
image, calibration and draft. Opening, closing, resizing or rotating the phone
does not convert the target into a new set of coordinates or require Apply.
Continue dragging/resizing in either presentation. Changing the configured map
rotation or the active map follows the existing context-change rules instead.

Settings and YAML export remain available over the fullscreen workspace. The
saved-zone library and Schedule/Saved zone editor retain their single-zone
workflow, as in the regular planner. Saving or cancelling a child
dialog returns to the still-open workspace. **Escape** closes the topmost dialog
first; with no child dialog open, Escape or the fullscreen-exit icon returns to
the original card. Its dimensions and dashboard scroll position are restored,
and the local zone remains available.

Start uses the existing adapter and readiness checks. When Live maps are supported
and enabled, a start submitted from fullscreen Zone keeps the overlay open while
waiting for both a successful service response and a reported cleaning/paused
state with matching known map context. The service response alone does not confirm
cleaning. On confirmation, the same overlay switches to the Live workspace
described below. A rejected request or a start with no observed cleaning within
30 seconds leaves Zone open with its draft and an explanation. If cleaning is
reported while map identity remains unknown, the deadline ends the automatic
handoff and shows ordinary Live without a false no-activity warning. Submitted
dimensions remain available while the map context recovers.

Closing fullscreen during that wait cancels the automatic transition; a later
status update cannot reopen it. Closing and reopening an empty Zone workspace
while the service is still responding also preserves command follow-up on the
regular card, without giving the new overlay the old transition permission. The
robot's accepted command is not cancelled by closing fullscreen.

Saving or cancelling a schedule or saved-zone script does not arm a cleaning
transition. Outside a pending local Zone start, an externally started clean while
fullscreen Zone is open follows the normal card transition: Zone fullscreen
closes and the regular cleaning view appears. Neither adapter supplies a job ID
that links activity to this request. A successful response and matching robot/map
activity provide best-effort correlation; a concurrent external clean in that
same context cannot be distinguished reliably. Status may arrive before the
service response, which remains supported. With Live maps disabled or unsupported,
the regular session path remains in use.

Fullscreen adds no configuration option, pinch zoom, image panning or rotation
control. Very long/narrow maps may still appear narrow because the complete image
must fit. Classic and embedded zone editors retain their existing presentation.

### Fullscreen live cleaning

In the **Modern cleaning view**, press the fullscreen icon in the live map area
to follow a clean in the same fullscreen container used by Zone. It is available
for any clean that the regular card can display, including external, scheduled,
room and zone starts, provided a supported live map is enabled. Classic, disabled
camera display and adapters without a session map do not offer this action.

The workspace contains the proportional, centered, complete live map, a compact
bottom action bar and the fullscreen-exit button. Existing current status,
room/zone chips and countdown/progress are reused when available. They do not
imply knowledge of an external clean's requested rooms or add new metrics,
sensors or data sources. Pause/Resume, Home and supported room-skip controls keep
their existing availability, translations, validation and service behavior.

The live map keeps the regular session's own entity and rotation. These may
differ from the calibrated Zone map, particularly with hass-dyson's separate floor
plan and coverage image. Moving between normal and fullscreen retains the same
map component, last received image, polling owner and in-flight request. It does
not create another refresh timer or change the existing refresh interval. The
Zone-to-Live transition starts with the correct Live component and a loading
indicator until its image arrives; it does not display the old Zone image as a
Live image. A fresh request cannot prove which job an upstream image depicts if
the integration supplies no corresponding freshness information.

Fullscreen follows the **existing normal-card cleaning display logic**. It stays
open while that logic displays the cleaning view and closes when that logic
returns to planning. This step adds no new inference about intermediate station
visits, completed jobs or cancelled jobs. Paused, returning, fault, disconnection
and dock behavior depend on the adapter's existing state interpretation. The
maintainer's normal-view observations are the starting point; station sequences
and actual completion must still be verified live with each integration. The
fullscreen state itself does not prove that the robot has completed a job.

Exit or **Escape** returns to the normal cleaning view without a service call or
an automatic reopening later in the same clean. Dashboard scrolling, position,
focus and the card's normal automatic/manual sizing are restored. Reopen manually
at any time while the supported cleaning map is displayed. A normal-card start,
external start or dashboard reload never opens fullscreen automatically. Only an
explicit, still-pending fullscreen Zone start can switch an already open overlay
to Live. Failure, timeout, manual closure, robot/configuration changes and removal
of the card invalidate that permission.

### Create a Home Assistant zone schedule

Administrators can use **Save zone**, above **YAML for automation** in
the zone settings, then choose **Schedule** at the top. A verified map and valid zone are required. The shared
schedule dialog prefills an editable HA automation name and a separate zone name
for the chip, adds weekdays and start time, and displays the
zone's map with an editable rectangle and cleaning settings. Drag or resize the
rectangle, or use its keyboard arrow controls. Changes are local until Save;
Discard preserves the stored plan and the zone planner's original draft.

The chip initially shows dimensions such as **180 × 120 cm** and can instead be
named **Flur-Entrance**. Automatic text follows the current plan; manually edited
text stays fixed. Each manual field offers a restore icon for **Use automatic
name** or **Use zone dimensions**. Existing aliases/chip text are preserved.
See [automatic HA names](spot-scrub-schedules.md#automatic-ha-schedule-names-and-zone-labels).

The schedule belongs permanently to its original map. The editor offers no map
selection; an external map change closes it without saving. Create a new plan
on another map instead. The shared Schedules tab shows only the active map's
entries, with an HA/Dyson source label above each unchanged selection circle.
See [HA zone schedules](spot-scrub-schedules.md#home-assistant-zone-schedules).

### Saved zones

Administrators can choose **Save zone → Saved zone** in the zone settings to save a named rectangle
and cleaning settings without weekdays or a start time. The shared editor shows
the calibrated map and allows moving/resizing the rectangle. A name is required.
Saving sends no cleaning command. Existing entries retain their type while editing.

The icon-only **folder button at the bottom left** opens the saved zones for the
configured robot's active map. Administrators can select a name to load its rectangle and settings
into the main planner, then adjust them or use **Start clean**. Loading and local
changes do not overwrite the stored script. Each row also has a **play button**
for starting the stored zone directly; administrators also have a three-dot **Edit/Delete** menu.
Deletion asks for confirmation and removes the HA script and its entity.
Saved zones are separate from Schedules and never enter its enabled count or
next-clean countdown.

Accounts without admin rights can view published saved-zone templates and use
Play for the current guarded script format. Their rows keep readable names and
cleaning-mode chips, without a load-into-editor action or edit/delete menu. Creating, editing and
deleting templates, and loading their geometry into the planner, remain admin
functions. See [saved-zone templates for non-admin accounts](#saved-zone-templates-for-non-admin-accounts)
for the initial admin reconciliation and live checks.

Admin loading checks the saved cleaning settings against the currently offered options.
An unavailable relevant value rejects the load with an explanation and leaves
the existing draft intact. After a successful load, later capability changes
retain the intended values and block Start until valid options are restored or
explicitly selected. This also applies while the map image is loading and when
switching between planning tabs. Loading never rewrites the saved script.
If an external clean starts while the library is open, it closes automatically;
session controls remain usable and pending loads are cancelled.

Saved zones are real HA scripts, persisted through
`GET`/`POST`/`DELETE config/script/config/<key>`. The script integration and writable
UI-managed script configuration must be available. Complete configuration reads
and create/edit/delete operations require administrator access. Script keys use `dyson_planner_zone_` plus a
random 128-bit value; a versioned description records robot, map, metric rectangle
and cleaning settings. This namespace is independent of automation IDs. Discovery
uses the script entity registry's stable `unique_id`, including after entity
renames, and the live script entity supplies the displayed name. It runs on entity
updates, remount/reconnect and a 30-second read-only refresh. No camera image,
access token or browser-local saved-zone database is stored.

Personal notes may appear before or after the single marked metadata block in a
saved zone's `description`. The marker and metadata must remain intact; formatted
JSON is supported. Adding such notes keeps the template available in the card.
Editing preserves the notes verbatim; loading or starting a saved zone does not
rewrite its description. Description changes made outside an open editor still
trigger the existing stale-change protection.

Unsupported sequence actions/conditions or damaged metadata still make that
template unreadable while other recognized templates remain visible. Normal
entity updates and periodic reads restore a corrected template and clear the
warning automatically; reloading the page is unnecessary.

A new template keeps the ID reserved when its editor opens. Creation first checks
that script key, and a failed POST checks it again: an identical supported script
confirms the saved draft without another POST. If readback also fails, a manual
retry uses the same ID. Only an explicit 404 permits creation; other read failures
and conflicting configurations stop the request. Rediscovery does not start the
script or overwrite changed settings, notes or sequence actions.

The direct play button calls `script.turn_on` on the saved script. For v2 scripts,
the call includes the identity-only `dyson_planner_target` variable, which the
script compares with its own literal identity before proceeding. Administrator
Play calls for legacy v1 scripts omit that variable. Calls from other HA automations,
dashboard buttons or hardware buttons that omit the variable keep their existing
behavior. The sequence checks the robot's saved map and literal
`ready_to_start: true` before calling
`dyson_spot_scrub.clean_zone` once. These checks also apply when the script is
called from other automations, dashboard buttons or hardware buttons. The card
additionally checks current readiness and that the script is available and idle.
Scripts run independently of the dashboard. Successful script transport does not
confirm robot execution; normal robot telemetry remains authoritative. There is
no automatic map switch, queue or retry, and the robot must be physically located
on the correct floor.

Admin editing, deletion and direct starts first read and validate the stored configuration.
Concurrent external edits or unsupported extra actions/conditions are rejected
instead of being overwritten. Same-session writes are mutually exclusive;
separate-client changes cannot be fully atomic because HA offers no compare-and-
swap contract. Uncertain writes are not retried automatically. Saving waits for
configuration/entity readback for the affected script ID; deleting waits for both
removals. An unreadable unrelated template retains the list warning without
blocking confirmation of a correctly read target. A failed target read still
prevents confirmation. A missing confirmation is reported after ten seconds.
An external map change closes the editor without saving. Stored coordinates are
reprojected onto verified images; an out-of-image zone is rejected, and remapping
requires reviewing/recreating it.

### Saved-zone templates for non-admin accounts

After one successful admin reconciliation, non-admin accounts can view recognized
templates and run those using the guarded script format described below.
Use separate browser profiles on one device or sessions on different devices
connected to the same HA instance. Published details persist after the admin
card closes, and another open session receives later published changes without
reloading. Missing, damaged or ambiguous details omit the entry; the script
name alone never establishes its robot or map.

After installing the updated bundle, reload **all admin and non-admin card
sessions**, including other devices and browser profiles. An already-loaded
older frontend sends no target expectation; the script intentionally permits
target-less calls for compatibility with ordinary HA and hardware-button calls.

New and explicitly edited/saved templates use saved-zone script format **v2**.
Legacy **v1** scripts remain readable, editable and startable by administrators;
non-admins can see them with Play disabled. An administrator must save older
templates once in this card to enable their play buttons for non-admin accounts.
Open **Edit**, then save; no geometry change is needed.
Reading or opening the library never rewrites or
automatically migrates a script.

Saving or creating a v2 script changes its persistent HA configuration. Before
upgrading existing templates, keep a backup of their v1 script configurations
if you need the option to return to an older card. Older bundles that support
only v1 cannot list, edit, delete or start v2 templates through their saved-zone
library. The scripts remain in HA and can still run through permitted direct
calls without a target variable when readiness checks pass. Reinstalling the
updated card restores library management. Staying on the older card requires
separately restoring compatible v1 scripts; rolling back the bundle alone does
not convert them.

HA Core 2026.12.2 restricts both the REST script configuration
[GET endpoint](https://github.com/home-assistant/core/blob/2026.12.2/homeassistant/components/config/view.py)
and the WebSocket [script/config command](https://github.com/home-assistant/core/blob/2026.12.2/homeassistant/components/script/__init__.py)
to administrators. Non-admin discovery therefore reads a separate allowlisted
System Data record at `dyson_cleaning_planner.saved-zone.v1.<id>`. The record now
uses schema **version 2**, including `startVersion: 0` for legacy scripts or
`startVersion: 1` for guarded scripts. The updated card rejects cached version-1
records until an admin read republishes them. The key stays unchanged. The record
also contains its stable script ID, adapter, robot/map identity, clean type,
derived width/height in centimetres and any required hass-dyson backend identity.
The live entity provides its name and availability. **No rectangle coordinates,
position, executable actions, raw configuration, notes or full cleaning settings
are published.** The derived dimensions retain the existing session label;
they do not authorize a new cleaning action.

The separate `dyson_cleaning_planner.saved-zone-index.v1` catalog contains only
its schema version and managed script IDs. **Authenticated HA users who know
these keys can read both the catalog and template records; catalog IDs reveal
the per-template keys.** Non-admin sessions never read the catalog, call the
protected configuration API or write System Data. Only a uniquely matched live
script can produce a row. The catalog supports later admin cleanup, not display
discovery. Its namespace and cleanup endpoint are separate from HA schedules.

Play refreshes the entity registry and rechecks the live script ID/entity,
adapter, robot, active map, backend identity, idle script state and current
readiness. Revoking or replacing the shared record cancels a pending preflight,
even if equivalent metadata returns before the registry request completes.
The only execution action is `script.turn_on`, with `entity_id` and
`variables: {dyson_planner_target: ...}`. The target contains only
`{version: 1, id, adapter, vacuum, mapId, backend?}`; any backend includes
`integration`, `deviceId`, `mapEntity` and `dockEntity`. A generated v2 script
compares this with its own literal target at runtime and stops before the robot
action on a mismatch.
It also performs the existing map/readiness checks and owns the cleaning
coordinates and parameters. The caller sends no geometry or full settings.
HA read-only accounts can view templates but cannot start them; normal HA
execution permissions still apply.
A rejected request is not retried automatically. Script state or service
acceptance alone does not confirm cleaning: after acceptance, the existing
positive robot-telemetry confirmation and 30-second start deadline still apply.

Play still addresses HA by the mutable `entity_id`. If an admin renames the
checked script and assigns its former entity ID to another script before HA
resolves the call, that replacement receives the request if the account can run
it. Another generated v2 script rejects the mismatched target; an unguarded
script may ignore it and execute its own actions. This can happen without
changing the checked script's contents and also affects administrator Play.
Readiness checks and telemetry for the selected robot cannot prevent or undo the
replacement's actions. The card cannot make identity validation and dispatch
atomic.

Admin mutations retain their complete configuration comparisons. Sharing runs
in the background and storage failures do not undo a saved script. Confirmed
unsupported configurations or a known backend mismatch can withdraw published
details; temporary read/registry gaps preserve them. Cataloged orphan cleanup
requires an explicit protected script-config 404 and repeated live absence.
Changes in HA's own editor can remain stale until another successful admin read,
including displayed cleaning modes and dimensions. The runtime target guard
protects identity changes in cooperating generated v2 scripts; it does not bind
geometry/settings or guarantee safety after arbitrary HA-editor changes that
remove/change the guard or replace the script with v1 under the same ID. The
shared store's
[independent-client atomicity and uncataloged-record limits](spot-scrub-schedules.md#shared-ha-schedules-for-non-admin-accounts)
also apply to this separate script namespace.

#### Saved-zone template live acceptance

The new account workflow has simulated unit/browser coverage; it has not yet
received separate live-device acceptance. Existing historical saved-zone live
reports below do not establish non-admin behavior.

1. Install the updated bundle and reload every admin and non-admin card session.
   Open the saved-zone folder with a non-admin account. If details have not been
   published, verify the setup notice. Open the card as admin on the same
   robot/map and wait for the templates to appear in the already-open list.
   Confirm readable chips and no load/edit/delete actions for the non-admin.
2. For a legacy template, verify that non-admin Play is disabled. Edit and save
   it once as admin in the card, then verify Play becomes available without a
   script rewrite from merely reading the list.
3. Change a template's name or cleaning mode as admin and verify the other
   session updates. Close the admin card, reload the non-admin session and
   verify that the template remains available.
4. With the robot ready on the saved floor, start one small reachable template
   through Play. Verify one script call and actual robot cleaning, rather than
   relying only on the script's temporary on/off state or a service reply.
5. Simulate a stale caller target: invoke a generated v2 test script with a
   deliberately mismatched `dyson_planner_target`. Verify that its trace stops
   before the robot action. Do not remove the guard to perform this check.
6. Repeat with a read-only account, a different active map and a reconnect.
   Verify understandable rejection or a hidden/disabled entry, no foreign
   robot/map target and no automatic retry.
7. Delete the test template as admin and verify it disappears for the non-admin.
   Schedule counts and countdowns must remain unchanged.

`tests/saved-zones.test.mjs` covers script contracts, strict ownership, stable
identity, readiness, permissions, stale/context/concurrent changes, map filtering,
schedule isolation and authoritative deletion. `tests/saved-zones-browser.mjs`
exercises Modern/Classic at 320/900 px, creation, load versus direct start,
editing/deletion, fixed edit types, local draft isolation and map filtering, with
additional remount, external-map and rejected-deletion checks. These are simulated
HA checks.

`tests/saved-zone-reliability.test.mjs` and
`tests/saved-zone-reliability-browser.mjs` cover lost creation responses, readback
outages, manual retries without duplicates, conflicting scripts and confirmation
alongside unrelated unsupported templates. The browser checks pass in Edge with
Modern/Classic at 320/900 px. The maintainer subsequently reported a successful
follow-up live test of the exercised workflows. Exact lost-response/readback-
outage recovery remains covered by simulated HA failures; see the
[reliability validation](../TESTING.md#saved-zone-reliability-validation---5-december-2026).

Maintainer live testing on **5 December 2026** confirmed script creation,
direct starts through the saved zone's Play button,
bidirectional name synchronization between the card and HA, editing, deletion
including the HA script, and map switching that shows only the active map's
schedules and scripts. External script callers,
wrong-map/non-ready execution guards, entity-ID renames and reload/restart
persistence still need separate live checks. See the [live acceptance
record](../TESTING.md#saved-zone-live-acceptance---5-december-2026).

In follow-up live testing, the maintainer reported no unexpected behavior across
the saved-zone template combinations exercised and explicitly confirmed starting
a template with an extended description directly from the card. See the
[description-note validation](../TESTING.md#saved-zone-description-note-validation---5-december-2026).

### Export an automation action

At the bottom of the zone settings, **YAML for automation** opens a second view
inside the same overlay. It shows the dimensions or multi-zone target count and
the relevant shared cleaning settings,
followed by a selectable, read-only YAML action. **Copy YAML** copies that action
and briefly shows **Copied ✓**. On plain HTTP or denied Clipboard API access,
the card tries the browser's copy fallback; if copying fails, it selects the text
and explains how to copy manually. Back returns to settings with the draft intact;
Close, Escape or clicking outside closes the overlay.

Paste the action into an automation or script and configure its triggers and
conditions separately. The export uses the same coordinate conversion, map ID,
mode-specific defaults and repetition settings as **Start clean**, including the
inverse display rotation. No settings are saved and no robot action is called.
Both Dyson adapters supply this export through their own service contract;
multi-zone export requires the capability described above.

A verified image/selection and available relevant settings are required. The
robot's momentary `ready_to_start` value does not block preparing an export.
Loading, a different robot/camera/rotation/map, lost selection or an editor
preview cannot expose a stale export. Changing context clears the YAML and
pending copy feedback.

The copied action is a fixed snapshot for the selected map. It does not update
when the card's plan changes, does not automatically switch maps, and should be
exported again after remapping. The card and dashboard do not need to be open
when Home Assistant later executes the automation.

## Image and action contract

The card freezes the image and its calibration for the duration of selection.
It verifies the actual PNG signature, original image dimensions and SHA-256
against the camera attributes. Plain-HTTP HA installations use a local SHA-256
fallback when Web Crypto is unavailable. Camera tokens are used only in the
in-memory proxy request and are not saved in configuration or logged.

Image and calibration mismatches prevent selection/start. A change to the
robot's active map clears the selection. Missing services, an unavailable robot
or camera, unconfirmed start readiness, a foreign camera and editor previews
also block sending. No fallback to room commands is used.

The displayed rectangle is converted through the inverse image rotation and
the integration's scale, origin and padding into:

```yaml
action: dyson_spot_scrub.clean_zone
data:
  entity_id: vacuum.your_robot
  map_id: "<active map ID>"
  rectangle: [x_min, y_min, x_max, y_max]
  clean_type: vacuumAndMop
  cleaning_strategy: auto
  water_level: low
  mop_passes: 2
  dry_passes: 1
```

Coordinates are in robot metres, not pixels. This is a geometry transform, not
an obstacle or floor-boundary check. Select a known reachable area for the first
hardware test. The card sends the action once and does not retry on errors;
successful transport still requires robot telemetry to confirm the start.

## Validation

- `npm run check`: syntax, unit tests and regenerated distribution bundle.
- With Playwright installed: `node tests/zone-browser.mjs` uses an offline
  synthetic PNG and simulated HA actions. Covers all four rotations, mouse drag,
  touch move/resize, keyboard resize, narrow layout, room-draft retention,
  readiness, map changes, checksum mismatch and the service payload.
- `node tests/scroll-browser.mjs`: existing planner/session scroll regression.
- `node tests/zone-map-switching-browser.mjs`: card/app map changes in both
  themes at 375/900 px, retained tab/component, cleared old rectangle, new PNG
  dimensions, delayed calibration, bounded reads and temporary session states.

The offline preview's usual SVG map is not calibrated and cannot start a zone.
The browser test supplies its own calibrated PNG. These checks send no robot
commands. Maintainer hardware checks are recorded below; other models still
need separate confirmation.

Reloading preserves the selection only when the map ID and image transform are unchanged. Camera requests remove width/height parameters and verify the original PNG fingerprint and dimensions before enabling Start.

Supported settings depend on the model and available integration entities:

- Modes: Vacuum, Vacuum and Mop, Mop, Vacuum then Mop.
- Power: Auto, Boost, Quiet, Quick (hidden for Mop).
- Water: Very Low, Low, Medium, High (hidden for Vacuum).
- Repetitions: 1× or 2×, sent as `mop_passes`; `dry_passes` always stays at 1.
  For Vacuum then Mop the label is **Mop repetitions**: vacuuming runs once,
  followed by one or two mop passes. Other modes use **Clean repetitions**.

Spot+Scrub AI hardware tests on 11 November confirmed two vacuum passes using
`mop_passes: 2`, and one vacuum pass followed by two mop passes in Vacuum then
Mop. Requesting `dry_passes: 2` produced no second vacuum pass in either mode.
The card therefore does not offer an independent vacuum-pass selector.
Other robot models still need owner confirmation. Settings stay local until Start.

Rooms and Zone tabs switch between planning views and retain local selections and all zone settings. Returning to Zone verifies a fresh image and restores the rectangle only for the same robot, camera, rotation, map and transform. The bottom bar contains Load saved zones and Settings in its left half and Start in its right half. Only loading, readiness and error notices are shown. Tabs disappear during a cleaning session.
