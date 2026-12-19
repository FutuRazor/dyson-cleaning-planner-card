# Testing v1.12.1

## Multi-zone and non-admin integration - 19 December 2026

`npm.cmd run check` passes **594 unit tests**, rebuilds the v1.12.1 bundle from
source and passes its standalone smoke check. This includes the 15 multi-zone
adapter/planner cases and two added library-access cases combining multi-zone
drafts with administrator and non-admin permissions.

The integration retains ordered multi-zone drafts and the compact selection bar
alongside the non-admin HA schedule and saved-template workflows. Multi-zone
start/export uses one action with shared cleaning settings; selecting a target
does not select a separate profile. Backend capability loss blocks the multi-zone
request without falling back to individual starts. Saved-zone loading, saving
and schedules remain single-zone workflows for every account.

`multizone-adapters.test.mjs` verifies exact ordered payloads and shared settings
for both adapters, readiness/capability changes, malformed targets and rejection
without retries. `multizone-planner.test.mjs` covers selection, deletion, draft
restoration and limits; `multizone-browser.mjs` exercises the compact controls,
fullscreen/tab draft preservation, YAML and a single start against the offline
preview. On the merged bundle, the Edge `multizone-browser` suite passes,
including non-admin folder access with one rectangle, blocked access with
multiple rectangles and recovery after removing the extra target. The Edge
`saved-zone-access-browser` and `ha-schedule-display-browser` suites also pass
all 16 variants each. `fullscreen-start-lifecycle-browser` passes for both
adapters on the merged bundle. These simulations do not establish new live HA
or hardware acceptance for the experimental multi-zone APIs.

## Saved-zone templates for non-admin accounts - 19 December 2026

`npm.cmd run check` passes **594 unit tests**, rebuilds the v1.12.1 bundle from
source and passes its standalone smoke check. The new
`saved-zone-access.test.mjs` and `zone-library-access.test.mjs` simulate
session/permission and folder/option guards. They cover both
adapters, initial admin backfill and live changes, separate metadata/catalog
namespaces, strict projection without coordinates or raw data, no protected
config reads or System Data writes by non-admins, admin-closed execution,
read-only denial, current registry/map/robot/identity validation, duplicate-click
locks, revoked or replaced metadata entries during preflight, synchronous dispatch marking, preserved
sent-result ownership, reconnect and raw-data retirement. Admin script writes
retain the original full-configuration comparison. Shared-store freshness and
orphan cleanup use the same tested protocol as HA schedules with a separate
script namespace and protected endpoint.

`saved-zone-target.test.mjs` adds PR #63 contract regressions. Together with the
access tests, it checks generated-v2 runtime target/literal identity comparisons,
full backend identity matching, legacy-v1 admin
compatibility, explicit Edit/Save upgrades and rejection of cached version-1
display records. Non-admin legacy rows remain readable with Play disabled.
Reads must not rewrite/migrate scripts. The target carries no geometry/full
settings; calls without it retain their existing readiness behavior. Generated
target mismatches must stop before any robot action. Arbitrary HA edits removing
or changing the guard, or downgrading the same ID, remain outside this guarantee.
The unit fixture evaluates the emitted comparison subset, not HA's Jinja engine.

A separate local Jinja2 check passes **42/42 generated-condition cases** across
both adapters, using `StrictUndefined` and mocked HA helpers. It covers matching,
mismatching and malformed targets, omitted-target direct calls, readiness, stale
maps and every backend identity field. This check is an ignored artifact,
separate from the 594 Node tests and live HA/device acceptance.

The new `saved-zone-access-browser` suite passes **16 cases** in installed Edge:
both adapters × Modern/Classic × 320/900 px × natural/fixed height. It opens the
actual non-admin folder while Save remains disabled, backfills an already-open
library, verifies escaped readable chips without loader/edit/delete controls,
handles a denied invocation once, and reconnects/runs with the admin card removed.
Within each variant it also keeps legacy rows readable with disabled Play, then
verifies that explicit admin Edit/Save enables Play without migration from reads.
Missing/corrupt metadata, changed map and duplicate IDs cannot run another
template. A renamed script is resolved from the fresh registry. The exact
frontend execution call is `script.turn_on` with
`variables: {dyson_planner_target: ...}`; script completion alone leaves the
start unconfirmed until simulated positive robot-cleaning telemetry arrives.
Screenshots are under `artifacts/saved-zone-access/` (not tracked).

