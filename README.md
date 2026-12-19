<p align="center">
  <img src="docs/images/planner-banner.svg?v=1.12.1" alt="Dyson Cleaning Planner — room and zone planning, weekly schedules, live map and dock controls for Home Assistant" width="1100">
</p>

<p align="center">
  <a href="docs/images/overview.png"><img src="docs/images/overview.png" alt="Dyson Cleaning Planner with numbered room selection and settings beside an active cleaning session with a live map and Skip, Pause and Home controls" width="900"></a>
</p>

<p align="center">
  <a href="https://my.home-assistant.io/redirect/marketplace_repository/?owner=FutuRazor&amp;repository=dyson-cleaning-planner-card&amp;category=plugin">
    <img src="https://my.home-assistant.io/badges/marketplace_repository.svg" alt="Open in Home Assistant Marketplace">
  </a>
</p>

<p align="center">
  <a href="https://github.com/FutuRazor/dyson-cleaning-planner-card/releases/latest"><img src="https://img.shields.io/github/v/release/FutuRazor/dyson-cleaning-planner-card?label=release&amp;color=009fbd" alt="Latest release"></a>
  <a href="https://github.com/FutuRazor/dyson-cleaning-planner-card/actions/workflows/validate.yml"><img src="https://github.com/FutuRazor/dyson-cleaning-planner-card/actions/workflows/validate.yml/badge.svg?branch=main" alt="Validation status on main"></a>
  <a href="https://futurazor.github.io/dyson-cleaning-planner-card/preview/index.html"><img src="https://img.shields.io/badge/preview-try_it-009fbd" alt="Try the interactive preview"></a>
</p>

<p align="center">
  Plan room or zone cleaning, manage weekly schedules, and follow your Dyson's progress in Home Assistant.
</p>

**Version 1.12.1**

<p align="center">
  <a href="#installation">Installation</a> &middot;
  <a href="#using-the-card">Using the card</a> &middot;
  <a href="#robot-schedules">Schedules</a> &middot;
  <a href="#customization">Customization</a> &middot;
  <a href="#limitations-and-troubleshooting">Troubleshooting</a>
</p>

## Requirements

Install and configure one of the following integrations in Home Assistant:

