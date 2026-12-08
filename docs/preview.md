# Interactive preview

The [public preview](https://futurazor.github.io/dyson-cleaning-planner-card/preview/index.html)
loads the normal card bundle with simulated Home Assistant data. No account,
robot, credentials or real service endpoint is used. Changes live in the current
browser page and are cleared by **Reset demo**, selecting another integration,
or reloading the page.

## Try the card

- **Integration:** Spot+Scrub is the recommended starting demo. It has five rooms
  on the first map, an office on the second, and separate schedules/preferences
  on each. Room ID `10` is deliberately reused on the two maps.
- **Robot situation:** choose ready, vacuuming, mopping, paused, returning,
  washing, drying, emptying, offline or attention required. The available choices
  follow the selected adapter. Availability, readiness, charging and dock status
  change together.
- **Map in MyDyson:** simulate an app-driven map change while ready. Spot+Scrub
  also supports switching directly from the card's chips or header menu.
- **Appearance & layout:** choose Modern/Classic, light/dark, the card language
  (Automatic, English, Deutsch, Nederlands, Français or Čeština)
  and a mobile/comfortable/wide card width. The card fits the available space
  on narrow screens.
- **Configure card:** opens the actual card editor. Changing the integration
  there also selects its matching simulated device.
- **Simulation details:** shows local action requests. It is collapsed by default.

### Try room colours in v1.10.2

Open **Configure card → Rooms in this card → Room colours**. Standard keeps the
original palette. Custom room colours adds the actual per-room pickers and reset
buttons; switch between Standard and Custom to check that saved colours return.
This works with all three demo adapters.

The Spot+Scrub profile also offers **Cleaning mode colours**. Its camera exposes
the same palette interface as the integration. In **Appearance & layout →
Simulated integration colours**, change Vacuum path, Mop path or Vacuum and mop
path to see the selected mode colours update live. These controls simulate map
options, rather than changing the card's own room-colour configuration. The panel
is hidden for adapters without that capability.

Set a room to **Vacuum then Mop** to see its split ring and two schedule dots
when a schedule uses that mode. The schedule editor has its own settings; changing
the planner draft does not recolour an existing schedule. Palette changes survive
map and offline/ready transitions. Reset demo or selecting another integration
starts a fresh profile with the initial palette. All values remain local to the
page, and changing path colours does not add robot commands to the log.

Room Save/Start, schedule creation/edit/toggle/delete, Zone starts and supported
session/dock controls update the demo backend and publish simulated readback.
Spot+Scrub Skip advances the submitted room list and finishes the last room;
non-room jobs reject it. A paused skip keeps the pause and resumes with the next
room's own cleaning mode. This deterministic simulation does not reproduce the
observed MyDyson hallway restart.
Schedules are stored and displayed, but are not automatically executed when
their time arrives. Returning remains visible until another situation is chosen.

## Adapter differences

The demo preserves the card's real capability checks:

- **Spot+Scrub:** interactive maps, room settings, schedules, calibrated Zone
  selection, station/robot settings and consumables.
- **hass-dyson:** reported-map room discovery and individual settings, read-only
  floor chips, existing schedules with the missing-selected-room notice, dock
  status and a coverage image. Multiple maps keep schedule creation unavailable.
  Use the app-simulation selector above the card to change the reported map.
- **Home Assistant area cleaning:** mapped HA areas, shared suction controls and
  standard session controls. This profile does not add Dyson maps or schedules.

Simulation publishes changes after a short delay so confirmation indicators can
be observed. Profiles are isolated: a late response from a discarded profile
does not update the newly selected adapter. Going offline during a pending
action rejects it rather than bringing the robot back online. A reported map
change during a pending action rejects that action rather than applying it to
another floor.

## Local development

Run `npm run preview`, then open <http://127.0.0.1:8766>. No build is needed when
using the committed bundle. After production source changes, regenerate it with
`npm run build` as usual.

The demo controller/styles are in `preview/preview.js` and `preview/preview.css`.
`preview/simulation.js` reuses source-shaped fixture factories from `tests/` and
adds local state/command behavior. New demo behavior belongs here, not in the
production adapters. The deployed preview needs these files and the fixture
modules; normal Home Assistant installation still uses only the distribution JS.

Both SVG floor plans have committed PNG copies and matching SHA-256/calibration
metadata in `preview/maps.json`. After editing the SVGs, run
`node scripts/preview-maps.mjs` with Playwright and Chromium installed. This
regeneration helper is not needed to view the preview.

Checks:

- `npm run check`: includes preview backend/asset regressions and production checks.
- `node tests/preview-browser.mjs`: verifies the real page on mobile/desktop,
  both adapters' map behavior, schedule interactions, room Save, calibrated Zone
  start, generic HA area start, editor selection, situations, reset and appearance.
- `node tests/preview-colors-browser.mjs`: checks the public demo controls, live
  palette changes with retained planner/schedule drafts, reset and adapter gating.

All these interactions use local data and send no real robot commands.