Existing `saved-zones-browser`, `saved-zone-reliability-browser`,
`ha-schedule-display-browser` and `fullscreen-start-lifecycle-browser` suites
also pass; fullscreen start lifecycle covers both adapters. These are offline
simulations, not a live HA account or robot test.
After installing the updated bundle, reload every admin and non-admin card
session so older loaded frontends cannot keep sending target-less starts.
Target-less HA/hardware calls intentionally remain compatible. The first
successful admin read/publication is required; that card can then close.
HA read-only accounts retain viewing access without execution. Follow the
[saved-zone template live acceptance sequence](docs/zone-cleaning.md#saved-zone-template-live-acceptance)
to verify actual account permissions, script execution and device behavior.

## Shared HA schedules for non-admin accounts - 19 December 2026

Release verification for **v1.12.1**. `npm run check`
passes **594 unit tests**, rebuilds the v1.12.1 distribution from `src/`, and
passes the standalone bundle smoke check. On Windows with restricted PowerShell
script execution, the equivalent command used here is `npm.cmd run check`.

`tests/ha-schedule-display-fixture.mjs` models separate admin and normal-user HA
connections, independent state snapshots and a common persistent, keyed System
Data store. `tests/ha-schedule-display.test.mjs` covers both adapters and room/
zone plans, legacy backfill, automatic/manual zone labels, allowlisted records
without geometry/executable data, no redundant metadata writes, live entity
renaming, ambiguous IDs, foreign robot/map/adapter data, reused room IDs on two
maps, current hass-dyson registry checks, missing/corrupt details, unsupported
API fallback, confirmed deletion and invalidation versus transient read errors,
lost storage replies, repair after save, delayed pre-edit/delete reads, delayed
subscription setup, reconnect, context/access changes and raw-config retirement
on rights loss. Non-admin config reads and System Data writes are asserted
absent. Toggle coverage includes both directions, denied control, duplicate
clicks, lost service responses, timeout/late confirmation and disconnect without
automatic retries. Unknown states/ambiguous identities keep counts and next
clean predictions incomplete.

The [PR #63](https://github.com/FutuRazor/dyson-cleaning-planner-card/pull/63)
review follow-up reproduced all seven supplied cases in
`ha-schedule-display-regressions.test.mjs` before the fixes and passes them
afterward without changing their assertions. The cases cover a pending System
Data request during a confirmed admin edit, confirmed backend mismatch, delayed
independent admin publication, early live confirmation with a lost service reply,
restored IDs during cleanup, recovery by a fresh admin session and deletion
tracking across map changes.

Additional coverage in `ha-schedule-display-publication.test.mjs` exercises
delayed storage replies, same-connection cards, withdrawn-record resurrection,
registry gaps and rights loss. `ha-schedule-access.test.mjs` checks the existing
localized unsaved-editor notice only for a confirmed same-account map change;
account/rights/connection/robot/adapter/preview and unknown-map transitions do
not produce that notice. The two existing held-GET tests now race explicit
start signals against refresh completion and a bounded deadline instead of
starving the event loop.

`ha-schedule-display-cleanup.test.mjs` adds 13 cases for the ID-only catalog,
registration before plan publication, no catalog reads by non-admins, fresh
independent-fixture recovery from persisted data, absent/live/restored IDs,
transient errors, malformed catalogs and stale invalidation. A cataloged orphan
is cleared only after protected config 404 and repeated live absence. Ordinary
missing lists or failed live-ID reads preserve data. These are bounded offline
regressions, not new hardware acceptance. The catalog and per-plan config check
still have the [documented independent-client atomicity and pre-catalog discovery
limits](docs/spot-scrub-schedules.md#shared-ha-schedules-for-non-admin-accounts).

The following complete offline browser suites passed using installed Edge
(`BROWSER_CHANNEL=msedge`); Playwright's separate Chromium executable is not
installed in this workspace:

- `ha-schedule-display-browser`: **16 cases**, both adapters × Modern/Classic ×
  320/900 px × natural/fixed height. Two authenticated sessions share an in-memory
  HA backend/store. The already-open non-admin card receives create/edit/invalidation
  updates, preserves readable escaped chips and mode/phase colours, has no HA
  menu, shows a pending switch spinner, handles a single denied switch, updates
  counts, and reconnects/toggles after the admin card is removed. No horizontal
  row overflow, browser errors, non-admin config requests or System Data writes.
  Screenshots are under `artifacts/ha-schedule-display/` (not tracked).
- `ha-room-schedules-browser`, `ha-zone-schedules-browser` and
  `hass-room-schedules-browser`: existing admin room/zone CRUD and supported
  adapter behavior.
- `map-schedules-browser` and `hass-map-schedules-browser`: existing native/HA
  active-map scope, counts, countdowns and context protection.
- `ha-schedule-reliability-browser`: existing lost-response, stable retry-ID,
  recovery and target-specific confirmation behavior.
- `saved-zones-browser` and `hass-zones-browser`: saved-script independence,
  zone controls and hass-dyson zone/HA schedule compatibility.

All these automated tests are simulations. Maintainer live feedback confirms
that opening the card first without admin rights displayed the setup notice;
opening it later as admin then loaded the HA plans into the already-open
schedule list. This report does not establish enable/disable control,
closed-admin reload or actual scheduled robot execution; those retain their
separate live acceptance scope. Device-specific checks, for example on a Shelly
Wall Display, also remain separate. The first
successful admin read is required to publish existing plans, after which that
dashboard can close. HA-editor changes can remain stale until another
successful admin read. Shared records are readable by any authenticated user
who knows the key. Use the [admin/non-admin account live acceptance sequence](docs/spot-scrub-schedules.md#admin-and-non-admin-account-live-acceptance)
for the remaining account checks. It supports separate browser profiles on one
device or sessions on different devices connected to the same HA instance, and
includes an optional hardware example.

## Room request completion - 17 December 2026

Both Dyson adapters reproduced room chips from a locally accepted, confirmed
request appearing on an external run one second after return and explicit
completion. Spot+Scrub also retained that request's in-memory and stored
countdown. The six-second controls passed on the previous bundle, confirming
that the ordinary five-second session grace caused the attribution leak.

Room and Zone requests share the observed-return and adapter-completion rule.
A lightweight room owner follows the provisional and accepted plan identities;
positive completion retires only its exact current plan and associated estimate.
It does not own unrelated feedback. Actual resumed cleaning resets the preceding
return observation. Unexplained brief idle gaps retain their existing grace;
pauses, charging, station work, connection loss and uncertain robot states are
not new completion evidence. HA Rooms has no synthetic completion hook.

`tests/room-session-lifecycle-browser.mjs` exercises real local room starts with
both Dyson adapters, one/six-second external follow-ups, brief idle recovery,
return/station/resume, pause/disconnection/unknown telemetry, newer requests,
unrelated errors and hass-dyson in-job charging. It also checks HA Rooms' unchanged
five-second fallback, return/completion before the service response, and a
hass-dyson map round trip during the settings write preceding Start. The existing
adapter preflight callback now also requires the exact unretired room owner.
Spot cases verify room chips, in-memory estimates and the original seeded
session-storage keys together. Every local Start checks the actual initiating
command count, with no additional command from lifecycle telemetry. All fixtures
and commands are offline, with Clock installed before navigation.

Validation passed: `npm.cmd run check` with **458 unit tests**, rebuild and
bundle smoke check; all **19** room lifecycle cases and the complete start
lifecycle suite in Edge. Existing room planning, HA Rooms, session estimates,
disconnect/reload, room badges and session height suites also pass. The shared
map-context lookup tolerates mapless room-only adapters. No release version,
layout, height/scroll policy or service payload was changed.

## Saved-Zone dispatch phases - 17 December 2026

Controlled script-config reads reproduced stale `script.turn_on` and native Zone
commands after a map round trip or an external clean completed during preflight.
Delayed service responses also reproduced lost dimensions with an unknown map
and a swallowed rejection while disconnected. Unchanged-context controls and
the existing stale-response protections passed before the correction.

A saved request now retains its exact card-owned token through preflight. The
shared script helper marks dispatch synchronously after its final strict checks,
immediately before the single service invocation; this marker is neither service
acceptance nor robot confirmation. Positive external activity before dispatch
withdraws the request permanently. After dispatch, result ownership tolerates
unknown map/connection telemetry while definite context changes, newer requests
and card removal still invalidate it. Fullscreen attribution still requires the
existing positive cleaning and matching-map checks.

Five new unit cases cover gated GET/registry phases, synchronous dispatch order,
withdrawn ownership, failed guards, unaffected CRUD and rejection without retry.
The lifecycle browser suite adds both-adapter normal/fullscreen saved starts,
map/activity round trips, exact script/native payload counts, temporary telemetry
loss on success/rejection and stale outcomes after newer requests, map changes,
configuration changes or detach. Clock is installed before navigation.

Validation passed: `npm.cmd run check` with **458 unit tests**, rebuild and
bundle smoke check; the complete start lifecycle, Live fullscreen, regular Zone,
saved-Zone and hass-dyson Zone suites in offline Edge. Maintainer live acceptance
remains separate.

## Independent HA room test sentinel - 17 December 2026

The full HA room-schedule browser suite exposed an obsolete visibility wait on
the empty `.session` information strip after simulated external dispatch in
Modern Mobile. That strip is deliberately hidden; a readonly interception with
the unchanged `7b9840f` bundle reproduced the same timeout before this pass.

The test now waits for visible cleaning controls and asserts actual cleaning
state, active session rendering and no invented local requested plan. It also
requires the empty strip to remain hidden and retains the single-action check.
The complete `ha-room-schedules-browser` suite passes in Modern/Classic at
320/900 px. This is a test-only correction; application behavior, payloads,
release version and generated bundle are unchanged by this group.

## Schedule scroll-owner stability pass - 17 December 2026

`tests/schedule-owner-browser.mjs` creates unsupported HA automation
configurations through the real offline API. The resulting diagnostics survive
paint, so the Wide automatic-height section fallback is exercised with actual
content rather than a temporary DOM insertion. Ten focused cases cover identical
and changed HTML, native toggle, menu/dialog return and clipping, diagnostic and
width-only owner handovers, deliberate zero scrolling, newer user movement,
manual workspace/outer fallback and natural-Mobile dashboard gestures.

A single resolver supplies capture, synchronous restoration, the passive shadow
root scroll listener and menu bounds. Only the current physical owner records
scrolling; detached, inactive and form scrollports do not participate. Natural
Mobile retains its existing dashboard snapshots and delayed-restore gesture
guard. No new nested scroll area or layout-height policy is introduced.

Validation passed: `npm.cmd run check` with **453 unit tests**, rebuild and bundle
smoke check; all **10** new scroll-owner cases, the seven prior scroll
regressions, native Spot schedules, planning/manual/Mobile heights, the 13 prior
layout cases, schedule layout/editor, hass-dyson native schedules and HA Zone
schedules in Edge. The older unknown-map inactivity warning and zero/sub-row
schedule viewport findings remain covered and fixed; no additional runtime
change was needed for either older finding.

## Start lifecycle stability pass - 17 December 2026

Both Dyson adapters expose positive session evidence separately from retained
display states. Five new unit cases cover confirmation and explicit completion,
including hass-dyson `FULL_CLEAN_CHARGING`, readiness vetoes, station processing,
faults, connection loss and uncertain telemetry. The generic HA Rooms path keeps
its standard connected cleaning/paused fallback.

Normal, fullscreen and saved Zone starts now use a card-owned request token from
dispatch through service completion. A captured callback remains valid when robot
activity removes the editor, while latest-token, configuration, robot, adapter,
known-map and detach checks reject obsolete success and failure results. Accepted
normal starts share the existing owned 30-second timeout, exact-plan retirement
and structured-warning cleanup. No payload, calibration or retry policy changes.

The lifecycle browser suite first reproduced charging, detached callback, normal
timeout and completed-return leaks against the previous bundle. New cases cover
both adapters, service response before/after activity, normal/fullscreen/saved
starts, stale outcomes, unknown-map recovery, unchanged dispatch payloads and
exactly one action. Observed return followed by explicit adapter completion
retires old Zone information immediately; a brief unexplained idle gap still uses
the existing five-second grace. The same completion rule applies when cleaning
was observed but map attribution remained inconclusive. The lack of upstream job
IDs and concurrent same-context attribution limit remain accepted.

Validation passed: `npm.cmd run check` with **453 unit tests**, rebuild and bundle
smoke check; full start lifecycle, Live fullscreen, normal Zone, hass-dyson Zone,
saved Zone, hass-dyson compatibility, room planning, session estimate and session
height browser suites in Edge. Additional controls cover a stale saved-script
rejection and resumed cleaning after a station visit. These are offline fixture
checks, separate from maintainer desktop/iPhone acceptance.

## CodeRabbit browser assertions - 17 December 2026

The independent test-maintenance group strengthens five existing browser suites:

| Suite | Assertion change |
| --- | --- |
| `mobile-height-browser` | Measure the actual SVG image screen bounds against independent fixture dimensions and rotation, checking aspect, containment and the width-bounded short-side minimum. |
| `schedules-layout-browser` | Assert the expected Modern/Classic mode from the measured content width before selecting sizing and scrolling checks. |
| `session-fullscreen-browser` | Hold an actual intercepted refresh across presentation moves, require a live controller and unchanged old image, then prove a newly displayed image. Anchor polling to a completed refresh under Clock, check 4999/5000 ms, and count requests while the response is held. |
| `session-height-browser` | Gate the header-repaint image request until its controller and retained image have been checked, release in cleanup, then prove the refreshed image is displayed. |
| `zone-fullscreen-browser` | Check zero geometry-related service calls inside each adapter iteration before replacing its fixture. |

All five full suites passed in offline Edge. Deliberately broken controls also
failed at their intended assertions: a stretched image, disabled Modern layout
classification, an unexpected action in the first adapter, a skipped header
refresh, a duplicate poll and a skipped presentation refresh. This supplements
the Start group's Clock-before-navigation correction and the layout group's new
regressions; it does not claim additional physical-device acceptance. No runtime
code, release version or generated bundle changes are introduced by this group.

## CodeRabbit layout transitions - 17 December 2026

`tests/coderabbit-layout-browser.mjs` covers automatic Wide room-list scrolling
handing over to a manually sized workspace and its outer fallback, then back to
the automatic list while retaining the same DOM and HTML. It checks deliberate
zero scrolling, an untouched Mobile manual-to-auto transition, focus through
wrapper moves and both directions across the 480 px breakpoint, followed by real
keyboard input. Diagnostic boundaries cover zero, one pixel, half a row and both
sides of a natural row, plus an empty-list control, repeated recalculation and
exactly one usable schedule scroller.

The implementation snapshots before reparenting, restores after the final scroll
owner is chosen, and distinguishes a clamped viewport from a saved user offset.
Only connected, visible, enabled room controls regain focus with preventScroll.
The schedule fallback uses natural content measurements independent of its own
assigned list height, preserving the outer reference height.

Validation passed: `npm.cmd run check` with **448 unit tests**, rebuild and bundle
smoke check, all **13** new layout cases, and the existing room input, room
layout, manual height, planning height and Mobile height browser coverage in
Edge. The original defects were reproduced before the fixes. Checks use local
HA fixtures and do not establish new physical-device acceptance.

## CodeRabbit Start feedback - 17 December 2026

Positive start confirmation now requires a connected cleaning/paused report,
independently of the adapter keeping return, fault or unavailable views visible.
Room starts retain their deadline through return travel. Closing and reopening
an empty Zone fullscreen does not discard an already sent response or transfer
its automatic handoff permission to the replacement dialog.

When actual cleaning is observed but map identity remains unknown, the deadline
ends the automatic handoff without a false no-activity warning. The submitted
dimensions remain owned while map context recovers; a different known context
retires them, and ordinary session-end cleanup releases unresolved attribution.
No job/request ID is supplied by either map adapter, so same-context concurrent
external activity cannot be distinguished reliably from an accepted local start.
Early telemetry before the service response remains supported.

Both fullscreen browser suites install Clock before navigation, following the
[Playwright Clock guidance](https://playwright.dev/docs/clock), so application
intervals and controlled deadlines use the same timer API. The extended lifecycle
regressions cover both map adapters and prove the three defects against the prior
bundle. `npm.cmd run check` passed with **448 unit tests**, rebuild and bundle
smoke check; both complete fullscreen lifecycle and Live suites passed in Edge.
These are simulated offline checks, separate from physical-device acceptance.

## Closed fullscreen start confirmation - 17 December 2026

An accepted fullscreen Zone request keeps its 30-second confirmation lifetime
after the overlay closes. Reported cleaning within that window retains the
submitted zone dimensions in the regular cleaning view without reopening
fullscreen. After expiry, later external cleaning must inherit neither the old
zone chip nor its timeout warning. Definite map/configuration changes and card
removal retire owned metadata; temporarily missing map reports remain
inconclusive. Cleanup must preserve replacement plans and unrelated feedback.

`tests/fullscreen-start-lifecycle-browser.mjs` extends the closed-overlay cases
to both Spot+Scrub and hass-dyson, including deadline expiry, timely confirmation,
replacement requests, map/configuration changes and missing-map recovery.
`tests/session-fullscreen-browser.mjs` also checks that closing before timely
confirmation retains the requested dimensions without reopening the overlay.
These are offline simulated Edge regressions, separate from physical acceptance.

Verification passed: `npm.cmd run check` with **448 unit tests**, the rebuilt
v1.12.0 bundle and its smoke check, plus the complete extended
`fullscreen-start-lifecycle-browser` and `session-fullscreen-browser` suites in
Edge. No physical-device acceptance is claimed for this follow-up.

## v1.12.0 release verification - 16 December 2026

The current unit suite contains **448 tests**. `npm run check` checks source
syntax, runs that suite, rebuilds the generated bundle and runs its smoke check.
Use the following separate Playwright commands for the responsive height and
fullscreen interaction regressions; they are not included in `npm run check`:

```powershell
npm.cmd run check
$env:BROWSER_CHANNEL = 'msedge'
node tests/fullscreen-start-lifecycle-browser.mjs
node tests/schedule-scroll-regressions-browser.mjs
node tests/spot-schedules-browser.mjs
node tests/zone-launcher-browser.mjs
node tests/zone-fullscreen-browser.mjs
node tests/manual-height-browser.mjs
node tests/mobile-height-browser.mjs
node tests/session-fullscreen-browser.mjs
node tests/room-input-browser.mjs
node tests/session-theme-browser.mjs
```

All ten browser suites above passed during the review. The fixtures use
simulated HA state, local image responses and an offline Edge browser; touch
regressions use Chromium's CDP input. They do not establish physical
iPhone/Safari acceptance of those newly added cases.

| Suite | Focused coverage |
| --- | --- |
| `fullscreen-start-lifecycle-browser` | Stale saved-zone preflight, disconnect/map invalidation, superseded attempts, missing map telemetry, timeout ownership and unrelated feedback. |
| `schedule-scroll-regressions-browser` | Scroll offsets changed in the same task as HA telemetry before restoration's animation frame, separate manual view offsets, root-document versus nested-menu clipping, and restoration from a deeply scrolled dialog. |
| `spot-schedules-browser` | Primary-adapter schedule controls and Modern's available-height list, alongside existing Classic behavior. |
| `zone-launcher-browser` | Actual mouse/touch resizing at the formerly covered handle, 40 px target clearance, corner hysteresis, drag stability, caption priority, width/height/rotation cases and unchanged image/coordinates/fullscreen exit. |
| `zone-fullscreen-browser` | Shared draft and verified image, adapters, map proportions/rotations, pointer input, dialogs, service results, viewport changes and modal ownership. |
| `manual-height-browser` / `mobile-height-browser` | Actual-slot sizing, natural Mobile, real wheel/touch dashboard chaining, short/long content, the single-scroller fallback, responsive transitions and automatic-height restoration. |
| `session-fullscreen-browser` | Normal/fullscreen Live transitions, shared polling/image ownership, controls, confirmation order and lifecycle cleanup. |
| `room-input-browser` | Checkbox keyboard focus after selection/repaint and one update per physical room-scroll event. |
| `session-theme-browser` | Theme/translation updates to current titles and captions, retained map/image/object URL and in-flight request, and one real five-second polling refresh for both adapters. |

The maintainer reported live desktop and iPhone acceptance of the base height
work: Wide/Mobile with automatic and manually assigned HA heights, very short
and very tall slots, short content leaving clean free space, long content
scrolling, and both fullscreen views. Earlier incremental live checks confirmed
the tested 510 × 673 px Wide reference, Zone rotation/scaling/pointer conversion
and the retained Spot+Scrub return view. These reports preceded the PR review
corrections. Long-term device coverage and the new injected lifecycle, gesture,
focus and theme cases remain separate from that live evidence.

## Historical development and release records

The chronological records below retain their original release versions, test
counts and acceptance status. Phrases such as "version remains v1.11.1" describe
the build at that stage, not the current release. The scoped maintainer feedback
above supplements those records; it does not imply every historical checklist
or injected failure scenario has been exercised on physical hardware.

## Modern Mobile natural and manual heights - 16 December 2026

Run the new Mobile matrix and the existing Wide/fullscreen regressions with
Playwright and an installed browser:

```powershell
npm.cmd run check
$env:BROWSER_CHANNEL = 'msedge'
node tests/mobile-height-browser.mjs
node tests/manual-height-browser.mjs
node tests/planning-height-browser.mjs
node tests/zone-height-browser.mjs
node tests/session-height-browser.mjs
node tests/zone-fullscreen-browser.mjs
node tests/session-fullscreen-browser.mjs
node tests/schedule-dialog-scroll-browser.mjs
```

The intended four-case behavior is unchanged reference sizing for automatic
Modern Wide, natural per-view sizing for automatic Modern Mobile, and the shared
actual-slot manual-height mechanism for both widths. The breakpoint is **480 px
of available card content width**, independently of device or browser width.
Classic retains its existing sizing. There are no new configuration options or
adapter/service changes; the release remains v1.11.1.

The Mobile coverage targets 1/2/5/10 rooms with closed and inline-open settings,
different cleaning modes, natural tile sizes, and 0/1/4/5/10/15 native/HA schedules.
Automatic Mobile must have no list cap, internal list scroller or reserved
scrollbar gutter. Verify dashboard touch/scroll chaining and edit/delete menus
after scrolling to the last row of a long card. Dialogs must stay within the
visible card/screen area and return to the dashboard position after closing.

Manual tests use large, ordinary and extremely small actual parent slots. There
must be at most one active vertical scrollport in the regular card: the common
main area, or the whole-content fallback when a usable content unit cannot fit.
Settings remain inside their Mobile room; they do not become Wide panels.
Controls and the last row remain reachable without shrinking their natural size.
All four Zone/Live rotations retain proportional full-image fitting, the existing
preferred 120 CSS px shorter-side minimum and the available-width upper bound.

Exercise both sides of the actual 480 px breakpoint, automatic/manual changes,
device orientation, map-chip visibility and schedule-count changes without
reloading. Height-only configuration updates must preserve selection, order,
edited settings, expanded rooms and known zone coordinates. Check deep manual
room scrolling through telemetry/redraws and late natural geometry changes.
Opening/closing either fullscreen workspace must restore the correct Mobile
layout, dashboard position and retained manual scroll position when the
view/context is unchanged. Hidden measurement trees and open dialogs are excluded
from the regular-card scrollport audit.

These are offline checks using simulated state and service responses. Live
Home Assistant/iPhone acceptance remains required:

- Compare natural room/settings behavior before and after the change, including
  switching expanded rooms without an added compensation or animation.
- Swipe through long schedule lists in Auto; open Edit and Delete near the last
  entry. Test the iPhone keyboard, browser/app viewport, and return position.
- Assign very small and very large HA heights in each main view. Reach every
  setting/action and confirm there are no competing nested vertical scrollers.
- Rotate the phone and change width across the breakpoint while editing a room
  or zone. Preserve local changes and verify Wide's established behavior.
- Reopen and close Zone/Live fullscreen from a deeply scrolled fixed-height
  Mobile card. Check both the dashboard and the card's internal return position.
- Compare empty Live information, map loading/refresh, long thin maps and touch
  zone movement/resizing; no new image polling or robot commands should occur.

## Shared Zone/Live fullscreen - 16 December 2026

Run the offline browser coverage with Playwright and an installed browser:

```powershell
$env:BROWSER_CHANNEL = 'msedge'
node tests/session-fullscreen-browser.mjs
node tests/zone-fullscreen-browser.mjs
```

The new Live coverage targets manual opening from the regular cleaning view,
repeated transitions with the same map/image/poll owner, pause/resume/Home/skip
availability, compact existing status/chips/countdown, viewport changes and
automatic/manual HA heights. Exercise the shared overlay through a Zone start
with the service response and cleaning status arriving in both orders. Only a
successful response plus reported cleaning/paused state may switch it to Live.
Service resolution, returning/error states, schedule creation and external starts
must not independently confirm that transition. Check rejection, the 30-second
unconfirmed-start timeout and manual closing during the wait; each must invalidate
the automatic transition without retrying a robot command or losing the Zone
draft on a failed pending start.

Completion behavior deliberately follows the card's existing normal cleaning
display logic. This step adds no adapter contract or separate station/job-end
heuristic. Simulated state sequences can verify that the overlay follows that
logic, but cannot prove that every integration reports all real intermediate
station visits or final completion in the same way. Preserve this distinction in
test results. Version remains v1.11.1; no Live fullscreen acceptance is inferred
from the previous Zone-only live checks.

Live Home Assistant/iPhone acceptance:

- Start room, zone and externally scheduled cleans normally. Verify fullscreen
  stays closed until manually opened, including after a dashboard reload. Test
  Classic, camera display disabled and an adapter without a session map.
- Open Live fullscreen from a scrolled dashboard, with automatic and small/large
  fixed HA heights. Check portrait/landscape, safe areas, contained image and
  reachable actions. Closing must restore size, position, focus and scrolling
  without sending a command; later telemetry must not reopen it.
- Start from fullscreen Zone and wait for actual robot cleaning status. Confirm
  the same overlay changes to Live with its own image source and rotation, with
  no dashboard flash. Exercise immediate rejection, no confirmation/timeout and
  manual closure before confirmation. Saving a schedule/script must leave Zone
  open and must not arm a transition.
- Start externally while fullscreen Zone is open. Verify the normal cleaning
  view appears and Live fullscreen does not open automatically.
- Compare the normal and fullscreen views through pauses, room/mode changes,
  return travel, roller washing, dust collection, intermediate charging, faults,
  temporary unavailability and final completion/cancellation. Record any case
  where the current normal display logic ends too early for the real job.
- With hass-dyson, compare the separate calibrated floor plan and coverage image
  with different rotations. During delayed/failed image updates, check loading
  and last-image notices, stable geometry and recovery. No preview can prove
  that an upstream image belongs to the current job without integration metadata.
- Repeat opening/closing during active image requests and remove/reconfigure the
  card. Verify one refresh owner, no duplicate intervals, proper cleanup and
  restored dashboard input/scrolling.

## Interactive fullscreen zone planning - 16 December 2026

Run the dedicated offline browser checks with Playwright and an installed browser:

```powershell
$env:BROWSER_CHANNEL = 'msedge'
node tests/zone-fullscreen-browser.mjs
```

The regression scope includes opening with a known metric target, repeated
normal/fullscreen transitions without changing that target or refetching its
verified image, all four configured rotations, different map proportions,
desktop/mobile viewport changes, touch/mouse editing, and automatic/manual HA
heights. Check that the normal card keeps its assigned dimensions, that only
the visible presentation is interactive, and that closing restores dashboard
scrolling and focus. Child settings, saved-zone and schedule dialogs must remain
above fullscreen; Escape closes only their topmost layer. Loading/error messages
use additional height while present, preserving the 30 px map clearances.

This is a presentation change. With the shared Live extension, a successful HA
service call alone no longer closes fullscreen Zone: its local pending start also
requires reported cleaning/paused status before the same overlay switches to
Live. A rejected or unconfirmed request keeps the editor open with its draft.
The offline fixtures simulate actions; they do not prove Home Assistant or iPhone
acceptance. Version remains v1.11.1.

Live Home Assistant/iPhone acceptance remains required:

- Open from a dashboard scrolled below the top, at narrow and wide card widths
  and with automatic, large and small manually assigned heights. Verify the
  overlay fills the browser/app area, escapes card clipping, blocks dashboard
  interaction and restores the original position and dimensions when closed.
- Move and resize a known zone at every map edge in both presentations. Repeat
  several round trips and compare the exported robot coordinates. Test all four
  configured map rotations and a long, narrow floor plan.
- Rotate the iPhone between portrait and landscape with fullscreen open. Check
  that the draft survives, the badge/handle remain reachable, and the action bar
  and exit button respect the notch, home indicator and browser/app viewport.
- Open settings/YAML, the saved-zone library and both Schedule/Saved zone editors.
  Save or cancel, verify the retained fullscreen draft, and check Escape/focus
  order on desktop. Check that background telemetry and image updates do not
  dismiss fullscreen or reset active controls.
- Exercise an allowed start and a rejected start. Confirm the shared overlay
  waits for the accepted request and reported cleaning state before switching
  to Live, while failures and timeouts remain in Zone without a retry or lost
  draft. Check map-loading failures and recovery, including a long wrapped message.
- Close/reopen, navigate away and remove/reconfigure the card. Verify dashboard
  scrolling and input recover and that Classic, normal planning and live
  cleaning retain their existing behavior.

## Manual HA height in Modern Wide - 16 December 2026

`node tests/manual-height-browser.mjs` (Playwright; `BROWSER_CHANNEL=msedge` on Windows) exercises actual assigned parent heights, including values larger than/equal to/below the natural reference and a 120 px slot smaller than the header. Room counts 1/2/3/4/5/6/10 and schedule counts 0/1/3/4/5/10 cover natural control/row sizes, more than five visible rooms, no four-row schedule limit, short-list free space and access to the last controls. A deep physical-scroller audit excludes hidden measurements and overlays and requires at most one base-content vertical scroller. A natural row taller than the entire card must have both ends reachable sequentially. Square, landscape, portrait and ultrawide maps exercise all rotations, width/height changes, known saved metric targets, the preferred 120 px shorter-side minimum, width-bounded fitting, no image refetch on resize and retained live polling. Automatic/narrow/Classic restoration is included. These are offline checks; no integration commands are dispatched.

`src/manual-height.js` owns the independent manual mode and selects the shared workspace or whole-content fallback from actual available height, visible chrome and a measured usable content unit. No HA row-to-pixel conversion or automatic room-planner height constraint is applied. Room tiles reuse the natural settings/tile probes; their sizing divisor remains 3-5 while viewport capacity is unrestricted. Room list and settings share a scroller, newly opened settings are revealed, and stable scrollbar space avoids row wrapping changes as lists overflow. The manual map minimum is shared by Zone and Live and leaves verified viewports, calibration and coordinate conversion intact. Resize work is coalesced and existing image nodes remain connected. Overlays keep their existing separate scrolling behavior. Version remains v1.11.1; live HA acceptance is pending.

Additional regression coverage checks long room names, selecting settings for a near-last room, telemetry scroll retention, natural plain-room tile sizes and exact automatic-height restoration for the room-only adapter. Forced traditional scrollbar gutters keep the same text widths/heights as overlay scrollbars. Near the observed fallback threshold, 4:1 Zone/Live images settle over 36 consecutive frames at adjacent heights with either scrollbar behavior. The five `map-minimum.test.mjs` cases cover rotation, portrait/landscape/square minimums, width bounds, missing-image placeholders and unmeasurable containers.

Validation passed: `npm run check` (via `npm.cmd` on Windows), **448 unit tests**, regenerated v1.11.1 bundle and standalone smoke check. Seven offline Edge suites passed: `manual-height-browser`, `room-layout-browser`, `planning-height-browser`, `zone-height-browser`, `session-height-browser`, `layout-browser` and `editor-session-preview-browser`. The legacy layout harness now opens the real preview URL so its injected fixed slot retains valid asset paths. A separate 50-snapshot smoke check covers hass-dyson and the room-only adapter at 1400/620/340/120 px, natural controls, one base scroller, image retention, no resize fetches and exact automatic restoration. No integration actions were sent. Review images in `artifacts/manual-height/` were visually inspected.

For live HA acceptance, vary the native Layout height while each main view is open, including a large slot, the original reference height, a smaller slot and a slot shorter than the header. Check real pointer/touch scrolling, opening a low room's settings, last schedule/settings reachability, map controls and live image refresh, visible/hidden map chips, map/rotation changes and restoring automatic height. A control or row taller than the entire assigned slot is reached by scrolling its parts into view; it is not shrunk. Actual HA grid assignment and the chosen map usability minimum still need the maintainer's live assessment.

## Spot+Scrub return travel retains the cleaning view - 16 December 2026

Spot+Scrub can report `ready_to_start: false` / `start_block_reason: returning_or_finishing` while HA's main state already says `idle` or `docked`. The card now keeps the cleaning view and live image in that combination. Previously the status text explained return travel but the room planner was already visible. The view returns to the selected planning tab when the explicit return condition clears or a known station cycle is reported. Start vetoes and service logic remain unchanged; return travel is deliberately not treated as confirmation of a new pending cleaning Start.

Two additional `activity.test.mjs` cases cover both early main states, unchanged status text, blocked Start with no dispatch, pending-start separation, readiness recovery, known dock cycles and stale/unrelated reasons. The positive regression failed before the correction. `session-height-browser` additionally covers Rooms/Zone/Schedules as the previous tab, retaining the actual map/image nodes and polling permission through both early main states, unchanged card height and returning to the selected tab at station processing. These are offline checks; physical return/arrival acceptance remains pending. Version remains v1.11.1.

Validation passed: `npm run check` (via `npm.cmd` on Windows), **443 unit tests**, regenerated v1.11.1 bundle and standalone smoke check. Three offline Edge suites passed: `session-height-browser`, `browser` and `session-estimate-browser`.

## Live cleaning height matched to the wide room planner - 16 December 2026

`node tests/session-height-browser.mjs` (Playwright; `BROWSER_CHANNEL=msedge` on Windows) checks both Dyson adapters at 482/510/760 px with map chips, menu selection and a single visible map. It compares immediate and settled heights through planning/live transitions, pause/resume, mode changes, return, faults and dock self-cleaning. A freshly mounted live card must derive its reference without first rendering visible Rooms. Further cases cover the primary adapter's countdown and overrun, four image proportions/resolutions, all four rotations, complete centered images, resizing without extra requests, an in-flight refresh during header replacement, image failures/recovery, the unchanged five-second refresh, disabled camera/status bar, font changes, narrow/Classic layouts, fixed HA `rows: 11` and the room-only adapter without a map, multi-map selector or Info button. No integration commands are dispatched. Review images are saved under `artifacts/session-height/`.

The shared measurement reference preserves configured header visibility and restores the room-planning title, then reconstructs the compact resting status row and planning navigation while Live is open. It includes the map selector only as the normal planner would display it; hidden live navigation does not reduce the reference. Existing room/settings measurement remains shared. The live map uses an internal presentation mode with both width and height bounds; `fitMap()` retains its original width-only behavior for other callers. The actual HA frame survives wide view transitions, and an existing live map section remains connected across surrounding HTML changes. Image refresh, visibility gating, abort handling, last-good-image retention and adapter/service logic are unchanged. Without a map, free space remains above the footer. Version remains v1.11.1; live HA acceptance of this step is pending.

Validation passed: `npm run check` (via `npm.cmd` on Windows), **441 unit tests**, regenerated v1.11.1 bundle and standalone smoke check. The new bounded-map geometry case checks explicit fitting expectations, enlargement/reduction, all quarter turns and empty height bounds. Seven offline Edge suites passed: `session-height-browser`, `planning-height-browser`, `zone-height-browser`, `session-estimate-browser`, `browser`, `hass-dyson-browser` and `editor-session-preview-browser`. Room/live comparison images were visually reviewed. The live and Zone height suites were repeated after the header-visibility correction and passed.

The maintainer subsequently confirmed the live card's **510 x 673 px** height. A cosmetic follow-up makes the fitted live image viewport transparent, so proportional fitting margins show the card background instead of the theme's secondary background. A temporary Edge comparison in light/dark themes confirms identical card, viewport and image rectangles and the same image URL. Narrow, Classic and explicitly fixed HA layouts retain their previous viewport background. Review images are saved as `artifacts/session-height/live-background-{light,dark}.png`. The follow-up passes `npm run check` with 441 unit tests, the rebuilt bundle and smoke check; full-cycle live acceptance retains the scope below.

For live HA acceptance, compare the card edge before Start and through preparation, locating, cleaning, pause/resume, return, intermediate self-cleaning and completion. Repeat with visible/hidden map chips, a dashboard reload during an existing job, countdown present/absent, different maps and rotations, a width change while live, camera disabled/unavailable/recovered and a fixed 11-row layout. Check that regular image updates keep the previous image visible and that Pause/Resume/Home/Skip and status/error overlays remain reachable. The offline fixtures do not establish physical robot or full HA frontend acceptance.

## Zone height matched to the wide room planner - 16 December 2026

`node tests/zone-height-browser.mjs` (Playwright; `BROWSER_CHANNEL=msedge` on Windows) checks both Dyson adapters with square, landscape, portrait and higher-resolution PNGs, all four card rotations and 482/510/760 px widths. Known saved metric targets are loaded through the existing projection path, then compared across display sizes. Independent contain-scale expectations check mouse/touch movement, resizing, image-edge bounds and letterbox offsets; image bytes, calibration, stable crop bounds and constant-size handles are also checked. Resizing and crossing the narrow breakpoint must not reload the frozen image. Further cases cover telemetry without SVG mutations, loading/error heights, three-tab transitions, differing room/zone title lengths, map changes, directly opened Zone, fixed HA height and editor isolation. No integration commands are dispatched. Review images are saved under `artifacts/zone-height/`.

The regular wide Zone planner opts into an internal `fit-height` presentation mode. The shared reference remains the room planner, including its configured title; the displayed Zone title does not redefine it. The original verified SVG viewBox, viewport/crop, coordinate transforms, calibration and persistent data remain unchanged. The available map area uses SVG's proportional centered mapping. The existing observer additionally watches the map frame only while fitted, so changes in internal available height update screen-size handles and labels. Rotation retains its existing reload/context-reset behavior. Narrow/Classic/fixed-height views, embedded zone editors, existing dialogs and the session map keep their previous behavior. Version remains v1.11.1; live HA acceptance of this step is pending.

Validation passed: `npm run check` (via `npm.cmd` on Windows), **440 unit tests**, regenerated v1.11.1 bundle and standalone smoke check. Five offline Edge suites passed: `zone-height-browser`, `zone-viewport-browser`, `zone-browser`, `ha-zone-schedules-browser` and `planning-height-browser`. The viewport regression covers all sixteen combinations of upstream/card orientation in Modern/Classic at 375/900 px. Fitted portrait and rotated landscape screenshots were visually reviewed.

The maintainer subsequently confirmed a **510 x 673 px** Zone card, matching Rooms and Schedules, and successful initial live checks of rotation, scaling and coordinate conversion. A spacing follow-up reduces only the fitted wide map frame's vertical padding from 20 to 16 px on each side. Horizontal padding remains 20 px, with unchanged navigation and action spacing. A temporary browser comparison confirms 8 px more available map height, fixed gaps reduced from 34 to 30 px above/below, identical outer card and action positions, unchanged target coordinates/viewBox/image URL/handle size, and the original 20 px padding in the narrow layout. The follow-up passes `npm run check` with 440 unit tests, the rebuilt bundle/smoke check and `zone-height-browser`. The maintainer subsequently accepted the reduced spacing in the live setup.

For live HA acceptance, compare all three tabs at the same width, including loading/retry states and saved-map changes; resize while Zone is open and verify the selected rectangle stays over the same physical area. Check touch movement and resizing on a long, narrow floor plan, settings/YAML dialogs, saved-zone loading and an explicitly fixed 11-row HA layout. Proportional fitting can make a very narrow floor plan small, although the existing 26 px grip and 40 px hit area remain unchanged; no zoom or new mobile interaction is introduced. Verify a known saved target and exported YAML against the existing calibration before a physical cleaning trial. The browser fixtures do not establish live HA or robot acceptance. Zone interaction still starts from the existing rectangle and supports movement/resizing; this step does not introduce freehand drawing.

## Schedule height matched to the wide room planner - 16 December 2026

`node tests/planning-height-browser.mjs` (Playwright; `BROWSER_CHANNEL=msedge` on Windows) checks 0, 1, 3, 4, 5, 10 and 15 schedules with variable row heights at 482/510/760 px. It compares card heights synchronously during tab switches and after layout, verifies unchanged row heights, blank space for short lists, list-only scrolling, last-row reachability, retained scroll/menu state, repeated switches and reference reuse when adding/removing schedules. Further cases cover the narrow breakpoint, all five languages, font family/size/line-height/spacing changes while Schedules is open, a directly mounted schedule view with no prior visible planner, saved-map chips and catalogue changes, both Dyson adapters, fixed HA `rows: 11`, Classic and oversized diagnostics. It models HA's asynchronously mounted card slot. No integration commands are dispatched; review images are in `artifacts/planning-height/`.

The reference reuses `roomPlannerContent()` and the room-layout helper in a closed, inert measurement shadow root. It has no card instance or backend subscriptions. Unchanged reference content is retained; size observers only update the height constraint. The real HA frame remains mounted across wide Rooms/Schedules switches. Normal mode scrolls only the list; exceptionally tall diagnostics use a single schedule-section scroller to preserve access. Fixed HA heights, narrow views, Classic, dialogs, Zone and sessions retain their existing layout. Version remains v1.11.1. Live acceptance of this step is pending the maintainer's tests.

Validation passed: `npm run check` (via `npm.cmd` on Windows), **440 unit tests**, regenerated v1.11.1 bundle and standalone smoke check. Four offline Edge suites passed: `planning-height-browser`, `room-layout-browser`, `schedules-layout-browser` and `schedule-editor-browser`. Empty and long-list screenshots were visually reviewed.

## Wide room planner height - 16 December 2026

`node tests/room-layout-browser.mjs` (with Playwright and a browser installed; on Windows, set `BROWSER_CHANNEL=msedge`) exercises 1, 2, 3, 4, 5, 6 and 10 rooms at 482/560/760 px. It checks the reference height before opening settings, equal tile heights and unchanged gaps, empty space for short lists, five fully visible rows for long lists, fixed settings/footer positions, room and mode changes, and scroll retention across telemetry and edits. It models HA's asynchronously mounted card slot. Additional cases cover a closed-view resize, returning to inline settings below the breakpoint, long names measured at the narrower settings-open width, late registry data, saved-map changes, both Dyson adapters, the HA room adapter without settings, Classic and an explicitly sized HA slot with `rows: 11`. No integration commands are dispatched. Review images are saved under `artifacts/room-layout/`.

The new layout is limited to the main Modern room planner with automatic HA height. Its settings and tile references are inert, hidden from accessibility, and carry no duplicate IDs or action bindings. Tile measurements reserve both chevrons, every translated cleaning-mode summary and native scrollbar space, so wrapping does not depend on the open room or mode. Explicit fixed HA heights keep the existing outer scroll area. Zone, Schedules, session views and schedule dialogs retain their layout.

Validation passed: `npm run check` (via `npm.cmd` on Windows), **440 unit tests**, regenerated bundle and standalone smoke check. Four offline Edge browser suites passed: `room-layout-browser`, `compact-theme-browser`, `themes-browser` and `schedule-editor-browser`. The new suite also covers all five languages and telemetry arriving before a native scroll event. Version remains v1.11.1; real HA/device acceptance is pending the maintainer's live checks.

The maintainer subsequently reported a constant **510 x 673 px** card in the wide layout with different room counts and settings open/closed. This confirms height stability for those live cases; longer-term observation remains ongoing.

## PR #61 confirmation and empty-selection follow-up - 14 December 2026

Native hass-dyson writes now report whether their payload included the room selection. Settings-only confirmation no longer requires the editor's opening room list or its paired map expectation when the adapter deliberately omitted `rooms`. Schedule identity, editor context, availability, time/day and any published setting values remain checked. Creation and selection edits retain exact room confirmation and compare published map identities; older multi-map summaries with `roomMapKnown:false` cannot confirm the schedule's map. Other adapters keep their existing behavior. The opening-selection conflict guard is unchanged. Stored native hass-dyson settings remain unpublished, so this change does not add verification of those values.

The settings-only unit case now exercises the complete submit/confirmation path with legacy and map-aware summaries, including a room added externally after preflight. An additional case verifies that creation and selection edits still reject incorrect room/map readback. Two further cases cover complete empty selections: weekdays/time-only submission preserves the empty selection, stored settings and enabled/disabled state, while creation and explicit room edits still reject empty writes in both UI submission and adapter validation. The positive case failed before the guard correction because no command was dispatched.

The extended `hass-native-schedules-browser` passes Modern/Classic at 320/900 px for settings-only saving with a late external room addition, unchanged complete empty selections with legacy/map-aware summaries, and disabled Confirm/no dispatch when creating an empty plan or removing every selected room. Successful operations assert that no missing-confirmation state/header notice appears. The adapter guide qualifies map confirmation for published identities and the beta 8 limitation remains explicit below.

Validation passed: `npm run check` (via `npm.cmd` on Windows), **440 unit tests**, regenerated v1.11.1 bundle and standalone smoke check. Four Edge browser suites pass: `hass-native-schedules-browser`, `hass-map-schedules-browser`, `schedule-editor-browser` and the primary adapter's `map-schedules-browser`. These are offline checks; existing live observations and limitations retain their separate scope. Version remains v1.11.1.

## hass-dyson map-aware native schedules - 14 December 2026

Source review of [upstream commit e616960](https://github.com/cmgrayb/hass-dyson/commit/e6169607a14c3ffe11606b7b4e21bbb7cfa99b93) confirms per-map synchronization/checksum baselines, per-order `map_id` and the Schedules sensor's `active_map_id`. The source sensor still publishes every map's orders and its numeric state remains a device-wide count. The card now consumes and normalizes those identities, scopes native rows/counts/countdown/room colours to the reported current map, enables complete same-map room editors with multiple registered maps, and uses published map IDs during confirmation. Native reads/writes wait for matching current-map and schedule-summary identities; invalid or partial published map descriptors do not fall back to guessed identities. Older builds without the map fields retain their existing behavior.

Seven cases in `tests/hass-map-schedules.test.mjs` cover numeric/string map IDs, a global source count with map-filtered enabled counts/countdowns, empty active maps retaining other-map plans, both maps' room editors and exact settings/selection payloads, inactive-map write rejection, deletion confirmation across a context change, disagreeing/unavailable sensors, malformed/partial descriptors and older-build fallback. The shared-room-ID wrong-map case still permits the backend write because its action lacks an expected-map argument; published metadata now prevents false success in that case.

`hass-map-schedules-browser` passes Modern/Classic at 320/900 px for map-scoped rows, badges/countdowns, custom room colours, both maps' native editors, settings-only writes, create/toggle/delete, empty-map feedback, inactive-plan preservation, map-sensor disagreement and recovery. The narrow Modern case additionally exercises the real ten-second confirmation timeout and visible missing-confirmation warning after simulated creation on the wrong map, without another write. The fixture explicitly models a separate actual robot map and scheduler/current-map reports. Map A and map B editor screenshots are in `artifacts/hass-map-schedules/`; the narrow Modern B editor was visually reviewed.

Validation passed: `npm run check` (via `npm.cmd` on Windows), **437 unit tests**, regenerated v1.11.1 bundle and standalone smoke check. Four Edge browser suites pass: `hass-map-schedules-browser`, `hass-native-schedules-browser` (older native contract and PR #61 conflicts), `hass-room-schedules-browser` and the primary adapter's `map-schedules-browser`. Version remains v1.11.1. These are source/offline checks; the 13 December beta 8 findings below remain historical evidence rather than claims about the corrected upstream build.

The maintainer subsequently installed the updated integration beta and reported successful live creation, deletion, map switching and active-badge display. Editing also worked after one initial error: switching the affected schedule off and on in HA made the subsequent edit succeed. The exact error and beta tag were not supplied, so this observation does not identify a particular frontend guard or backend rejection. Republishing the stored order or refreshing its synchronization state is a possible explanation, not a confirmed diagnosis. Existing checks remain in place at the maintainer's request. Detailed room/settings preservation, empty-map/both-map synchronization matrices, colours/countdown, physical scheduled execution and the stale-current-map case retain their separate pending live scope.

## PR #61 review corrections - 14 December 2026

Native hass-dyson room/settings edits now carry the editor's opening `expectedRoomIds` snapshot. The adapter rejects reported external additions, removals or reordered IDs before dispatch and preserves the draft with a translated conflict message in all five card languages. Settings-only writes omit `rooms`, retaining an external selection change even when it happens after the frontend snapshot check. This check is based on reported metadata rather than an atomic backend revision. The missing expected-map parameter remains an integration limitation; unpublished schedule map IDs apply to beta 8, while the newer map-aware contract is covered above.

Three new unit cases cover settings and selection edits against externally added/removed/reordered rooms, repeated rejection without a write, recovery after reopening, missing/mismatched snapshots, settings-only payloads and selection changes between preflight and dispatch. Time-only editing and toggling retain their independent payloads. The extended `hass-native-schedules-browser` passes Modern/Classic at 320/900 px for visible conflicts, no dispatch/retry, preserved local settings and external rooms, reopening, settings-only recovery and disabled-state preservation. Every successful dialog submission now asserts the real `_scheduleUnconfirmed` state and absence of the visible missing-confirmation header notice; it no longer counts a selector that is never rendered. Conflict screenshots are in `artifacts/hass-native-schedules/`; the narrow Modern view was visually reviewed. The multi-map guide now limits the creation restriction to older actions without `rooms` and retains beta 8's synchronization/map-identity limits.

Validation passed: `npm run check` (via `npm.cmd` on Windows), **430 unit tests**, regenerated v1.11.1 bundle and standalone smoke check. Four Edge browser suites pass: `hass-native-schedules-browser`, `hass-room-schedules-browser`, `schedule-editor-browser` and `schedules-feedback-browser`, including authoritative confirmation, durable timeout warnings and late readback for both adapters. These are offline checks; existing maintainer live observations below retain their original scope. Version remains v1.11.1.

## Upstream R1 compatibility review - 14 December 2026

Source compatibility review on 14 December: integration [PR #80](https://github.com/UNsync3D/ha-dyson-spot-scrub/pull/80), merged for v2.3.2, extends the existing saved-map select and MQTT map capability from RB05 to RB07. Upstream reports a successful R1 Nurovi integration test with v2.3.2b1 based on the owner's capture in [#79](https://github.com/UNsync3D/ha-dyson-spot-scrub/issues/79). The card's map selection uses the same `<serial>_active_map` identity, attributes and standard select action without a model gate, so the existing runtime contract is compatible. The new integration-supplied fault descriptions for 4205, 4206 and 5007 likewise flow through the existing `fault` text display. A direct R1 card hardware test remains pending; R2 remains unconfirmed upstream. README/current map guides now distinguish RB05's v2.3.0 minimum from R1's v2.3.2 minimum. Historical RB05 evidence and the independent rectangle/native-schedule restrictions retain their original scope. Card version remains v1.11.1; the checks recorded below belong to their original application validation runs.

## Current validation status - 13 December 2026

Release **v1.11.1** adds native hass-dyson schedule room selection against **v0.41.0-beta.8**. Eight unit cases in `tests/hass-native-schedules.test.mjs` cover advertised-field capability detection, independent HA support, creation payload/order/settings isolation, setting-preserving edits and toggles, multi-map creation with unknown public schedule maps, incomplete/legacy summaries, rejected stale/invalid writes, capability loss and readback limited to published fields. A separate robot-map fixture reproduces both unknown-ID rejection and the unresolved shared-ID stale-map gap without claiming that the frontend can prevent it.

The dedicated `hass-native-schedules-browser` flow passes Modern/Classic at 320/900 px for the shared Dyson/HA editor, native checkmarks, creation, time-only edits, selection/settings edits, disabled-state preservation, toggle/delete, reported-map changes, creation on another map, unknown-map edit restrictions and the stale-report failure/shared-ID cases. Screenshots are saved in `artifacts/hass-native-schedules/`. These are offline simulations, not hardware acceptance or actual HA scheduling.

Validation passed: `npm run check` (via `npm.cmd` on Windows), **427 unit tests**, regenerated v1.11.1 bundle and standalone smoke check. Four existing Edge browser suites also pass: `schedules-browser`, `hass-room-schedules-browser`, `schedule-editor-browser` and `schedule-weekdays-browser`. Modern narrow and Classic wide creation screenshots were visually reviewed. Package/lock metadata, the README and current guides use v1.11.1; historical records keep their original release versions.

Maintainer live acceptance on 13 December: with schedules stored only on one map and that map active, native schedule creation through the card succeeds and the new plan appears in MyDyson. The maintainer confirms the new upstream room-selection support as successful and subsequently reports a successful live edit of an existing native schedule. The exact edited fields were not specified, and the later edit is not part of the attached MQTT capture. With schedules on both maps, hass-dyson consistently marks the list out of sync and toggling schedules does not recover synchronization. The same warning appears with schedules only on A while empty B is active. The native list shows both maps' plans on either map; toggles remain live and functional while creation is blocked. These reports establish positive room-selection creation, app visibility, native editing and toggle acceptance within the exercised scope; the detailed room/settings edit matrix, physical execution and full CRUD matrix were not separately reported. The cross-map synchronization failure blocks the remaining multi-map creation tests.

The supplied `home-assistant_hass_dyson_2026-12-13T22-43-40.828Z.log` now establishes map-specific robot summaries on this RB05: A reports `total=6` at 23:37:39.800 (line 635); switching to empty B yields `total=0` at 23:38:01.280 (1252), followed by the drift warning (1256). Adding a B plan yields `total=1` (2128), and switching back to A yields `total=6` (3266). Later, with B active, disabling an A plan succeeds (8824/8828) while B's count, enabled count and checksum remain unchanged (8840); disabling B's plan then changes its enabled count/checksum (8938). Times are the original UTC+01:00 local timestamps. This supersedes the earlier hypothesis about active-map summary scope for the tested device.

Tagged beta 8 source review confirms one device-wide `orders` dictionary, one synchronization flag/checksum and a comparison of the robot summary's `total` against `len(self.orders)`, without map scoping. The map-specific replies cannot match this combined count when plans exist on both maps, and switching to an empty map similarly compares zero against retained plans on another map. The sensor also publishes the combined list through `describe_order`, which omits each stored order's existing `map_id`. The raw capture does not expose the in-memory cache or the origin of every client command; count/cache mechanics follow the source and match the maintainer's observations. A focused sanitized excerpt and English upstream report are available locally under `artifacts/hass-dyson-569-multimap-*`. Card and integration both block explicit-room writes while out of sync; toggles omit `rooms`/`room_modes` and are not subject to that guard. No application guard was removed for this observation.

Still pending: repeated creation on different maps with varied selections/settings, MyDyson map-assignment checks, and the reproducible externally changed map that remains incorrectly reported by hass-dyson. Include unique and overlapping room IDs. The action has no expected-map parameter and its summary omits schedule map IDs; successful submitted-room readback is not proof of correct map assignment. See the [native schedule contract and live checklist](docs/hass-dyson.md#experimental-robot-schedules).

## Previous v1.11.0 validation - 13 December 2026

PR #60 review corrections add eight unit cases for dock-sensor identity changes during HA zone automation and saved-script create/edit reads, visible failure feedback, retained toggle/delete operations without a captured plan, and guarded nested hass-dyson script dispatch. The feedback follow-up separates operation lifecycle ownership from backend write validity: a rejected preflight read reports its error before clearing the busy state, while newer maps/configurations, detachments, cancellations, dialogs, operations and header feedback remain untouched. Existing saved-zone coverage now starts a ready script and checks the exact `hass_dyson.start_target_clean` payload before testing wrong-map rejection. Edge `hass-zones-browser` covers same-connection, same-map hash changes, disabled stale exports/starts, visible Reload, recovery with new verified PNG bytes and preserved metric targets. It also reproduces a dock rename during each save preflight, checks the visible header/dialog error with no write, and verifies a subsequent manual save after restoring the identity. `zone-viewport-browser` covers fitting an outlying legacy 50 cm target before framing, alongside all sixteen upstream/card orientations. These suites pass Modern/Classic at 375/900 px; the primary-adapter `zone-browser` and HA schedule/saved-zone reliability regressions also pass. These are offline checks; no new live acceptance is implied. Version remains 1.11.0.

Release **v1.11.0** grouped the hass-dyson rectangular cleaning, YAML/saved-zone/HA zone plans, HA room schedules, reported room values, selected-order numbering and automatic floor-plan framing with the shared regional weekday display. Package metadata, the README, current guides and the generated bundle were aligned to 1.11.0 for that release. Historical release records retain the versions and test counts from their original runs.

Schedule weekdays now follow `hass.locale.first_weekday` across the overview, accessibility descriptions and all creation/edit dialogs. Five new unit cases cover explicit days, regional language defaults, legacy/missing browser week data, invalid/missing preferences, card-language independence and canonical selected-day values. The dedicated `schedule-weekdays-browser` passes in Edge with both adapters, Modern/Classic and 375/900 px: live Monday/Sunday/automatic changes, correct labels/highlights, initial keyboard focus, native editors, HA room and zone creation/editing, retained selections and unchanged automation weekday IDs. Automated actions use offline fixtures; no real robot or HA schedule was changed by these checks. The maintainer subsequently confirmed that the regional weekday display looks good and works in the live HA installation. This confirms the exercised setup; the full locale/browser matrix retains its separate offline coverage. Included in v1.11.0.

The hass-dyson planner no longer repeats its order/settings explanation above Save/Start. The existing browser flow checks its absence in Modern and Classic; the explanation remains in the visual editor. Header feedback and contextual schedule/dialog guidance retain the shared primary-adapter behavior. The full check and hass-dyson/header-notice/schedule-feedback browser regressions validate this UI cleanup without real robot actions.

The v1.11.0 suite passed **419 unit tests**, including eight PR #60 review cases, five regional schedule-weekday cases, five viewport/content-detection cases, eight hass-dyson HA room schedule cases, two hass-dyson reported-room-setting cases, six hass-dyson target-clean cases, a Czech locale/override/diacritic regression, eleven saved-zone reliability cases, twelve editor-selection cases, eleven HA description/diagnostic cases, twenty-five HA schedule reliability cases, four PR #55 regression cases, nine HA naming cases, nine primary-adapter HA room schedule cases, nine HA zone schedule cases, thirteen saved-zone script cases and saved-zone localization coverage, with a rebuilt bundle and smoke check. The companion integration's earlier development validation passed **449 tests**; this is a historical test count. Browser coverage and maintainer observations are recorded separately below.

The hass-dyson room planner now reuses the Dyson/HA schedule source choice. Eight unit cases cover scoped order capability and forward/reverse payload preservation, fully charged docked readiness, independent capabilities, snapshot/native isolation, exact native setting translations, repeated runtime guards, Save failure/map/readiness changes, strict metadata/readback and adapter/device/map filtering. The dedicated `hass-room-schedules-browser` flow passes Modern/Classic at 375/900 px for source choice, numbered forward/reverse selection, snapshot settings, create/toggle/edit/delete, multi-map filtering, HA-only creation and simulated sequential service dispatch. Existing primary-adapter HA room, hass-dyson native schedule and HA zone schedule browser regressions pass. These fixtures do not execute HA's actual Jinja/time scheduler. The maintainer subsequently confirmed successful room-plan tests and physical cleaning in multiple chosen room orders; the exact trigger method and dashboard-closed execution were not individually specified. Earlier successful live reports of zone scripts, automations and exported YAML retain their separate scope.

The `feat/hass-dyson-zone` branch adds source-shaped **hass-dyson v0.41.0-beta.5** fixtures; betas 6 and 7 preserve their published calibration/action contract. `tests/hass-zones.test.mjs` covers all sixteen combinations of upstream/card orientation, malformed transforms, image/map/identity/readiness guards, device locking, exact target settings, YAML and HA script/automation metadata isolation. `tests/hass-zones-browser.mjs` covers Modern/Classic at 375/900 px, missing-calibration recovery, original image-proxy bytes, retained geometry, saved-zone save/load/start, HA schedule creation and target starts during drying. Existing zone, saved-zone and HA zone-schedule browser flows are regression checks. Automated checks use offline fixtures; maintainer hardware observations are recorded separately below. Run these browser scripts with `BROWSER_CHANNEL=msedge` when Edge is the available Playwright browser.

### hass-dyson floor-plan framing trial - 12 December 2026

Only the hass-dyson zone planner opts into automatic content framing. Five unit cases cover near-white and transparent background handling, disconnected content, conservative full-image fallback, viewport rotation/expansion, bounded movement/minimum sizes and unchanged metric targets across all sixteen upstream/card orientations. The scanner preserves all visible components and does not infer room membership or reachability.

`tests/zone-viewport-browser.mjs` passes Modern/Classic at 375/900 px. An asymmetric synthetic floor plan reproduces large white margins and a separate marker. Every layout covers all sixteen upstream/card orientations, original PNG/hash retention, known metric saved targets, real pointer movement/resizing, a stable viewport and a constant-size grip. Keyboard input, untouched SVG geometry during HA telemetry, outlying saved-target visibility, canvas-read failure fallback and independently calculated simulated target-action coordinates are also checked. Before/after screenshots in `artifacts/zone-viewport/` were visually reviewed. Existing `zone-browser` and `hass-zones-browser` flows pass, including the primary adapter, saved-zone scripts, calibrated HA editors/automations and original map/readiness/hash guards. These automated checks sent no real HA or robot action.

The maintainer subsequently reported that the first live test looked good and was successful. This confirms initial acceptance on the tested real setup. Other floor plans, the complete rotation/mode matrix and saved-zone/automation edge cases were not individually reported for this framing change and retain their separate offline coverage.

### hass-dyson selected-order live acceptance - 12 December 2026

The maintainer ran multiple room calls in different chosen sequences and reported that both the emitted `zones` list and physical cleaning followed every selected order. A supplied example starts room 13 before room 12, while its `room_modes` object lists settings for 12 before 13. Settings-object key order is not used as the execution sequence. This confirms selected-order behavior on the tested Spot+Scrub AI with the current hass-dyson beta; it does not establish behavior for other models or native robot schedules.

The card now numbers selection for device-registry models `804`/`RB05`, in the planner and HA room editor. Other/unknown models retain unnumbered selection. The action format is unchanged: direct starts and HA plans already preserve click order. Unit/browser checks cover both directions and retain the generic adapter's unnumbered behavior.

The maintainer subsequently reported a positive live check of the numbered-selection UI. This supplements the repeated physical-order tests above; no broader model coverage is implied.

### hass-dyson beta 7 immediate floor-plan refresh - 12 December 2026

After installing **v0.41.0-beta.7**, the maintainer reports that switching maps now loads the new current calibrated floor plan in the Lovelace card within roughly one second. This supersedes the beta 6 observation of waiting approximately 60 seconds. It is an observed result on the tested installation, not an instrumented benchmark or a guaranteed maximum.

The tagged beta 6-to-7 source comparison adds map-ID change detection on `CURRENT-STATE` / `STATE-CHANGE` and an immediate `async_schedule_update_ha_state(force_refresh=True)` after cache/transform invalidation. The published calibration fields, coordinate transform and action interfaces are unchanged. The existing card receives and verifies the new image/calibration normally; no card-side forced-refresh service, relaxed validation or timeout extension was added for this fix.

Sources: [beta 7 announcement](https://github.com/cmgrayb/hass-dyson/issues/557#issuecomment-7640343259), [tag comparison](https://github.com/cmgrayb/hass-dyson/compare/v0.41.0-beta.6...v0.41.0-beta.7).

### hass-dyson beta 6 review and live feedback - 12 December 2026

- On 11 December the maintainer supplied planning/session screenshots for a 108 x 125 cm target and confirmed that a saved HA script created through the card started the intended clean. The first target check used one spot and one mode.
- The maintainer subsequently reported correct HA automation behavior, successful execution of the exported YAML, and intended cleaning with multiple modes. The exact modes, mode/target combinations, automation trigger method and whether the dashboard was closed were not supplied; these reports establish positive initial acceptance within that scope.
- With the newly installed beta 6, the calibrated floor plan now consistently loads in the maintainer's tests. The remaining observation is a map switch: the integration's floor plan can take up to about 60 seconds to follow the reported map, during which the zone planner has no matching calibration and shows a loading error. The delay is a hardware observation, not a measured latency guarantee.
- Source review compared tagged beta 5 and beta 6. Beta 6 adds active persistent-map rendering and `dimensions.origin` handling through `libdyson-rest==0.18.0b1`. The emitted metric transform and fields are identical; the target-clean schema/handler are unchanged. No additional card payload, geometry or saved-plan migration is required. The upstream note about a separate card update is already covered by this feature branch's adapter work.
- The image source contains `_ACTIVE_MAP_REFRESH_SECONDS = 60`; invalidation can force an earlier metadata refresh. The card's short read retries and 12-second loading deadline explain why a legitimate map transition can outlast an initial load. It keeps matching map IDs, original image dimensions and image hashes as prerequisites, and can reload after matching calibration is published. A longer waiting state and replacing the beta-5-era "run a new clean" notice are follow-up UI improvements, not a beta 6 protocol requirement. Application behavior is unchanged by this review.

Sources: [beta 6 announcement](https://github.com/cmgrayb/hass-dyson/issues/557#issuecomment-7633332224), [tag comparison](https://github.com/cmgrayb/hass-dyson/compare/v0.41.0-beta.5...v0.41.0-beta.6), [active-map refresh/rendering](https://github.com/cmgrayb/hass-dyson/blob/v0.41.0-beta.6/custom_components/hass_dyson/image.py#L1284).

PR #59 introduced Czech language support for **v1.10.2**. It remains included in
v1.11.0; the historical validation below retains its original release version.

Current Spot+Scrub setup requires **UNsync3D Dyson Spot+Scrub integration v2.3.0
or newer**. Earlier version numbers and development-branch references below
describe the original test runs, not current installation requirements.

| Area | Current evidence/status |
| --- | --- |
| hass-dyson reported multi-map room settings | Two new unit cases cover all four reported values, external changes, draft presentation and missing/unknown/unsupported/restored/foreign-room/offline readings. Existing cases retain exact explicit-write payloads, backend confirmation precedence, map/lifecycle isolation and failure handling. The expanded `hass-maps-browser` passes in Edge with Modern/Classic at 375/900 px and light/dark appearance, checking populated controls, external updates, local draft preservation, fallback values, Save/Start and map transitions. Mobile populated-control screenshots reviewed. Existing `hass-dyson-browser` and `batch-browser` regressions pass. Display uses the latest HA select report; selects have no map ID and may lag a floor switch. No live HA confirmation is recorded for this change; included in v1.11.0 |
| Czech language and v1.10.2 preview | Matching keys/placeholders across all five dictionaries and a dedicated Czech locale/override/diacritic case pass. Edge language coverage checks Czech planner/editor selection, automatic `cs-CZ`, retained drafts and original option values, Modern/Classic at 375/900 px and compact Info tabs at 375/450/732 px. The real preview page passes at 390/1100 px, including Czech toolbar/editor synchronization. Screenshots reviewed; no separate live HA or native-speaker acceptance is recorded |
| PR #56 review corrections | Nine additional unit cases cover preserved offline robot identity without live CLEAN_AREA metadata, missing states, loading/completed registries, competing eligible robots, removed/disabled identities and real adapter changes, plus room/zone confirmation after immediate/manual recovery of disabled automations and enabled-readback checks for new creations. The expanded editor and HA schedule reliability browser suites pass in Edge with Modern/Classic at 320/900 px; saved-zone reliability also passes. The maintainer subsequently reported no errors during follow-up live testing of the corrections; exact injected lost-response/readback-outage scenarios remain covered by simulation |
| Saved-zone reliability | Eleven simulated HA cases cover stable draft IDs, immediate lost-response recovery, failed readback followed by manual retry, rejected writes, conflicting fields/notes/actions, explicit 404 handling, context changes and preservation of running scripts. Creation/edit/deletion confirm the affected ID alongside unsupported templates on the same map, another map or another robot; failed target reads and stale entities still block confirmation. The dedicated Edge browser suite passes Modern/Classic at 320/900 px for lost responses/readback outages and create/edit/delete alongside an unsupported template on the same/other map. The maintainer subsequently reported a successful follow-up live test; exact lost-response/readback-outage recovery remains covered by simulation |
| Editor integration selection | Twelve unit cases execute the source editor's real change listener and config-changed event. They cover equivalent choices for all three adapters, missing live capabilities/states, loading/completed registries, repeated selections, competing or removed/disabled identities and actual robot/adapter changes. Edge browser coverage passes for three adapters in Modern/Classic at 320/900 px, preserving full emitted config, room order/exclusions and visible robot selection without live CLEAN_AREA metadata, while still clearing incompatible mappings on actual changes. The maintainer confirmed the Automatic / Spot+Scrub / Automatic workflow passed live with mappings retained and subsequently reported no errors during the PR #56 follow-up live test |
| Scheduler dialog scroll stability | A dedicated Edge browser regression covers native/HA room schedules, HA zone schedules and saved zones in Modern/Classic at 320/900 px. It reproduces the original jump under burst HA updates and delayed image responses, then verifies retained scroll, nested map focus, edited names, a stationary Save press/release across another update, exactly one submission and fresh-dialog scroll reset. Existing naming, saved-zone, HA room/zone and both-adapter feedback browser suites pass. The maintainer confirmed no unexpected behavior during live testing. A pre-existing legacy review fixture failure is recorded below |
| External HA automation deletion | The maintainer confirmed that deleting an automation directly in Home Assistant removes the corresponding card entry without an error message or other notification |
| Saved-zone description notes | Five additional unit cases cover marked descriptions, formatted JSON, discovery/map scope, note preservation through editing, direct starts/deletion, stale-note conflicts and strict script validation. The saved-zone browser suite passes in Edge with Modern/Classic at 320/900 px, including notes during load/edit/start/delete and automatic failure/recovery without reloading. The maintainer confirmed successful live testing across the saved-zone combinations exercised, with no unexpected behavior, including starting a template with an extended description directly from the card |
| HA schedule description notes and diagnostics | Eleven unit cases cover v1/v2 room/zone descriptions, notes before/after marked metadata, quoted/nested JSON, note preservation through edits/toggles, stale-note conflicts, strict executable/metadata checks, named and escaped diagnostics with HA editor links, failure recovery and minimum/exact counts. Edge browser coverage passes Modern/Classic at 320/900 px in four languages, including edit/remount, same/other-map failures, separate diagnostic reasons and count recovery. Screenshots reviewed. The maintainer subsequently confirmed successful live testing across the room and zone schedule combinations exercised, with no unexpected behavior |
| HA schedule reliability | Twenty-five simulated HA cases cover stable draft IDs, lost POST responses, failed readback/manual retry, rejected writes, conflicts, strict 404 handling, context changes and confirmation of rediscovered disabled automations. New creations still require enabled readback. Room/zone confirmation works alongside customized plans on the same/other map or another robot; failed target reads and stale entities still block confirmation. The expanded reliability browser suite passes in Edge with Modern/Classic at 320/900 px. Maintainer live testing confirmed normal workflows, independent operation alongside an unrecognized description and creation after reconnect, with no errors reported in the PR #56 follow-up live test. Exact injected lost-response/readback-outage scenarios remain covered by simulation |
| PR #55 review corrections | Four unit cases cover source-isolated native creation confirmation, rejection before draft mutation, exact supported values with mode-specific capability checks, and capability loss during a camera read. Edge browser regression passes Modern/Classic at 320/900 px for external-start Pause/Home controls, modal closing, cancelled late loads, missing saved options, exact supported settings, capability loss during/after image loading, tab persistence and explicit replacement/recovery. Existing saved-zone, naming, native schedule, HA zone and zone-planning browser regressions also pass. These are simulated HA checks; separate live edge-case confirmation is pending |
| Automatic HA schedule names and separate zone labels (v1.10.0) | Nine unit cases cover fixed-prefix formatting, Unicode/length limits, metric dimensions, v1/v2 recognition, external aliases, strict metadata, editor modes, room order, label/mode readback and saved-script isolation. Edge browser coverage passes Modern/Classic at 320/900 px for automatic/manual names, independent zone labels, resets using current values, resizing, room order, external HA renames, stable IDs, v1 preservation/remount and retained focus. Screenshots reviewed. Existing HA room/zone, saved-zone and native Spot+Scrub schedule browser regressions pass. Maintainer live testing on 5 December confirmed creation, renaming, switching back and forth during the naming workflow, and starting; no incorrect behavior was observed. See [naming contract](docs/spot-scrub-schedules.md#automatic-ha-schedule-names-and-zone-labels) |
| Dyson/HA room schedule choice (v1.10.0) | Nine unit cases cover persisted room automations, complete settings snapshots, validation/ownership, permissions/context/concurrency, mixed map/robot discovery, native defaults, stored-versus-live values, capability separation and confirmed deletion. Edge browser coverage passes Modern/Classic at 320/900 px for creation choice, required name, settings/order, coloured room chips, fixed edit types, bidirectional toggles, alias changes, edit/delete, map filtering, remount, external-map editor cancellation, rejected writes and simulated dispatch of the stored service action. Screenshots reviewed. Existing native Spot+Scrub, hass-dyson, HA zone and saved-zone browser regressions pass. Live HA room schedule execution is pending; see [contract and API boundary](docs/spot-scrub-schedules.md#home-assistant-room-schedules) |
| Saved zones as HA scripts (v1.10.0) | Eight unit cases cover persisted scripts, strict ownership, stable entity identity, map/readiness checks, permissions, stale/context/concurrent changes, schedule isolation and confirmed deletion. Edge browser coverage exercises Modern/Classic at 320/900 px: creation type selection, required names, geometry/settings, load versus direct script start, local draft isolation, edit/delete, fixed edit types and map filtering, with additional remount, external-map and rejected-deletion checks. Screenshots reviewed. Maintainer live testing on 5 December confirmed script creation, direct starts via Play, bidirectional name synchronization, editing, deletion including the HA script, and filtering to the active map. Remaining edge cases need separate live checks; see [live acceptance](#saved-zone-live-acceptance---5-december-2026) and [saved zones](docs/zone-cleaning.md#saved-zones) |
| HA zone schedules (v1.10.0) | Nine unit cases, including saved-mode name-chip colours, and Edge browser coverage exercise persisted automations, ownership, permissions, concurrent/stale changes, map filtering, metric reprojection and shared Modern/Classic controls at 375/900 px. Screenshots reviewed. Maintainer live testing on 5 December confirmed creation of the HA automation, display in Schedules, zone cleaning at the configured time, bidirectional enabled-state synchronization, editing with a changed zone, deletion of the HA automation, and filtering to the active map. Wrong-map/non-ready execution skips, external map changes during editing, reload/restart persistence and clock changes remain separate live checks. See [live acceptance](#ha-zone-schedule-live-acceptance---5-december-2026) and [HA schedule contract](docs/spot-scrub-schedules.md#home-assistant-zone-schedules) |
| hass-dyson selected schedule rooms | Four additional unit cases cover per-entry complete/partial/empty/legacy metadata, invalid optional fields, escaped reported names, unchanged write payloads and colour isolation when schedule map identity is unknown. The schedule browser flow passed in Edge, including new chips at 375/900px and partial/empty fallback states. Source contract follows hass-dyson v0.40.1-beta.3. Maintainer live testing confirmed selected rooms display correctly in Lovelace |
| Planning estimates and session countdown | Unit checks cover supported modes, mixed plans, missing data, timer transitions and reload guards. Browser checks cover ticking, pause/resume, four languages, responsive layout, overrun, end/external starts and an actual uncached reload. Maintainer confirmed estimates closely match MyDyson and Ctrl+F5 retains the active countdown |
| Room-chip reload recovery | Unit checks cover optional estimates, invalid stored rooms, map/session mismatch and legacy snapshots. Browser checks cover uncached disconnect/reload with one and two passes, retained order, hidden unsupported countdown, end cleanup and external-start isolation. Maintainer confirmed room chips remain after reloading in live Home Assistant on 4 December 2026 |
| Zone automation YAML export | One additional unit case checks exact start/export data across all modes, repetitions and rotations. Browser checks cover Modern/Classic at 320/375/900px, four languages, clipboard success/fallback/failure, retained drafts, keyboard access, readiness independence and map/session invalidation. Screenshots visually reviewed; live HA acceptance pending |
| v1.8.0 preview integration colour controls | Backend regression and public-page browser checks passed for live path colours, retained planner/schedule drafts, reset, offline/map persistence and adapter gating at mobile/desktop widths in light/dark appearance. Prepared locally; publication is separate |
| Vacuum then Mop two-colour markers | Three additional unit cases and the dedicated browser suite passed for ordered phase colours, flat accent averaging, split rings/neutral centres, paired dots, Classic indicators and whole-marker fallback/recovery. Reproduces the maintainer's 04:00 bedroom/11:00 kitchen examples in both themes at 320/900px in light/dark appearance. Maintainer confirmed the expected appearance with planner/schedule screenshots |
| Optional cleaning-mode room colours | Eight new unit cases and the dedicated browser suite passed for trusted palette discovery, gated editor options, planner/schedule draft isolation, missing settings, partial palettes, loss/recovery and unsupported adapters. Modern/Classic at 320/900px in light/dark appearance. Maintainer confirmed live propagation of integration colour changes, with Modern planner screenshots |
| Standard/custom room colours and neutral selection circles | Twelve colour unit cases and the dedicated browser suite passed, including all three adapters, saved preferences, reset, map scope and schedule matching. Modern/Classic at 320/900px in light/dark appearance. Maintainer confirmed multiple workflows with all three adapters, restoration of Standard colours, retention of custom colours and corresponding schedule behaviour |
| Skip current room in the session footer | Six unit tests and the dedicated browser flow passed, including non-room job rejection and paused Skip/Resume modes in the simulation; icon-only translations and equal-width groups checked in Modern/Classic at 300–900px. Initial maintainer live acceptance is positive; full hardware coverage remains pending |
| Outside-settings notice after a submitted clean | Five readback unit cases and browser regression passed, including submitted values arriving after the start timeout and a newer local edit; unrelated changes and unsubmitted drafts across external sessions retain conflict warnings |
| Interactive preview with three adapter profiles | Seven backend/asset tests and mobile/desktop browser flows passed; sample PNGs and responsive light/dark layouts visually checked |
| Schedule checkmark circles and card menu targets | Unit/browser checks passed; appearance and operation confirmed live on a laptop and iPhone 15 Pro Max |
| Schedule menu accessible room descriptions | Chromium accessibility-tree checks passed; physical screen-reader testing not performed |
| Map selection in HA/Lovelace and MyDyson | Maintainer live confirmation in both directions |
| Single-map button visibility | Deleting B hides the button; creating another map restores it, confirmed live |
| Schedules and availability per map | Confirmed live in both integration and card |
| Stationless camera bounds | Corrected camera looks good in maintainer live check; original raw dock value remains uncaptured |
| Map-switch notice in the header | Unit/browser checks passed; separate live confirmation was not reported |
| Zone tab and automatic floor-plan loading on map changes | Unit/browser checks passed; maintainer live acceptance confirmed |
| v1.7.1 map visibility, chips and editor | Unit/browser checks passed; maintainer live acceptance pending |
| Compact map chips without draft reminders | Maintainer confirmed appearance and operation in a live test |
| Saved-map display order and editor arrows | Unit/browser checks passed; maintainer live acceptance pending |
| hass-dyson reported-map room-start fallback | Unit/browser checks passed; initial maintainer live check positive, detailed acceptance pending |
| hass-dyson multi-map room overrides and Save | Unit/browser checks passed; initial maintainer live check positive, detailed acceptance pending |
| Per-map rotation in session images and Zone selection | Unit/browser checks passed; initial maintainer live checks successful, full acceptance pending |
| Automatic old-map room-draft reset | Unit/browser checks passed; maintainer live acceptance pending |
| PR #40 review corrections | Unit/browser checks passed; initial maintainer live check reported no new errors |
| Robot fault-text localization | Integration descriptions are passed through; English texts for 2509/2510 remain a deferred follow-up |
| Fresh-room discovery before a first clean | Integration regressions passed; live creation check pending |
| Idle off-dock retry with retained placement faults 2509/2510 | Integration regressions passed; corrected HA/card retry still needs live acceptance |
| Stationless cleaning → Pause → Home search | Known Dyson behavior also observed in MyDyson; pause and manual docking recovery confirmed |

Additional integration/map checks are listed in [the map notes](docs/spot-scrub-maps.md#remaining-live-checks). Entries below are chronological records and retain their original versions/test counts; an old pending statement does not supersede a later confirmation.

## v1.10.2 Czech language release preparation - 8 December 2026

PR #59 adds Czech (`cs`) to the bundled card and visual editor. The preview
now offers **Čeština** in Appearance & layout, with language selection kept
in sync with the real card editor. Package metadata, lockfile, README, current
guides, changelog, testing header and generated bundle are aligned to v1.10.2.
The card has no separate UI version badge. Historical evidence below retains
the versions and test counts from its original validation.

`npm run check` passes all **385 unit tests**, builds the **v1.10.2** bundle
through `npm run build` and passes the standalone bundle smoke check. The
existing dictionary parity check includes Czech; the added unit case covers
regional/legacy HA locales, per-card overrides, structured message parameters,
diacritics and unchanged external data.

`tests/languages-browser.mjs` and `tests/preview-browser.mjs` pass in Edge.
Czech coverage includes the translated planner and editor, automatic `cs-CZ`
selection, preserved room drafts/names, original cleaning-mode values, both
directions of preview/editor language selection and responsive Modern/Classic
layouts. Czech screenshots at 375/900 px were visually reviewed; the compact
Info tabs also fit at 375/450/732 px. These checks use simulated HA data.
Native-speaker review and separate live Home Assistant acceptance remain open.

## PR #56 review corrections - 6 December 2026

Both review findings were reproduced against the unchanged PR head. A configured
generic HA robot could disappear from the integration selector after losing its
live `CLEAN_AREA` capability, clearing its mappings even though the resolved
adapter was unchanged. Separately, a saved automation disabled in HA before a
manual creation retry remained correctly disabled but failed UI confirmation
because that request still required an enabled state.

The editor now shares its selectable robot list between the change guard and
dropdown. It retains only the configured, enabled registry identity for an
equivalent adapter choice. Other unsupported robots remain excluded, completed
registries remain authoritative and actual robot/adapter changes retain their
reset behavior. Three additional editor cases cover unavailable/missing/changed
live states, loading and completed registries, competing eligible robots,
removed/disabled identities, explicit HA rooms on a Dyson and real adapter
changes.

The HA automation writer reports whether creation wrote a new configuration or
rediscovered an identical saved one. Only rediscovery removes the enabled-state
requirement from creation confirmation, preserving any current on/off state
without another write or toggle. Six additional room/zone cases exercise
immediate lost-response recovery, manual retry after failed readback and the
unchanged enabled-state requirement for genuinely new creations. The targeted
regressions for both reported failures failed before the production corrections.

`tests/editor-integration-browser.mjs` passes for all three adapters in
Modern/Classic at 320/900 px, including missing live `CLEAN_AREA` metadata,
retained full configurations and visible robot selection. The HA schedule
reliability browser suite passes enabled recovery at 320 px and externally
disabled recovery at 900 px for room/zone plans in both themes, followed by
toggle/edit/delete alongside an unrelated unsupported automation. The saved-zone
reliability browser suite also passes. `npm run check` passes all **384 unit
tests**, rebuilds the **1.10.1** bundle and passes its standalone smoke check.

The maintainer subsequently reported on **6 December 2026** that the follow-up
live test showed no errors. This records acceptance of the exercised workflows
after both corrections. Exact injected lost-response/readback-outage scenarios
remain covered by the automated simulations above; earlier maintainer acceptance
of the normal workflows remains recorded below.

## v1.10.1 release preparation - 5 December 2026

Package metadata, lockfile, README, current contract/adapter guides, changelog,
testing header and generated bundle are aligned to **v1.10.1**. The UI has no
separate version badge. Release notes summarize stable creation identities and
lost-response recovery for HA schedules and saved zones, target-specific
confirmation, description notes and diagnostics, dialog scroll retention and
preservation of editor mappings for equivalent adapter selections.

`npm run check` passes all **375 unit tests**, rebuilds the v1.10.1 bundle and
passes its standalone smoke check. The saved-zone reliability, saved-zone,
HA schedule reliability and scheduler dialog scroll browser regressions passed
in Edge with Modern/Classic at 320/900 px before version alignment. The maintainer
reported that the follow-up saved-zone live test also looked good. This records
the exercised live workflows; exact lost-response/readback-outage recovery is
covered by simulated HA failures.

## Saved-zone reliability validation - 5 December 2026

New saved-zone templates use the ID reserved when their editor opens. Before a
creation POST, the card checks that script key: an identical supported script
confirms a previous save without another write, an explicit 404 permits creation,
and other read failures or conflicting configurations stop the request. A failed
POST triggers one read under the same ID to recover a lost response. If readback
also fails, the open editor retains its ID for a manual retry. Rejected writes
are never repeated automatically, and rediscovery never starts the script.

Saved-zone list reads now record failures by script ID. Confirmation checks the
affected configuration and entity, independently of unrelated unreadable scripts.
The general list warning remains visible. Target read failures still prevent
confirmation, and deletion still waits for the script entity to disappear.

`tests/saved-zone-reliability.test.mjs` adds eleven cases for recovery/retry,
conflicting fields/notes/actions, explicit 404 responses, context changes during
preflight/recovery, running-script preservation, same/other-map and other-robot
confirmation, failed target reads, stale entities and warning recovery.
`tests/saved-zone-reliability-browser.mjs` passes in Edge with Modern/Classic at
320/900 px. It exercises real creation-type switches, a lost POST response plus a
readback outage, manual retry without a duplicate POST, and create/edit/delete
confirmation while an unsupported template on the same/other map retains the
list warning. The unrelated custom sequence remains intact; no cleaning command
or automation is created. Existing saved-zone, HA schedule reliability and
scheduler dialog scroll browser suites also pass. `npm run check` passes all
**375 unit tests**, rebuilds the **1.10.0** bundle and passes its standalone smoke check. Separate live
acceptance of these saved-zone safeguards was pending at that point.

The maintainer subsequently reported that the follow-up live test looked good.
This is maintainer-reported acceptance of the exercised workflows; exact
lost-response/readback-outage recovery remains covered by the simulations above.

## Editor integration selection validation - 5 December 2026

Changing from Automatic to the already resolved adapter no longer clears card
mappings. The editor first resolves any compatible replacement robot, then
compares both the final robot entity and resolved adapter ID with the previous
configuration. Equivalent choices retain manual camera/room/mode/start mappings,
room order and exclusions, map preferences and unrelated display settings.
Actual robot/adapter changes still reset incompatible assignments and room
preferences; map preferences continue to reset when the robot entity changes.

`tests/editor-integration.test.mjs` adds nine cases using the original source
listener and commit/config-changed path with rendering isolated for Node. All
three adapters are covered, including omitted/explicit Automatic, both directions
of equivalent and actual adapter changes, offline metadata, registry-loading
metadata fallback, repeated robot/adapter choices, robot changes, compatible
replacement selection and an authoritative registry with no replacement.

`tests/editor-integration-browser.mjs` passes in Edge for all three adapters,
Modern/Classic and 320/900 px. Real selection events preserve the complete emitted
configuration and displayed room order/exclusions, including offline choices.
Different robots clear their old assignments/map preferences; a genuine adapter
change on the same Spot+Scrub vacuum still clears incompatible assignments.
The editor emits no robot commands. Existing editor-session preview checks also
pass. `npm run check` passes all **364 unit tests**, rebuilds the **1.10.0** bundle
and passes the standalone smoke check.

The maintainer subsequently confirmed the live test passed for switching from
Automatic to Spot+Scrub and back to Automatic, retaining the configured room
order, exclusions and manual mappings. This is maintainer-reported acceptance of
that workflow, separate from the broader simulated adapter coverage above.

## Scheduler dialog scroll validation - 5 December 2026

The scroll jump was reproduced before the change with
`tests/schedule-dialog-scroll-browser.mjs`: burst HA updates replaced a scrolled
zone editor and its calibrated map. While the replacement image loaded, the
temporary loss of content height clamped the scroll position before the existing
frame restoration could recover it.

An open dialog now retains its scroll container. Background changes preserve
unchanged controls, including a Save button under an active mouse press. Form
updates keep the calibrated zone component mounted while replacing surrounding
fields. Focus and selection restoration avoid scrolling the dialog. A newly
opened dialog still starts at the top.

The dedicated Edge regression passes sixteen combinations: native and HA room
schedules, HA zone schedules and saved zones, each in Modern/Classic at 320/900
px inside a fixed-height dashboard card. It includes local name edits, delayed
image responses, successive HA updates, nested editor focus, stable Save
coordinates, mouse-down/update/mouse-up, exactly one successful save and reopening
at the top. Existing HA naming, saved-zone, HA room/zone and both-adapter schedule
feedback browser suites also pass. `npm run check` passes all **355 unit tests**,
regenerates the **1.10.0** bundle and passes its standalone smoke check.

The maintainer subsequently confirmed live testing of the scroll correction with
no unexpected behavior. A separate live check confirmed that deleting an
automation directly in Home Assistant removes the corresponding card entry
silently, without an error message. These are maintainer-reported observations,
separate from the automated simulations above.

The older `tests/schedules-review-browser.mjs` passes its Modern/Classic scrolling,
Spot+Scrub session-control and partial-list deletion sections, then stops at the
Spot+Scrub stale-map creation fixture: it attempts to click a creation button
disabled by the map-scoped sensor guard. The same failure was reproduced against
the unchanged `e69fa56` bundle served through a test-only route override. That
fixture issue predates this change; the newer dedicated scroll and feedback
suites provide the relevant coverage without weakening the map guard.

## Saved-zone description note validation - 5 December 2026

Saved-zone scripts now use the same marked-description parser as HA schedules.
Personal text before and after the single metadata block is retained when the
card edits a template. Loading and direct starts do not rewrite the description.
Unknown metadata, extra sequence actions/conditions and stale external edits
remain protected by the existing validation and concurrency checks.

Five new cases in `tests/saved-zones.test.mjs` cover notes, formatted JSON,
discovery/map scope, schedule isolation, preservation during edits, direct starts
and deletion, stale-note conflicts and unsupported script changes. The expanded
`tests/saved-zones-browser.mjs` passes in Edge with Modern/Classic at 320/900 px.
It adds notes while the library is open, exercises load/edit/start/delete with
those notes, and verifies that an unsupported sequence hides only that template.
Restoring the valid sequence automatically restores the entry and clears the
warning without a forced read or page reload. The HA schedule description browser
suite also passes. `npm run check` passes all **355 unit tests**, regenerates the
bundle and passes its standalone smoke check. Version remains **1.10.0**.

The maintainer subsequently confirmed successful live testing across the
saved-zone template combinations exercised, with no unexpected behavior.
Starting a zone template with an extended description directly from the card
was explicitly confirmed. This is maintainer-reported live acceptance of the
description-note extension, separate from the automated simulations above.

## HA description notes and diagnostic validation - 5 December 2026

`tests/ha-schedule-descriptions.test.mjs` passes eleven cases. Recognized v1/v2
room and zone plans accept free text before and after the single marked metadata
object. Quoted braces/backslashes and formatted JSON are handled without relaxing
metadata or executable configuration validation. Toggle leaves the description
untouched; edits preserve its surrounding notes from the fetched baseline.
Notes changed outside an open editor still produce a conflict.

Diagnostics distinguish unsupported configurations from failed reads, identify
each affected automation by name (falling back to its entity or stable ID), and
link to its HA editor. Names are escaped. A partial list keeps an amber badge
such as **≥3**, with localized minimum-count title and accessible label, while
full recovery restores the exact active-map count. Unavailable data supplies no
invented count. Saved-zone scripts retain their existing description contract.

`tests/ha-schedule-descriptions-browser.mjs` passes in Edge with Modern/Classic
at 320/900 px in English, German, Dutch and French. Real edit/toggle actions,
remount discovery, note preservation, named links, unsupported/read-failure
messages, other-map failures and count recovery are covered. Screenshots were
reviewed. Existing reliability, HA room/zone, naming, native Spot+Scrub schedule
and saved-zone browser suites also pass. All **350 unit tests**, bundle generation
and standalone smoke checks pass via `npm run check`. Live acceptance of the new
note/diagnostic behavior is pending. Version remains **1.10.0**.

The maintainer subsequently reported successful live testing across the room
and zone schedule combinations exercised, with no unexpected behavior. In the
then-unchanged saved-zone script format, appending `test` still hid that template
and raised a warning while other templates remained visible. Removing the word
automatically restored the template and cleared the warning without manually
reloading. The saved-zone extension recorded above addresses that separate case;
its successful live acceptance is recorded in the
[saved-zone note validation](#saved-zone-description-note-validation---5-december-2026).

## HA schedule reliability live acceptance - 5 December 2026

The maintainer tested the two reliability corrections before description-note
support was added and reported no unexpected behavior across the normal schedule
workflows exercised. Adding the word `test` to an HA automation's description
made that plan unrecognized, while other plans stayed visible, switchable and
editable. The separate list warning remained. Removing the word restored the
plan, cleared the warning and restored the exact count badge. This confirms
that the problematic entry no longer blocks confirmation of unrelated changes.

Creation after restoring the connection also succeeded normally. The exact
committed-write/lost-response scenario continues to be covered by the controlled
API/browser simulations. These maintainer observations are separate from the
new description/diagnostic implementation and its pending live acceptance above.

## HA schedule reliability corrections - 5 December 2026

`tests/ha-schedule-reliability.test.mjs` passes nineteen cases. Seven isolate
confirmation to the affected ID while retaining list warnings and requiring
target readback/entity removal. Twelve cover room/zone draft identities,
recovery after committed writes with lost responses, readback outages followed
by manual retry, rejected writes, differing/customized stored configurations,
explicit-404/context guards and disabled-state preservation. No write is retried
automatically, and a manual retry reuses the original draft ID.

`tests/ha-schedule-reliability-browser.mjs` passes in Edge with Modern/Classic at
320/900 px. Real Save clicks reproduce a committed write followed by both a lost
response and a failed recovery read; a second click finds exactly one automation
without another POST. Source switching retains the room draft ID. Toggle, edit
and delete then confirm while an extended automation on the same or another map
keeps the separate list warning. Existing HA room/zone, naming and saved-zone
browser suites also pass. All of these checks use simulated HA; separate live
edge-case acceptance is pending. `npm run check` passes all **339 unit tests**,
rebuilds the bundle and passes its standalone smoke check. Version remains
**1.10.0**.

## v1.10.0 release preparation - 5 December 2026

Package metadata, lockfile, README, current contract/adapter guides, changelog,
testing header and generated bundle are aligned to **v1.10.0**. The release
contains automatic HA names and separate zone labels, the Dyson/HA room schedule choice, HA zone schedules, saved-mode
name-chip colours and saved-zone scripts. Earlier
validation records retain the versions of the builds that were actually tested.
The existing UI has no separate version badge.

`npm run check` passes all **320 unit tests**, rebuilds the v1.10.0 bundle and
passes its standalone smoke check. Automatic HA names, HA room schedule choice, saved-zone, HA zone schedule, native Spot+Scrub
schedule, Zone, zone YAML and zone map-switching browser regressions pass in
Edge. The Zone footer now uses an icon-only folder instead of permanent Reload;
its browser check covers automatic tab reload and error-only retry with draft
retention. The version remains unchanged. Maintainer live testing now confirms
saved-zone script management and map filtering as well as the HA schedule
workflow. The exact confirmed behaviors and remaining checks are recorded below.

## PR #55 review corrections - 5 December 2026

Verified the three findings from the [CodeRabbit review](https://github.com/FutuRazor/dyson-cleaning-planner-card/pull/55#pullrequestreview-6201044754)
against the reviewed head `7617f46` and corrected them locally:

- Entering session view closes the saved-zone library and cancels its pending
  load owner. The visible library still makes planning inert, while an external
  session leaves Pause and Home operable. Cancelled load replies cannot later
  overwrite the draft when the robot returns to planning.
- A saved-zone load checks relevant cleaning settings before modifying the
  current draft. Imported values are retained through later capability changes
  and tab remounts; Start remains blocked until valid options are restored or
  explicitly chosen. Script configuration is never rewritten by loading.
- Native creation confirmation counts only newly added native entries, including
  legacy adapter rows without a source label. A concurrent matching HA room
  schedule cannot supply or invalidate that confirmation. HA confirmation is unchanged.

`tests/pr55-review.test.mjs` adds four cases. The new
`tests/pr55-review-browser.mjs` passes in Edge with Modern/Classic at 320/900 px,
including actual simulated Pause/Home dispatch and delayed API/camera responses.
Existing saved-zone, HA naming, native Spot+Scrub schedule, HA zone schedule and
zone browser suites pass. These checks use simulated HA; the new edge cases
still need separate live confirmation. Version remains **1.10.0**.

## Automatic HA naming validation - 5 December 2026

The naming unit suite adds nine cases. The new
`tests/ha-schedule-names-browser.mjs` passes in Edge with Modern/Classic at
320/900 px. It checks creation without typing names, independent zone chip text,
manual overrides, resets based on edited days/time/geometry, room order, external
HA alias changes, unchanged IDs, v1 preservation and remount discovery. The
calibrated editor remains mounted while typing, and input/reset focus is retained.
These are simulated HA checks. The version remains **1.10.0**.

The maintainer subsequently confirmed a successful live test covering creation,
renaming, switching back and forth during the naming workflow, and starting.
No incorrect behavior was observed. These are maintainer-reported observations,
separate from the simulated coverage above; the report did not separately enumerate
reload/restart persistence, external HA alias changes or preservation of older
plans. Saved-zone scripts retain their existing naming interface. Scheduled
actions, start guards and map switching behavior are unchanged.

## HA room schedule validation - 5 December 2026

`tests/ha-room-schedules.test.mjs` passes nine cases. The new
`tests/ha-room-schedules-browser.mjs` passes in Edge with Modern/Classic at
320/900 px. The native Spot+Scrub schedule, hass-dyson schedule, HA zone schedule
and saved-zone browser suites also pass, together with the map-scoped schedule
regression. All browser actions use simulated HA.
The new browser suite dispatches a persisted service action but does not execute
HA's time triggers or Jinja engine. The version remains **1.10.0**.

Live acceptance still needs to confirm:

- Creating a named HA room schedule leaves native plans and general preferences
  unchanged, displays the selected room chips, and contributes to the active-map
  badge/countdown.
- At the scheduled time, the robot cleans the selected rooms using the saved
  settings even if general room preferences changed after saving. Execution
  applies those saved values to general room preferences, as described in the editor.
- Toggle, alias changes, editing and deletion synchronize with HA, including an
  edit while disabled and deletion of the automation entity.
- Map filtering, external map changes while editing, wrong-map/non-ready skips,
  dashboard reload/HA restart discovery and clock changes behave as intended.
- Creating a Dyson plan still follows the existing native path and appears in MyDyson.

The current room API has no expected-map parameter. HA checks the saved map and
readiness immediately before calling it; the integration checks readiness,
fresh room IDs and map stability during its own request. A map change between
the HA condition and the integration capturing the current map remains an API
boundary. Closing it fully requires an integration change, as recorded in the
[room schedule contract](docs/spot-scrub-schedules.md#home-assistant-room-schedules).

## Saved-zone live acceptance - 5 December 2026

The maintainer confirmed the following in live Home Assistant testing:

- Saving a zone creates the corresponding HA script.
- Starting a saved zone directly with its Play button works.
- Renaming in the card updates the HA script name, and renaming in HA updates
  the name shown in the card.
- Editing and deleting saved zones work; deletion also removes the HA script.
- Switching maps shows only the schedules and saved-zone scripts belonging to
  the active map.

These are maintainer-reported observations, separate from the simulated tests.
The direct Play start was confirmed in a follow-up live test. Remaining live checks:

- Load it through the folder library without starting; adjust the local rectangle
  and confirm the stored script is unchanged until explicitly edited.
- Call the same script from another HA automation/button and confirm execution.
- Try a wrong active map and a non-ready robot through an external script caller;
  confirm the cleaning action is skipped without a map switch or retry.
- Change the script entity ID in HA, reload the dashboard and restart HA; verify
  discovery and stable script targeting. Name synchronization is already confirmed.
- Verify rejected/uncertain operations are reported without automatic retries.

## HA zone schedule live acceptance - 5 December 2026

The maintainer reported a successful first live test with the HA zone schedule
implementation before the v1.10.0 version alignment. The test build still
identified itself as **1.9.2**:

- Creating a schedule through the card created its HA automation.
- The zone was cleaned at the requested time.
- Switching the automation in HA updated the card, and switching it in the card
  updated the automation's enabled state.
- Editing with a changed zone worked.
- Deleting the schedule also removed the HA automation.

After adding saved-zone scripts, the maintainer repeated the zone schedule
workflow: creation, display in Schedules, automatic start, bidirectional
enabled-state synchronization, editing and deletion all worked. Switching maps
also correctly filtered both schedules and saved-zone scripts to the active map.

These observations validate the core workflow on the maintainer's installation;
they do not extend the simulated coverage to other HA versions or robot models.
Remaining live checks are a wrong active map, a non-ready robot, an external map
change while editing, discovery/enabled-state persistence after dashboard reload
and HA restart, and execution around clock changes. No automatic map switching
was added or tested.

## v1.8.1 release preparation - 1 December 2026

Package/lock metadata, README/banner query, current guide headers and the
generated bundle identify **v1.8.1**. The changelog assigns zone automation YAML
export and its `</>` icon correction to this release; the unbundled Dreame
experiment remains under Unreleased. The card has no separate UI version badge.
Earlier validation entries retain the versions used for their original runs.

Validation: `npm run check` passed **257 unit tests**, rebuilt **v1.8.1** and
passed the standalone bundle smoke check. Version assignment is prepared locally.
Browser and maintainer evidence for the feature is recorded below.

## Zone automation YAML export - 1 December 2026

The zone settings footer now opens a YAML view in the same overlay, with a
localized dimensions/settings summary, read-only selectable action, Back, Close
and Copy controls. The adapter shares one payload builder between export and
Start, preserving robot metres, inverse map rotation, negative coordinates,
coordinate precision, quoted map IDs and mode-specific setting defaults. Export
and copy call no HA actions. Verified selection and relevant settings are
required, while momentary start readiness is independent. Map/robot/camera/
rotation changes, loading and component removal clear the export and prevent
late clipboard feedback from appearing in a newer view.

`npm run check` passed **257 unit tests**, rebuilt **v1.8.0** without changing the
release version, and passed the standalone bundle smoke check. The new
`node tests/zone-yaml-browser.mjs` checks Modern/Classic at 320/375/900px in dark
mobile/light desktop appearance, all four languages without YAML mutation, exact
exported settings, horizontal code scrolling, a fully visible Copy button,
keyboard wrapping through the text field, exact clipboard text, plain-HTTP
fallback, denied-copy/manual selection, temporary confirmation, retained drafts,
start-readiness independence, invalid contexts and map changes during a pending
copy. Preview icons render the code/back/copy/check controls, including the live
confirmation change. Screenshots are saved under `artifacts/zone-yaml/`.

The existing zone, keyboard and extended map-switch suites also passed. The zone
browser fixture now scrolls pointer targets into view
under the current preview toolbar and explicitly finishes its simulated cleaning
session before checking map guards; its original-image assertions inspect zone
requests separately from the live session camera. Map-switch coverage checks that exports are
cleared by map/session transitions and regenerated with the confirmed map ID.
Browser runs use Edge/Chromium (`BROWSER_CHANNEL=msedge` on Windows). The optional
WebKit run could not start in this Windows environment: the requested browser
revision was absent and the installed alternative exited during launch. No
Safari or live Home Assistant acceptance is claimed. All commands use local
simulated data; none reach a real robot.

## v1.8.0 release preparation - 30 November 2026

Package/lock metadata, README/banner query, current documentation headers and
the generated bundle identify **v1.8.0**. Historical test entries retain the
versions used for their original runs. Room colour changes are grouped under
v1.8.0 in the changelog; the unbundled Dreame experiment remains under Unreleased.
The card still has no UI version badge.

The preview now exposes three simulated integration path-colour inputs inside
Appearance & layout for Spot+Scrub. They update the palette through the demo
backend and preserve local planner/schedule drafts. Map/offline transitions retain
these colours; Reset demo or another profile restores the initial palette.
Unsupported adapters hide the panel. The real card editor continues to provide
Standard/Custom room colours across all three adapters.

Validation: `npm run check` passed **256 unit tests**, rebuilt v1.8.0 and passed
its standalone smoke check. The added preview backend case verifies live updates,
profile isolation, invalid input, map/offline persistence and zero robot actions.
`preview-browser`, `preview-colors-browser`, `room-colors-browser` and
`sequential-colors-browser` passed against the prepared bundle. The public-page
colour test covers 390/1100px in light/dark appearance, live changes with open
planner/schedule drafts, mode persistence, reset and adapter gating. Documentation
validation resolved **66 local links/anchors**, including a corrected settings
translation anchor. A second build produced the same bundle SHA-256.

This is local release preparation on `feat/room-colors`; no tag, GitHub Release,
push, merge or public-preview deployment is performed by these checks.

## Vacuum then Mop two-colour markers - 30 November 2026

The fourth incremental step adds a sharp diagonal vacuum/mop ring around the
neutral number/checkmark centre. Schedule chips show two 9px dots, 3px apart, in
vacuum-then-mop order. The sequential marker uses a flat rounded sRGB channel
average for borders/backgrounds/native accents. Classic planner checkboxes keep
their native control with two phase dots beside it; schedule-editor circles use
the split ring in both themes. Both phase colours must be valid or the entire
marker falls back to one standard room colour. Equal colours still produce two
dots. Default and Custom never gain phase markers.

The maintainer's screenshots of the previous step showed the bedroom at 04:00
using its yellow standard colour and the kitchen at 11:00 using its green standard
colour for the same sequential mode. This was the documented intermediate
fallback, determined by room position, rather than two different mode colours.
The new fixture preserves those room positions, schedule times and preferences
but supplies distinct vacuum/mop colours so both sequential requests display the
same pair.

Validation: `npm run check` passed **255 unit tests**, rebuilt v1.7.3 and passed
the bundle smoke check. Three additional cases cover ordered/equal phase pairs,
flat averages, malformed/incomplete pair fallback and paired schedule markup.
`sequential-colors-browser` passed in Modern/Classic at 320/900px in light/dark
appearance. It checks diagonal gradients and neutral centres, Classic indicators,
paired-dot order/spacing without a third dot, schedule-draft isolation, fallback
to the original yellow/green room colours and recovery. The existing
`cleaning-colors-browser`, `room-colors-browser` and `schedules-layout-browser`
checks also passed. Dark mobile planner/schedule/editor screenshots were visually
reviewed. These automated checks use local simulated HA and send no robot actions.

Subsequent maintainer acceptance: the installed card shows the expected behaviour.
Supplied Modern planner screenshots show the neutral numbered centres, split
vacuum/mop ring and mixed room accent. The schedule screenshot shows matching
vacuum-then-mop dot pairs for the bedroom at 04:00 and kitchen at 11:00, alongside
single dots for the single-action requests. The maintainer explicitly confirmed
that changing colours in the integration updates the card live. Further planner
screenshots show the vacuum colour changing from magenta to light green and the
combined colour from red to yellow, with the sequential ring and mixed accent
updating accordingly while the mop colour stays blue.

## Optional cleaning-mode room colours - 30 November 2026

The third incremental step reads Spot+Scrub's optional Floor Map
`cleaning_path_colors` attribute, confirmed against the integration's v2.3.0b2
source and maintainer reply in issue #60. It accepts only recognized own
six-digit hex entries from an enabled same-device/platform camera with an
available, non-restored state. The editor offers the mode only with valid palette
data. A saved mode remains selected but disabled during an outage, with standard
colours and a fallback explanation; it recovers without rewriting config.

Vacuum, Mop and Vacuum and Mop follow their action colours. The planner uses its
local draft before the reported preference; schedule dots use only saved schedule
settings, while the schedule editor uses its own draft before saved settings.
Missing/unknown settings or colours use Standard. Vacuum then Mop intentionally
uses Standard until the separate two-colour ring/dot step. The preview's Spot+Scrub
profile now exposes a source-shaped palette so the mode can be tried while idle.

Validation: `npm run check` passed **252 unit tests**, rebuilt v1.7.3 and passed
the bundle smoke check. Eight new unit cases cover palette/config validation,
camera ownership and availability, optional adapter capability, requested mode
resolution and schedule/live-setting isolation. `cleaning-colors-browser` passed
in Modern/Classic at 320/900px in light/dark appearance, including older backends,
attribute changes with the camera image hidden, planner/schedule drafts, missing
saved settings, partial/lost/recovered palettes and custom preference retention.
`room-colors-browser` and `editor-session-preview-browser` also passed. These are
local simulated HA checks; live palette/editor acceptance remains pending.

## Standard/custom room colours in the editor and card - 30 November 2026

The visual editor now offers Standard and Custom room colours beneath **Rooms in
this card**. Custom mode adds pickers and reset buttons beside the existing
visibility/order controls, with a second control row on narrow editors. The
planner, schedule room dots and schedule room editor share the resolver. Selected
circles retain neutral centres and normal theme text; only their rings use the
room colour. Classic planner checkboxes use the room colour as their native accent.

Validation: `npm run check` passed **244 unit tests**, rebuilt the v1.7.3 bundle
and passed its smoke check. Three additional cases check the card's adapter map
scope, hidden schedule-room overrides without saved settings, and ambiguous-name
or foreign-map fallback. `room-colors-browser` passed for all three adapters in
Modern/Classic, light/dark appearance and 320/900px widths. It exercises mode
persistence, picker change/reset and keyboard focus, JSON config round trips,
reorder/exclusion, map isolation, schedule dots/editor colours and neutral circle
centres with black/white overrides. Colour editing sends no robot actions.

The existing `editor-session-preview-browser`, `schedule-editor-browser` and
`schedules-layout-browser` checks also passed. Screenshots of the narrow editor,
neutral room circles and schedule dots were visually reviewed. These checks use
local simulated HA; they dispatch colour-input change events and do not verify a
real native OS colour-picker dialog.

Subsequent maintainer acceptance: tested multiple workflows with **Spot+Scrub,
hass-dyson and HA room cleaning**. Switching back to Standard restored the
standard colours; returning to Custom restored the edited colours. The schedule
interface behaved accordingly with all three adapters. The report does not
identify individual browsers, devices or a native picker platform. The
maintainer's earlier installed step-1 build retained its normal appearance.

## Room colour configuration foundation - 30 November 2026

The first room-colour step adds `room_color_mode` (`default` or `custom`), a
validated/copied `room_colors` dictionary and shared identity/resolution helpers.
Robot entity, map ID and existing room selection key scope each override.
Standard colours preserve the caller's palette index. Missing overrides and
unknown rooms use that same fallback. Saved preferences survive mode changes;
removing one entry resets only that room. Neither discovery nor colour resolution
sends robot commands.

Validation: `npm run check` passed **241 unit tests**, including nine new colour
cases, rebuilt the v1.7.3 bundle and passed its standalone smoke check. Coverage
includes invalid CSS/hex, independent config snapshots, mode switching/reset,
cross-map/robot isolation, opaque keys, unmatched schedule rooms and discovery
through Spot+Scrub, hass-dyson and HA room cleaning after reorder/exclusion.
Rendering and the visual editor have not adopted the helpers yet; this step has
no visual changes and no new browser or hardware acceptance claim. See
[the implementation notes](docs/room-colors.md) for the remaining steps.

## Interactive preview update - 29 November 2026

The standalone preview now loads the current bundle with complete simulated
profiles: Spot+Scrub starts with two maps, map-specific room preferences and
schedules, station/robot controls and two calibrated sample PNGs. hass-dyson
retains passive map chips and its native schedule limitations; generic HA
provides areas and shared suction. Integration and robot-situation selectors
replace the old row of unrelated buttons. Appearance/layout options and the
action log are collapsible; the actual card editor stays available and Reset
demo clears simulated state. Demo code remains separate from production adapters.

Validation: `npm run check` passed **221 unit tests**, rebuilt v1.7.2 and passed
the bundle smoke check. Seven new regressions cover per-map ID/settings
isolation, schedule round-trips, readiness/offline recovery, pending actions,
native hass-dyson/HA interfaces and matching PNG/calibration hashes.
`preview-browser` exercises mobile/desktop, schedule create/toggle/delete, room
Save, both map paths, calibrated Zone start, scene changes, editor/adapter
selection, generic area Start, reset and late responses from discarded profiles.
Responsive light/dark screenshots were visually checked. This is simulated
browser acceptance, not a new hardware or public-deployment confirmation.

Existing schedule, hass-dyson multi-map, generic HA area, editor-session, zone
map-switch, UI and language browser regressions passed. Tests using the old
toolbar now select the corresponding situations, while legacy schedule checks
load their original minimal fixture explicitly. The local server redirects `/`
to the preview directory and serves CSS/JSON with their correct media types.
Production `src/` and the generated bundle remain unchanged; version stays
**1.7.2**. See [preview setup and behavior](docs/preview.md).

## Spot+Scrub minimum integration version - 29 November 2026

README requirements, the adapter/contract guides, map notes, schedule guide and
Zone guide now consistently require **Spot+Scrub integration v2.3.0 or newer**.
Upstream PR #73 is merged and the upstream main manifest identifies v2.3.0.
Current instructions no longer require the fork's map-switching branch. Older
changelog entries and dated validation records retain feature-introduction
versions and source references as historical context. Requirements for
hass-dyson, generic HA and the unbundled Dreame prototype are unchanged.

This is a documentation-only update. Card version remains **1.7.2**; application
source and generated bundle are unchanged. Documentation consistency and diff
checks passed; application tests were not repeated.

## PR #43 schedule accessibility correction - 29 November 2026

The CodeRabbit finding was confirmed: the schedule menu button's `aria-label`
overrides its visible child content, omitting selected room names or hass-dyson's
missing-room-selection notice from its accessible name. The button now references
the existing visible room summary through `aria-describedby`, retaining its
action/time/weekdays name without changing the layout or duplicating translated
text.

Validation passed: `npm run check` with **214 unit tests**, rebuilt v1.7.2 bundle
and smoke check. `schedules-menu-browser` passed in Modern/Classic for mouse and
touch. Chromium's actual accessibility tree confirms per-schedule room names,
room names containing HTML-sensitive characters, and the hass-dyson notice as
accessible descriptions, while preserving the existing menu interactions and
action/time/weekdays names. Physical screen-reader acceptance remains separate.
Version remains **1.7.2**.

## Schedule checkmark live acceptance - 28 November 2026

The maintainer confirmed that the updated schedule cards look good and work in live testing on a laptop and an iPhone 15 Pro Max. This records live acceptance of the schedule UI update. Version remains **1.7.2**; the automated validation recorded below is unchanged.

## Schedule checkmark circles and card menu targets - 27 November 2026

The shared schedule overview uses the room planner's circle appearance with a checkmark for enabled entries and an empty circle for disabled entries, without order numbers. The left selection target fills the row height, including blank space around its vertically centered circle. The remaining card area is one menu button containing the time, weekday badges, room chips and a vertically centered three-dot icon at the far right. Pending confirmation shows the existing spinner inside the circle and retains the HA-reported enabled state. Version remains **1.7.2**.

Validation passed: `npm run check` with **214 unit tests**, rebuilt bundle and smoke check. Six Chromium browser suites passed: `schedules-layout-browser`, `schedules-design-browser`, `schedules-menu-browser`, `schedules-feedback-browser`, `schedules-browser` and `spot-schedules-browser`. Coverage includes both themes and mobile/desktop widths, light/dark appearance and continuous resizing, full-height toggle targets, clicks on content/chips/dots and blank space, mouse/touch menu navigation, centered pending indicators, authoritative confirmation, failures/timeouts, scrolling and existing create/edit/toggle/delete flows for both supported schedule adapters. Mobile/desktop screenshots were visually reviewed. These are local HA simulations; live acceptance remains pending.

## Initial hass-dyson multi-map live check - 27 November 2026

The maintainer tested the updated v1.7.2 multi-map room-settings build and reported that the first results look good. Further adjustments are planned for the next session. This records an initial positive live check; individual Save/Start, map-transition and failure cases were not separately confirmed. Version and automated validation remain unchanged.

## hass-dyson multi-map room settings - 27 November 2026

The maintainer requested individual cleaning settings in the reported-map fallback. Matching setting selects now supply capabilities without providing an unverified map baseline. Controls begin with Keep saved setting; only explicit choices enter the draft and are always written, including choices matching old select values. Untouched fields keep robot preferences. Save-only retains selection, while edited Start saves first and checks the latest map/context, lifecycle and readiness before dispatch. Backend-verified readback confirms multi-map Save even when HA select publication lags. Confirmed display values are scoped to connection/device/context and are cleared on map changes or contradictory publications; HA states are not rewritten. Schedule creation remains outside multi-map scope. Version stays **1.7.2**.

Validation passed: `npm run check` with **214 unit tests**, rebuilt bundle and smoke check. Seven additional unit cases cover delayed publication and confirmed values, map reuse and catalogue changes, unavailable/ambiguous field capabilities, map/lifecycle changes during Save, rejection/partial failure and locking/readiness. Updated cases verify the exact four-field native payload and explicit writes matching old HA values. `hass-maps-browser` covers unknown initial values, an initial slider choice, Keep/discard, Save-only without fabricated HA updates, four custom fields saved before Start, late Save crossing a map change, newer feedback, failure retention and existing A/B map behavior in Modern/Classic at 375/900 px. The chips-style cases also exercise dark appearance. Existing `hass-dyson-browser` and `batch-browser` passed for legacy hass-dyson and Spot+Scrub Save/Start/confirmation behavior. These are local HA simulations; actual multi-map overrides and Save/Start still need live acceptance.

Live checks: on each map choose an override, Save without starting and verify it in MyDyson; then start with different per-room choices. Confirm that only chosen fields change, an unedited start sends no Save, and a reported map change clears the previous draft. Verify both a rejected Save and a Start failure after successful Save without automatic retries. The accepted 5–10 second sensor delay and current-map setting-write limitation remain.

## hass-dyson reported-map fallback v1.7.2 - 27 November 2026

The maintainer reported stale cross-map room names and the existing ambiguous-map Start block. Their own sensor `sensor.kuche_dyson_robo_current_map` supplies A `1784483068` (Schlafzimmer, Wohnzimmer, Flur, Küche, Badezimmer) and B `1795665600` (Essbereich), both with `source: robot`, following changes with a reported 5–10 second delay. They explicitly accepted the last-reported-map timing limitation and requested no cross-adapter dependency. These snapshots establish the sensor interface, not live acceptance of the new start fallback.

The adapter now resolves its own same-device current-map sensor, builds the multi-map room list from map-qualified buttons and sends one explicit-map Start using stored settings. The chip display is read-only and shares map visibility/order/rotation preferences. Reported context changes clear old selections/drafts, including reused room IDs. Unknown maps and unavailable/ambiguous targets block dispatch. The legacy one-map settings flow remains supported. Multi-map preference writes and schedule creation are unavailable; existing upstream schedule synchronization remains separate.

Validation passed: `npm run check` with **207 unit tests**, rebuilt v1.7.2 bundle and standalone smoke check. Twelve new unit cases cover colliding room IDs, names, exact A/B payloads, missing setting selects, rejected writes, sensor/device/registry identity, duplicate/unavailable targets, source retention, lifecycle changes, readiness, rejection and schedule-creation limits. `hass-maps-browser` passed in Modern/Classic at 375/900 px with both stored selector-style values, checking passive chips, a simulated 10-second reporting interval, exact multi-room/A/B starts, selection reset, unknown-map recovery and editor visibility/order/rotation. Existing `hass-dyson-browser`, `map-preferences-browser` and `schedules-browser` passed. The schedule browser fixture now retains its import/setup promises to avoid Chromium's collected-promise failure. All automated actions use local HA fixtures; actual fallback room starts still need maintainer acceptance.

Live checks: follow A → B → A in MyDyson, verify chip/room names after the sensor update, start one room and then multiple rooms on A, and test B after physically placing the robot there. Confirm that no setting Save or map-switch action is sent by this fallback. Version remains **1.7.2**.

## Initial per-map rotation live checks - 27 November 2026

After the per-map rotation update, the maintainer reported that the first live checks were successful. This records initial live confirmation of the feature. Individual angles, map transitions and zone-clean execution were not separately described, so comprehensive live acceptance remains pending. Version remains **1.7.1**; the automated validation recorded below is unchanged.

## Per-map display rotation - 26 November 2026

`map_rotations` stores numeric quarter turns by stable map ID. Overrides replace `camera_rotation`, including explicit 0°, and both the session image and Zone editor use the active adapter map's effective angle. Unknown IDs use the global rotation; unknown/deleted entries do not affect other maps. The editor includes hidden maps and a single remaining map, offers Default to remove an override, and clears overrides for another robot. Preview interactions remain local and follow the active map. No integration change is needed, and the raw camera image/MyDyson orientation are unaffected.

Validation passed: `npm run check` with **195 unit tests**, rebuilt v1.7.1 bundle and smoke check. `map-preferences-browser` covers editing, default removal, explicit 0°, refresh, hidden/single maps and robot/adapter changes in Modern/Classic at 375/900 px. `zone-map-switching-browser` covers both selector styles, both themes and widths, opposite native aspect ratios with independent rotations in Zone/session views, late calibration and retained tab/component behavior. `zone-browser` passes all four overrides and independently checks the submitted rectangle's inverse 270° transform, alongside existing image/hash/readiness guards. `editor-session-preview-browser` verifies active/inactive overrides, global fallback and zero robot commands in both dialog wrappers. Browser actions use simulated HA only; maintainer live acceptance is pending. Version remains **1.7.1**.

## Saved-map display order - 26 November 2026

`map_order` stores stable map IDs and affects both chips and the header menu. Listed maps appear first; unlisted maps retain integration order at the end. Renames retain ordering, deleted/unknown IDs are ignored, duplicate IDs are normalized, and hidden-map handling remains unchanged. The editor orders the complete catalogue, offers up/down arrows, retains ordering on refresh and clears it for another robot. Labels and validation are translated in all four languages. Reordering sends no robot commands and does not mutate HA catalogue data.

Validation passed: `npm run check` with **192 unit tests**, rebuilt v1.7.1 bundle and smoke check. `map-preferences-browser` passed in Modern/Classic at 375/900 px, including YAML order, editor moves, disabled boundary arrows, hidden/new maps, identical menu order, refresh, robot/adapter changes and zero service calls from reordering. `editor-session-preview-browser` also passed. Browser actions use simulated HA only; live acceptance of map ordering is pending.

## Compact map chips - 26 November 2026

Map chips keep their 13 px label size, with vertical padding reduced from 7 to 5 px and minimum height from 36 to 32 px. Both states omit the checkmark slot. The target's pending spinner is centered over its retained label space to prevent layout shifts. Validation passed: `npm run check` with **190 unit tests**, rebuilt bundle and smoke check, plus `map-preferences-browser` in Modern/Classic at 375/900 px. Version remains **1.7.1**.

The draft-discard reminder was subsequently removed from both chips and the header menu, including its unused translations. Automatic draft reset still occurs only after confirmed switching. `npm run check` (**190 unit tests**, rebuilt bundle and smoke check), `map-selection-browser` and `map-preferences-browser` passed; the browser checks now assert that local edits show no reminder and retain coverage for hidden-map notices and switching behavior.

The maintainer subsequently confirmed that the flatter chips and layout without the reminder look good and work in a live test.

## Automatic room-draft reset on card map changes - 26 November 2026

The maintainer requested direct map selection without first discarding local room edits. Both menu and chips now keep that draft while a request is pending, then reset only the old map's local selection/settings after matching select/vacuum readback confirms the target. The reset uses a fresh room model and runs once per request. Rejection or a timeout on the original map retains the draft. Late confirmation respects newer target-map drafts and newer feedback. Existing request locks and backend/context validation remain; no preference Save or cleaning Start is sent.

Validation passed: `npm run check` with **190 unit tests**, rebuilt v1.7.1 bundle and smoke check. `map-draft.test.mjs` uses the real card model/reset methods to cover partial/unknown IDs, reused room ID 10, rejection, early readback during pending transport, immediate service-time telemetry, late/newer drafts and feedback, and obsolete lifecycles. Chromium browser suites `map-draft-browser`, `map-selection-browser`, `map-preferences-browser`, `zone-map-switching-browser` and `room-identity-browser` passed. The new flow runs menu/chips in Modern/Classic at 375/900 px with real room-control edits, both readbacks, rejection, timeout, late confirmation and new target-map drafts. Browser actions use simulated HA only. Unrelated external-map context guards remain covered; maintainer live acceptance of automatic discard is pending. Version remains **1.7.1**.

## v1.7.1 map visibility and chips - 26 November 2026

Implementation is on `fix/map-switching`, based on the pending v1.7.0 adapter branch. `map_selector_style` selects the existing header menu or optional wrapping chips. `excluded_maps` stores canonical string IDs and filters only display targets; the full catalogue remains authoritative for readiness and confirmation. A hidden active map retains a visible return path or an identifying notice if all maps are hidden. The editor uses the complete known list, handles rename/deletion/new IDs, allows every map to be re-enabled and resets exclusions for another robot. The controls, notes and validation are translated in all four languages. No companion integration changes are needed.

Validation passed: `npm run check` with **184 unit tests**, generated v1.7.1 bundle and smoke check. Chromium browser suites `map-preferences-browser`, `map-selection-browser`, `zone-map-switching-browser`, `map-schedules-browser` and `editor-session-preview-browser` passed. Map preferences cover Modern/Classic at 375/900 px, long wrapping labels, keyboard switching, target-only progress, both select/vacuum readbacks, draft locks, hidden-active return paths, all-hidden notices, rename/deletion/new maps, four editor languages, refresh without service calls, unsupported adapters, robot changes, timeout/rejection and late readback. Zone map-switch coverage now runs both menu and chips in both themes/widths, including delayed calibration and temporary session states. Narrow Modern/Classic chip layouts were visually checked. Browser actions use simulated HA only; maintainer live acceptance of the new display options is pending.

Package metadata, lockfile, README, current contract/adapter documentation, changelog/testing header and generated banner are aligned to **1.7.1**. Historical records below retain their original versions and test counts; the Dreame prototype remains outside the bundle.

## PR #40 review corrections - 26 November 2026

The [CodeRabbit review of PR #40](https://github.com/FutuRazor/dyson-cleaning-planner-card/pull/40) on `76d9892` contained four inline findings and one unverified offline-prototype finding. All five were verified against code, regressions and the prototype's pinned Dreame source. The original HA adapter also reproduces an obsolete command dispatch in each promise gap: before a fan write, before area-only cleaning and after the second validation following a fan write.

The HA area adapter now checks its current lifecycle synchronously immediately before both service calls. Closing the saved-map menu removes only its popup and updates ARIA/cache state, preserving checkbox/label activation. Schedule requests retain ownership of their progress message; cancellation clears that message immediately only if newer feedback has not replaced it. The offline Dreame fixture publishes water changes to the active humidity select using its native option tokens, and the prototype derives its water-check/self-repair veto from published detail state/status. These Dreame changes remain outside the runtime bundle.

Validation passed: `npm run check` with **178 unit tests**, rebuilt v1.7.0 bundle and smoke check; `npm run prototype:dreame` with zero dispatched commands; and six Chromium browser suites: `map-selection-browser`, `map-schedules-browser`, `ha-rooms-browser`, `ha-fan-speed-browser`, `schedules-feedback-browser` and `zone-map-switching-browser`. New coverage checks one-click checkbox/label activation in Modern/Classic at 375/900 px, immediate deletion-progress cancellation before transport completion, preservation of newer feedback, lifecycle changes queued after room validation, all water-control publication variants and published maintenance-state vetoes. The schedule-feedback browser fixture now retains its dynamic import and installs its fake clock after setup to avoid Chromium's collected-promise error. These checks use simulated HA and send no real robot commands. Version remains **1.7.0**.

After installing the review corrections, the maintainer performed an initial live check and reported no newly observed errors. This is an initial smoke-check observation; individual timing/cancellation cases were not separately described, and it does not establish Dreame hardware support.

## v1.7.0 release documentation - 26 November 2026

The maintainer requested stable-release documentation for **v1.7.0** after confirming the Zone map-switch correction live. Current release-candidate labels are removed from the README, changelog and testing header. Release notes explicitly retain the dependency on the map-switching integration development branch and the hidden optional controls when an integration lacks the matching map select. Fault descriptions continue to be passed through from the integration; localization of the new English 2509/2510 texts remains deferred. Historical candidate-stage records below retain their original context.

This preparation changes documentation only. Package/lockfile version and generated bundle remain at **1.7.0**. Documentation diffs and version consistency were checked; application tests were not repeated because application code and bundle are unchanged. This does not merge the branch or publish a release.

## Zone view across saved-map changes - 26 November 2026

The maintainer reported that changing maps retains Schedules but leaves Zone for Rooms. Session status now temporarily overrides the selected Zone tab as it does Schedules, retaining that choice for the next ready state. A map-ID change cancels obsolete image loading, drops the old rectangle and automatically verifies a new PNG/calibration pair. A late matching camera-calibration update can restart the bounded image reads after an earlier mismatch; identical telemetry does not cause a retry loop. Header/map-menu updates retain the mounted zone component and its frozen selection. Actual cleaning or a local zone start still opens the session view; a local zone start explicitly leaves the editor.

Validation passed: `npm run check` with **175 unit tests**, regenerated v1.7.0 bundle and smoke checks. The new `tests/zone-map-switching-browser.mjs` passed in Chromium for Modern/Classic at 375/900 px, covering card/app changes, the selected tab, old-rectangle removal, changed image dimensions, delayed calibration and session-state transitions. Existing `tests/zone-browser.mjs` and `tests/map-selection-browser.mjs` also passed. All browser actions use simulated HA. Integration code and versions are unchanged. The maintainer subsequently confirmed the correction live: Zone remains selected and the new floor plan loads after a map change. This acceptance does not separately confirm every delayed-readback or temporary-session case covered by the browser tests.

## Stationless Pause → Home troubleshooting - 26 November 2026

The maintainer clarified that the stationless **cleaning → Pause → Home** search is also present in the original MyDyson app and should be documented as a known Dyson operating edge case, not pursued as an integration/card defect. Their confirmed recovery is to pause the robot and place it manually on the charging station. Troubleshooting in both READMEs and the map notes now records that sequence. This documentation-only clarification does not change commands, application code or release versions; application tests were not repeated.

## Fresh rooms and stationless placement faults - 26 November 2026

The maintainer confirmed the single-map button rule live: deleting B leaves one integration option and hides the Lovelace button; creating a new map restores it. They supplied `home-assistant_dyson_spot_scrub_2026-11-26T04-19-58.659Z.log` for four stationless runs (1/4 app, 2/3 Lovelace), new-room discovery and faults 2509/2510. All four Home actions use ABORT followed by `service.start_recharge`. Only runs 3/4 were paused first; those report temporary map ID `0` and the maintainer observed localization/station searching. Runs 1/2 parked at the placement point. The command logic remains unchanged.

The log captures 2510 retained as USER_CONTINUE while INACTIVE_DISCHARGING and a subsequent successful MyDyson start. The integration previously allowed retained-continue retries only on the dock; it now allows the two known placement codes while confirmed idle off-dock, keeping their warning and normal active/fault/dock vetoes. Their messages and placement instructions are added to the integration dictionary. Existing card behavior opens the planner for an error with literal `ready_to_start: true`; no card-side code or readiness bypass is added.

Room discovery now refreshes preferences and metadata after map lifecycle/catalogue changes, retries missing preferences on catalogue polls, and can create room entities from that map's metadata without inventing settings. An unresolved active list is explicitly empty instead of borrowing A's cached rooms. The log includes B's Essbereich preference at 05:08:39.715 before the first START at 05:08:54.345, but not mapping itself or an entity-registry snapshot, so the reported initial entity delay needs a new live creation check.

Validation passed: all **449 integration tests**, including a sanitized four-run/fault fixture and nine new regressions for retained placement warnings, start readiness, normal backend room Start, metadata-only discovery, empty-map attributes and lifecycle refresh. The corrected readiness/discovery still need live acceptance. This changes the companion integration only; card source, bundle and v1.7.0 candidate version are unchanged.

## Saved-map button visibility - 26 November 2026

The header now offers map switching only when at least two validated map options are reported. A list reduced to one map closes an open menu and removes the button; adding another map restores the button without reopening that menu. The integration select and map/schedule handling remain available independently of this presentation rule. Release-candidate version 1.7.0 is unchanged.

Validation passed: `npm run check`, **174 unit tests**, rebuilt bundle and standalone smoke checks. The saved-map browser suite passed in Modern/Classic at 375/900 px, including shrinking an open menu to one map, hiding the button and restoring it after a second option appears.

## Map-switch header notice in Schedules - 26 November 2026

The maintainer reported the brief map-switch start interlock appearing in the drying/return activity row while viewing Schedules. The shared Spot+Scrub status fallback treated the new `map_switching` reason as unknown readiness text; the schedule view did not supply the room planner's header notice. This was a shared status-routing issue rather than a schedule-action message.

The adapter now recognizes `map_switching` and provides an optional header `notice` separately from actual activity text. All views use the existing dismissible header overlay for it. Drying and its remaining time stay in the activity row; idle Classic does not invent an activity row for the notice. Duplicate start-block text in that row is hidden, and actual readiness/start rejection remains unchanged. The notice is localized in English, German, Dutch and French. Other readiness fallbacks (waiting for ready state, a cleaning job still active, unknown integration reasons) keep their existing activity-row behavior. Schedule action feedback already uses the header; list availability/sync/empty-state notes and editor explanations remain within their schedule content/dialog.

Validation passed: `npm run check`, **174 unit tests**, rebuilt v1.7.0 bundle and standalone smoke checks. Four browser suites passed: map-scoped schedules in Modern/Classic at 375/900 px, header notices, start readiness and Modern status. The new browser assertions cover header-only map notices, simultaneous drying, dismissal across unchanged telemetry and clearing when readiness returns. This card-only change retains release-candidate version 1.7.0.

## Stationless camera bounds - 26 November 2026

The maintainer supplied two screenshots showing a tiny floor in the bottom-left corner and a zone badge around 112,433 x 112,378 cm, then confirmed the issue affects only B without a station. The integration renderer admitted arbitrary dock positions into canvas bounds. A synthetic 4 x 3 m room with a dock at (10,000, 10,000) reproduced the visual failure; the raw dock value on B has not been captured, so the exact live trigger remains unconfirmed.

The integration correction reuses its existing room-geometry/dock-reach check before including a dock in bounds or drawing. Invalid/remote points are omitted, valid static docks can survive invalid live reports, and valid zero/near-wall/translated-origin coordinates remain supported. The synthetic image changes from 4096 x 4096 at about 0.4 pixels/metre to 450 x 370 at 80 pixels/metre; the corrected output was visually checked. All **440 integration tests** passed, including six new synthetic bounds regressions. At that stage, live camera acceptance on B was still pending; the later maintainer confirmation is recorded below. This changes the companion integration only; card source, generated bundle and v1.7.0 version remain unchanged.

The maintainer subsequently confirmed that the corrected camera looks good. This is live visual acceptance of the rendering correction; the original raw dock value remains uncaptured.

## v1.7.0 release candidate alignment - 26 November 2026

The maintainer assigned the current development work to **v1.7.0**, with release-candidate status. The release combines saved-map switching and schedules per map with the adapter refactor, the generic Home Assistant area-cleaning adapter, preference-switch feedback and the fixes developed under the unpublished v1.6.1 baseline. The offline Dreame prototype remains outside the bundled release and under Unreleased in the changelog.

Package metadata, lockfile, README, current adapter/contract documentation and generated bundle now identify v1.7.0. Release-candidate status is documented in the README/changelog/testing header; the package version is `1.7.0`. The build derives its version banner from `package.json`; the UI intentionally has no version badge. Earlier test entries retain the version used at the time. The companion integration has its own version and remains unchanged by this card version alignment.

Validation passed: `npm run check` (via `npm.cmd` on Windows), **173 unit tests**, regenerated v1.7.0 bundle and standalone smoke checks. This preparation changes release metadata/documentation and the generated version banner only; earlier browser and maintainer live results remain recorded below.

## Map-scoped schedules - 26 November 2026

The maintainer confirmed clean bidirectional map switching between Lovelace and MyDyson, then reported A's schedules remaining visible on empty B with a misleading synchronization warning. The existing L3 capture records A reporting five schedules and B zero. The integration development branch now retains orders across maps but maintains each map's counts/checksum baseline independently. The active-map sensor/calendar, map-qualified switch availability/attributes and backend write checks share that scope. Old storage retains orders without assigning a global checksum to a map. Queries are correlated with the map revision, including late/reordered/expired replies, broker echoes and edits between request and response.

The card filters list rows, enabled badge and countdown by persistent map ID, uses matching sensor summaries, shows confirmed empty maps without a sync instruction, and closes obsolete editors/feedback on app-driven changes. A row disappearing because another map was selected cannot confirm deletion. Existing genuine same-map sync warnings remain visible.

Maintainer live acceptance passed on 26 November 2026 after installing the update: schedules and their availability follow map changes cleanly in both the integration and Lovelace card. The maintainer reports the observed behavior as fully correct. This confirms the map-switch display/availability flow; reconnect, further app edits and actual scheduled execution were not separately reported in this acceptance.

Validation passed: **434 integration tests**; `npm run check` with **173 card unit tests**, generated v1.6.1 bundle and standalone smoke checks; the existing Spot+Scrub schedule and saved-map browser suites; and `tests/map-schedules-browser.mjs` in Modern/Classic at 375/900 px. The new browser suite covers shared names, empty B, A/B readback, counts/countdown, genuine warnings and an in-flight deletion crossing a map change. The empty Modern mobile view was visually checked. These automated tests send no real robot commands. The later maintainer live result is recorded above. Release versions are unchanged. Recording that result changed documentation only, so application tests were not repeated.

## Saved-map live readback and camera correction - 26 November 2026

The maintainer supplied `home-assistant_dyson_spot_scrub_2026-11-26T01-46-41.347Z.log` after the first map-selection implementation. Select actions report errors at their 15-second deadline, although the robot has already reported the new map through JDM and later legacy telemetry changes the room list; the maintainer confirms successful cleaning afterward. The integration now normalizes actual RB05 `prop.post.current_map_id` and valid `prop.get` map reports into the shared confirmation and room-refresh path. It continues to require robot telemetry, not just transport/command acknowledgement.

During Home from stationless B, the log shows `ABORT` followed by `service.start_recharge`, then map ID `0` and a list with no current entry. It does not show a request to select A in that interval. The static-map helper's first-map fallback could display A; it now requires an unambiguous current map or the explicitly reported map ID. With map selection enabled, camera fetches pass the reported identity, including unknown `0`, so an unrelated floor cannot be used. Home and Stop commands are unchanged; comparison with MyDyson cancellation/normal stationless completion remains a separate live trace. Full timelines and the new shared-room-name evidence are in [the map notes](docs/spot-scrub-maps.md#live-readback-delay-and-return-without-a-station).

Validation passed: the complete integration offline suite with **419 tests**, including a sanitized L3 regression fixture and coverage for early JDM confirmation, partial/invalid properties, transient ID `0`, missing/ambiguous current-map metadata and camera ID binding. `npm run check` passed with **170 unit tests**, rebuilt bundle and standalone smoke checks. The saved-map browser suite passed in both themes at 375/900 px, including clearing a rejected-service notice after later matching readback. Versions remain unchanged. The corrected controls still need a live retest.

## Saved-map selection implementation - 26 November 2026

The Spot+Scrub adapter now detects the configured robot's integration select with unique ID `<serial>_active_map` and adds a header map menu. It resolves options by persistent ID, sends one `select.select_option` action, waits for matching select/vacuum readback and keeps the existing room-refresh behavior. Local room drafts must be discarded first. Pending switches lock planner writes without appearing as a pending cleaning start; timeout, late confirmation and configuration/detachment ownership are handled without automatic retries. Older integrations and the other adapters retain their existing layout.

The integration implementation targets [FutuRazor's `feat/map-switching` branch](https://github.com/FutuRazor/ha-dyson-spot-scrub/tree/feat/map-switching), based on upstream commit `580ba28146fe315e5772277f5179a43aa85e15c0`. It adds the RB05 Map select, correlated full-list refreshes at connection/reconnection, map/lifecycle changes and 60-second intervals, and one acknowledged `set_cur_map` followed by telemetry confirmation. Existing cleaning/start locks cover the transition. Creation, deletion and editing stay in MyDyson; removed map IDs leave the selector, while cleanup of their old room entities remains a follow-up requiring verified ownership.

Validation passed: `npm run check` (via `npm.cmd` on Windows), **170 unit tests**, regenerated v1.6.1 bundle and standalone smoke checks. The integration's complete offline suite passed with **411 tests** on Python 3.12 using `-X utf8`, including 11 new map tests and an identity snapshot changed only for the added Map select. Integration manifest version remains unchanged.

Three browser suites passed in matching Playwright Chromium Headless Shell: `map-selection-browser`, `browser` and `hass-dyson-browser`. The new suite covers both themes at 375/900 px, current-map marking and menu bounds, keyboard dismissal/focus, the exact targeted action, delayed select/vacuum readback, active-room updates with retained entities, removal of an app-deleted map, local-draft blocking, planner locks, timeout without retry, late confirmation and reconfiguration during transport. Mobile and desktop screenshots were visually reviewed. The test setup retains its asynchronous fixture import explicitly; an initial unretained setup promise was garbage-collected by Chromium. Edge could not be used reliably in this environment.

All new automated controls use simulated HA/MQTT and send no real robot commands. Install the integration development branch and updated card for live A/B switching, app rename/deletion, reconnect and subsequent room-cleaning checks. Full protocol evidence and scope are in [the map lifecycle notes](docs/spot-scrub-maps.md).

## Spot+Scrub active-map deletion live evidence - 26 November 2026

Deleting selected B in MyDyson automatically selected A. The log confirms the deletion, a map list containing only A and the coordinator's return to A's five rooms. The maintainer confirms the corresponding entity activation and Lovelace room-list change. A follow-up establishes that the tested MyDyson Delete control applies only to the selected map: B must be selected before it can be deleted through the app. See the [deletion timeline and command reference](docs/spot-scrub-maps.md#deleting-active-map-b) for both captures, exact payloads, evidence boundaries and remaining deletion tests.

## Spot+Scrub multi-map live evidence - 25/26 November 2026

Maintainer tests confirm repeated A/B switches with stable map IDs, smooth active-room-list updates and a successful card-originated Kitchen start after returning to A. Room ID 10 is reused across maps. The captured inactive-map Kitchen requests are rejected by the integration's legacy start path. See [Spot+Scrub maps and map switching](docs/spot-scrub-maps.md) for creation/discovery timing, names and IDs, captured commands and lifecycle messages, the source review, the proposed HA map selector and remaining checks.

These evidence updates change documentation only. Application code, generated bundle and release version are unchanged; automated application suites were not rerun.

The highest-priority next Spot+Scrub feature is [displaying and switching existing maps](docs/spot-scrub-maps.md#intended-feature-scope) in the integration and Lovelace card, supporting frequent floor changes. Preferred removal of HA entities belonging exclusively to map IDs deleted in MyDyson follows without delaying the primary map-switch feature. Map creation, deletion and editing remain app-only operations.

## Station and Robot switch feedback - 25 November 2026

Validation passed: `npm run check` with **166 unit tests**, rebuilt bundle and standalone smoke checks. Six Edge browser suites passed: the new settings feedback tests, station controls, keyboard navigation, translations/layout, consumables and the existing schedule feedback flow. Pending-state screenshots were reviewed in Modern and Classic. No real robot commands were sent.

`tests/settings-confirmation.test.mjs` checks exact switch state, disconnected/restored data and registry identity isolation. `tests/settings-feedback-browser.mjs` exercises both themes with delayed action completion and HA readback, a single local spinner without row-height changes, all supported switches, preference locking, timeouts and late updates, service failures, no retries and cancellation after configuration/device changes or detachment. Existing selects, volume and time settings retain their action behavior. These automated checks use simulated HA only.

The maintainer subsequently reported successful live testing of the new Station/Robot switch feedback on 25 November 2026.

## v1.6.1 version alignment - 25 November 2026

The maintainer assigned the latest Dyson fixes to **v1.6.1**: the hass-dyson return Start interlock and the translated Modern drying-track alignment. Both received maintainer live confirmation; the drying alignment was confirmed after the automated/visual checks below. Package metadata, README, current contract/adapter documentation and the generated bundle identify v1.6.1. The UI intentionally has no version badge.

`npm run check` passes with **163 unit tests**, bundle generation and standalone smoke checks. Earlier entries retain the v1.6.0 label used when those checks were performed before this version assignment. Other adapter experiments remain under Unreleased in the changelog; this local version update does not merge or publish the experiment branch.

## Modern drying track alignment - 25 November 2026

The Spot+Scrub drying progress track now follows the intrinsic width of the translated status and remaining-time line instead of filling the available row. Its right edge aligns with the time label, with the cancel control alongside the text. Narrow cards retain the full time and truncate the status label when required; the Modern status slot remains 44 px tall.

Validation: `npm run check` passed with **163 unit tests**, regenerated v1.6.0 bundle and standalone smoke checks. The `modern-status-browser`, `hass-dyson-browser` and `browser` Edge suites passed. Geometry checks cover English, German, Dutch and French in light/dark appearance at 320/375/450/900 px, including resize without HA updates, track/text edge alignment, readable time, bounded controls and unchanged status-slot height. German narrow/wide screenshots were visually reviewed in light/dark appearance. Existing Classic status and hass-dyson timer/no-progress behavior also passed.

## hass-dyson return Start interlock - 25 November 2026

The maintainer completed the mopping phase of a hass-dyson-started "Vacuum then Mop" job and could start a new Kitchen vacuuming request while the robot was returning to the station. After cancelling that new job, its return correctly blocked another request. This report applies to hass-dyson; it supersedes the earlier no-issue observation for the complete flow.

Source review and fixtures reproduce the asymmetry: the card treated `FULL_CLEAN_FINISHED` plus HA `returning` as ready, while upstream [maps both normal completion and abort to return travel](https://github.com/cmgrayb/hass-dyson/blob/28e38e9f13cf0eb13593b5255bf7516dfefbd774/custom_components/hass_dyson/const.py#L714). The exact live attribute trace and installed integration version were not supplied. The adapter now requires `INACTIVE_CHARGED`/`INACTIVE_CHARGING` together with `docked`/`idle` and the existing dock/readiness checks. Normal-completion return stays in the session but does not confirm a pending new Start. Start is checked before any associated Save and again after Save; starts during drying remain supported once the robot is ready.

`npm run check` passed with **163 unit tests**, a regenerated v1.6.0 bundle and standalone smoke checks. Regression assertions failed before the correction and now cover finished/aborted return, edited/unedited requests, explicit readiness, inconsistent state combinations, dock activity and return appearing after Save. Three headless Edge suites passed: `review-regressions-browser` (including both return paths in both themes and ready/drying recovery), `hass-dyson-browser` and `browser`.

After installing the updated bundle, the maintainer reports that the return-trip retest passed: the cleaning-session view remains active and a new Start is blocked while returning. An earlier repeat that still allowed Start used the previous installed bundle and is not a failure of the updated code. The report does not separately confirm post-return Start during drying or uninterrupted full-cycle drying; those remain separate from this passed return interlock check.

## Maintainer live follow-up - 25 November 2026

Following the Dyson compatibility review, the maintainer reports:

- Zone cleaning works with the map rotated.
- Robot and station commands work.
- Schedules can be displayed, edited, created, deleted and enabled/disabled.
- Room cleaning initially appears to follow the chosen settings. This is a preliminary observation, not an individually confirmed result for every room setting.
- In a subsequent check explicitly using hass-dyson, a "Vacuum then Mop" room clean was started and initially looked correct.
- During roller preparation in that hass-dyson-started job, both native adapter cards retain the cleaning-session view and display status information correctly.
- Mopping subsequently starts. The Spot+Scrub adapter's header icon also reflects the selected cleaning-path color. The subsequent report describes the return after mopping and the premature Start above; drying and uninterrupted full-cycle completion remain unconfirmed.

These initial observations were followed by the hass-dyson return Start issue above. Installed integration versions were not specified. The later reports identify hass-dyson as the job's start path and confirm the preparation display in both native adapter cards; the initial checks were not assigned individually to an adapter. These results are recorded within that scope rather than as blanket acceptance of both integrations. Earlier live reports, including Pause/Resume/Home and the known cross-integration Resume exception, remain documented below.

## Dyson compatibility review - 25 November 2026

Development now prioritizes existing Dyson users. Dreame remains an offline prototype pending a real-device tester. This review changes tests and documentation only; application behavior and version **v1.6.0** are unchanged.

- `npm run check` passed with **161 unit tests**, syntax validation, a rebuilt bundle and standalone smoke checks. The generated bundle is unchanged.
- Twelve headless Edge browser suites passed against simulated HA: `browser`, `hass-dyson-browser`, `review-regressions-browser`, `room-identity-browser`, `batch-browser`, `start-readiness-browser`, `zone-browser`, `schedules-review-browser`, `spot-schedules-browser`, `schedules-browser`, `station-browser` and `languages-browser`.
- The schedule review suite initially timed out while navigating to the local preview with a 15-second timeout, including an isolated retry. The complete suite passed with a 60-second navigation allowance; its 15-second interaction timeout remains unchanged. That allowance is now recorded in the test, without changing the application or its command timing.
- Two new compatibility regressions exercise both Dyson integrations with legacy YAML (no integration key), Automatic and explicit native selection. A generic robot is first in the registry and both Dyson vacuums advertise generic area/fan features. Assertions retain the chosen robot while offline, explicit camera and room mappings, display order/exclusions, native controls and exact native Start payloads. Missing native actions send no fallback commands.

No Dyson behavior regression was reproduced in this automated review. The subsequent maintainer live follow-up is recorded above, separately from the automated checks and earlier hardware reports. The known cross-integration Resume exception below remains separate evidence.

## Offline Dreame contract prototype - 25 November 2026

Version remains **v1.6.0** on `experiment/multi_adapter`. The [Dreame contract](docs/dreame-adapter-contract.md) is pinned to Tasshack/dreame-vacuum v2.0.3 and uses synthetic source-shaped fixtures. It is not registered, selectable or bundled as a runtime adapter, and no Dreame hardware support is claimed.

- `npm run check` passed with **159 unit tests**, syntax validation, a rebuilt bundle and standalone smoke checks. The generated runtime bundle remains unchanged because the prototype is deliberately outside its import graph.
- Eleven new contract tests cover map-qualified identities, native settings and companion-value preservation, water variants, readiness and stale contexts, native room starts, and optimistic HA publications followed by late backend rejection.
- `npm run prototype:dreame` prints the proposed profile write and an unconfirmed/failing observation trace with **zero dispatched commands**. Neither matching HA values nor a resolved service authorizes automatic Start.
- Browser suites were not rerun: there are no runtime UI or adapter-registration changes. Real model snapshots, robot acknowledgement/readback and live start behavior remain unverified; see the contract's live-evidence checklist before activation.

## Dyson fan API clarification — 25 November 2026

The maintainer reports no suction control on the selected Dyson entity and subsequently identified it as the **hass-dyson** vacuum: that entity offers HA area selection and is eligible for the generic card dropdown. The Spot+Scrub entity offers cleaning modes instead and is not offered by the generic filter in this installation. This matches current upstream source: no FAN_SPEED support in hass-dyson and a cleaning-mode selector exposed as fan speed in Spot+Scrub. A missing generic suction slider is therefore consistent with the reported setup. Exact installed versions and raw attributes were not supplied. The generic adapter now excludes Spot+Scrub's known mode options and rejects stale suction drafts containing them, while preserving area-only starts.

Validation: `npm run check` passed with **148 unit tests**, rebuilt bundle and standalone smoke checks. A new regression covers both Spot+Scrub mode lists (with/without mop), blocked mode writes and permitted area-only cleaning. The fan browser suite also checks that mode options hide the slider and preserve area-only Start. Source references and version caveats are in the [generic adapter guide](docs/home-assistant-rooms.md#optional-suction-power-and-start).

## Optional HA suction control — 25 November 2026

Version remains **v1.6.0** on `experiment/multi_adapter`.

- `npm run check`: **147 unit tests**, syntax checks, rebuilt bundle and standalone smoke validation passed.
- Seven Edge browser suites passed: `ha-fan-speed-browser`, `ha-rooms-browser`, `browser`, `hass-dyson-browser`, `room-planning-browser`, `languages-browser` and `schedule-editor-browser`. The fan suite additionally checks keyboard focus after rendering and consecutive arrow-key changes.
- Eight fan-specific unit tests cover exact feature/service/options detection, unknown/current values, untouched starts, changed native values, capability loss with retained intent, pre-write mapping validation, post-write lifecycle/readiness/map/option checks, locking, partial failures and no command retry or rollback.
- The real-adapter fan browser suite covers one shared control outside the room tiles, local edits and Discard, language preservation, offline/unknown states, native option values, exact set-fan-speed → clean-area ordering, failed setting/start calls and explicit user retry. Layouts were checked in both themes/four languages at 375/900 px; narrow light/dark screenshots were inspected.

Live verification of optional suction is **pending**. The previous successful generic Dyson test below predates this control. On a device exposing FAN_SPEED, a valid `fan_speed_list` and `vacuum.set_fan_speed`, verify: changing the slider sends nothing; Start uses the chosen global value; untouched starts retain the robot's setting; Discard restores the reported value. Check actual suction, persistence after the job and whether stored room profiles override the global setting. A failed set prevents Start; after a successful set and failed/withheld Start, review the robot before a manual retry.

## Generic HA area adapter — 25 November 2026

Branch: `experiment/multi_adapter`. Version remains **v1.6.0**. The new `ha_rooms` adapter follows HA Core **2026.11.3** registry options and area-cleaning action semantics. This stage adds generic area selection; it does not add manufacturer-specific settings or ordering guarantees.

- `npm run check`: **139 unit tests**, rebuilt bundle and standalone smoke validation, including automatic generic discovery, passed.
- Seven Edge browser suites passed: `ha-rooms-browser`, `browser`, `hass-dyson-browser`, `room-planning-browser`, `languages-browser`, `start-readiness-browser` and `schedule-editor-browser`.
- New unit coverage includes exact capability detection, specialized priority/deduplication, missing and malformed mappings, native-segment versus HA-area IDs, one exact targeted action, invalid selections/settings, unavailable services/devices, fresh mapping/identity/area checks, lifecycle races, concurrent requests, failure handling and standard session features.
- The real-adapter browser fixture covers the actual editor, area visibility/display order, two-area Start, Pause/Resume/Home, hidden unsupported UI, stale persisted mapping rejection with retained selection, and both themes at 375/900 px. Narrow screenshots were inspected. All requests target simulated HA fixtures.

The maintainer reports a successful first **live test of the generic path with a Dyson** after explicitly selecting Home Assistant area cleaning in the card editor: multiple area-cleaning starts, Pause, Resume and Home worked; session room chips appeared for requests initiated in that browser instance; battery percentage was visible. The supplied screenshot shows five area tiles, checkmarks and no per-room controls, matching the intended initial scope. The maintainer later identified the underlying integration as hass-dyson; its installed version was not supplied. This validates the generic path on that Dyson setup, separately from the earlier native-adapter tests.

Live acceptance with a **foreign robot is still pending**, as are generic-path checks not explicitly covered by this report. Follow the [setup and live checklist](docs/home-assistant-rooms.md). Do not infer additional model/integration support from this Dyson result.

## Local multi-adapter preparation — 25 November 2026

Branch: `experiment/multi_adapter`. Version remained **v1.6.0**. This preparation stage was an internal room-planning refactor; it did not yet enable an additional robot integration.

- `npm run check`: **130 unit tests**, syntax checks, regenerated bundle and standalone smoke check passed.
- Six Edge browser suites passed: `room-planning-browser`, `browser`, `hass-dyson-browser`, `room-identity-browser`, `schedule-editor-browser` and `zone-browser`.
- The new room-planning tests cover independent Save/Start availability, offline and foreign-device gating, mode-dependent field descriptors, retained Dyson YAML keys, entityless room selection, hidden unsupported controls, unordered checkmarks, blocked dispatch and opaque selection keys. The browser fixture tests both themes at 375/900 px with a test-only adapter and sends no integration commands.

The maintainer reports that live checks for this refactor **passed for both Dyson adapters**, with the cross-integration exception below. This is a maintainer-reported result, separate from the automated fixture checks and earlier release acceptance. The acceptance checklist is:

1. Existing YAML, Automatic/manual integration selection, room exclusions and display order retain the same device and rooms. Check both themes, desktop/mobile and the editor. Spot+Scrub keeps selection numbers; hass-dyson uses checkmarks in Modern and no order numbers in Classic.
2. Select rooms and edit settings without sending a command. Save updates only edited preferences and retains the local selection. Start one small room, then multiple rooms with edited preferences. Verify Spot+Scrub's combined action and hass-dyson's Save-then-Start behavior.
3. Check Pause/Resume/Home, blocked starts during washing, permitted starts during drying and displayed faults. Disconnect/reconnect and confirm a draft survives; change maps and confirm an old draft is rejected without commands or automatic retries.
4. Spot+Scrub: start a small rectangle and check rotation/draft retention. For both adapters, inspect existing schedules and confirm creation, edit/toggle/delete and draft isolation within their supported scope.
5. Report adapter/integration version, robot model, theme and the observed result for each failed step before adding a third adapter. Do not interpret fixture checks as hardware verification.

### Known cross-integration Resume exception

With the same physical robot exposed through both integrations, the maintainer started a rectangle clean through Spot+Scrub, paused it, then pressed Resume through the hass-dyson card. Instead of continuing the rectangle, the robot started a new vacuuming job covering the entire hall. Use of stored/global settings was suspected but not confirmed. The maintainer does not classify this as a category-A defect or a blocker for the current refactor.

Source inspection confirms that Resume calls `vacuum.start` on the selected adapter's vacuum entity without room, rectangle or settings parameters. It does not reconstruct the other integration's job. The precise integration/robot-side cause has not been established by a command trace. Cross-integration continuation of a job is not validated; the normal live acceptance applies to operation through each integration independently. No automatic retry, fallback or application-code workaround was added for this report.

## v1.6.0 release acceptance

This is a stable release without a beta suffix. Only the hass-dyson adapter remains labeled experimental.

### Compact Info tab labels

The third Info tab uses Supplies / Verbrauch / Conso. / Verbruik, with the full localized consumables name in its tooltip. `tests/languages-browser.mjs` checks all three tab labels fit on one line in both themes at 375/450/732 px; station and consumables browser checks retain the existing interactions.

Validation passed: `npm run check` with 126 unit tests and the language, station and consumables browser suites in Edge.

The Info overlay's outer inset now matches the schedule room editor at 4 px. The inset change passed `npm run check` and the layout, language and consumables browser suites, including narrow and manually sized cards.

### PR #39 review follow-up — 24 November 2026

- Validation passed: `npm run check` with **126 unit tests**, rebuilt bundle and standalone smoke checks, plus nine Edge browser suites: the new schedule review regressions, schedule editor, both adapters' schedule flows, shared feedback, asynchronous menus, general planner/session browser checks, prior review regressions and scrolling. The editor fixture now explicitly resets its draft after installing each fresh fixture.
- `tests/schedules-review-browser.mjs` covers all four reproduced CodeRabbit findings with asynchronous HA card rendering: preserve scroll/focus after room selection, settings and HA updates; start a fresh dialog at the top; allow Pause/Resume/Home during schedule transport and readback while retaining action/navigation locks; withhold deletion success for explicitly incomplete lists, including timeout and late confirmation; reject old-map creation drafts and map changes after opening while retaining drafts and allowing refreshed valid creation. Both adapters are covered; editor scroll checks run in Modern and Classic.
- `tests/schedule-confirmation.test.mjs` also checks incomplete-list deletion rejection, complete-list confirmation and compatibility when no sync status is reported. All review validation uses simulated Home Assistant and sends no real robot commands.

### Countdown follow-up — 24 November 2026

- Maintainer live verification confirmed that the countdown works in Home Assistant and immediately updates the next planned start when schedules are enabled or disabled.
- Validation passed: `npm run check` with **125 unit tests**, regenerated bundle and standalone smoke checks. Edge browser checks passed for the countdown, responsive schedule layout/design, shared feedback, asynchronous menus and hass-dyson's dock/session timer regression. Countdown screenshots were reviewed at narrow and wide widths; no real robot commands were sent.
- The overview now shows a compact countdown above its first row. `tests/schedule-countdown.test.mjs` covers HA-local dates, enabled weekdays, chronological selection, week/year rollover, fractional offsets, DST gaps/overlaps, unknown/one-time data and duration formatting.
- Run `node tests/schedules-countdown-browser.mjs` for both adapters with a browser in a different time zone: local ticking without HA events/actions, state changes, preserved menu nodes, missing metadata and compact one-line layouts in both themes/four languages at 320/375/732 px. Screenshots are saved under `artifacts/schedules-countdown/`.

### Initial release review — 24 November 2026

- `npm run check` passed all **120 unit tests**, source syntax checks, bundle generation and standalone registration/discovery checks for both adapters.
- All **30 browser scripts** passed in headless Edge against simulated Home Assistant. Coverage includes room drafts and actions, zones and map rotation, session controls, readiness, dock/robot settings, consumables, translations, keyboard interaction, scrolling, both adapters and the complete schedule UI. The scroll suite also passed separately with `CARD_THEME=modern`.
- Visually reviewed generated Modern schedule overview and editor screenshots at narrow and wide widths. Responsive layout, four-row scrolling, weekday states, room chips and the active-count badge passed the browser layout checks.
- Updated older Classic regression scripts to select Classic explicitly, scoped Info assertions to the current Station/Robot/Consumables tabs, and accounted for header notices covering titles during map loading. These were outdated test expectations, not application defects.
- A final edge-case check reproduced and fixed deletion being silently blocked when a Spot+Scrub schedule reported no selected rooms. The browser regression verifies the exact schedule ID is deleted and the dialog closes; creation/editing still require a room selection. After the fix, `npm run check`, both adapters' schedule browser flows and the shared confirmation/feedback suite passed again.
- Verified release-version consistency, local documentation links and reproducible bundle generation. Automated checks send no commands to a real robot; scheduled execution, actual room execution order and daylight-saving behavior remain separate live checks.

### Release acceptance checklist

- Run `npm run check`: 126 unit tests, syntax checks, generated bundle and standalone-bundle smoke checks for both adapters.
- Run `node tests/schedules-browser.mjs` with Playwright for the experimental hass-dyson schedule flow: create with the stored-room-selection warning, edit only days/time, toggle enabled state, retain room drafts and failed dialogs, preserve keyboard focus, survive HA updates, and check both themes at mobile/desktop widths. Assert that unfiltered room names from the integration are not presented as selected rooms. Legacy Spot+Scrub builds without schedule metadata stay unchanged. This uses simulated HA and creates no real schedules.
- Run `node tests/spot-schedules-browser.mjs` for the Spot+Scrub v2.2.0 schedule interface: all three planning tabs and their ARIA relationships, explicit selected IDs/order and schedule-only settings, accurate selected-room names, edit/toggle/delete, room reorder/add/remove, saved schedule settings distinct from live preferences, preselection/readback after reopening, explicit setting overrides, legacy/partial metadata without assumed values, empty-plan/map validation, dismissible header messages, read-only model behavior, sync warnings, four-row scrolling, offline states and backend rejection. Both themes run at 375/900 px. `tests/spot-schedules.test.mjs` covers map/identity isolation, exact payloads, missing capabilities, invalid drafts and locking. Maintainer live checks and remaining execution checks are recorded in [Spot+Scrub schedule validation](docs/spot-scrub-schedules.md#validation).
- The schedule browser check also selects and applies 21:15 using only mouse clicks, cancels a tentative time without losing the applied value, preserves an open time picker across HA updates, verifies its horizontal bounds at 375/900 px in both themes, and checks arrow/Home/End/Escape navigation.
- Spot+Scrub schedule checks cover mode-dependent water/power visibility, combined and unknown modes, the all-settings override, summary relevance, and retaining hidden choices without transmitting their overrides.
- Schedule deletion tests cover enabled/disabled entries, exact same-device ID targeting, unavailable/foreign targets, missing service capabilities, cancellation and Cancel focus, delayed authoritative removal, repeated-click protection, error retention, and locking against other room/schedule writes. The fixture deletes simulated schedules only.
- Run `node tests/schedules-layout-browser.mjs` to verify rounded schedule cards, seven weekday badges, switch/menu alignment, bounded Edit/Delete menus, keyboard navigation, natural growth for three/four entries, stable card height for five/eight entries, scrolling only the rows, retained scroll across HA updates/dialogs, and responsive resizing in both themes at 375/900 px.
- Run `node tests/schedules-design-browser.mjs` for light/dark visual acceptance of both themes at narrow, medium and wide widths. Verify weekdays stay beside the time with a vertical separator at 512/600/732 px viewport widths, plus selected weekday states, consistent room colors, four complete cards and outside-click menu dismissal. Screenshots are written to `artifacts/schedules-design/` using simulated HA only.
- The design check also resizes continuously through the weekday wrap: chips must narrow first, widen on their new line, and narrow again at smaller widths, with equal chip widths, unchanged label size and readable text. Check the closer control spacing and reduced right inset throughout.
- Run `node tests/schedules-badge-browser.mjs` for the active-count badge across both themes, light/dark appearance, all four languages and 320/375/450/732 px widths. Cover zero, one, two digits, capped large counts and unknown metadata; the tab bar and labels must keep their size and remain on one line. Feedback checks also verify that pending toggles leave the count unchanged until HA confirms the new state.
- Run `node tests/schedules-feedback-browser.mjs` for both adapters with delayed authoritative state: local toggle spinner without header chatter, confirmed create/save/delete notices that expire after three seconds, persistent failures and confirmation timeouts, late state updates, no automatic retries, timer ownership and cancellation after reconfiguration. `tests/schedule-confirmation.test.mjs` checks selected room order/map/settings and unique new schedule identity before success.
- Run `node tests/schedules-menu-browser.mjs` to reproduce HA's asynchronous `ha-card` slot rendering. Verify repeated three-dot menu opening with mouse and touch, survival across HA updates, and opening/cancelling Edit and Delete without sending actions. This regression failed before retaining the mounted HA card; the default preview's unregistered `ha-card` did not expose that timing issue.
- Run `node tests/schedule-editor-browser.mjs` for the planner-style schedule editor in both themes at 375/512/540/560/600/900 px: all rooms, numbered circle selection and reorder, shared sliders/repetition controls, a split or inline settings panel matching the planner at the same card width, a small outer inset, footer heights matching the planner, isolated drafts, discard without commands, and explicit room selection/settings during creation. Screenshots are written to `artifacts/schedule-editor/`; HA slot rendering is asynchronous in this fixture.
- Run `node tests/review-regressions-browser.mjs` to check finished-session handling, readiness warnings during drying, editor registry loading, transient detach during Save and session-control integration isolation. The preview icon stub supports reconnection so the detach check also rejects browser errors.
- Run `node tests/hass-dyson-browser.mjs`, `node tests/batch-browser.mjs` and `node tests/zone-browser.mjs` with Playwright and an installed browser to cover both adapters.
- Maintainer live checks confirmed hass-dyson Save/readback, room starts, Pause/Resume/Home, battery percentage, vacuum/mop coverage, dock status, drying remaining time, washing start interlock and starting during drying.
- Preserve existing Spot+Scrub configuration, action payloads and zone support. Keep unsupported hass-dyson controls hidden and reject ambiguous multi-map room starts.
- Verify the package, lockfile, README, integration contract and generated bundle identify v1.6.0. The UI intentionally has no version badge; do not reintroduce one for this release.

## Integration adapters

PR review validation on 23 November 2026: all 95 unit tests, syntax checks and both adapter bundle smoke checks passed. Edge browser checks passed for the review regressions, hass-dyson, Spot+Scrub batch drafts, zones and editor session previews. These runs used simulated Home Assistant entities and did not send commands to a real robot.

The card retains the tested Spot+Scrub adapter and adds an experimental hass-dyson adapter with automatic/explicit integration selection. See [adapter boundaries and live acceptance](docs/integration-adapter.md) and [hass-dyson setup and limitations](docs/hass-dyson.md). The validation notes below record the staged implementation under v1.4.0; current release acceptance is recorded above.

- Run `node tests/hass-dyson-browser.mjs` with Playwright to verify the new adapter's editor selection, both themes, Save/Start, combined two-panel image, consumables and standard session controls against simulated HA.
- `tests/hass-dyson.test.mjs` covers native identities/options, translated payloads, map ambiguity, readiness, partial failures, shared locking and replacement HA snapshots between Save and Start.

Validation on 23 November 2026: `npm run check` passed all 82 unit tests, rebuilt v1.4.0 and passed the standalone-bundle check. The new hass-dyson browser flow passed in Edge, together with Spot+Scrub batch, editor-session-preview and zone browser regressions. All new adapter commands were sent only to simulated HA; real hass-dyson/robot acceptance remains pending.

Subsequent maintainer live tests confirmed hass-dyson Save/readback, room start, Pause/Resume/Home and separate vacuum/mop coverage in the combined image. The dock-state interlock correction passes **84 unit tests**, build/smoke checks and the hass-dyson browser flow. New cases cover washing/collection/drying, unavailable/disabled/ambiguous dock sensors and washing beginning between Save and Start. Live recheck: select a room during roller washing, confirm Start is disabled with the dock activity shown, then verify it becomes available when the sensor returns to `IDLE`.

Dock display/timer follow-up: **87 unit tests** pass. The hass-dyson browser flow now also checks washing/drying in both themes while the vacuum reports `error`, local countdown refresh without an HA update, no invented percentage/cancellation control, and removal of the countdown at `IDLE`. Timestamp tests cover explicit offsets, zero remaining time, invalid/disabled/duplicate/foreign sensors and renamed entity IDs. The original Spot+Scrub sample-based drying behavior remains unchanged.

Start-during-drying follow-up: **89 unit tests** pass. Room Start is allowed during `DRYING_MOP` with and without edited preferences; only the usual Save/Start actions are sent. Washing/collection, missing dock telemetry, mapping, unavailable robots and explicit readiness vetoes remain blocked. The hass-dyson browser flow exercises the enabled Start button and two-step room start while drying. Drying status/timer remain until integration telemetry reports a change; the card does not optimistically cancel drying.

- `npm run check` includes adapter isolation, shared in-flight locking, normalized telemetry, exact zone dispatch and a standalone generated-bundle smoke check, in addition to existing regression tests.
- Run `node tests/batch-browser.mjs`, `node tests/zone-browser.mjs`, `node tests/robot-bumper-browser.mjs`, `node tests/start-readiness-browser.mjs`, `node tests/room-identity-browser.mjs` and `node tests/editor-session-preview-browser.mjs` with Playwright and an installed browser (`BROWSER_CHANNEL=msedge` on Windows where applicable).
- Maintainer Spot+Scrub live checks passed; the separate integration fix for zone Pause/Resume was also confirmed. Subsequent hass-dyson live confirmations are included in the current acceptance above.

Validation on 21 November 2026: all 69 unit tests, the generated-bundle smoke check and the six browser scripts listed above passed in Edge. At that point, `tests/ui-browser.mjs` still used select-only expectations against the Modern controls; the identical failure was reproduced with the unchanged HEAD bundle. The v1.6.0 release review corrected that test's explicit theme and verified the full script. The zone browser screenshot path uses `fileURLToPath` so workspace paths containing spaces work on Windows.

## v1.4.0 release acceptance

- Run `npm run check` and `node tests/zone-browser.mjs`; verify the compiled bundle is reproducible.
- Verify Rooms/Zone draft retention, rotated-map selection, edge-aware resize handles, touch input and fixed-height scrolling.
- Check all modes and their relevant settings, English/German repetition labels, and one service call only when Start is pressed.
- Reject missing/mismatched calibration, changed map IDs, a foreign camera and unavailable start readiness.
- Maintainer hardware tests confirmed vacuum zone cleaning, selection at 270° on iPhone and zones spanning two rooms. Further tests confirmed two vacuum passes with `mop_passes: 2`, and one vacuum pass followed by two mop passes in Vacuum then Mop.
- `dry_passes: 2` did not produce a second vacuum pass on the tested Spot+Scrub AI; the card keeps it at 1.
- Before release, confirm integration v2.1.0 includes the matching zone action and calibration. Do not infer support for untested models.

## v1.3.0 release acceptance

- Run `npm run check` and `node tests/languages-browser.mjs` with Playwright and Edge available.
- Verify Automatic follows the Home Assistant user language, explicit English/German overrides apply per card, and unsupported languages fall back to English.
- Check translated planner, session, Info overlay, visual editor and tooltips in Modern and Classic; room/device names and custom titles must remain unchanged.
- Switch languages with a local draft and confirm selection and settings are retained. Save and Start must still send the original integration values.
- Check narrow and wide layouts for clipping, wrapping and horizontal overflow. Recheck scroll retention and editor session previews.
- The maintainer confirmed the language feature in live Home Assistant: no clipped or incorrectly formatted text was observed.


## v1.2.0 release acceptance

- Run `npm run check`, `node tests/themes-browser.mjs` and `node tests/compact-theme-browser.mjs` with Playwright and Edge installed.
- Verify Modern is the default, explicitly selected Classic is retained, and both use the same draft and ordered start payload.
- Check separate circle/settings click targets, stepped sliders, mode-dependent fields and fixed-height scrolling.
- Verify split-view alignment at 482, 560, 700 and 1000 px with 1, 2, 4 and 5 rooms. The mobile view remains content-sized.
- The maintainer confirmed the final layout in live Home Assistant across different widths and room counts before release preparation.


## v0.3.5 acceptance

The user confirmed the fault subtitle and relocated controls in live Home Assistant with the v0.3.4a/b test builds. Check that the discard icon is visible only with a draft, preserves the summary row height and sends no robot command. Refresh rooms is below room ordering in the visual editor and refreshes the preview without changing room order, exclusions or draft settings. Fault subtitles disappear with the active fault; status logic is unchanged.

## v0.4.0 cleanup

Verify Save and Start with the global mode and original start-button entities absent. Old `mode_entity` and `start_entity` keys are ignored. Missing batch actions must produce an error without individual entity calls. Station switches, selects and buttons and vacuum Pause/Resume/Home remain supported.

## v0.4.1 visual improvements

Check the consumables tab in light and dark themes at narrow and desktop widths. Names and remaining values are stacked on the left; compact bars align on the right. Ready to use, Refill required and Unavailable are non-interactive chips. Low-life warning colors, Info attention, focus handling and local drafts remain unchanged.

## Automated checks

- Core regression tests cover discovery, session states, controls, camera sizing and battery status.
- Batch tests cover exact Save/Start payloads, multiple rooms, Unicode/renamed entities, missing actions, stale IDs, unavailable fields and concurrent requests.
- Browser checks use simulated HA entities to exercise independent room drafts, Save without Start, combined Start payloads, active views, editor, mobile layout, camera rotation/polling and request cleanup.

Run `node --test tests/*.test.mjs`, `node scripts/build.mjs` and `node tests/browser.mjs` , `node tests/batch-browser.mjs` and `node tests/ui-browser.mjs` with Playwright available. These checks do not contact a real robot.

## Start readiness

Run `node tests/start-readiness-browser.mjs` with Playwright and Edge available. It checks return, washing, dust collection, drying and ready transitions, start-button availability, draft retention, and the older-integration fallback.

The v0.3.3a test build was verified in live Home Assistant: return status appeared, Start stayed disabled through the return and station cleanup, and became available after dust collection or roller washing. Mapping has not been tested on the real robot; its reason label is supported when reported by the integration.

## Real Home Assistant checklist

- Regression coverage: run `node tests/scroll-browser.mjs` and `node tests/layout-browser.mjs` with Playwright and Edge available. These verify fixed-height scrolling, view transitions, loading during a clean, and the drying bar's spacing at several widths.
- Live acceptance for v0.3.3: the user confirmed dropdown dismissal, stable planner scrolling, visible cleaning sessions and the drying bar on multiple devices. Preview tests do not fully reproduce Home Assistant's layout.
- Recheck scroll retention after room selection, expanding/collapsing settings and changing modes. Verify each view transition starts at the top, including reloading during an active clean.
- During drying, verify the bar shrinks with remaining time, ends before Cancel and disappears without valid total/remaining values. Confirm 0 remaining yields an empty bar without inferring the dock is idle.

1. Confirm the Info overlay starts with both tabs and a right-aligned close button in one row, with no Info heading or version badge. Check narrow and desktop widths in both planner/session views. Confirm save_room_settings and start_rooms_with_settings are available with integration v1.5.0 or newer.
2. Type a title without pressing Enter; confirm immediate preview updates and stable cursor position. In Classic, expand two rooms; in Modern, opening another room replaces the open settings. Confirm unselected rooms have no Not selected suffix. Select Clean repetitions in every cleaning mode, including Vacuum. Check mode-dependent visibility and enable Always show all settings to inspect all four settings.
3. Change several options. HA entities and the robot must remain unchanged during editing. Only the edited room should change in the card.
4. Click Save settings. Confirm one `save_room_settings` action carries all changes, HA reflects the values, and cleaning does not start. The card's room selection must remain selected.
5. Change another setting, then use the trash icon beside Local draft. Confirm no service call occurs and current HA values return.
6. Select one room and use Start clean. Confirm a single `start_rooms_with_settings` action contains the room ID and unsaved changes, with no individual select/switch/button calls.
7. Check actual robot behavior and settings. Then try multiple rooms; do not assume transmitted list order guarantees execution order.
8. Check the active view, camera rotation/disable, battery and Pause/Resume/Home. Queue cancellation and pause behavior are determined by the integration.
9. Rename a room or entity and Refresh rooms. Confirm active room IDs remain correctly associated; ambiguous or missing edited rooms must give an error rather than targeting another room.
10. Check missing/unavailable settings with both editor options (disabled/hidden). Simulate an action error and ensure the draft remains without automatic retries.

HA value confirmation means the integration has updated its states. It is not proof that the robot acknowledged the settings. Cross-client editing and stale integration caches still need observation on the real device.

## Cleaning and dock activity

- Verify the session header reads **Cleaning session**, with the live status below it and room badges below the status.
- Compare Vacuuming/Mopping against the vacuum entity's `full_clean_action`; missing or unknown phases should show Cleaning, not the configured mode.
- After docking, check Washing, Drying and Dust collection messages above the planner rooms. Confirm they disappear at `dock_state: IDLE`.
- Start must be enabled during drying when a room is selected, and disabled during washing and dust collection. Locally edited settings must survive status changes.
- Verify Remaining time updates from drying_remaining_seconds, including 0 and missing values. Cancel drying must call dyson_spot_scrub.cancel_drying exactly once with the selected vacuum; it stays disabled without that service or during a request. The dock status must remain unchanged until new telemetry arrives.
- Confirm real faults and unavailable/disconnected states remain visible even when a dock attribute is present.

## Single-room session badges

Run `node tests/session-badges-browser.mjs` with Playwright available. It covers a one-room start, brief idle/docked updates, cancellation of pending cleanup, and removal of old badges after a stable ready state.

On the robot, start one room from this card and watch the badge through startup. If it disappears, record the vacuum state transitions and whether the dashboard was reloaded. Requested rooms are local to the card instance; external starts and page reloads do not provide a confirmed room list. The card retains the request for five seconds after returning to the planner to tolerate brief idle/docked transitions.

## Dashboard sizing

Run `node tests/layout-browser.mjs` with Playwright available. In a real Sections dashboard, verify the 9-column minimum, automatic height, manual height with reachable controls, and restoring Auto height. Check the planner, active session and consumables overlay.

## Room skip (v1.7.3)

Run `node tests/room-skip-browser.mjs` with Playwright and a browser installed; `BROWSER_CHANNEL=msedge` or `chrome` selects an installed browser. The checks cover all four languages, both themes, narrow cards inside desktop layouts, equal footer halves, icon-only accessible labels, one-call command locking, service errors and the older-backend layout. Six unit checks in `tests/room-skip.test.mjs` additionally exercise connection/state/dock interlocks, non-room job rejection and preserving the next room's cleaning mode after a paused Skip. The existing Modern status browser regression also passed.

In live Home Assistant, check one skip during a room clean, one while paused, and completion after skipping the last or only room. Confirm the integration rejects a rectangle job and that its error is displayed without a retry. The observed first-skip hallway restart also occurs in MyDyson; this frontend does not attempt to compensate for it with another command. The maintainer's first live check of the new control is satisfactory; full hardware coverage remains pending.

`node tests/draft-feedback-browser.mjs` verifies that delayed HA readback of a submitted clean cannot cause an outside-settings warning after Home or last-room Skip, or after the pending-start timeout and another local edit. It also checks retained room order, genuine subsequent outside changes and an unsubmitted draft across an external session. Five cases in `tests/draft-readback.test.mjs` cover matching versus unrelated values, a newer edit of the same setting, connection/map/entity scope and global planning values without optimistic HA updates. After the PR #46 review corrections, the draft-feedback, room-skip and preview browser flows passed in headless Edge, alongside `npm run check` with 232 unit tests and bundle checks. The existing header-notice checks passed before these review corrections; live acceptance of the feedback correction remains pending.

## Station settings (v0.4.0)

Run `node tests/station-browser.mjs` with Playwright and Edge available. Verify exact service targeting, live state updates, draft preservation, missing entities and service errors. On real hardware, check all six settings against the Dyson app; settings should update immediately without Save or Start. Check both tabs, keyboard navigation, mobile scrolling, and the low-consumables Info indicator. Hardware validation of the new station UI remains pending.

Station switch browser checks use a preview-only `ha-switch` mock. Production uses the component supplied by Home Assistant; verify native appearance and toggling in a real HA dashboard.

## Station actions and drying sensor (v0.4.0)

- Verify native Press buttons in HA, including hover, keyboard focus and disabled appearance. Preview controls are mocks.
- Check one button.press call per press, unavailable actions, errors and unchanged room drafts.
- Check sensor discovery after renaming, remaining time and total-based progress, unavailable/unknown readings, and legacy fallback only without the sensor.