- **Recommended:** [Dyson Spot+Scrub by UNsync3D](https://github.com/UNsync3D/ha-dyson-spot-scrub), **v2.3.0 or newer**. This is the card's primary adapter, with the most extensive testing and the broadest feature coverage.
- **Experimental alternative:** [hass-dyson](https://github.com/cmgrayb/hass-dyson), using the card's [experimental hass-dyson adapter](docs/hass-dyson.md).
- **Basic alternative:** a vacuum supporting Home Assistant area cleaning, using the [generic HA area-cleaning adapter](docs/home-assistant-rooms.md).

Additional requirements:

- Native robot schedule management requires **Spot+Scrub integration v2.3.0 or newer** with schedule entities enabled. Schedule writes are currently supported for Spot+Scrub AI / RB05; R1/R2 expose a read-only list. The experimental hass-dyson schedule interface supports explicit room selection with **v0.41.0-beta.8**; older versions retain the limitations described [below](#robot-schedules).
- **Home Assistant Marketplace** for the recommended installation method on Home Assistant **2026.11 or newer**. On older versions, use [HACS](https://www.hacs.xyz/). Manual installation is also supported.

<details>
<summary>Integration details and limitations</summary>

The [experimental hass-dyson adapter](docs/hass-dyson.md) supports rooms/settings, room starts, session controls, battery/consumables, dock status/countdown and the combined vacuum/mop coverage image. With **hass-dyson v0.41.0-beta.5 or newer** and a supported Spot+Scrub device, it also offers rectangle cleaning, YAML export, saved zones and HA zone schedules using the separate calibrated floor-plan image. **Beta 7 is recommended** for persistent calibration and immediate floor-plan refresh after map changes. Initial live reports confirm target/script cleaning, HA automation and exported YAML workflows, with multiple cleaning modes; detailed acceptance scope is recorded in the adapter guide. Select **Integration → hass-dyson (experimental)** in the editor. Automatic initial discovery prefers Spot+Scrub; an explicitly selected robot remains authoritative. Station/robot preferences remain exclusive to the Spot+Scrub adapter. Repeated live tests confirmed selected-order room cleaning on Spot+Scrub AI; registry models `804`/`RB05` now show numbered selection. Multi-map behavior is described under [Saved maps](#saved-maps); detailed live-test evidence and limitations are recorded in the adapter guide.

For integration developers, the [complete integration contract](docs/integration-contract.md) documents required and optional entities, registry identities, attributes, action payloads and validation. 

The Spot+Scrub adapter offers a saved-map selector when the integration provides its Map select: **integration v2.3.0 or newer for Spot+Scrub AI / RB05**, or **v2.3.2 or newer for R1 Nurovi / RB07**. R1 support is confirmed upstream in [PR #80](https://github.com/UNsync3D/ha-dyson-spot-scrub/pull/80); R2 support remains unconfirmed. The card detects the shared map-selection interface automatically. The header menu is the default; map chips and per-card visibility are optional, as described [below](#saved-maps). With only one visible map that is already active, the selector is hidden. The [map lifecycle notes](docs/spot-scrub-maps.md) describe the interface, captured commands and live findings. Map creation, deletion and editing remain in MyDyson. Deleted maps leave the selector; cleanup of their old room entities is a separate follow-up.

Spot+Scrub integration v2.3.0 also supplies the camera-bounds correction, new-room discovery after mapping and descriptions/readiness handling for placement warnings 2509/2510. These companion fixes require updating the integration, not just this card. A newly selected map may briefly have an empty room list until its data arrives; cleaning settings remain unavailable until the robot reports them.

Robot fault descriptions are displayed as supplied by the integration, including the English descriptions for 2509/2510. Fault-text localization remains a follow-up.

In the generic HA mode, fan-capable vacuums additionally show one shared suction slider below the area tiles. Changes remain local until Start; the card sets an explicitly changed value before area cleaning and explains that it is a global robot preference which may persist. See the [optional suction behavior and live checklist](docs/home-assistant-rooms.md#optional-suction-power-and-start). This addition still needs its own live verification, including interactions with stored room profiles.

The [Home Assistant area-cleaning adapter](docs/home-assistant-rooms.md) adds basic room selection for other integrations whose vacuum entity reports `CLEAN_AREA`. First map the robot segments to HA areas in the vacuum entity settings, then choose **Integration → Home Assistant · Area cleaning** and the robot, or use Automatic. It starts selected areas through `vacuum.clean_area`, uses checkmarks instead of execution-order numbers, and offers standard session controls when supported. Per-room settings, maps/zones and native schedules require a specialized adapter. This generic path has passed simulated checks and a maintainer live test with a Dyson (multiple starts, Pause/Resume/Home, local room chips and battery display); live acceptance with a foreign robot is pending.

</details>

## Interactive preview

[Try the interactive preview](https://futurazor.github.io/dyson-cleaning-planner-card/preview/index.html). It starts with the recommended Spot+Scrub adapter, two maps, editable schedules and calibrated sample floor plans. Choose another integration or robot situation above the card, try Modern/Classic and light/dark appearance, or open the card editor. All actions update simulated data in your browser; **Reset demo** restores the starting data. No Home Assistant account or robot is connected. See [preview features and local setup](docs/preview.md).

## Installation

### Marketplace (recommended — Home Assistant 2026.11 or newer)

1. Open **Settings → Marketplace**.
2. Search the Marketplace library for **Dyson Cleaning Planner**.
3. Open **Dyson Cleaning Planner Card** and select **Install**.
4. Reload your Home Assistant page, then add the card to your dashboard as described below.

The card is listed in the Marketplace library; no custom repository or **Add from link** step is needed. See the [Marketplace instructions](https://www.home-assistant.io/integrations/marketplace) for details.

### HACS (Home Assistant versions before 2026.11)

1. Open **HACS** in Home Assistant.
2. Search for **Dyson Cleaning Planner**.
3. Open **Dyson Cleaning Planner Card** and download it.
4. Reload your Home Assistant page.

The card is included in the [default HACS catalog](https://github.com/hacs/default/blob/master/plugin); no custom repository needs to be added.

<a id="manual-installation"></a>

<details>
<summary>Manual installation</summary>

1. Download **dyson-cleaning-planner-card.js** from the [latest release](https://github.com/FutuRazor/dyson-cleaning-planner-card/releases/latest).
2. Copy **only this JavaScript file** into:

   ```text
   /config/www/dyson-planner/dyson-cleaning-planner-card.js
   ```

   Create the `www` and `dyson-planner` folders if needed. Do not copy the whole `dist` folder. When accessing the configuration folder from Windows, the relative path is `www\dyson-planner\dyson-cleaning-planner-card.js`.

3. Go to **Settings → Dashboards → ⋮ → Resources → Add resource**:
   - **URL:** `/local/dyson-planner/dyson-cleaning-planner-card.js`
   - **Resource type:** JavaScript module
4. If you created the `www` folder for the first time, restart Home Assistant. Reload the dashboard afterward.

If **Resources** is not visible, enable **Advanced mode** in your Home Assistant user profile.

</details>

### Add the card to your dashboard

Open your dashboard and choose **Edit dashboard → Add card**. Search for **Dyson Cleaning Planner**, select your Dyson vacuum, and save. Rooms and supported controls are detected automatically.

The visual editor handles the usual setup; no YAML is required.

<details>
<summary>If the card does not appear after a Marketplace or HACS installation</summary>

Reload the page first. Marketplace normally registers the dashboard resource automatically. If the card is still missing, check **Settings → Dashboards → ⋮ → Resources** for its JavaScript module:

```text
/local/community/dyson-cleaning-planner-card/dyson-cleaning-planner-card.js
```

An existing HACS installation may use `/hacsfiles/dyson-cleaning-planner-card/dyson-cleaning-planner-card.js`; that path continues to work after migration. Keep any version parameter already present in the URL. Do not add a second resource if either path is already registered.

Add the resource only if it is missing. If you manage dashboard resources in YAML, follow the installation dialog's instructions and register it in your `lovelace.resources` configuration instead.

</details>

### Updates

Update through Marketplace (or HACS on older Home Assistant versions), or replace the same JavaScript file for a manual installation. Reload the page; if the old version remains, use **Ctrl+F5** on a desktop browser or clear the frontend cache in your browser/app. You do not normally need to change the resource URL.

## Using the card

### Saved maps

With the Spot+Scrub adapter, saved-map selection requires **integration v2.3.0 or newer for Spot+Scrub AI / RB05**, or **v2.3.2 or newer for R1 Nurovi**. R1 support is confirmed upstream; R2 support remains unconfirmed. Both supported models use the same map-selection interface already understood by the card.

With a supported integration and at least two known maps, the visual editor shows **Maps in this card**. Choose **Header button** (the default) or **Map chips**, then check the maps to display. Use the up/down arrows to change their display order in both styles. Chips wrap above Rooms, Zone and Schedules and highlight the reported active map. A pending switch shows a spinner in the target chip and locks the other controls until confirmation.

<p align="center">
  <a href="docs/images/saved-maps.png"><img src="docs/images/saved-maps.png" alt="Main Floor and Upper Floor map chips above the Rooms, Zone and Schedules tabs" width="600"></a>
</p>

<details>
<summary>Map switching, visibility and rotation</summary>

You can switch directly with a local room draft. The card retains that draft while the request is pending, then resets the old map's local selection and unsaved settings after Home Assistant confirms the target map. Rejection or a timeout on the original map keeps the draft. A matching late confirmation resets an old-map draft while preserving newer edits already made on the target map. This sends no room-setting writes and does not change saved robot preferences.

Visibility and order are saved by map ID, so renaming a map does not change either preference. `map_order` lists the IDs to show first; unlisted maps follow in the integration's existing order. Deleted/unknown IDs are ignored, duplicate IDs are removed, and new maps appear visible at the end by default. The editor retains the complete ordered list so hidden maps can be enabled again. **Refresh maps** rereads the data available in Home Assistant; catalogue discovery remains the integration's responsibility. Selecting a different robot in the editor resets its map exclusions, order and rotation overrides.

The selector hides when only one visible map remains and that map is active. If MyDyson selects a hidden map, it is temporarily identified before the sorted visible alternatives. With every map hidden, a notice names the hidden active map when known. These preferences only affect the selector; rooms, schedules and the floor plan continue to follow the robot's actual map.

```yaml
type: custom:dyson-cleaning-planner-card
entity: vacuum.your_robot
map_selector_style: chips
map_order:
  - "1795646759"
  - "1784483068"
excluded_maps:
  - "2222222222"
camera_rotation: 0
map_rotations:
  "1784483068": 90
  "1795646759": 0
```

Copy the map IDs shown in the editor and quote them in YAML. Without these options, the existing header-menu layout, integration order and unfiltered map list are preserved; automatic draft reset applies to both styles. Integrations without saved-map selection keep the selector controls hidden.

**Rotation per map** is available under **Cleaning map** in the editor when saved maps are known, including a single remaining map and hidden maps. Choose **Default** to use `camera_rotation`, or choose `0`, `90`, `180` or `270` degrees for that map. `map_rotations` overrides the default rather than adding to it; an explicit `0` keeps that map unrotated even if the default is `90`. The rotation follows the active map ID in both the cleaning-session image and Zone selection. Adapters without active map identity keep the general rotation. Deleted IDs have no effect, new maps use the default, and renaming a map preserves its angle. The editor preview follows the active map; editing another map's angle sends no map-switch command. These settings affect this card's display; MyDyson orientation and the integration's camera image remain separate.

For **hass-dyson**, known maps appear as read-only chips when its current-map sensor is registered. They follow the sensor's `map_id`; change maps in MyDyson. Map visibility, display order and per-map rotation are supported, while selector style remains display-only chips. With multiple registered maps, room names and identities come from the active map's cleaning buttons. Room summaries and controls show the latest available values from the integration's room-setting selects; unreported settings retain **Keep saved setting**. Choose individual overrides, then Save or Start; only explicit choices are written. Start sends one explicit map/room request after any setting write completes. The reported map can lag an app change by 5–10 seconds, and setting selects refresh independently without a map ID, so displayed values can temporarily reflect the previous map. Until its own sensor changes, the card follows the last reported map. This path is independent of other adapters. See [hass-dyson multi-map behavior](docs/hass-dyson.md#multiple-maps-reported-map-fallback).

</details>

### Plan rooms

In **Modern**, tap the circle to select a room; its number shows the selection order. Tap the room name, mode or arrow to open its settings without changing the selection. **Classic** remains available in the editor.

<p align="center">
  <a href="docs/images/planner-wide.png"><img src="docs/images/planner-wide.png" alt="Modern room planner with numbered cleaning order, cleaning mode colours and an open room settings panel" width="600"></a>
</p>

Adjust **Cleaning mode**, **Vacuum Power**, **Water level**, and **Clean repetitions**. Power and water sliders snap to the options supplied by the integration. Settings irrelevant to the current mode are hidden by default; repetitions remain available in every mode.

Changes stay in a local draft until you choose:

- **Save settings** — save changed room settings without starting a cleaning session.
- **Start clean** — start the selected rooms with your chosen settings.

The trash icon beside **Local draft** discards unsaved changes. Reloading the card also clears the draft. Selected room IDs are sent in click order; the integration and robot execute the request. The display order configured in the editor is separate from this selection order.

### Estimated cleaning time

For supported Spot+Scrub room plans, an approximate duration appears beside the selected-room count. The calculation uses the selected rooms' cleanable areas and modes, including mixed modes and Vacuum then Mop. It requires the integration to expose `room_areas` on the Floor Map camera for the active map; no estimate is shown for missing data or repeated passes.

<p align="center">
  <a href="docs/images/time-plan.png"><img src="docs/images/time-plan.png" alt="Room planner showing an approximate 28-minute duration beside the selected-room count" width="600"></a>
</p>

After starting an eligible plan from the card, a countdown and slim bar appear above the cleaning map. The countdown holds during pauses and interruptions. If the estimate runs out, the card reports that cleaning is taking longer instead of declaring it finished. Reloading in the same browser tab preserves the countdown when the robot, map and reported session still match.

<p align="center">
  <a href="docs/images/time-clean.png"><img src="docs/images/time-clean.png" alt="Active cleaning session showing the estimated remaining time and slim progress bar below the room badge" width="600"></a>
</p>

These are local estimates, not robot-reported progress. They do not cover zone cleans or externally started jobs, and do not survive every interrupted session or HA restart.

### Clean a zone

The primary Spot+Scrub adapter supplies this workflow. The experimental hass-dyson adapter also supports it with **v0.41.0-beta.5 or newer**, an enabled **Floor plan**, **Current map** and **Dock state**, and a cloud-connected Spot+Scrub robot. It uses the single floor plan for selection and retains the two-panel coverage image for the cleaning session. **Beta 7 is recommended:** beta 6 removed the need for another clean to generate calibration, and beta 7 refreshes the floor plan immediately after detecting a floor change. Maintainer live testing confirmed the new calibrated map appearing in Lovelace within roughly one second. See [hass-dyson zone requirements](docs/hass-dyson.md#rectangular-target-cleaning).

Choose **Zone** below the header to clean a specific area instead of whole rooms. A blue rectangle appears on the map: drag it to move it and use the corner handle to resize it. The circular resize handle stays anchored to the corner and has an enlarged touch target. A floating badge shows the dimensions without covering small zones. The card limits the selection to a minimum of **55 × 55 cm**. Whether the selected area can be reached and cleaned depends on the robot and any obstacles.

In **Modern**, the fullscreen icon near the upper right of the map opens a larger workspace on desktop, tablet or phone, independently of the card's width and automatic/manual HA height. In the regular Zone planner it moves to the upper left when needed to keep the resize handle reachable, and also avoids the size label when the opposite corner is free. Its position stays fixed during a drag. It uses the same zone draft and settings. The map stays proportional and complete, with space for its dimension badge and resize handle; notices receive additional space only while needed. The existing bottom actions and their dialogs remain available. Use the exit icon or **Escape** to return without applying or discarding anything; Escape closes a child dialog first. With live maps supported and enabled, a start from fullscreen Zone waits for a successful service response and reported cleaning/paused state, then switches to Live in the same fullscreen overlay. A rejected or unconfirmed start preserves the Zone draft. See [fullscreen zone planning](docs/zone-cleaning.md#fullscreen-zone-planning) for details.

The regular **Modern cleaning view** also offers fullscreen when its live map is enabled and supported. It shows the same live image, current actions and compact existing status/room/zone/countdown information. Opening or closing does not start, pause or stop the robot, and image refresh keeps one owner and its existing interval. Fullscreen follows the card's normal cleaning-view logic and closes when that logic returns to planning. External starts and page reloads never open it automatically. See [fullscreen live cleaning](docs/zone-cleaning.md#fullscreen-live-cleaning) for start, closing and adapter limits.

<p align="center">
  <a href="docs/images/zone-cleaning.gif"><img src="docs/images/zone-cleaning.gif" alt="Zone planner with a selection rectangle, a corner resize handle and a badge showing its dimensions on the floor plan" width="600"></a>
</p>

The settings button at the bottom shows the current cleaning mode. Open it to choose **Vacuum**, **Vacuum and Mop**, **Mop**, or **Vacuum then Mop**, plus the relevant power, water level and repetitions. Settings stay local until **Start clean**. With **Vacuum then Mop**, **Mop repetitions** controls the wiping passes; vacuuming runs once.

**Multi-zone beta:** when the integration exposes multi-zone support, the compact **+ / zone selector / trash** bar adds, selects and removes numbered rectangles. Up to 12 rectangles are submitted in order through one action, with one shared set of cleaning settings for all targets. Selecting another rectangle changes only the editable target; it does not select separate cleaning settings. Spot+Scrub requires the experimental `clean_zones` service; hass-dyson must advertise the `rectangles` field on `start_target_clean`. Saved-zone templates and HA zone schedules remain single-zone, so remove extra rectangles before opening the folder or saving a zone. See [multi-zone behavior and limits](docs/zone-cleaning.md#multi-zone-beta).

To reuse the current zone plan in an automation, open its settings and choose **YAML for automation** at the bottom. The same overlay shows the zone dimensions or multi-zone target count, cleaning settings and a ready-to-copy action for an automation or script. **Copy YAML** briefly confirms **Copied ✓**; the text also supports manual selection/copying when clipboard access is unavailable. Back returns to the settings without losing the plan. Exporting sends no robot commands and does not require the robot to be ready to start, but needs verified zones and available settings. The exported action contains fixed coordinates, shared settings and a map ID; export it again after remapping. The card does not need to be open when the automation runs.

Administrators can choose **Save zone**, above the YAML export, then select **Schedule** or **Saved zone**. Schedules appear in the shared [HA/Dyson overview](#robot-schedules). Saved zones keep a name, rectangle and cleaning settings as HA scripts. The **folder icon at the bottom left** opens the saved zones for the active map. Administrators can select a name to load it into the planner, or use its **play button** to start it directly. Their three-dot menu edits or deletes a saved zone; deletion also removes its HA script. Saved zones do not affect the schedule badge or next-clean countdown.

**Saved-zone templates for non-admin accounts:** after one successful admin reconciliation, accounts without administrator rights can open the same folder, view matching templates and run guarded v2 HA scripts with Play. After installing the updated bundle, reload all admin and non-admin card sessions on every device/browser profile. Legacy templates remain visible with Play disabled until an admin edits and saves them once in the card; reading never migrates scripts automatically. Creating, editing, deleting and loading into the planner remain admin-only. HA read-only accounts can view templates but cannot start them. Sessions work on the same device or different devices connected to the same HA instance, including after the admin card closes. Shared details include robot/map identity, cleaning mode and derived dimensions; positions and executable configuration remain in the script. **Authenticated HA users with the keys can read these details and the ID-only catalog.** Play resolves the current script and passes an identity-only target that a generated v2 script checks before its robot action. See [saved-zone templates for non-admin accounts](docs/zone-cleaning.md#saved-zone-templates-for-non-admin-accounts) for the initial sync, legacy upgrade, limits of arbitrary HA-editor changes and live test sequence.

<p align="center">
  <a href="docs/images/zone-settings.png"><img src="docs/images/zone-settings.png" alt="Zone settings with cleaning mode, vacuum power, repetitions, Create HA schedule and YAML for automation" width="600"></a>
</p>

<details>
<summary>Zone details: saved plans, map changes and dimensions</summary>

Switching between **Rooms** and **Zone** keeps your local plans and verifies a fresh map when returning to Zone. The rectangles are preserved when the map and its coordinates are unchanged. In Modern's wide layout with automatic HA height, Zone shares the room planner's height and proportionally centers the verified floor-plan view in the remaining space. Resizing keeps the image, calibration and target coordinates. Changing the configured map rotation remains a context change and may reset the local rectangles; rotating the phone only changes the available display area. Modern Mobile with automatic height uses the natural proportional map height. Both Modern widths adapt to a manually assigned HA height; Classic and embedded zone editors retain their existing sizing. The folder replaces the permanent Reload button; **Try again** appears only after a map-loading error. Map rotation also applies to zone selection. Single-zone cleaning remains available without the experimental multi-zone capability. Existing Spot+Scrub AI hardware acceptance does not establish full multi-zone behavior or support for other models.

Loading a saved zone into the planner is an admin action and sends no robot commands. Moving it or changing its settings in the planner changes only the local draft; use its **Edit** menu to update the stored zone. Saved-zone scripts can also be called from other HA automations or buttons. Every start requires the saved map to be active and the robot to be ready; there is no automatic map switch. Existing entries keep their type while editing. See [saved zones](docs/zone-cleaning.md#saved-zones) for persistence and execution details.

Switching the saved map in the card or MyDyson keeps **Zone** selected and automatically loads the new floor plan. The previous rectangles are discarded. Start becomes available only after the new map image and calibration have been verified and the robot reports readiness.

For **hass-dyson**, the zone planner automatically frames the visible floor-plan content with a small margin to reduce empty image borders. This changes the displayed viewport while retaining the original verified image/calibration and cleaning coordinates. Saved targets outside the detected view remain visible; unavailable pixel analysis keeps the complete image. This framing also applies to the HA zone editor. The maintainer reported a successful first live test; broader floor-plan and edge-case acceptance remains separate.

Zone dimensions follow Home Assistant's unit system by default, using **cm** or whole **inches**. In the editor, choose **Automatic**, **cm**, **inch**, or **Off**. Off hides only the selection badge; dimensions shown during a cleaning session still use Home Assistant's units.

</details>

<details>
<summary>Show zone-cleaning demo</summary>

<p align="center">
  <a href="docs/images/zone-cleaning-gif.gif"><img src="docs/images/zone-cleaning-gif.gif" alt="Animated zone-cleaning demo showing rectangle positioning, starting and cleaning" width="600"></a>
</p>

</details>

### Robot schedules

Choose **Schedules** beside Rooms and Zone to see your weekly **Dyson room schedules, HA room schedules and HA zone schedules** together. Each card shows its time and weekdays, with room-name chips for room plans or one zone-name chip for an HA zone. A small **Dyson** or **HA** label above the selection circle identifies the source. In cleaning-mode colour mode, the chip markers follow the saved cleaning settings, including two points for **Vacuum then Mop**.

Weekday order follows the **First day of the week** preference in your Home Assistant profile (`hass.locale.first_weekday`) throughout the overview and all schedule dialogs. Choose an explicit day or let HA's language/region determine it, such as Sunday for `en-US` or Monday for `en-GB`/`de-DE`. The card's translation override changes labels independently; saved cleaning days remain unchanged.

**HA schedules for non-admin accounts:** after the first successful admin reconciliation, accounts without administrator rights can view existing and newly saved HA room/zone schedules with the same details in the card. Sessions can run in separate browser profiles on the same device or on different devices connected to the same HA instance. The administrator's dashboard can then close. Non-admin users can enable/disable a uniquely matched automation when HA grants control permissions; creating, editing and deleting remain admin-only, and HA rows have no edit menu. The card publishes a small server-persisted display record in HA's shared frontend System Data. An ID-only catalog lets later admin sessions discover orphaned records for cleanup. **Any authenticated HA user who knows these keys can read both the catalog and the per-plan details**; catalog IDs reveal the per-plan keys. Those details include room names, times and device/map identifiers, without zone coordinates or executable automation data. Missing or ambiguous metadata omit the entry. Changes in HA's own editor can remain stale until the next successful admin read; confirmed unsupported changes invalidate the display record, while temporary read errors preserve it. Shared-storage publication runs independently of confirmed admin saves. See [shared HA schedule details and permissions](docs/spot-scrub-schedules.md#shared-ha-schedules-for-non-admin-accounts) for compatibility, cleanup/concurrency limits and an admin/non-admin account acceptance sequence.

A small green badge on the tab counts enabled plans; grey means none are enabled. In Modern's wide layout with automatic HA height, Schedules matches the room planner's dynamic card height. Entries keep their natural size and the list scrolls when the available space is filled; short and empty lists retain the same card height. Modern Mobile with automatic height displays every entry and lets the dashboard scroll; with a fixed HA height, both Modern layouts use the available workspace. Classic keeps its existing four-entry limit. On Mobile, menus and edit/delete dialogs stay within the visible card/screen area after dashboard scrolling. Both sources use the circular checkbox on the left to enable or disable a plan. Users with editing permission can tap the rest of the card, including the **three-dot icon**, to open the **Edit/Delete menu**. Deletion asks for confirmation. The list, count and countdown follow the active map; switching maps does not change a plan's saved enabled state.

<p align="center">
  <a href="docs/images/schedules.png"><img src="docs/images/schedules.png" alt="Shared weekly schedule overview with Dyson room plans, an HA zone automation, circular enable controls and cleaning-mode colour markers" width="600"></a>
</p>

With **Spot+Scrub integration v2.3.0 or newer** on **Spot+Scrub AI / RB05**:

- **Room schedule:** select rooms and their settings in the planner, then click the **calendar-plus** button beside Save. At the top, choose **Dyson** (the default) or **Home Assistant**. Both keep the same room selection, cleaning controls, weekdays and start time. HA requires administrator access and prefills an editable automation name; it stores a regular HA automation with the selected rooms and a snapshot of their cleaning settings. When it runs, those settings update the robot's general room preferences. Dyson plans keep their own settings and run on the robot independently of HA.
- **HA zone schedule:** draw a zone, open its cleaning settings and choose **Save zone**, above **YAML for automation**, then select **Schedule**. Administrator access is required. The same schedule dialog prefills an editable HA name and a separate **Zone name** for its chip, and replaces room selection with the map and editable rectangle. Set weekdays, time and cleaning options, then save. **Saved zone** instead creates an on-demand HA script, available through the Zone tab's folder icon.

The experimental **hass-dyson adapter** also offers **Home Assistant room schedules** through the same calendar-plus button and dialog. This path saves explicit rooms/settings independently of native Dyson scheduling and works with multiple maps. HA is preselected when native creation is unavailable. At execution HA writes the saved room settings, rechecks map/readiness, then starts the selected rooms on the saved map. Floor-plan calibration is not required. See [hass-dyson HA room schedules](docs/hass-dyson.md#home-assistant-room-schedules) for the two-call behavior and scoped live acceptance.

All use **Home Assistant's time zone**. HA room and zone automations require HA to be running, work with the dashboard closed, and do not appear in MyDyson. Their enabled state synchronizes in both directions between the card and HA. Editing retains the chosen storage type; deleting an HA plan also removes its automation. Each plan stays on its original map, and an external map change closes its editor without saving. HA checks the saved map and robot readiness before starting; automatic map switching, queuing and retries are not included. See [HA room schedules](docs/spot-scrub-schedules.md#home-assistant-room-schedules) and [HA zone schedules](docs/spot-scrub-schedules.md#home-assistant-zone-schedules) for execution details and validation notes.

<details>
<summary>Schedule details and integration support</summary>

New HA schedules automatically use names such as `clean-mo-1600-flur-küche` or
`clean-mo-1600-zone-180x120cm`. **Name in Home Assistant** follows editor changes
until you edit it yourself. A restore icon then offers **Use automatic name**,
using the current days, time and target. Zone schedules have a separate chip
label, initially dimensions such as **180 × 120 cm**, editable to **Flur-Entrance**.
Its restore icon uses the current zone dimensions. Both texts can be customized
independently; existing names and chip text are preserved. See [automatic HA
names](docs/spot-scrub-schedules.md#automatic-ha-schedule-names-and-zone-labels).

For Spot+Scrub, the list, enabled badge and countdown follow the reported active map. [Spot+Scrub integration v2.3.0](https://github.com/UNsync3D/ha-dyson-spot-scrub) also keeps synchronization checks per map and makes other maps' schedule switches unavailable while retaining their saved state. Confirmed empty maps show an empty list without a synchronization instruction. See [saved-map schedule behavior](docs/spot-scrub-schedules.md#saved-map-schedule-behavior).

A compact line above the list counts down to the next enabled weekly plan in Home Assistant's time zone. Hover over it for the scheduled date/time. It refreshes locally without robot commands and follows changes reported by Home Assistant. With incomplete metadata it shows the next **known** cleaning; missing dates for one-time plans or an unavailable time zone are not guessed. The countdown predicts the planned start, not confirmed robot execution.

Enabling or disabling a plan recalculates the countdown as soon as Home Assistant reports the change. This behavior has been confirmed in live Home Assistant testing.

For native Dyson room schedules, review the rooms and settings before saving. The editor uses the same room tiles and cleaning controls as the planner. With the Spot+Scrub integration, numbered circles select rooms and determine the submitted order; deselect and reselect a room to move it to the end. Existing schedules use their own reported saved settings; missing values are marked as unreported and unchanged settings are preserved. Schedule edits have their own draft and do not change general room preferences or start cleaning.

Times use **Home Assistant's time zone**. The time picker stays inside the card and has explicit Apply/Cancel controls. The circle shows a loading spinner until Home Assistant confirms the change. Confirmed create/save/delete notices disappear after three seconds; errors and missing-confirmation warnings stay available for review.

Native Dyson schedules are shown when the integration exposes the required sensor. Spot+Scrub AI / RB05 supports creation, room/settings editing, toggling and deletion. R1/R2 currently show a read-only list. The integration learns plans when they are saved or changed while connected; open and save existing schedules in MyDyson if the list is incomplete. See the [Spot+Scrub schedule guide](docs/spot-scrub-schedules.md) for capabilities and validation.

The **experimental hass-dyson adapter** supports creation, editing, toggling and deletion when its actions are available. **v0.41.0-beta.8** adds explicit room selections and cleaning-setting overrides. Integration builds containing [commit e616960](https://github.com/cmgrayb/hass-dyson/commit/e6169607a14c3ffe11606b7b4e21bbb7cfa99b93) additionally publish each schedule's `map_id` and the summary's `active_map_id`, and correct synchronization per map. With those fields, the card filters native rows, active counts and countdowns by the reported map, matches room colours, enables room/settings editing on the active schedule map even with multiple known maps, and checks map identity during confirmation. Native controls wait for matching current-map and schedule-sensor identities. Saved per-room settings remain unreported; unchanged values are preserved. Selection uses checkmarks because physical native schedule order is unverified.

Older builds retain the stored-selection warning or the unfiltered multi-map list and single-map room-edit fallback as appropriate. Beta 8 without the map-synchronization correction has a confirmed cross-map drift problem. The schedule action still accepts no expected map: a stale map report can create on another map when room IDs overlap. Published map IDs allow the card to withhold success for that mismatch, but cannot prevent the write. See [hass-dyson schedules](docs/hass-dyson.md#experimental-robot-schedules) for compatibility, scoped live acceptance and the remaining map/execution checks.

</details>

### During and after cleaning

The card switches to a cleaning view with robot status, an optional live map, and room badges when known. For Spot+Scrub room starts, room badges and their order are restored after a reload in the same browser tab when the robot, map and reported session still match, even without a time estimate. A zone started from this card shows its dimensions instead. Use **Pause**, **Resume**, or **Home** as available.

For Spot+Scrub, the cleaning view and live map remain visible while the integration reports return travel, including when HA's main state has already changed to idle/docked. The previous planning tab returns when readiness or a known station cycle is reported. This does not enable another cleaning Start during the return.

<p align="center">
  <a href="docs/images/cleaning-session.png"><img src="docs/images/cleaning-session.png" alt="Active cleaning session with a live floor plan, coloured cleaning paths and Skip current room, Pause and Home controls" width="600"></a>
</p>

When the Spot+Scrub integration exposes `skip_current_room`, a blue **Skip current room** icon appears to the left of Pause/Resume. Those controls share the left half of the action row; Home occupies the right half. The icon has a translated tooltip and accessible name, with no visible text. Skip is enabled while cleaning or paused, with no dock cycle active. The integration validates that the active job is a room clean; its rejection is displayed without retrying. Skipping the last or only room remains available. Older integrations and other adapters retain the two-button layout.

Status below the header shows cleaning and dock activity, including dust-bin emptying, mop washing and drying. Drying includes the remaining time, a progress bar and a cancel button when available. In Modern, this area stays in place without changing the card height and shows **Docked** when idle at the station.

Modern displays temporary notices and robot errors over the header. Dismissed errors remain accessible through the warning on the robot icon. New cleaning starts follow the integration's readiness checks, including during drying or when a reported error no longer blocks a start.

### Station, robot settings and consumables

The **Info** button opens three tabs:

- **Station:** hot-water options, cleaning solution, extended roller preparation, self-cleaning frequency and drying duration, plus **Empty dust bin**, **Wash mop roller** and **Dry mop roller**.
- **Robot:** voice prompts, volume in 10% steps, child lock, and Do Not Disturb with start/end times. Volume is disabled while voice prompts are off; DND times are disabled while DND is off.
- **Supplies:** remaining life for supported parts, including the brush bar, mop roller or pads, side brushes and filters, plus cleaning-solution availability and whether its use is enabled.

<table>
  <tr>
    <th scope="col">Station</th>
    <th scope="col">Robot</th>
    <th scope="col">Consumables</th>
  </tr>
  <tr>
    <td align="center"><a href="docs/images/station-settings.gif"><img src="docs/images/station-settings.gif" alt="Station overlay with hot-water and cleaning-solution preferences, drying duration and dock actions" width="250"></a></td>
    <td align="center"><a href="docs/images/robot-settings.gif"><img src="docs/images/robot-settings.gif" alt="Robot overlay with voice prompts, volume, child lock and Do Not Disturb settings" width="250"></a></td>
    <td align="center"><a href="docs/images/consumables.gif"><img src="docs/images/consumables.gif" alt="Consumables overlay with remaining-life bars for brushes, mop roller and filters, plus cleaning-solution availability" width="250"></a></td>
  </tr>
</table>

Only settings and consumables supported by the selected device and exposed by the integration are shown. This applies to room and zone settings as well as the Info tabs. Temporary unavailability or a busy robot disables existing controls rather than removing them.

**Station and Robot settings take effect immediately** and are separate from the cleaning drafts. Consumable bars change from the theme accent to orange and red as their remaining life decreases. Both the Info button and Supplies tab highlight red when a consumable needs attention. Click outside the Info or zone-settings overlay to close it.

Station and Robot switches show a loading indicator while the action is running and until Home Assistant reports the requested state. Other preference changes stay disabled during this wait. If HA has not reflected the change within ten seconds after the action returns, a message appears without retrying the command; a later matching update clears that message. The displayed switch always follows HA's reported state. This verifies HA readback, not a separate physical acknowledgement from the robot.

## Customization

### Language

Choose **Automatic**, **English [en]**, **Deutsch [de]**, **Nederlands [nl]**, **Français [fr]**, or **Čeština [cs]** in the card editor. Automatic (the default) follows the current Home Assistant user’s language and falls back to English for unsupported languages. The card and its visual editor use the selected language.

Room and device names, custom titles, and values sent to the integration stay unchanged. Leave the title empty to use the translated default; an existing explicit title such as `Plan a clean` stays as entered. Unknown integration options and external error messages remain in their original language.

Additional languages can be added through the [translation guide](docs/translations.md).

### Appearance

Choose **Modern** (default) or **Classic** in the card editor's **Theme** setting. Modern uses numbered room selections, stepped sliders for power and water level, and repetition buttons. On wider cards, settings appear beside the room list; on narrow cards, they expand beneath the room. Both themes use the same local drafts and selection order.

<details>
<summary>Show the narrow layout</summary>

<p align="center">
  <a href="docs/images/planner-narrow.gif"><img src="docs/images/planner-narrow.gif" alt="Narrow Modern planner with numbered room selection and settings expanded beneath a room" width="300"></a>
</p>

</details>

Open **Edit dashboard**, then edit the card to change its title, room visibility and display order, optional map and map rotation. You can also choose whether supported settings irrelevant to the selected cleaning mode remain visible. Unsupported settings are always hidden.

Under **Rooms in this card**, **Room colours** offers **Standard** (the existing
palette) or **Custom room colours**. Custom mode adds a colour picker and reset
button to each room in the existing visibility/order list. Colours apply to the
planner, schedule room dots and schedule room editor, where supported, with all
three adapters. Reset removes only that room's override; rooms without an override
use the standard palette. Switching to Standard keeps your custom colours for
later. Preferences are saved separately for each robot, map and room.

**Cleaning mode colours** appears as an additional choice when the selected
integration provides a valid cleaning-path palette. Spot+Scrub reads the Floor Map
camera's `cleaning_path_colors` attribute, introduced in the integration's
[v2.3.0b2 build](https://github.com/UNsync3D/ha-dyson-spot-scrub/releases/tag/v2.3.0b2).
The planner follows each room's local mode draft, while schedule dots and the
schedule editor follow that schedule's own saved settings or draft. Missing
colours/settings use the standard palette for the affected room. If a saved
Cleaning mode selection loses its palette, the editor keeps a disabled selected
entry with an explanation; standard colours appear until the palette returns.
The camera image can remain hidden. **Vacuum then Mop** uses a diagonally split
ring and two schedule dots, in vacuum-then-mop order. Both phase colours must be
available; otherwise that marker uses the standard room colour. A flat average of
the two colours supplies borders and subtle room backgrounds. Classic's native
planner checkboxes retain their accent and show two small phase dots beside them.

Selected circles use a coloured outer ring with a neutral centre and normal
theme text for their number or checkmark. Classic's native room checkboxes use
the room colour as their accent.

The header subtitle identifies the selected vacuum. **Header icon style** offers the default **Integration** robot illustration or the original **Home Assistant** icon. The illustration shows a dock when docked and a green beam during cleaning. Its bumper matches the live map's robot colour while cleaning, pulses in the Pause button colour when paused, and pulses red for an error. Otherwise, it uses neutral grey. Reduced-motion preferences disable pulsing.

The **status bar** shows station preferences and battery status. Disable the entire bar or hide individual indicators in the editor. Battery percentage is optional and off by default.

Interacting with **Map camera**, map visibility or rotation in the editor opens a simulated cleaning view in that preview only. Room visibility/order and room-setting display options return it to the planner. This preview sends no cleaning commands and does not switch other dashboard cards.

Where Home Assistant offers the **Layout** tab, height is automatic by default. A fixed height enables scrolling inside the card. In Modern, Rooms and Schedules preserve their own manual workspace scroll positions through ordinary updates and tab switches; opening a new view does not inherit another view's offset.

Modern selects Wide or Mobile from the card's available content width, not the device: Wide starts at **480 px**. No layout selector or additional configuration option is needed.

| Modern layout | Automatic HA height | Manually assigned HA height |
| --- | --- | --- |
| Wide | Main views share the room planner's dynamic reference height. | The actual HA-assigned height determines the available workspace. |
| Mobile | Each view uses its natural content height; the dashboard scrolls. | The same manual-height workspace/fallback rules apply, with inline mobile room settings. |

In **Modern Mobile with automatic height**, all rooms and schedules are displayed without an internal list-height limit. Room settings expand directly beneath their room and naturally change the card height; switching expanded rooms does not add a position-compensation animation. Schedule rows retain their existing sizes and spacing, with no reserved scrollbar gutter. Their menus and edit/delete dialogs use the visible portion of the screen, including after scrolling to the end of a long card. Zone and Live keep their complete, proportional, width-based map sizes. An empty Live room/zone/countdown information area reserves no space.

With automatic HA height, Modern's wide room planner (at least 480 px of card container width) reserves the natural height of the full room settings, including while settings are closed. One or two rooms leave space below; three to five share that height equally. With more rooms, five tiles fit and only the room list scrolls. Opening settings or changing cleaning modes keeps the height stable. Long room names can increase the reserved height to keep the tiles readable. Narrow layouts, Classic and adapters without room settings retain their existing automatic room-planner behavior. In the same automatic wide layout, Schedules, the regular Zone planner and the cleaning-session view use the full room planner height, including its header, configured map selector, navigation and footer. Schedules fills the remaining space with its list without stretching entries; Zone and the live cleaning map fit proportionally and center their complete views without shrinking controls. The reference also works before visiting Rooms, including a dashboard opened during cleaning, and updates after width, language, font or room-data changes. The live view reserves the same height when its map is disabled or unavailable; its normal image refresh and last received image are preserved. Exceptionally long HA diagnostic messages use one scrollable schedule section so that the messages remain reachable without adding an outer card scrollbar. Dialogs keep their own sizing. No additional configuration option is required.

With a manually assigned HA height, **both Modern Wide and Modern Mobile** use the actual available card height. Wide room tiles retain their natural settings-based sizes, and additional height can display more than five rooms. Mobile keeps its natural tiles and expands settings inside their room; it does not adopt the two-column Wide arrangement. Rooms and their settings share one scrolling workspace. Schedules likewise uses its whole workspace without the four-entry cap or stretched rows. The header, status, navigation and lower actions stay in place when enough room is available. If even one usable content unit no longer fits, the entire card content scrolls and inner vertical scroll areas are disabled. Zone and live maps retain proportional centered fitting, with a preferred **120 CSS px** shorter image side bounded by the available width; tall floor plans consequently require more height before the whole-content fallback can be avoided. Extra space remains free when there are few entries or the map already reaches its width limit. Returning to automatic HA height restores the Wide reference height or Mobile natural height as appropriate. Classic, image polling and robot actions retain their existing behavior.

Width, orientation and HA height-only changes preserve room selection/order, edited settings and zone targets. Manual Mobile room scrolling is retained through ordinary redraws. Both fullscreen workspaces remain independent of the normal card size; closing restores the appropriate layout and dashboard position, including the manual card's internal scroll position when its view/context is unchanged.

<details>
<summary>Advanced YAML options</summary>

These options belong in the individual card's code editor, not in `configuration.yaml`.

| Option | Description |
|---|---|
| `entity` | Required vacuum entity |
| `integration` | `auto` (default), `dyson_spot_scrub`, experimental `hass_dyson`, or `ha_rooms` |
| `title` | Custom planner title; empty or omitted uses the translated default |
| `language` | `auto` (default), `en`, `de`, `nl`, `fr`, or `cs`; applies to this card and its editor |
| `theme` | `modern` (default) or `classic` |
| `room_color_mode` | `default` (Standard, also used when omitted), `custom` (Custom room colours), or `cleaning_mode` (integration palette with per-room standard fallback) |
| `room_colors` | Room colour overrides as six-digit hex values; default: `{}`. The visual editor creates the robot/map/room keys. Reset deletes the corresponding entry. |
| `always_show_all_settings` | Keep supported room settings visible regardless of cleaning mode; default: `false` |
| `unsupported_settings` | Legacy option; unsupported settings are now always hidden |
| `excluded_rooms` | Room entity IDs to hide: switches for Spot+Scrub, room selects for hass-dyson |
| `room_order` | Those room entity IDs in display order |
| `map_selector_style` | Saved-map selector: `menu` (default header button) or `chips` (wrapping buttons above the planning tabs) |
| `excluded_maps` | Saved map IDs to hide in this card, as quoted strings; default: `[]`. A hidden active map remains identifiable. |
| `map_order` | Saved map IDs in display order, as quoted strings; default: `[]`. Unlisted maps follow in integration order. Applies to chips and the header menu. |
| `room_entities` | Optional mapping from room names to switch entity IDs |
| `show_camera` | Show the map during cleaning; default: `true` |
| `camera_entity` | Optional same-device camera (Spot+Scrub) or image entity (hass-dyson) |
| `header_icon_style` | `integration` (default robot illustration) or `home_assistant` (original icon) |
| `zone_dimension_unit` | Dimension pill: `auto` (HA units, default), `cm`, `inch`, or `off` |
| `camera_rotation` | Default map rotation: `0`, `90`, `180`, or `270` degrees; default: `0` |
| `map_rotations` | Map of quoted saved-map IDs to `0`, `90`, `180`, or `270`; overrides `camera_rotation` for the active map. Default: `{}` |
| `show_status_bar` | Show station indicators and battery; default: `true` |
| `hidden_status_items` | Indicators to hide; configure through the visual editor; default: `[]` |
| `show_battery_percentage` | Show the battery percentage beside the icon; default: `false` |

</details>

## Limitations and troubleshooting

- The card relies on the integration for room data, robot status and supported actions. Room badges and zone dimensions may show the request made from this card; they are not confirmed cleaning progress. Spot+Scrub room requests can be restored in the same tab for a matching session; zone dimensions and other adapters' room requests are not retained after reload.
- On upgrade, cards without an explicit `theme` use Modern. Select Classic in the editor to retain the previous layout.
- After changes to the robot's map, use **Refresh rooms** below the room order in the card editor if needed.
- Zone selection requires **Spot+Scrub integration v2.3.0 or newer** and a calibrated camera image. If the image cannot be verified, Start stays disabled. Reload the map; if the problem persists, confirm the required integration version is installed and the selected camera belongs to the same robot.
- If controls are unavailable, check the corresponding device and entities in Home Assistant and confirm that the required integration version is installed.

### Search continues after Pause → Home on a map without a station

On a saved map without a charging station, **cleaning → Pause → Home** can leave the robot repeatedly trying to locate itself or find a station. This is known Dyson behavior also observed in the original MyDyson app.

To end the search:

1. Pause the robot.
2. Place it manually on the charging station.

The maintainer confirmed that this ends the search. See the [stationless-map troubleshooting notes](docs/spot-scrub-maps.md#stationless-home-troubleshooting) for the tested sequence.



## License

[MIT](LICENSE) · Copyright (c) 2026 FutuRazor.

