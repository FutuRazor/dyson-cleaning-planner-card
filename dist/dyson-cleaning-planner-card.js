/* Dyson Cleaning Planner Card v1.12.1 | MIT */
// English messages are also stable translation keys. Never use translated labels in action payloads.
const en = {
  "Zones": "Zones",
  "Add zone": "Add zone",
  "Delete selected zone": "Delete selected zone",
  "Selected zone": "Selected zone",
  "Saved zones and schedules support one rectangle.": "Saved zones and schedules support one rectangle.",
  "Multiple zones are unavailable. Remove extra zones or check the integration.": "Multiple zones are unavailable. Remove extra zones or check the integration.",
  "An administrator must save older templates once in this card to enable their play buttons for non-admin accounts.": "An administrator must save older templates once in this card to enable their play buttons for non-admin accounts.",
  "Use the play button to start a saved zone.": "Use the play button to start a saved zone.",
  "Some saved-zone details are unavailable. An administrator must open this card once to publish existing saved zones.": "Some saved-zone details are unavailable. An administrator must open this card once to publish existing saved zones.",
  "Could not synchronize shared saved-zone details. Scripts remain saved; synchronization will be retried.": "Could not synchronize shared saved-zone details. Scripts remain saved; synchronization will be retried.",
  "Creating, editing and deleting HA schedules require administrator access.": "Creating, editing and deleting HA schedules require administrator access.",
  "Some HA schedule details are unavailable. An administrator must open this card once to publish existing schedules.": "Some HA schedule details are unavailable. An administrator must open this card once to publish existing schedules.",
  "Could not synchronize shared HA schedule details. Automations remain saved; synchronization will be retried.": "Could not synchronize shared HA schedule details. Automations remain saved; synchronization will be retried.",
  "Could not switch the HA schedule. Check your control permissions and connection. {error}": "Could not switch the HA schedule. Check your control permissions and connection. {error}",
  "Open fullscreen cleaning view": "Open fullscreen cleaning view",
  "Open fullscreen zone planner": "Open fullscreen zone planner",
  "Exit fullscreen": "Exit fullscreen",
  "Some HA schedules need attention in Home Assistant.": "Some HA schedules need attention in Home Assistant.",
  "This configuration is not supported by the card. Edit it in Home Assistant.": "This configuration is not supported by the card. Edit it in Home Assistant.",
  "Could not read this automation. Check its availability and permissions.": "Could not read this automation. Check its availability and permissions.",
  "Open {name} in Home Assistant": "Open {name} in Home Assistant",
  "Schedules, at least {count} active": "Schedules, at least {count} active",
  "At least {count} active schedules. The schedule list is incomplete.": "At least {count} active schedules. The schedule list is incomplete.",
  "Estimated cleaning time remaining": "Estimated cleaning time remaining",
  "Approx. {time} remaining": "Approx. {time} remaining",
  "Cleaning is taking longer than estimated": "Cleaning is taking longer than estimated",

  "{selected}/{total} rooms": "{selected}/{total} rooms",
  "Estimated duration": "Estimated duration",
  "approx. {minutes} min": "approx. {minutes} min",

  "Cleaning mode colours": "Cleaning mode colours",
  "Cleaning mode colours (unavailable)": "Cleaning mode colours (unavailable)",
  "Cleaning mode colours are unavailable. Standard room colours are shown.": "Cleaning mode colours are unavailable. Standard room colours are shown.",
  "Room colours": "Room colours",
  "Standard": "Standard",
  "Custom room colours": "Custom room colours",
  "Colour for {name}": "Colour for {name}",
  "Reset colour for {name}": "Reset colour for {name}",
  "Custom colours are saved per room and map.": "Custom colours are saved per room and map.",
  "room_color_mode must be default, custom or cleaning_mode.": "room_color_mode must be default, custom or cleaning_mode.",
  "room_colors must map room colour keys to six-digit hex colours.": "room_colors must map room colour keys to six-digit hex colours.",
  "Keep saved setting": "Keep saved setting",
  "Settings saved. Room selection remains local.": "Settings saved. Room selection remains local.",
  "Schedule creation is unavailable with multiple maps. Use MyDyson.": "Schedule creation is unavailable with multiple maps. Use MyDyson.",
  "Reported map": "Reported map",
  "Maps are display-only. Change the active map in MyDyson.": "Maps are display-only. Change the active map in MyDyson.",
  "Uses saved room settings": "Uses saved room settings",
  "Rotation per map": "Rotation per map",
  "Per-map values override Map rotation. The preview shows the active map.": "Per-map values override Map rotation. The preview shows the active map.",
  "Map rotation: {name}": "Map rotation: {name}",
  "Default ({rotation}°)": "Default ({rotation}°)",
  "map_rotations must map saved map IDs to 0, 90, 180 or 270.": "map_rotations must map saved map IDs to 0, 90, 180 or 270.",
  "Map selector style": "Map selector style",
  "Header button": "Header button",
  "Map chips": "Map chips",
  "Maps in this card": "Maps in this card",
  "Choose which saved maps to show. Hidden maps remain available in MyDyson.": "Choose which saved maps to show. Hidden maps remain available in MyDyson.",
  "Refresh maps": "Refresh maps",
  "Use the arrows to change the display order.": "Use the arrows to change the display order.",
  "New maps appear automatically. Visibility and order are stored by map ID.": "New maps appear automatically. Visibility and order are stored by map ID.",
  "Hidden in this card": "Hidden in this card",
  "Active map: {name} (hidden in this card).": "Active map: {name} (hidden in this card).",
  "Switching map: {name}": "Switching map: {name}",
  "map_selector_style must be menu or chips.": "map_selector_style must be menu or chips.",
  "excluded_maps must be a list of saved map IDs (strings).": "excluded_maps must be a list of saved map IDs (strings).",
  "map_order must be a list of saved map IDs (strings).": "map_order must be a list of saved map IDs (strings).",
  "Updating setting …": "Updating setting …",
  "The setting change has not been confirmed by Home Assistant. Check the robot before trying again.": "The setting change has not been confirmed by Home Assistant. Check the robot before trying again.",
  "Suction power · all selected rooms": "Suction power · all selected rooms",
  "Robot setting; it may remain active after this clean.": "Robot setting; it may remain active after this clean.",
  "The selected suction power is no longer available. Review or discard the draft.": "The selected suction power is no longer available. Review or discard the draft.",
  "The suction power command was sent, but area cleaning was not confirmed. Check the robot before retrying. {error}": "The suction power command was sent, but area cleaning was not confirmed. Check the robot before retrying. {error}",
  "Select mapped Home Assistant areas. The robot controls room order.": "Select mapped Home Assistant areas. The robot controls room order.",
  "Home Assistant · Area cleaning": "Home Assistant · Area cleaning",
  "Select mapped Home Assistant areas. The robot controls cleaning settings and room order.": "Select mapped Home Assistant areas. The robot controls cleaning settings and room order.",
  "Sending area cleaning request …": "Sending area cleaning request …",
  "The robot was not found in the entity registry.": "The robot was not found in the entity registry.",
  "This robot does not report Home Assistant area cleaning support.": "This robot does not report Home Assistant area cleaning support.",
  "Map the robot segments to Home Assistant areas in the vacuum entity settings.": "Map the robot segments to Home Assistant areas in the vacuum entity settings.",
  "Home Assistant areas are unavailable. Reload the dashboard.": "Home Assistant areas are unavailable. Reload the dashboard.",
  "Home Assistant area cleaning is unavailable. Check your Home Assistant version and integration.": "Home Assistant area cleaning is unavailable. Check your Home Assistant version and integration.",
  "Start is only available when the robot is docked or idle.": "Start is only available when the robot is docked or idle.",
  "The room selection changed. Refresh rooms and select the areas again.": "The room selection changed. Refresh rooms and select the areas again.",
  "An action for this robot is already running in this browser.": "An action for this robot is already running in this browser.",
  "Next cleaning in {duration}": "Next cleaning in {duration}",
  "Next known cleaning in {duration}": "Next known cleaning in {duration}",
  "No active schedules": "No active schedules",
  "No schedules for this map.": "No schedules for this map.",
  "Next cleaning unknown": "Next cleaning unknown",
  "Next cleaning unavailable": "Next cleaning unavailable",
  "The Home Assistant time zone is unavailable.": "The Home Assistant time zone is unavailable.",
  "Calculated from reported weekly schedules; actual execution may differ.": "Calculated from reported weekly schedules; actual execution may differ.",
  "Schedules, active: {count}": "Schedules, active: {count}",
  "Active schedules: {count}": "Active schedules: {count}",
  "Schedule created.": "Schedule created.",
  "Schedule saved.": "Schedule saved.",
  "Schedule deleted.": "Schedule deleted.",
  "Saving schedule …": "Saving schedule …",
  "Updating schedule …": "Updating schedule …",
  "The change has not been confirmed by Home Assistant. Check the schedule in MyDyson before trying again.": "The change has not been confirmed by Home Assistant. Check the schedule in MyDyson before trying again.",
  "Discard": "Discard",
  "Schedule actions {time} ({days})": "Schedule actions {time} ({days})",
  "Stored settings not reported": "Stored settings not reported",
  "Move room up": "Move room up",
  "Move room down": "Move room down",
  "Remove room": "Remove room",
  "Keep stored setting": "Keep stored setting",
  "Rooms and cleaning settings": "Rooms and cleaning settings",
  "Some stored settings are not reported. Unchanged settings will be preserved.": "Some stored settings are not reported. Unchanged settings will be preserved.",
  "Room editing requires the schedule map to be active. You can still change weekdays and time.": "Room editing requires the schedule map to be active. You can still change weekdays and time.",
  "Add room": "Add room",
  "Choose room": "Choose room",

  "Selected rooms: {rooms}": "Selected rooms: {rooms}",
  "Delete schedule": "Delete schedule",
  "Delete schedule {time} ({days})": "Delete schedule {time} ({days})",
  "Delete schedule {time} ({days})?": "Delete schedule {time} ({days})?",
  "This removes the schedule from the robot and MyDyson.": "This removes the schedule from the robot and MyDyson.",
  "Deleting schedule …": "Deleting schedule …",
  "The integration reuses the robot's stored room selection. This card cannot change it. Check the selected rooms in MyDyson after creating the schedule.": "The integration reuses the robot's stored room selection. This card cannot change it. Check the selected rooms in MyDyson after creating the schedule.",
  "Selected rooms are not reported by this integration. Check them in MyDyson.": "Selected rooms are not reported by this integration. Check them in MyDyson.",
  "The selected room list is incomplete. Check it in MyDyson.": "The selected room list is incomplete. Check it in MyDyson.",
  "No rooms selected.": "No rooms selected.",
  "Choose time": "Choose time",
  "Apply time": "Apply time",
  "Hour": "Hour",
  "Minute": "Minute",
  "Schedules": "Schedules",
  "Create schedule": "Create schedule",
  "Edit schedule": "Edit schedule",
  "Save schedule": "Save schedule",
  "Weekdays": "Weekdays",
  "Cancel": "Cancel",
  "Sending schedule …": "Sending schedule …",
  "Times use the Home Assistant time zone: {zone}.": "Times use the Home Assistant time zone: {zone}.",
  "Schedules are unavailable. Check the robot connection and integration.": "Schedules are unavailable. Check the robot connection and integration.",
  "This schedule is no longer available. Refresh the schedule list.": "This schedule is no longer available. Refresh the schedule list.",
  "Choose at least one weekday and a valid time.": "Choose at least one weekday and a valid time.",
  "Invalid schedule state.": "Invalid schedule state.",
  "The room plan changed. Close the dialog and review your room settings.": "The room plan changed. Close the dialog and review your room settings.",
  "The schedule's room selection changed outside the card. Reopen the schedule before saving.": "The schedule's room selection changed outside the card. Reopen the schedule before saving.",
  "Schedule request sent. The list updates when Home Assistant reports the change.": "Schedule request sent. The list updates when Home Assistant reports the change.",
  "Schedule request failed. Check the schedule in MyDyson before trying again. {error}": "Schedule request failed. Check the schedule in MyDyson before trying again. {error}",
  "Enable schedule {time} ({days})": "Enable schedule {time} ({days})",
  "Edit schedule {time} ({days})": "Edit schedule {time} ({days})",
  "The schedule list may be incomplete. Turn each schedule off and on in MyDyson while the integration is connected.": "The schedule list may be incomplete. Turn each schedule off and on in MyDyson while the integration is connected.",
  "No known schedules. Create one from the room planner, or turn existing schedules off and on in MyDyson.": "No known schedules. Create one from the room planner, or turn existing schedules off and on in MyDyson.",
  "Map entity must use the {domain} domain for this integration.": "Map entity must use the {domain} domain for this integration.",
  "Map image": "Map image",
  "hass-dyson (experimental)": "hass-dyson (experimental)",
  "Invalid integration selection.": "Invalid integration selection.",
  "The room map is unavailable or ambiguous. Refresh rooms and check the integration.": "The room map is unavailable or ambiguous. Refresh rooms and check the integration.",
  "Settings were saved, but cleaning did not start. Review the robot status before retrying. {error}": "Settings were saved, but cleaning did not start. Review the robot status before retrying. {error}",
  "Rooms are sent in the selected order. Changed settings are saved before cleaning starts.": "Rooms are sent in the selected order. Changed settings are saved before cleaning starts.",
  "Integration": "Integration",
  "Invalid header icon style.": "Invalid header icon style.",
  "Header icon style": "Header icon style",
  "Invalid zone dimension unit.": "Invalid zone dimension unit.",
  "Off": "Off",
  "Inches": "Inches",
  "Centimeters": "Centimeters",
  "Dimension display": "Dimension display",
  "Voice prompts": "Voice prompts",
  "Volume": "Volume",
  "Child lock": "Child lock",
  "Do not disturb": "Do not disturb",
  "Start time": "Start time",
  "End time": "End time",
  "This robot setting is unavailable.": "This robot setting is unavailable.",
  "Invalid robot setting.": "Invalid robot setting.",
  "Mop pad": "Mop pad",
  "Cleaning selection": "Cleaning selection",
  "Rooms": "Rooms",
  "Close": "Close",
  "One pass": "One pass",
  "Drag the zone or resize its lower-right corner.": "Drag the zone or resize its lower-right corner.",
  "Settings are sent only when you start the zone clean.": "Settings are sent only when you start the zone clean.",
  "YAML for automation": "YAML for automation",
  "Select a valid zone on a calibrated map to export YAML.": "Select a valid zone on a calibrated map to export YAML.",
  "Add this action to an automation or script.": "Add this action to an automation or script.",
  "Back to settings": "Back to settings",
  "Copy YAML": "Copy YAML",
  "Copied ✓": "Copied ✓",
  "Copying failed. Select the YAML and copy it manually.": "Copying failed. Select the YAML and copy it manually.",
  "Two passes are not yet available.": "Two passes are not yet available.",
  "Not yet available": "Not yet available",
  "Other cleaning modes are not yet available.": "Other cleaning modes are not yet available.",
  "Plan a clean": "Plan a clean",
  "Cleaning session": "Cleaning session",
  "Cleaning session preview": "Cleaning session preview",
  "Info": "Info",
  "Settings": "Settings",
  "Station": "Station",
  "Robot": "Robot",
  "Station settings": "Station settings",
  "Consumables": "Consumables",
  "Supplies": "Supplies",
  "Robot information": "Robot information",
  "Close information": "Close information",
  "Consumables: replacement needed soon": "Consumables: replacement needed soon",
  "Cleaning mode": "Cleaning mode",
  "Vacuum Power": "Vacuum Power",
  "Water level": "Water level",
  "Clean repetitions": "Clean repetitions",
  "Vacuum": "Vacuum",
  "Mop": "Mop",
  "Vacuum and Mop": "Vacuum and Mop",
  "Vacuum then Mop": "Vacuum then Mop",
  "Auto": "Auto",
  "Boost": "Boost",
  "Quiet": "Quiet",
  "Quick": "Quick",
  "Very Low": "Very Low",
  "Low": "Low",
  "Medium": "Medium",
  "High": "High",
  "One Pass": "One Pass",
  "Two Passes": "Two Passes",
  "Hot water mopping": "Hot water mopping",
  "Hot water self-cleaning": "Hot water self-cleaning",
  "Extended roller preparation": "Extended roller preparation",
  "Cleaning solution": "Cleaning solution",
  "Self-cleaning frequency": "Self-cleaning frequency",
  "Roller drying duration": "Roller drying duration",
  "After each room": "After each room",
  "Every 15 minutes": "Every 15 minutes",
  "Every 30 minutes": "Every 30 minutes",
  "Only as needed": "Only as needed",
  "2 hours": "2 hours",
  "3 hours": "3 hours",
  "4 hours": "4 hours",
  "5 hours": "5 hours",
  "Empty dust bin": "Empty dust bin",
  "Wash mop roller": "Wash mop roller",
  "Dry mop roller": "Dry mop roller",
  "Press": "Press",
  "on": "on",
  "off": "off",
  "Brush bar": "Brush bar",
  "Mop roller": "Mop roller",
  "Side brushes": "Side brushes",
  "Robot filter": "Robot filter",
  "Dock filter": "Dock filter",
  "Ready to use": "Ready to use",
  "Refill required": "Refill required",
  "Enabled": "Enabled",
  "Disabled": "Disabled",
  "Status unavailable": "Status unavailable",
  "Show robot error": "Show robot error",
  "Dismiss error message": "Dismiss error message",
  "Docked": "Docked",
  "Idle": "Idle",
  "Unavailable": "Unavailable",
  "Not available": "Not available",
  "{percent}% remaining": "{percent}% remaining",
  "{name} remaining life": "{name} remaining life",
  "Save settings": "Save settings",
  "Start clean": "Start clean",
  "Saving …": "Saving …",
  "Discard draft": "Discard draft",
  "Local draft": "Local draft",
  "From Home Assistant": "From Home Assistant",
  "{selected} of {total} rooms selected": "{selected} of {total} rooms selected",
  "Select {name}": "Select {name}",
  "Settings for {name}": "Settings for {name}",
  "Room settings unavailable": "Room settings unavailable",
  "Room ID unavailable": "Room ID unavailable",
  "Room ID unavailable. Check the updated integration and refresh rooms.": "Room ID unavailable. Check the updated integration and refresh rooms.",
  "No enabled rooms found. Check the card configuration and room discovery.": "No enabled rooms found. Check the card configuration and room discovery.",
  "The updated Dyson integration actions are not available. Reload the integration and refresh this dashboard.": "The updated Dyson integration actions are not available. Reload the integration and refresh this dashboard.",
  "Settings changed outside this card. Your edited values remain in the local draft.": "Settings changed outside this card. Your edited values remain in the local draft.",
  "Pause": "Pause",
  "Resume": "Resume",
  "Home": "Home",
  "Cleaning map": "Cleaning map",
  "Refreshes about every 5 seconds": "Refreshes about every 5 seconds",
  "Drying time remaining": "Drying time remaining",
  "Cancel drying": "Cancel drying",
  "Skip current room": "Skip current room",
  "Remaining time: unavailable": "Remaining time: unavailable",
  "Remaining time: {time} (hh:mm)": "Remaining time: {time} (hh:mm)",
  "Drying cancellation requires a connected robot and the integration cancel_drying action.": "Drying cancellation requires a connected robot and the integration cancel_drying action.",
  "This action is not available in the current robot state.": "This action is not available in the current robot state.",
  "Robot unavailable": "Robot unavailable",
  "Robot needs attention": "Robot needs attention",
  "Paused": "Paused",
  "Cleaning mop roller": "Cleaning mop roller",
  "Drying mop roller": "Drying mop roller",
  "Emptying dust bin": "Emptying dust bin",
  "Vacuuming": "Vacuuming",
  "Mopping": "Mopping",
  "Vacuuming and mopping": "Vacuuming and mopping",
  "Cleaning": "Cleaning",
  "Returning / mapping": "Returning / mapping",
  "Robot disconnected": "Robot disconnected",
  "Mapping / navigation in progress": "Mapping / navigation in progress",
  "Returning to dock / finishing cleanup": "Returning to dock / finishing cleanup",
  "A cleaning job is still active": "A cleaning job is still active",
  "Waiting for the robot to be ready": "Waiting for the robot to be ready",
  "The integration is not ready to start a new clean": "The integration is not ready to start a new clean",
  "Wait for the map switch to finish before starting a clean.": "Wait for the map switch to finish before starting a clean.",
  "Wait for the dock cycle to finish before starting a clean": "Wait for the dock cycle to finish before starting a clean",
  "Waiting for a connection to the robot.": "Waiting for a connection to the robot.",
  "Cleaning session active": "Cleaning session active",
  "Cleaning session paused": "Cleaning session paused",
  "Robot returning": "Robot returning",
  "The integration is reporting a return or mapping operation.": "The integration is reporting a return or mapping operation.",
  "Check the robot or the Dyson app for details.": "Check the robot or the Dyson app for details.",
  "Starting clean": "Starting clean",
  "Waiting for the robot to report its status.": "Waiting for the robot to report its status.",
  "Waiting for robot status": "Waiting for robot status",
  "The robot is not reporting a ready state.": "The robot is not reporting a ready state.",
  "Battery and charging": "Battery and charging",
  "Battery level unavailable": "Battery level unavailable",
  "Battery: {percent}%": "Battery: {percent}%",
  "Charging": "Charging",
  "Not charging": "Not charging",
  "Charging status unavailable": "Charging status unavailable",
  "{battery}. {charging}.": "{battery}. {charging}.",
  "Live cleaning map": "Live cleaning map",
  "Loading cleaning map …": "Loading cleaning map …",
  "Waiting for an active robot status.": "Waiting for an active robot status.",
  "Camera unavailable.": "Camera unavailable.",
  "No map camera found. Select one in the card editor.": "No map camera found. Select one in the card editor.",
  "The camera image is not available yet.": "The camera image is not available yet.",
  "Map update unavailable.": "Map update unavailable.",
  "{message} Showing the last received image.": "{message} Showing the last received image.",
  "Language": "Language",
  "Automatic": "Automatic",
  "Dyson device": "Dyson device",
  "Select a device": "Select a device",
  "Title": "Title",
  "Theme": "Theme",
  "Classic": "Classic",
  "Modern": "Modern",
  "Unsupported settings": "Unsupported settings",
  "Show disabled": "Show disabled",
  "Hide": "Hide",
  "Always show all settings": "Always show all settings",
  "Per-room settings are detected automatically. Saving and starting use the Dyson integration batch actions.": "Per-room settings are detected automatically. Saving and starting use the Dyson integration batch actions.",
  "Status bar": "Status bar",
  "Show status bar": "Show status bar",
  "Visible status indicators": "Visible status indicators",
  "Show battery percentage": "Show battery percentage",
  "Show camera during a cleaning session": "Show camera during a cleaning session",
  "Turning this off removes the map and stops image requests from this card.": "Turning this off removes the map and stops image requests from this card.",
  "Map camera": "Map camera",
  "Auto-detect": "Auto-detect",
  "Map rotation": "Map rotation",
  "Rooms in this card": "Rooms in this card",
  "Choose which rooms to show. Arrows change the display order, not the robot cleaning order.": "Choose which rooms to show. Arrows change the display order, not the robot cleaning order.",
  "Move {name} up": "Move {name} up",
  "Move {name} down": "Move {name} down",
  "Refresh rooms": "Refresh rooms",
  "Rooms disabled in Home Assistant are not offered. New rooms appear automatically.": "Rooms disabled in Home Assistant are not offered. New rooms appear automatically.",
  "Could not read the entity registry. Check the connection and user permissions.": "Could not read the entity registry. Check the connection and user permissions.",
  "The Dyson device was not found in the entity registry.": "The Dyson device was not found in the entity registry.",
  "The Dyson room list is not currently available.": "The Dyson room list is not currently available.",
  "Room switch mapping is ambiguous": "Room switch mapping is ambiguous",
  "Multiple rooms map to the same switch.": "Multiple rooms map to the same switch.",
  "Select a vacuum entity.": "Select a vacuum entity.",
  "theme must be classic or modern.": "theme must be classic or modern.",
  "language must be auto, en, de, nl, fr or cs.": "language must be auto, en, de, nl, fr or cs.",
  "unsupported_settings must be disabled or hidden.": "unsupported_settings must be disabled or hidden.",
  "{key} must be a list of entity IDs.": "{key} must be a list of entity IDs.",
  "room_entities must map room names to switch entities.": "room_entities must map room names to switch entities.",
  "show_battery_percentage must be true or false.": "show_battery_percentage must be true or false.",
  "show_status_bar must be true or false.": "show_status_bar must be true or false.",
  "hidden_status_items must be a list of indicator keys.": "hidden_status_items must be a list of indicator keys.",
  "show_camera must be true or false.": "show_camera must be true or false.",
  "always_show_all_settings must be true or false.": "always_show_all_settings must be true or false.",
  "camera_rotation must be 0, 90, 180 or 270.": "camera_rotation must be 0, 90, 180 or 270.",
  "Select a camera entity.": "Select a camera entity.",
  "Home Assistant is not connected.": "Home Assistant is not connected.",
  "Update the Dyson integration: {action} is unavailable.": "Update the Dyson integration: {action} is unavailable.",
  "The robot is unavailable.": "The robot is unavailable.",
  "Start is only available when the Dyson is ready (docked or idle).": "Start is only available when the Dyson is ready (docked or idle).",
  "A room in your draft is unavailable or ambiguous. Review or discard the draft.": "A room in your draft is unavailable or ambiguous. Review or discard the draft.",
  "{setting} is no longer available for {room}.": "{setting} is no longer available for {room}.",
  "A selected room has no stable room ID. Refresh rooms and check the integration.": "A selected room has no stable room ID. Refresh rooms and check the integration.",
  "Select at least one room without duplicates.": "Select at least one room without duplicates.",
  "An action for this Dyson is already running in this browser.": "An action for this Dyson is already running in this browser.",
  "This action is not available for the current robot state.": "This action is not available for the current robot state.",
  "This station action is unavailable.": "This station action is unavailable.",
  "This station setting is unavailable.": "This station setting is unavailable.",
  "Invalid station switch value.": "Invalid station switch value.",
  "Invalid station option.": "Invalid station option.",
  "Sending room settings and start request …": "Sending room settings and start request …",
  "The start was sent, but the robot has not reported an active session. Check its status before trying again.": "The start was sent, but the robot has not reported an active session. Check its status before trying again.",
  "{error} No automatic retry will be made.": "{error} No automatic retry will be made.",
  "Saving room settings …": "Saving room settings …",
  "Save was sent, but Home Assistant has not reflected all values yet. The draft was kept; check the robot before retrying.": "Save was sent, but Home Assistant has not reflected all values yet. The draft was kept; check the robot before retrying.",
  "Settings sent. Home Assistant values updated. Room selection remains local.": "Settings sent. Home Assistant values updated. Room selection remains local.",
  "Zone": "Zone",
  "Zone cleaning": "Zone cleaning",
  "Zone selection": "Zone selection",
  "Vacuum · Auto · One pass. Drag the zone or resize its lower-right corner.": "Vacuum · Auto · One pass. Drag the zone or resize its lower-right corner.",
  "Reload map": "Reload map",
  "Back to rooms": "Back to rooms",
  "Move zone. Use the arrow keys.": "Move zone. Use the arrow keys.",
  "Resize zone. Use the arrow keys.": "Resize zone. Use the arrow keys.",
  "The active map changed. Reload the map and select a new zone.": "The active map changed. Reload the map and select a new zone.",
  "Loading calibrated map …": "Loading calibrated map …",
  "Camera must belong to the selected robot.": "Camera must belong to the selected robot.",
  "Camera image unavailable.": "Camera image unavailable.",
  "A calibrated PNG image is required.": "A calibrated PNG image is required.",
  "Image and calibration do not match. Reload the map.": "Image and calibration do not match. Reload the map.",
  "Map loading timed out. Reload the map.": "Map loading timed out. Reload the map.",
  "A calibrated map is required. Reload the map.": "A calibrated map is required. Reload the map.",
  "Zone start unavailable: check robot readiness, map and integration action.": "Zone start unavailable: check robot readiness, map and integration action.",
  "Map frozen for selection. Room settings remain unchanged.": "Map frozen for selection. Room settings remain unchanged.",
  "Sending zone start …": "Sending zone start …",
  "Zone start failed. Check the robot before retrying.": "Zone start failed. Check the robot before retrying.",
  "Mop repetitions": "Mop repetitions",
  "Switch map": "Switch map",
  "Switch map: {name}": "Switch map: {name}",
  "Saved maps": "Saved maps",
  "Map switching is unavailable. Refresh the map list and check the robot.": "Map switching is unavailable. Refresh the map list and check the robot.",
  "The map switch has not been confirmed. Check the selected map before trying again.": "The map switch has not been confirmed. Check the selected map before trying again.",
  "Create HA schedule": "Create HA schedule",
  "Schedule name": "Schedule name",
  "Administrator access is required to manage HA zone schedules.": "Administrator access is required to manage HA zone schedules.",
  "Choose a name, weekdays, time and a valid zone.": "Choose a name, weekdays, time and a valid zone.",
  "The zone schedule context changed. Reopen the editor.": "The zone schedule context changed. Reopen the editor.",
  "This HA automation changed outside the card. Reopen the schedule or use the HA automation editor.": "This HA automation changed outside the card. Reopen the schedule or use the HA automation editor.",
  "Some HA zone schedules could not be read. Check the automations and permissions in Home Assistant.": "Some HA zone schedules could not be read. Check the automations and permissions in Home Assistant.",
  "The active map changed. The schedule editor was closed without saving.": "The active map changed. The schedule editor was closed without saving.",
  "This removes the schedule automation from Home Assistant.": "This removes the schedule automation from Home Assistant.",
  "This schedule runs only when its saved map is active and the robot is ready.": "This schedule runs only when its saved map is active and the robot is ready.",
  "The saved zone is outside the current map image.": "The saved zone is outside the current map image.",
  "HA schedule request failed. Check the automation before trying again. {error}": "HA schedule request failed. Check the automation before trying again. {error}",
  "The change has not been confirmed by Home Assistant. Check the automation before trying again.": "The change has not been confirmed by Home Assistant. Check the automation before trying again.",
  "Save zone": "Save zone",
  "Saved zone": "Saved zone",
  "Saved zones": "Saved zones",
  "Save as": "Save as",
  "Schedule": "Schedule",
  "Zone name": "Zone name",
  "Load saved zones": "Load saved zones",
  "Loading saved zones …": "Loading saved zones …",
  "No saved zones for this map.": "No saved zones for this map.",
  "Select a name to load its zone. Use the play button to start it directly.": "Select a name to load its zone. Use the play button to start it directly.",
  "Start {name}": "Start {name}",
  "Load {name}": "Load {name}",
  "Edit saved zone": "Edit saved zone",
  "Delete saved zone": "Delete saved zone",
  "Delete saved zone {name}?": "Delete saved zone {name}?",
  "This also removes its script from Home Assistant.": "This also removes its script from Home Assistant.",
  "This zone can start only when its saved map is active and the robot is ready.": "This zone can start only when its saved map is active and the robot is ready.",
  "Administrator access is required to manage saved zones.": "Administrator access is required to manage saved zones.",
  "Choose a name and a valid zone.": "Choose a name and a valid zone.",
  "This saved zone changed outside the card. Reopen it or use the HA script editor.": "This saved zone changed outside the card. Reopen it or use the HA script editor.",
  "Some saved zones could not be read. Check the scripts and permissions in Home Assistant.": "Some saved zones could not be read. Check the scripts and permissions in Home Assistant.",
  "Saved zone deleted.": "Saved zone deleted.",
  "Zone saved.": "Zone saved.",
  "Deleting saved zone …": "Deleting saved zone …",
  "Saving zone …": "Saving zone …",
  "The change has not been confirmed by Home Assistant. Check the script before trying again.": "The change has not been confirmed by Home Assistant. Check the script before trying again.",
  "Saved zone request failed. Check the script before trying again. {error}": "Saved zone request failed. Check the script before trying again. {error}",
  "Try again": "Try again",
  "The saved zone’s cleaning settings are unavailable. Edit the saved zone or restore the missing options.": "The saved zone’s cleaning settings are unavailable. Edit the saved zone or restore the missing options.",
  "Name in Home Assistant": "Name in Home Assistant",
  "Use automatic name": "Use automatic name",
  "Use zone dimensions": "Use zone dimensions",
  "The schedule name or zone label is invalid.": "The schedule name or zone label is invalid.",
  "Save in": "Save in",
  "Dyson": "Dyson",
  "Home Assistant": "Home Assistant",
  "When this HA schedule runs, its saved settings update the robot’s general room preferences.": "When this HA schedule runs, its saved settings update the robot’s general room preferences.",
  "Choose a name, weekdays, time and valid rooms with cleaning settings.": "Choose a name, weekdays, time and valid rooms with cleaning settings.",
  "Administrator access is required to manage HA schedules.": "Administrator access is required to manage HA schedules.",
  "The schedule context changed. Reopen the editor.": "The schedule context changed. Reopen the editor.",
  "Some HA schedules could not be read. Check the automations and permissions in Home Assistant.": "Some HA schedules could not be read. Check the automations and permissions in Home Assistant.",
  "Map calibration is unavailable. Run a new clean on the current map, then try again.": "Map calibration is unavailable. Run a new clean on the current map, then try again."
};

// German display text. Entity names and protocol values are never rewritten.
const de = {
  "Zones": "Zonen",
  "Add zone": "Zone hinzufügen",
  "Delete selected zone": "Ausgewählte Zone löschen",
  "Selected zone": "Ausgewählte Zone",
  "Saved zones and schedules support one rectangle.": "Vorlagen und Zeitpläne unterstützen ein Rechteck.",
  "Multiple zones are unavailable. Remove extra zones or check the integration.": "Mehrere Zonen sind nicht verfügbar. Entferne weitere Zonen oder prüfe die Integration.",
  "An administrator must save older templates once in this card to enable their play buttons for non-admin accounts.": "Ein Administrator muss ältere Vorlagen einmal in dieser Karte speichern, damit sie auch ohne Administratorrechte über Play gestartet werden können.",
  "Use the play button to start a saved zone.": "Mit der Play-Taste eine gespeicherte Zone starten.",
  "Some saved-zone details are unavailable. An administrator must open this card once to publish existing saved zones.": "Einige Daten gespeicherter Zonen fehlen. Ein Administrator muss diese Karte einmal öffnen, um bestehende Zonen bereitzustellen.",
  "Could not synchronize shared saved-zone details. Scripts remain saved; synchronization will be retried.": "Gemeinsame Daten gespeicherter Zonen konnten nicht abgeglichen werden. Skripte bleiben gespeichert; der Abgleich wird erneut versucht.",
  "Creating, editing and deleting HA schedules require administrator access.": "Zum Erstellen, Bearbeiten und Löschen von HA-Zeitplänen sind Administratorrechte erforderlich.",
  "Some HA schedule details are unavailable. An administrator must open this card once to publish existing schedules.": "Einige HA-Zeitplandaten fehlen. Ein Administrator muss diese Karte einmal öffnen, um bestehende Zeitpläne bereitzustellen.",
  "Could not synchronize shared HA schedule details. Automations remain saved; synchronization will be retried.": "Gemeinsame HA-Zeitplandaten konnten nicht abgeglichen werden. Automationen bleiben gespeichert; der Abgleich wird erneut versucht.",
  "Could not switch the HA schedule. Check your control permissions and connection. {error}": "Der HA-Zeitplan konnte nicht geschaltet werden. Steuerrechte und Verbindung prüfen. {error}",
  "Open fullscreen cleaning view": "Reinigungsansicht im Vollbild öffnen",
  "Open fullscreen zone planner": "Zonenplanung im Vollbild öffnen",
  "Exit fullscreen": "Vollbild verlassen",
  "Some HA schedules need attention in Home Assistant.": "Einige HA-Zeitpläne müssen in Home Assistant geprüft werden.",
  "This configuration is not supported by the card. Edit it in Home Assistant.": "Diese Konfiguration wird von der Karte nicht unterstützt. In Home Assistant bearbeiten.",
  "Could not read this automation. Check its availability and permissions.": "Diese Automation konnte nicht gelesen werden. Verfügbarkeit und Berechtigungen prüfen.",
  "Open {name} in Home Assistant": "{name} in Home Assistant öffnen",
  "Schedules, at least {count} active": "Zeitpläne, mindestens {count} aktiv",
  "At least {count} active schedules. The schedule list is incomplete.": "Mindestens {count} aktive Zeitpläne. Die Zeitplanliste ist unvollständig.",
  "Estimated cleaning time remaining": "Gesch\u00e4tzte verbleibende Reinigungszeit",
  "Approx. {time} remaining": "Ca. {time} verbleibend",
  "Cleaning is taking longer than estimated": "Reinigung dauert l\u00e4nger als gesch\u00e4tzt",

  "{selected}/{total} rooms": "{selected}/{total} R\u00e4ume",
  "Estimated duration": "Gesch\u00e4tzte Dauer",
  "approx. {minutes} min": "ca. {minutes} Min.",

  "Cleaning mode colours": "Reinigungsmodus-Farben",
  "Cleaning mode colours (unavailable)": "Reinigungsmodus-Farben (nicht verfügbar)",
  "Cleaning mode colours are unavailable. Standard room colours are shown.": "Reinigungsmodus-Farben sind nicht verfügbar. Die Standard-Raumfarben werden angezeigt.",
  "Room colours": "Raumfarben",
  "Standard": "Standard",
  "Custom room colours": "Eigene Raumfarben",
  "Colour for {name}": "Farbe für {name}",
  "Reset colour for {name}": "Farbe für {name} zurücksetzen",
  "Custom colours are saved per room and map.": "Eigene Farben werden pro Raum und Karte gespeichert.",
  "room_color_mode must be default, custom or cleaning_mode.": "room_color_mode muss default, custom oder cleaning_mode sein.",
  "room_colors must map room colour keys to six-digit hex colours.": "room_colors muss Raumschlüsseln sechsstellige Hexfarben zuordnen.",
  "Keep saved setting": "Gespeicherte Einstellung beibehalten",
  "Settings saved. Room selection remains local.": "Einstellungen gespeichert. Die Raumauswahl bleibt lokal.",
  "Schedule creation is unavailable with multiple maps. Use MyDyson.": "Bei mehreren Karten können keine Zeitpläne erstellt werden. Verwende MyDyson.",
  "Reported map": "Gemeldete Karte",
  "Maps are display-only. Change the active map in MyDyson.": "Karten werden nur angezeigt. Wechsle die aktive Karte in MyDyson.",
  "Uses saved room settings": "Gespeicherte Raumeinstellungen",
  "Rotation per map": "Drehung pro Karte",
  "Per-map values override Map rotation. The preview shows the active map.": "Die Drehung pro Karte ersetzt die allgemeine Kartendrehung. Die Vorschau zeigt die aktive Karte.",
  "Map rotation: {name}": "Kartendrehung: {name}",
  "Default ({rotation}°)": "Standard ({rotation}°)",
  "map_rotations must map saved map IDs to 0, 90, 180 or 270.": "map_rotations muss gespeicherten Karten-IDs einen Wert von 0, 90, 180 oder 270 zuordnen.",
  "Map selector style": "Darstellung der Kartenauswahl",
  "Header button": "Schaltfläche im Kopfbereich",
  "Map chips": "Karten-Chips",
  "Maps in this card": "Gespeicherte Karten in dieser Ansicht",
  "Choose which saved maps to show. Hidden maps remain available in MyDyson.": "Wähle die anzuzeigenden Karten. Ausgeblendete Karten bleiben in MyDyson verfügbar.",
  "Refresh maps": "Karten aktualisieren",
  "Use the arrows to change the display order.": "Mit den Pfeilen änderst du die Anzeigereihenfolge.",
  "New maps appear automatically. Visibility and order are stored by map ID.": "Neue Karten erscheinen automatisch. Sichtbarkeit und Reihenfolge werden über die Karten-ID gespeichert.",
  "Hidden in this card": "In dieser Ansicht ausgeblendet",
  "Active map: {name} (hidden in this card).": "Aktive Karte: {name} (in dieser Ansicht ausgeblendet).",
  "Switching map: {name}": "Kartenwechsel: {name}",
  "map_selector_style must be menu or chips.": "map_selector_style muss menu oder chips sein.",
  "excluded_maps must be a list of saved map IDs (strings).": "excluded_maps muss eine Liste gespeicherter Karten-IDs als Zeichenfolgen sein.",
  "map_order must be a list of saved map IDs (strings).": "map_order muss eine Liste gespeicherter Karten-IDs als Zeichenfolgen sein.",
  "Updating setting …": "Einstellung wird geändert …",
  "The setting change has not been confirmed by Home Assistant. Check the robot before trying again.": "Home Assistant hat die Einstellungsänderung noch nicht bestätigt. Prüfe den Roboter vor einem erneuten Versuch.",
  "Suction power · all selected rooms": "Saugkraft · alle ausgewählten Räume",
  "Robot setting; it may remain active after this clean.": "Robotereinstellung; sie kann nach dieser Reinigung bestehen bleiben.",
  "The selected suction power is no longer available. Review or discard the draft.": "Die gewählte Saugkraft ist nicht mehr verfügbar. Prüfe oder verwirf den Entwurf.",
  "The suction power command was sent, but area cleaning was not confirmed. Check the robot before retrying. {error}": "Der Saugkraftbefehl wurde gesendet, die Bereichsreinigung aber nicht bestätigt. Prüfe den Roboter vor einem erneuten Versuch. {error}",
  "Select mapped Home Assistant areas. The robot controls room order.": "Wähle zugeordnete Home-Assistant-Bereiche. Der Roboter bestimmt die Raumreihenfolge.",
  "Home Assistant · Area cleaning": "Home Assistant · Bereichsreinigung",
  "Select mapped Home Assistant areas. The robot controls cleaning settings and room order.": "Wähle zugeordnete Home-Assistant-Bereiche. Der Roboter bestimmt Reinigungseinstellungen und Raumreihenfolge.",
  "Sending area cleaning request …": "Bereichsreinigung wird angefordert …",
  "The robot was not found in the entity registry.": "Der Roboter wurde nicht in der Entitätsregistrierung gefunden.",
  "This robot does not report Home Assistant area cleaning support.": "Dieser Roboter meldet keine Unterstützung für die Home-Assistant-Bereichsreinigung.",
  "Map the robot segments to Home Assistant areas in the vacuum entity settings.": "Ordne die Robotersegmente in den Einstellungen der Sauger-Entität den Home-Assistant-Bereichen zu.",
  "Home Assistant areas are unavailable. Reload the dashboard.": "Die Home-Assistant-Bereiche sind nicht verfügbar. Lade das Dashboard neu.",
  "Home Assistant area cleaning is unavailable. Check your Home Assistant version and integration.": "Die Home-Assistant-Bereichsreinigung ist nicht verfügbar. Prüfe deine Home-Assistant-Version und die Integration.",
  "Start is only available when the robot is docked or idle.": "Ein Start ist nur möglich, wenn der Roboter angedockt oder im Leerlauf ist.",
  "The room selection changed. Refresh rooms and select the areas again.": "Die Raumzuordnung hat sich geändert. Aktualisiere die Räume und wähle die Bereiche erneut aus.",
  "An action for this robot is already running in this browser.": "Für diesen Roboter läuft in diesem Browser bereits eine Aktion.",
  "Next cleaning in {duration}": "Nächste Reinigung in {duration}",
  "Next known cleaning in {duration}": "Nächste bekannte Reinigung in {duration}",
  "No active schedules": "Keine aktiven Zeitpläne",
  "No schedules for this map.": "Keine Zeitpläne für diese Karte.",
  "Next cleaning unknown": "Nächste Reinigung unbekannt",
  "Next cleaning unavailable": "Nächste Reinigung nicht verfügbar",
  "The Home Assistant time zone is unavailable.": "Die Home-Assistant-Zeitzone ist nicht verfügbar.",
  "Calculated from reported weekly schedules; actual execution may differ.": "Aus den gemeldeten Wochenzeitplänen berechnet; die tatsächliche Ausführung kann abweichen.",
  "Schedules, active: {count}": "Zeitpläne, aktiv: {count}",
  "Active schedules: {count}": "Aktive Zeitpläne: {count}",
  "Schedule created.": "Zeitplan erstellt.",
  "Schedule saved.": "Zeitplan gespeichert.",
  "Schedule deleted.": "Zeitplan gelöscht.",
  "Saving schedule …": "Zeitplan wird gespeichert …",
  "Updating schedule …": "Zeitplan wird aktualisiert …",
  "The change has not been confirmed by Home Assistant. Check the schedule in MyDyson before trying again.": "Home Assistant hat die Änderung noch nicht bestätigt. Prüfe den Zeitplan in MyDyson vor einem erneuten Versuch.",
  "Discard": "Verwerfen",
  "Schedule actions {time} ({days})": "Aktionen für Zeitplan {time} ({days})",
  "Stored settings not reported": "Gespeicherte Einstellungen nicht gemeldet",
  "Move room up": "Raum nach oben",
  "Move room down": "Raum nach unten",
  "Remove room": "Raum entfernen",
  "Keep stored setting": "Gespeicherte Einstellung beibehalten",
  "Rooms and cleaning settings": "Räume und Reinigungsoptionen",
  "Some stored settings are not reported. Unchanged settings will be preserved.": "Einige gespeicherte Einstellungen werden nicht gemeldet. Unveränderte Einstellungen bleiben erhalten.",
  "Room editing requires the schedule map to be active. You can still change weekdays and time.": "Zum Bearbeiten der Räume muss die Karte des Zeitplans aktiv sein. Wochentage und Uhrzeit können weiterhin geändert werden.",
  "Add room": "Raum hinzufügen",
  "Choose room": "Raum auswählen",

  "Selected rooms: {rooms}": "Ausgewählte Räume: {rooms}",
  "Delete schedule": "Zeitplan löschen",
  "Delete schedule {time} ({days})": "Zeitplan {time} ({days}) löschen",
  "Delete schedule {time} ({days})?": "Zeitplan {time} ({days}) löschen?",
  "This removes the schedule from the robot and MyDyson.": "Der Zeitplan wird vom Roboter und aus MyDyson gelöscht.",
  "Deleting schedule …": "Zeitplan wird gelöscht …",
  "The integration reuses the robot's stored room selection. This card cannot change it. Check the selected rooms in MyDyson after creating the schedule.": "Die Integration übernimmt die im Roboter gespeicherte Raumauswahl. Diese Karte kann sie nicht ändern. Prüfe die ausgewählten Räume nach dem Erstellen in MyDyson.",
  "Selected rooms are not reported by this integration. Check them in MyDyson.": "Die Integration meldet die ausgewählten Räume nicht. Prüfe sie in MyDyson.",
  "The selected room list is incomplete. Check it in MyDyson.": "Die Liste der ausgewählten Räume ist unvollständig. Prüfe sie in MyDyson.",
  "No rooms selected.": "Keine Räume ausgewählt.",
  "Choose time": "Uhrzeit wählen",
  "Apply time": "Uhrzeit übernehmen",
  "Hour": "Stunde",
  "Minute": "Minute",
  "Schedules": "Zeitpläne",
  "Create schedule": "Zeitplan erstellen",
  "Edit schedule": "Zeitplan bearbeiten",
  "Save schedule": "Zeitplan speichern",
  "Weekdays": "Wochentage",
  "Cancel": "Abbrechen",
  "Sending schedule …": "Zeitplan wird gesendet …",
  "Times use the Home Assistant time zone: {zone}.": "Die Uhrzeiten verwenden die Home-Assistant-Zeitzone: {zone}.",
  "Schedules are unavailable. Check the robot connection and integration.": "Zeitpläne sind nicht verfügbar. Prüfe die Roboterverbindung und Integration.",
  "This schedule is no longer available. Refresh the schedule list.": "Dieser Zeitplan ist nicht mehr verfügbar. Aktualisiere die Zeitplanliste.",
  "Choose at least one weekday and a valid time.": "Wähle mindestens einen Wochentag und eine gültige Uhrzeit.",
  "Invalid schedule state.": "Ungültiger Zeitplanstatus.",
  "The room plan changed. Close the dialog and review your room settings.": "Die Raumplanung hat sich geändert. Schließe den Dialog und prüfe deine Raumeinstellungen.",
  "The schedule's room selection changed outside the card. Reopen the schedule before saving.": "Die Raumauswahl des Zeitplans wurde außerhalb dieser Karte geändert. Öffne den Zeitplan vor dem Speichern erneut.",
  "Schedule request sent. The list updates when Home Assistant reports the change.": "Zeitplanauftrag gesendet. Die Liste wird aktualisiert, sobald Home Assistant die Änderung meldet.",
  "Schedule request failed. Check the schedule in MyDyson before trying again. {error}": "Zeitplanauftrag fehlgeschlagen. Prüfe den Zeitplan in MyDyson, bevor du es erneut versuchst. {error}",
  "Enable schedule {time} ({days})": "Zeitplan {time} ({days}) aktivieren",
  "Edit schedule {time} ({days})": "Zeitplan {time} ({days}) bearbeiten",
  "The schedule list may be incomplete. Turn each schedule off and on in MyDyson while the integration is connected.": "Die Zeitplanliste ist möglicherweise unvollständig. Schalte jeden Zeitplan in MyDyson aus und wieder ein, während die Integration verbunden ist.",
  "No known schedules. Create one from the room planner, or turn existing schedules off and on in MyDyson.": "Keine bekannten Zeitpläne. Erstelle einen über die Raumplanung oder schalte bestehende Zeitpläne in MyDyson aus und wieder ein.",
  "Map entity must use the {domain} domain for this integration.": "Die Kartenentität muss für diese Integration die Domain {domain} verwenden.",
  "Map image": "Kartenbild",
  "hass-dyson (experimental)": "hass-dyson (experimentell)",
  "Invalid integration selection.": "Ungültige Integrationsauswahl.",
  "The room map is unavailable or ambiguous. Refresh rooms and check the integration.": "Die Raumkarte ist nicht verfügbar oder nicht eindeutig. Räume aktualisieren und Integration prüfen.",
  "Settings were saved, but cleaning did not start. Review the robot status before retrying. {error}": "Einstellungen gespeichert, Reinigung aber nicht gestartet. Vor erneutem Versuch Roboterstatus prüfen. {error}",
  "Rooms are sent in the selected order. Changed settings are saved before cleaning starts.": "Die Räume werden in der ausgewählten Reihenfolge übermittelt. Geänderte Einstellungen werden vor dem Reinigungsstart gespeichert.",
  "Integration": "Integration",
  "Invalid header icon style.": "Ung\u00fcltiger Stil f\u00fcr das Header-Symbol.",
  "Header icon style": "Header-Symbol",
  "Invalid zone dimension unit.": "Ungültige Einheit für die Zonenabmessungen.",
  "Off": "Aus",
  "Inches": "Zoll",
  "Centimeters": "Zentimeter",
  "Dimension display": "Größenanzeige",
  "Voice prompts": "Sprachausgabe",
  "Volume": "Lautstärke",
  "Child lock": "Kindersicherung",
  "Do not disturb": "Nicht stören",
  "Start time": "Startzeit",
  "End time": "Endzeit",
  "This robot setting is unavailable.": "Diese Robotereinstellung ist nicht verfügbar.",
  "Invalid robot setting.": "Ungültige Robotereinstellung.",
  "Mop pad": "Wischpad",
  "Cleaning selection": "Reinigungsauswahl",
  "Rooms": "Räume",
  "Close": "Schließen",
  "One pass": "Ein Durchgang",
  "Drag the zone or resize its lower-right corner.": "Zone verschieben oder an der unteren rechten Ecke vergrößern.",
  "Settings are sent only when you start the zone clean.": "Die Einstellungen werden erst beim Start der Zonenreinigung gesendet.",
  "YAML for automation": "YAML für Automation",
  "Select a valid zone on a calibrated map to export YAML.": "Wähle eine gültige Zone auf einer kalibrierten Karte, um YAML zu exportieren.",
  "Add this action to an automation or script.": "Als Aktion in eine Automation oder ein Skript einfügen.",
  "Back to settings": "Zurück zu den Einstellungen",
  "Copy YAML": "YAML kopieren",
  "Copied ✓": "Kopiert ✓",
  "Copying failed. Select the YAML and copy it manually.": "Kopieren fehlgeschlagen. Markiere das YAML und kopiere es manuell.",
  "Two passes are not yet available.": "Zwei Durchgänge sind noch nicht verfügbar.",
  "Not yet available": "Noch nicht verfügbar",
  "Other cleaning modes are not yet available.": "Weitere Reinigungsmodi sind noch nicht verfügbar.",
  "Plan a clean": "Reinigung planen",
  "Cleaning session": "Reinigung",
  "Cleaning session preview": "Reinigungsvorschau",
  "Info": "Info",
  "Settings": "Einstellungen",
  "Station": "Station",
  "Robot": "Roboter",
  "Station settings": "Stationseinstellungen",
  "Consumables": "Verbrauchsmaterialien",
  "Supplies": "Verbrauch",
  "Robot information": "Roboterinformationen",
  "Close information": "Informationen schließen",
  "Consumables: replacement needed soon": "Verbrauchsmaterialien: baldiger Austausch erforderlich",
  "Cleaning mode": "Reinigungsmodus",
  "Vacuum Power": "Saugstufe",
  "Water level": "Wassermenge",
  "Clean repetitions": "Durchgänge",
  "Vacuum": "Saugen",
  "Mop": "Wischen",
  "Vacuum and Mop": "Saugen und Wischen",
  "Vacuum then Mop": "Saugen dann wischen",
  "Auto": "Auto",
  "Boost": "Boost",
  "Quiet": "Leise",
  "Quick": "Schnell",
  "Very Low": "Sehr niedrig",
  "Low": "Niedrig",
  "Medium": "Mittel",
  "High": "Hoch",
  "One Pass": "Ein Durchgang",
  "Two Passes": "Zwei Durchgänge",
  "Hot water mopping": "Heißwasser-Wischen",
  "Hot water self-cleaning": "Heißwasser-Selbstreinigung",
  "Extended roller preparation": "Erweiterte Walzenvorbereitung",
  "Cleaning solution": "Reinigungsmittel",
  "Self-cleaning frequency": "Selbstreinigungsintervall",
  "Roller drying duration": "Walzentrocknungsdauer",
  "After each room": "Nach jedem Raum",
  "Every 15 minutes": "Alle 15 Minuten",
  "Every 30 minutes": "Alle 30 Minuten",
  "Only as needed": "Nur bei Bedarf",
  "2 hours": "2 Stunden",
  "3 hours": "3 Stunden",
  "4 hours": "4 Stunden",
  "5 hours": "5 Stunden",
  "Empty dust bin": "Staubbehälter leeren",
  "Wash mop roller": "Wischwalze reinigen",
  "Dry mop roller": "Wischwalze trocknen",
  "Press": "Ausführen",
  "on": "Ein",
  "off": "Aus",
  "Brush bar": "Bürstenwalze",
  "Mop roller": "Wischwalze",
  "Side brushes": "Seitenbürsten",
  "Robot filter": "Roboterfilter",
  "Dock filter": "Stationsfilter",
  "Ready to use": "Einsatzbereit",
  "Refill required": "Nachfüllen erforderlich",
  "Enabled": "Aktiviert",
  "Disabled": "Deaktiviert",
  "Status unavailable": "Status nicht verfügbar",
  "Show robot error": "Roboterfehler anzeigen",
  "Dismiss error message": "Fehlermeldung ausblenden",
  "Docked": "An der Station",
  "Idle": "Bereit",
  "Unavailable": "Nicht verfügbar",
  "Not available": "Noch nicht verfügbar",
  "{percent}% remaining": "{percent}% verbleibend",
  "{name} remaining life": "Restlebensdauer: {name}",
  "Save settings": "Speichern",
  "Start clean": "Reinigung starten",
  "Saving …": "Speichern …",
  "Discard draft": "Entwurf verwerfen",
  "Local draft": "Lokaler Entwurf",
  "From Home Assistant": "Aus Home Assistant",
  "{selected} of {total} rooms selected": "{selected} von {total} Räumen ausgewählt",
  "Select {name}": "{name} auswählen",
  "Settings for {name}": "Einstellungen für {name}",
  "Room settings unavailable": "Raumeinstellungen nicht verfügbar",
  "Room ID unavailable": "Raum-ID nicht verfügbar",
  "Room ID unavailable. Check the updated integration and refresh rooms.": "Raum-ID nicht verfügbar. Integration prüfen und Räume aktualisieren.",
  "No enabled rooms found. Check the card configuration and room discovery.": "Keine aktivierten Räume gefunden. Kartenkonfiguration und Raumerkennung prüfen.",
  "The updated Dyson integration actions are not available. Reload the integration and refresh this dashboard.": "Die benötigten Dyson-Aktionen sind nicht verfügbar. Integration neu laden und Dashboard aktualisieren.",
  "Settings changed outside this card. Your edited values remain in the local draft.": "Einstellungen wurden außerhalb dieser Karte geändert. Deine Änderungen bleiben im lokalen Entwurf.",
  "Pause": "Pausieren",
  "Resume": "Fortsetzen",
  "Home": "Zur Station",
  "Cleaning map": "Reinigungskarte",
  "Refreshes about every 5 seconds": "Aktualisierung etwa alle 5 Sekunden",
  "Drying time remaining": "Verbleibende Trocknungszeit",
  "Cancel drying": "Trocknung abbrechen",
  "Skip current room": "Aktuellen Raum überspringen",
  "Remaining time: unavailable": "Restzeit: nicht verfügbar",
  "Remaining time: {time} (hh:mm)": "Restzeit: {time} (hh:mm)",
  "Drying cancellation requires a connected robot and the integration cancel_drying action.": "Zum Abbrechen der Trocknung werden ein verbundener Roboter und die Integrationsaktion cancel_drying benötigt.",
  "This action is not available in the current robot state.": "Diese Aktion ist im aktuellen Roboterzustand nicht verfügbar.",
  "Robot unavailable": "Roboter nicht verfügbar",
  "Robot needs attention": "Roboter benötigt Hilfe",
  "Paused": "Pausiert",
  "Cleaning mop roller": "Wischwalze wird gereinigt",
  "Drying mop roller": "Wischwalze wird getrocknet",
  "Emptying dust bin": "Staubbehälter wird geleert",
  "Vacuuming": "Saugen aktiv",
  "Mopping": "Wischen aktiv",
  "Vacuuming and mopping": "Saugen und Wischen aktiv",
  "Cleaning": "Reinigung aktiv",
  "Returning / mapping": "Rückfahrt / Kartierung",
  "Robot disconnected": "Roboter nicht verbunden",
  "Mapping / navigation in progress": "Kartierung / Navigation läuft",
  "Returning to dock / finishing cleanup": "Rückfahrt zur Station / Reinigung wird abgeschlossen",
  "A cleaning job is still active": "Ein Reinigungsauftrag ist noch aktiv",
  "Waiting for the robot to be ready": "Warten auf Bereitschaft des Roboters",
  "The integration is not ready to start a new clean": "Die Integration ist noch nicht für eine neue Reinigung bereit",
  "Wait for the map switch to finish before starting a clean.": "Warte, bis der Kartenwechsel abgeschlossen ist, bevor du eine Reinigung startest.",
  "Wait for the dock cycle to finish before starting a clean": "Vor einer neuen Reinigung das Ende des Stationsvorgangs abwarten",
  "Waiting for a connection to the robot.": "Warten auf die Verbindung zum Roboter.",
  "Cleaning session active": "Reinigung aktiv",
  "Cleaning session paused": "Reinigung pausiert",
  "Robot returning": "Roboter kehrt zurück",
  "The integration is reporting a return or mapping operation.": "Die Integration meldet eine Rückfahrt oder Kartierung.",
  "Check the robot or the Dyson app for details.": "Details am Roboter oder in der Dyson-App prüfen.",
  "Starting clean": "Reinigung wird gestartet",
  "Waiting for the robot to report its status.": "Warten auf die Statusmeldung des Roboters.",
  "Waiting for robot status": "Warten auf Roboterstatus",
  "The robot is not reporting a ready state.": "Der Roboter meldet noch keine Bereitschaft.",
  "Battery and charging": "Akku und Ladestatus",
  "Battery level unavailable": "Akkustand nicht verfügbar",
  "Battery: {percent}%": "Akku: {percent}%",
  "Charging": "Wird geladen",
  "Not charging": "Wird nicht geladen",
  "Charging status unavailable": "Ladestatus nicht verfügbar",
  "{battery}. {charging}.": "{battery}. {charging}.",
  "Live cleaning map": "Live-Reinigungskarte",
  "Loading cleaning map …": "Reinigungskarte wird geladen …",
  "Waiting for an active robot status.": "Warten auf einen aktiven Roboterstatus.",
  "Camera unavailable.": "Kamera nicht verfügbar.",
  "No map camera found. Select one in the card editor.": "Keine Kartenkamera gefunden. Bitte im Karteneditor auswählen.",
  "The camera image is not available yet.": "Das Kamerabild ist noch nicht verfügbar.",
  "Map update unavailable.": "Kartenaktualisierung nicht verfügbar.",
  "{message} Showing the last received image.": "{message} Das zuletzt empfangene Bild wird angezeigt.",
  "Language": "Sprache",
  "Automatic": "Automatisch",
  "Dyson device": "Dyson-Gerät",
  "Select a device": "Gerät auswählen",
  "Title": "Titel",
  "Theme": "Design",
  "Classic": "Classic",
  "Modern": "Modern",
  "Unsupported settings": "Nicht unterstützte Einstellungen",
  "Show disabled": "Deaktiviert anzeigen",
  "Hide": "Ausblenden",
  "Always show all settings": "Immer alle Einstellungen anzeigen",
  "Per-room settings are detected automatically. Saving and starting use the Dyson integration batch actions.": "Raumeinstellungen werden automatisch erkannt. Speichern und Starten verwenden die Sammelaktionen der Dyson-Integration.",
  "Status bar": "Statusleiste",
  "Show status bar": "Statusleiste anzeigen",
  "Visible status indicators": "Sichtbare Statusanzeigen",
  "Show battery percentage": "Akkustand in Prozent anzeigen",
  "Show camera during a cleaning session": "Kamera während der Reinigung anzeigen",
  "Turning this off removes the map and stops image requests from this card.": "Ausgeschaltet wird die Karte ausgeblendet und es werden keine Bilder mehr abgerufen.",
  "Map camera": "Kartenkamera",
  "Auto-detect": "Automatisch erkennen",
  "Map rotation": "Kartendrehung",
  "Rooms in this card": "Räume auf dieser Karte",
  "Choose which rooms to show. Arrows change the display order, not the robot cleaning order.": "Anzuzeigende Räume auswählen. Die Pfeile ändern die Anzeigereihenfolge, nicht die Reinigungsreihenfolge.",
  "Move {name} up": "{name} nach oben verschieben",
  "Move {name} down": "{name} nach unten verschieben",
  "Refresh rooms": "Räume aktualisieren",
  "Rooms disabled in Home Assistant are not offered. New rooms appear automatically.": "In Home Assistant deaktivierte Räume werden nicht angeboten. Neue Räume erscheinen automatisch.",
  "Could not read the entity registry. Check the connection and user permissions.": "Die Entitätsregistrierung konnte nicht gelesen werden. Verbindung und Benutzerrechte prüfen.",
  "The Dyson device was not found in the entity registry.": "Das Dyson-Gerät wurde nicht in der Entitätsregistrierung gefunden.",
  "The Dyson room list is not currently available.": "Die Dyson-Raumliste ist derzeit nicht verfügbar.",
  "Room switch mapping is ambiguous": "Zuordnung des Raumschalters ist nicht eindeutig",
  "Multiple rooms map to the same switch.": "Mehrere Räume sind demselben Schalter zugeordnet.",
  "Select a vacuum entity.": "Bitte eine Staubsauger-Entität auswählen.",
  "theme must be classic or modern.": "theme muss classic oder modern sein.",
  "language must be auto, en, de, nl, fr or cs.": "language muss auto, en, de, nl, fr oder cs sein.",
  "unsupported_settings must be disabled or hidden.": "unsupported_settings muss disabled oder hidden sein.",
  "{key} must be a list of entity IDs.": "{key} muss eine Liste von Entitäts-IDs sein.",
  "room_entities must map room names to switch entities.": "room_entities muss Raumnamen Schalter-Entitäten zuordnen.",
  "show_battery_percentage must be true or false.": "show_battery_percentage muss true oder false sein.",
  "show_status_bar must be true or false.": "show_status_bar muss true oder false sein.",
  "hidden_status_items must be a list of indicator keys.": "hidden_status_items muss eine Liste von Anzeigeschlüsseln sein.",
  "show_camera must be true or false.": "show_camera muss true oder false sein.",
  "always_show_all_settings must be true or false.": "always_show_all_settings muss true oder false sein.",
  "camera_rotation must be 0, 90, 180 or 270.": "camera_rotation muss 0, 90, 180 oder 270 sein.",
  "Select a camera entity.": "Bitte eine Kamera-Entität auswählen.",
  "Home Assistant is not connected.": "Keine Verbindung zu Home Assistant.",
  "Update the Dyson integration: {action} is unavailable.": "Dyson-Integration aktualisieren: {action} ist nicht verfügbar.",
  "The robot is unavailable.": "Der Roboter ist nicht verfügbar.",
  "Start is only available when the Dyson is ready (docked or idle).": "Starten ist nur möglich, wenn der Dyson bereit ist (an der Station oder im Leerlauf).",
  "A room in your draft is unavailable or ambiguous. Review or discard the draft.": "Ein Raum im Entwurf ist nicht verfügbar oder nicht eindeutig. Entwurf prüfen oder verwerfen.",
  "{setting} is no longer available for {room}.": "{setting} ist für {room} nicht mehr verfügbar.",
  "A selected room has no stable room ID. Refresh rooms and check the integration.": "Ein ausgewählter Raum hat keine stabile Raum-ID. Räume aktualisieren und Integration prüfen.",
  "Select at least one room without duplicates.": "Mindestens einen Raum ohne Duplikate auswählen.",
  "An action for this Dyson is already running in this browser.": "In diesem Browser läuft bereits eine Aktion für diesen Dyson.",
  "This action is not available for the current robot state.": "Diese Aktion ist im aktuellen Roboterzustand nicht verfügbar.",
  "This station action is unavailable.": "Diese Stationsaktion ist nicht verfügbar.",
  "This station setting is unavailable.": "Diese Stationseinstellung ist nicht verfügbar.",
  "Invalid station switch value.": "Ungültiger Wert für den Stationsschalter.",
  "Invalid station option.": "Ungültige Stationsoption.",
  "Sending room settings and start request …": "Raumeinstellungen und Startanforderung werden gesendet …",
  "The start was sent, but the robot has not reported an active session. Check its status before trying again.": "Die Startanforderung wurde gesendet, aber der Roboter meldet keine aktive Reinigung. Vor einem erneuten Versuch seinen Status prüfen.",
  "{error} No automatic retry will be made.": "{error} Es erfolgt kein automatischer Wiederholungsversuch.",
  "Saving room settings …": "Raumeinstellungen werden gespeichert …",
  "Save was sent, but Home Assistant has not reflected all values yet. The draft was kept; check the robot before retrying.": "Speichern wurde gesendet, aber Home Assistant zeigt noch nicht alle Werte. Der Entwurf bleibt erhalten; vor einem erneuten Versuch den Roboter prüfen.",
  "Settings sent. Home Assistant values updated. Room selection remains local.": "Einstellungen gesendet und Werte in Home Assistant aktualisiert. Die Raumauswahl bleibt lokal.",
  "Zone": "Zone",
  "Zone cleaning": "Zonenreinigung",
  "Zone selection": "Zonenauswahl",
  "Vacuum · Auto · One pass. Drag the zone or resize its lower-right corner.": "Saugen · Auto · Ein Durchgang. Zone verschieben oder an der unteren rechten Ecke vergrößern.",
  "Reload map": "Karte neu laden",
  "Back to rooms": "Zurück zu den Räumen",
  "Move zone. Use the arrow keys.": "Zone mit den Pfeiltasten verschieben.",
  "Resize zone. Use the arrow keys.": "Zonengröße mit den Pfeiltasten ändern.",
  "The active map changed. Reload the map and select a new zone.": "Die aktive Karte hat sich geändert. Karte neu laden und eine neue Zone auswählen.",
  "Loading calibrated map …": "Kalibrierte Karte wird geladen …",
  "Camera must belong to the selected robot.": "Die Kamera muss zum ausgewählten Roboter gehören.",
  "Camera image unavailable.": "Kamerabild nicht verfügbar.",
  "A calibrated PNG image is required.": "Ein kalibriertes PNG-Bild wird benötigt.",
  "Image and calibration do not match. Reload the map.": "Bild und Kalibrierung passen nicht zusammen. Karte neu laden.",
  "Map loading timed out. Reload the map.": "Zeitüberschreitung beim Laden. Karte neu laden.",
  "A calibrated map is required. Reload the map.": "Eine kalibrierte Karte wird benötigt. Karte neu laden.",
  "Zone start unavailable: check robot readiness, map and integration action.": "Zonenstart nicht verfügbar: Startbereitschaft, Karte und Integrationsaktion prüfen.",
  "Map frozen for selection. Room settings remain unchanged.": "Kartenbild für die Auswahl fixiert. Raumeinstellungen bleiben unverändert.",
  "Sending zone start …": "Zonenstart wird gesendet …",
  "Zone start failed. Check the robot before retrying.": "Zonenstart fehlgeschlagen. Vor einem erneuten Versuch den Roboter prüfen.",
  "Mop repetitions": "Wischdurchgänge",
  "Switch map": "Karte wechseln",
  "Switch map: {name}": "Karte wechseln: {name}",
  "Saved maps": "Gespeicherte Karten",
  "Map switching is unavailable. Refresh the map list and check the robot.": "Kartenwechsel nicht verfügbar. Kartenliste aktualisieren und Roboter prüfen.",
  "The map switch has not been confirmed. Check the selected map before trying again.": "Der Kartenwechsel wurde nicht bestätigt. Vor einem erneuten Versuch die ausgewählte Karte prüfen.",
  "Create HA schedule": "HA-Zeitplan erstellen",
  "Schedule name": "Name des Reinigungsplans",
  "Administrator access is required to manage HA zone schedules.": "Zum Verwalten von HA-Zonenzeitplänen sind Administratorrechte erforderlich.",
  "Choose a name, weekdays, time and a valid zone.": "Name, Wochentage, Uhrzeit und eine gültige Zone festlegen.",
  "The zone schedule context changed. Reopen the editor.": "Die Zuordnung des Zonenzeitplans hat sich geändert. Editor erneut öffnen.",
  "This HA automation changed outside the card. Reopen the schedule or use the HA automation editor.": "Diese HA-Automation wurde außerhalb der Karte geändert. Zeitplan erneut öffnen oder den HA-Automationseditor verwenden.",
  "Some HA zone schedules could not be read. Check the automations and permissions in Home Assistant.": "Einige HA-Zonenzeitpläne konnten nicht gelesen werden. Automationen und Berechtigungen in Home Assistant prüfen.",
  "The active map changed. The schedule editor was closed without saving.": "Die aktive Karte wurde gewechselt. Der Zeitplaneditor wurde ohne Speichern geschlossen.",
  "This removes the schedule automation from Home Assistant.": "Dies entfernt die Zeitplan-Automation aus Home Assistant.",
  "This schedule runs only when its saved map is active and the robot is ready.": "Dieser Zeitplan wird nur ausgeführt, wenn seine gespeicherte Karte aktiv und der Roboter startbereit ist.",
  "The saved zone is outside the current map image.": "Die gespeicherte Zone liegt außerhalb des aktuellen Kartenbilds.",
  "HA schedule request failed. Check the automation before trying again. {error}": "HA-Zeitplananfrage fehlgeschlagen. Vor einem erneuten Versuch die Automation prüfen. {error}",
  "The change has not been confirmed by Home Assistant. Check the automation before trying again.": "Die Änderung wurde von Home Assistant nicht bestätigt. Vor einem erneuten Versuch die Automation prüfen.",
  "Save zone": "Zone speichern",
  "Saved zone": "Gespeicherte Zone",
  "Saved zones": "Gespeicherte Zonen",
  "Save as": "Speichern als",
  "Schedule": "Zeitplan",
  "Zone name": "Name der Zone",
  "Load saved zones": "Gespeicherte Zonen laden",
  "Loading saved zones …": "Gespeicherte Zonen werden geladen …",
  "No saved zones for this map.": "Keine gespeicherten Zonen für diese Karte.",
  "Select a name to load its zone. Use the play button to start it directly.": "Zum Laden den Namen wählen. Die Play-Taste startet die Zone direkt.",
  "Start {name}": "{name} starten",
  "Load {name}": "{name} laden",
  "Edit saved zone": "Gespeicherte Zone bearbeiten",
  "Delete saved zone": "Gespeicherte Zone löschen",
  "Delete saved zone {name}?": "Gespeicherte Zone {name} löschen?",
  "This also removes its script from Home Assistant.": "Dadurch wird auch das zugehörige Skript aus Home Assistant entfernt.",
  "This zone can start only when its saved map is active and the robot is ready.": "Diese Zone kann nur starten, wenn ihre gespeicherte Karte aktiv und der Roboter startbereit ist.",
  "Administrator access is required to manage saved zones.": "Zum Verwalten gespeicherter Zonen sind Administratorrechte erforderlich.",
  "Choose a name and a valid zone.": "Einen Namen und eine gültige Zone festlegen.",
  "This saved zone changed outside the card. Reopen it or use the HA script editor.": "Diese gespeicherte Zone wurde außerhalb der Karte geändert. Erneut öffnen oder den HA-Skripteditor verwenden.",
  "Some saved zones could not be read. Check the scripts and permissions in Home Assistant.": "Einige gespeicherte Zonen konnten nicht gelesen werden. Skripte und Berechtigungen in Home Assistant prüfen.",
  "Saved zone deleted.": "Gespeicherte Zone gelöscht.",
  "Zone saved.": "Zone gespeichert.",
  "Deleting saved zone …": "Gespeicherte Zone wird gelöscht …",
  "Saving zone …": "Zone wird gespeichert …",
  "The change has not been confirmed by Home Assistant. Check the script before trying again.": "Die Änderung wurde von Home Assistant nicht bestätigt. Vor einem erneuten Versuch das Skript prüfen.",
  "Saved zone request failed. Check the script before trying again. {error}": "Anfrage für gespeicherte Zone fehlgeschlagen. Vor einem erneuten Versuch das Skript prüfen. {error}",
  "Try again": "Erneut versuchen",
  "The saved zone’s cleaning settings are unavailable. Edit the saved zone or restore the missing options.": "Die Reinigungseinstellungen der gespeicherten Zone sind nicht verfügbar. Die gespeicherte Zone bearbeiten oder die fehlenden Optionen wiederherstellen.",
  "Name in Home Assistant": "Name in Home Assistant",
  "Use automatic name": "Automatischen Namen verwenden",
  "Use zone dimensions": "Zonenmaße verwenden",
  "The schedule name or zone label is invalid.": "Der Zeitplanname oder die Zonenbezeichnung ist ungültig.",
  "Save in": "Speichern in",
  "Dyson": "Dyson",
  "Home Assistant": "Home Assistant",
  "When this HA schedule runs, its saved settings update the robot’s general room preferences.": "Bei der Ausführung dieses HA-Zeitplans werden die gespeicherten Einstellungen in die allgemeinen Raumpräferenzen des Roboters übernommen.",
  "Choose a name, weekdays, time and valid rooms with cleaning settings.": "Einen Namen, Wochentage, eine Uhrzeit und gültige Räume mit Reinigungseinstellungen festlegen.",
  "Administrator access is required to manage HA schedules.": "Zum Verwalten von HA-Zeitplänen sind Administratorrechte erforderlich.",
  "The schedule context changed. Reopen the editor.": "Der Zeitplankontext wurde geändert. Den Editor erneut öffnen.",
  "Some HA schedules could not be read. Check the automations and permissions in Home Assistant.": "Einige HA-Zeitpläne konnten nicht gelesen werden. Automationen und Berechtigungen in Home Assistant prüfen.",
  "Map calibration is unavailable. Run a new clean on the current map, then try again.": "Die Kartenkalibrierung ist noch nicht verfügbar. Starte eine neue Reinigung auf der aktuellen Karte und versuche es danach erneut."
};

// Dutch UI text. Protocol values and entity names remain unchanged.
const nl = {
  "Zones": "Zones",
  "Add zone": "Zone toevoegen",
  "Delete selected zone": "Geselecteerde zone verwijderen",
  "Selected zone": "Geselecteerde zone",
  "Saved zones and schedules support one rectangle.": "Opgeslagen zones en schema’s ondersteunen één rechthoek.",
  "Multiple zones are unavailable. Remove extra zones or check the integration.": "Meerdere zones zijn niet beschikbaar. Verwijder extra zones of controleer de integratie.",
  "An administrator must save older templates once in this card to enable their play buttons for non-admin accounts.": "Een beheerder moet oudere sjablonen eenmaal in deze kaart opslaan om starten via de afspeelknop voor niet-beheerders mogelijk te maken.",
  "Use the play button to start a saved zone.": "Gebruik de afspeelknop om een opgeslagen zone te starten.",
  "Some saved-zone details are unavailable. An administrator must open this card once to publish existing saved zones.": "Sommige gegevens van opgeslagen zones zijn niet beschikbaar. Een beheerder moet deze kaart eenmaal openen om bestaande zones te publiceren.",
  "Could not synchronize shared saved-zone details. Scripts remain saved; synchronization will be retried.": "Gedeelde gegevens van opgeslagen zones konden niet worden gesynchroniseerd. Scripts blijven opgeslagen; de synchronisatie wordt opnieuw geprobeerd.",
  "Creating, editing and deleting HA schedules require administrator access.": "Voor het maken, bewerken en verwijderen van HA-schema's zijn beheerdersrechten vereist.",
  "Some HA schedule details are unavailable. An administrator must open this card once to publish existing schedules.": "Sommige HA-schemagegevens zijn niet beschikbaar. Een beheerder moet deze kaart eenmaal openen om bestaande schema's te publiceren.",
  "Could not synchronize shared HA schedule details. Automations remain saved; synchronization will be retried.": "Gedeelde HA-schemagegevens konden niet worden gesynchroniseerd. Automatiseringen blijven opgeslagen; de synchronisatie wordt opnieuw geprobeerd.",
  "Could not switch the HA schedule. Check your control permissions and connection. {error}": "Het HA-schema kon niet worden geschakeld. Controleer uw bedieningsrechten en verbinding. {error}",
  "Open fullscreen cleaning view": "Reinigingsweergave op volledig scherm openen",
  "Open fullscreen zone planner": "Zoneplanner op volledig scherm openen",
  "Exit fullscreen": "Volledig scherm verlaten",
  "Some HA schedules need attention in Home Assistant.": "Sommige HA-schema's moeten in Home Assistant worden gecontroleerd.",
  "This configuration is not supported by the card. Edit it in Home Assistant.": "Deze configuratie wordt niet door de kaart ondersteund. Bewerk deze in Home Assistant.",
  "Could not read this automation. Check its availability and permissions.": "Deze automatisering kon niet worden gelezen. Controleer de beschikbaarheid en machtigingen.",
  "Open {name} in Home Assistant": "{name} openen in Home Assistant",
  "Schedules, at least {count} active": "Schema's, minstens {count} actief",
  "At least {count} active schedules. The schedule list is incomplete.": "Minstens {count} actieve schema's. De schemalijst is onvolledig.",
  "Estimated cleaning time remaining": "Geschatte resterende schoonmaaktijd",
  "Approx. {time} remaining": "Nog ca. {time}",
  "Cleaning is taking longer than estimated": "Schoonmaak duurt langer dan geschat",

  "{selected}/{total} rooms": "{selected}/{total} kamers",
  "Estimated duration": "Geschatte duur",
  "approx. {minutes} min": "ca. {minutes} min",

  "Cleaning mode colours": "Kleuren per reinigingsmodus",
  "Cleaning mode colours (unavailable)": "Kleuren per reinigingsmodus (niet beschikbaar)",
  "Cleaning mode colours are unavailable. Standard room colours are shown.": "Kleuren per reinigingsmodus zijn niet beschikbaar. De standaard kamerkleuren worden getoond.",
  "Room colours": "Kamerkleuren",
  "Standard": "Standaard",
  "Custom room colours": "Eigen kamerkleuren",
  "Colour for {name}": "Kleur voor {name}",
  "Reset colour for {name}": "Kleur voor {name} herstellen",
  "Custom colours are saved per room and map.": "Eigen kleuren worden per kamer en kaart opgeslagen.",
  "room_color_mode must be default, custom or cleaning_mode.": "room_color_mode moet default, custom of cleaning_mode zijn.",
  "room_colors must map room colour keys to six-digit hex colours.": "room_colors moet kamersleutels aan hexkleuren met zes cijfers koppelen.",
  "Keep saved setting": "Opgeslagen instelling behouden",
  "Settings saved. Room selection remains local.": "Instellingen opgeslagen. De kamerselectie blijft lokaal.",
  "Schedule creation is unavailable with multiple maps. Use MyDyson.": "Bij meerdere kaarten kunnen geen schema’s worden gemaakt. Gebruik MyDyson.",
  "Reported map": "Gemelde kaart",
  "Maps are display-only. Change the active map in MyDyson.": "Kaarten worden alleen weergegeven. Wissel de actieve kaart in MyDyson.",
  "Uses saved room settings": "Gebruikt opgeslagen kamerinstellingen",
  "Rotation per map": "Rotatie per kaart",
  "Per-map values override Map rotation. The preview shows the active map.": "Waarden per kaart vervangen de algemene kaartrotatie. Het voorbeeld toont de actieve kaart.",
  "Map rotation: {name}": "Kaartrotatie: {name}",
  "Default ({rotation}°)": "Standaard ({rotation}°)",
  "map_rotations must map saved map IDs to 0, 90, 180 or 270.": "map_rotations moet opgeslagen kaart-ID's koppelen aan 0, 90, 180 of 270.",
  "Map selector style": "Weergave van kaartkeuze",
  "Header button": "Knop in de kop",
  "Map chips": "Kaartknoppen",
  "Maps in this card": "Kaarten in deze weergave",
  "Choose which saved maps to show. Hidden maps remain available in MyDyson.": "Kies welke opgeslagen kaarten je wilt tonen. Verborgen kaarten blijven beschikbaar in MyDyson.",
  "Refresh maps": "Kaarten vernieuwen",
  "Use the arrows to change the display order.": "Gebruik de pijlen om de weergavevolgorde te wijzigen.",
  "New maps appear automatically. Visibility and order are stored by map ID.": "Nieuwe kaarten verschijnen automatisch. Zichtbaarheid en volgorde worden per kaart-ID opgeslagen.",
  "Hidden in this card": "Verborgen in deze weergave",
  "Active map: {name} (hidden in this card).": "Actieve kaart: {name} (verborgen in deze weergave).",
  "Switching map: {name}": "Kaart wisselen: {name}",
  "map_selector_style must be menu or chips.": "map_selector_style moet menu of chips zijn.",
  "excluded_maps must be a list of saved map IDs (strings).": "excluded_maps moet een lijst met opgeslagen kaart-ID's als tekst zijn.",
  "map_order must be a list of saved map IDs (strings).": "map_order moet een lijst met opgeslagen kaart-ID's als tekst zijn.",
  "Updating setting …": "Instelling wijzigen …",
  "The setting change has not been confirmed by Home Assistant. Check the robot before trying again.": "Home Assistant heeft de gewijzigde instelling nog niet bevestigd. Controleer de robot voordat je het opnieuw probeert.",
  "Suction power · all selected rooms": "Zuigkracht · alle geselecteerde kamers",
  "Robot setting; it may remain active after this clean.": "Robotinstelling; deze kan na deze reiniging actief blijven.",
  "The selected suction power is no longer available. Review or discard the draft.": "De gekozen zuigkracht is niet meer beschikbaar. Controleer of verwerp het concept.",
  "The suction power command was sent, but area cleaning was not confirmed. Check the robot before retrying. {error}": "De opdracht voor de zuigkracht is verzonden, maar de ruimtereiniging is niet bevestigd. Controleer de robot voordat je het opnieuw probeert. {error}",
  "Select mapped Home Assistant areas. The robot controls room order.": "Selecteer gekoppelde Home Assistant-ruimtes. De robot bepaalt de kamervolgorde.",
  "Home Assistant · Area cleaning": "Home Assistant · Ruimtereiniging",
  "Select mapped Home Assistant areas. The robot controls cleaning settings and room order.": "Selecteer gekoppelde Home Assistant-ruimtes. De robot bepaalt de reinigingsinstellingen en kamervolgorde.",
  "Sending area cleaning request …": "Ruimtereiniging aanvragen …",
  "The robot was not found in the entity registry.": "De robot is niet gevonden in het entiteitenregister.",
  "This robot does not report Home Assistant area cleaning support.": "Deze robot meldt geen ondersteuning voor ruimtereiniging via Home Assistant.",
  "Map the robot segments to Home Assistant areas in the vacuum entity settings.": "Koppel de robotsegmenten aan Home Assistant-ruimtes in de instellingen van de stofzuigerentiteit.",
  "Home Assistant areas are unavailable. Reload the dashboard.": "De Home Assistant-ruimtes zijn niet beschikbaar. Herlaad het dashboard.",
  "Home Assistant area cleaning is unavailable. Check your Home Assistant version and integration.": "Home Assistant-ruimtereiniging is niet beschikbaar. Controleer je Home Assistant-versie en integratie.",
  "Start is only available when the robot is docked or idle.": "Starten is alleen mogelijk als de robot in het dock staat of inactief is.",
  "The room selection changed. Refresh rooms and select the areas again.": "De kamerkoppeling is gewijzigd. Vernieuw de kamers en selecteer de ruimtes opnieuw.",
  "An action for this robot is already running in this browser.": "Er loopt al een actie voor deze robot in deze browser.",
  "Next cleaning in {duration}": "Volgende reiniging over {duration}",
  "Next known cleaning in {duration}": "Volgende bekende reiniging over {duration}",
  "No active schedules": "Geen actieve schema's",
  "No schedules for this map.": "Geen schema's voor deze kaart.",
  "Next cleaning unknown": "Volgende reiniging onbekend",
  "Next cleaning unavailable": "Volgende reiniging niet beschikbaar",
  "The Home Assistant time zone is unavailable.": "De tijdzone van Home Assistant is niet beschikbaar.",
  "Calculated from reported weekly schedules; actual execution may differ.": "Berekend uit de gemelde weekschema's; de werkelijke uitvoering kan afwijken.",
  "Schedules, active: {count}": "Schema's, actief: {count}",
  "Active schedules: {count}": "Actieve schema's: {count}",
  "Schedule created.": "Schema aangemaakt.",
  "Schedule saved.": "Schema opgeslagen.",
  "Schedule deleted.": "Schema verwijderd.",
  "Saving schedule …": "Schema opslaan …",
  "Updating schedule …": "Schema bijwerken …",
  "The change has not been confirmed by Home Assistant. Check the schedule in MyDyson before trying again.": "Home Assistant heeft de wijziging nog niet bevestigd. Controleer het schema in MyDyson voordat je het opnieuw probeert.",
  "Discard": "Verwerpen",
  "Schedule actions {time} ({days})": "Acties voor schema {time} ({days})",
  "Stored settings not reported": "Opgeslagen instellingen niet gemeld",
  "Move room up": "Kamer omhoog",
  "Move room down": "Kamer omlaag",
  "Remove room": "Kamer verwijderen",
  "Keep stored setting": "Opgeslagen instelling behouden",
  "Rooms and cleaning settings": "Kamers en reinigingsinstellingen",
  "Some stored settings are not reported. Unchanged settings will be preserved.": "Sommige opgeslagen instellingen worden niet gemeld. Ongewijzigde instellingen blijven behouden.",
  "Room editing requires the schedule map to be active. You can still change weekdays and time.": "Om kamers te bewerken moet de kaart van het schema actief zijn. Weekdagen en tijd kun je nog wijzigen.",
  "Add room": "Kamer toevoegen",
  "Choose room": "Kamer kiezen",

  "Selected rooms: {rooms}": "Geselecteerde kamers: {rooms}",
  "Delete schedule": "Schema verwijderen",
  "Delete schedule {time} ({days})": "Schema {time} ({days}) verwijderen",
  "Delete schedule {time} ({days})?": "Schema {time} ({days}) verwijderen?",
  "This removes the schedule from the robot and MyDyson.": "Het schema wordt van de robot en uit MyDyson verwijderd.",
  "Deleting schedule …": "Schema verwijderen …",
  "The integration reuses the robot's stored room selection. This card cannot change it. Check the selected rooms in MyDyson after creating the schedule.": "De integratie neemt de in de robot opgeslagen kamerselectie over. Deze kaart kan die niet wijzigen. Controleer na het maken de geselecteerde kamers in MyDyson.",
  "Selected rooms are not reported by this integration. Check them in MyDyson.": "De integratie meldt de geselecteerde kamers niet. Controleer ze in MyDyson.",
  "The selected room list is incomplete. Check it in MyDyson.": "De lijst met geselecteerde kamers is onvolledig. Controleer deze in MyDyson.",
  "No rooms selected.": "Geen kamers geselecteerd.",
  "Choose time": "Tijd kiezen",
  "Apply time": "Tijd toepassen",
  "Hour": "Uur",
  "Minute": "Minuut",
  "Schedules": "Schema's",
  "Create schedule": "Schema maken",
  "Edit schedule": "Schema bewerken",
  "Save schedule": "Schema opslaan",
  "Weekdays": "Weekdagen",
  "Cancel": "Annuleren",
  "Sending schedule …": "Schema verzenden …",
  "Times use the Home Assistant time zone: {zone}.": "Tijden gebruiken de tijdzone van Home Assistant: {zone}.",
  "Schedules are unavailable. Check the robot connection and integration.": "Schema's zijn niet beschikbaar. Controleer de robotverbinding en integratie.",
  "This schedule is no longer available. Refresh the schedule list.": "Dit schema is niet meer beschikbaar. Vernieuw de schemalijst.",
  "Choose at least one weekday and a valid time.": "Kies minstens één weekdag en een geldige tijd.",
  "Invalid schedule state.": "Ongeldige schemastatus.",
  "The room plan changed. Close the dialog and review your room settings.": "De kamerplanning is gewijzigd. Sluit het venster en controleer je kamerinstellingen.",
  "The schedule's room selection changed outside the card. Reopen the schedule before saving.": "De kamerselectie van dit schema is buiten de kaart gewijzigd. Open het schema opnieuw voordat je opslaat.",
  "Schedule request sent. The list updates when Home Assistant reports the change.": "Schemaopdracht verzonden. De lijst wordt bijgewerkt zodra Home Assistant de wijziging meldt.",
  "Schedule request failed. Check the schedule in MyDyson before trying again. {error}": "Schemaopdracht mislukt. Controleer het schema in MyDyson voordat je het opnieuw probeert. {error}",
  "Enable schedule {time} ({days})": "Schema {time} ({days}) inschakelen",
  "Edit schedule {time} ({days})": "Schema {time} ({days}) bewerken",
  "The schedule list may be incomplete. Turn each schedule off and on in MyDyson while the integration is connected.": "De schemalijst is mogelijk onvolledig. Schakel elk schema in MyDyson uit en weer in terwijl de integratie verbonden is.",
  "No known schedules. Create one from the room planner, or turn existing schedules off and on in MyDyson.": "Geen bekende schema's. Maak er een via de kamerplanner of schakel bestaande schema's in MyDyson uit en weer in.",
  "Map entity must use the {domain} domain for this integration.": "De kaartentiteit moet voor deze integratie het domein {domain} gebruiken.",
  "Map image": "Kaartafbeelding",
  "hass-dyson (experimental)": "hass-dyson (experimenteel)",
  "Invalid integration selection.": "Ongeldige integratiekeuze.",
  "The room map is unavailable or ambiguous. Refresh rooms and check the integration.": "De kamerkaart is niet beschikbaar of niet eenduidig. Vernieuw de kamers en controleer de integratie.",
  "Settings were saved, but cleaning did not start. Review the robot status before retrying. {error}": "Instellingen opgeslagen, maar de reiniging is niet gestart. Controleer de robotstatus voordat u het opnieuw probeert. {error}",
  "Rooms are sent in the selected order. Changed settings are saved before cleaning starts.": "Kamers worden in de gekozen volgorde doorgegeven. Gewijzigde instellingen worden vóór het reinigen opgeslagen.",
  "Integration": "Integratie",
  "Invalid header icon style.": "Ongeldige stijl voor het koptekstpictogram.",
  "Header icon style": "Koptekstpictogram",
  "Invalid zone dimension unit.": "Ongeldige eenheid voor zoneafmetingen.",
  "Off": "Uit",
  "Inches": "Inches",
  "Centimeters": "Centimeters",
  "Dimension display": "Afmetingen weergeven",
  "Voice prompts": "Spraakmeldingen",
  "Volume": "Volume",
  "Child lock": "Kinderslot",
  "Do not disturb": "Niet storen",
  "Start time": "Starttijd",
  "End time": "Eindtijd",
  "This robot setting is unavailable.": "Deze robotinstelling is niet beschikbaar.",
  "Invalid robot setting.": "Ongeldige robotinstelling.",
  "Mop pad": "Dweilpad",
  "Cleaning selection": "Reinigingsselectie",
  "Rooms": "Kamers",
  "Close": "Sluiten",
  "One pass": "Eén keer",
  "Drag the zone or resize its lower-right corner.": "Versleep de zone of pas het formaat aan via de rechteronderhoek.",
  "Settings are sent only when you start the zone clean.": "Instellingen worden pas verzonden wanneer je de zonereiniging start.",
  "YAML for automation": "YAML voor automatisering",
  "Select a valid zone on a calibrated map to export YAML.": "Selecteer een geldige zone op een gekalibreerde kaart om YAML te exporteren.",
  "Add this action to an automation or script.": "Voeg deze actie toe aan een automatisering of script.",
  "Back to settings": "Terug naar instellingen",
  "Copy YAML": "YAML kopiëren",
  "Copied ✓": "Gekopieerd ✓",
  "Copying failed. Select the YAML and copy it manually.": "Kopiëren mislukt. Selecteer de YAML en kopieer deze handmatig.",
  "Two passes are not yet available.": "Twee keer reinigen is nog niet beschikbaar.",
  "Not yet available": "Nog niet beschikbaar",
  "Other cleaning modes are not yet available.": "Andere reinigingsmodi zijn nog niet beschikbaar.",
  "Plan a clean": "Reiniging plannen",
  "Cleaning session": "Reinigingssessie",
  "Cleaning session preview": "Voorbeeld van reinigingssessie",
  "Info": "Info",
  "Settings": "Instellingen",
  "Station": "Station",
  "Robot": "Robot",
  "Station settings": "Stationinstellingen",
  "Consumables": "Verbruiksartikelen",
  "Supplies": "Verbruik",
  "Robot information": "Robotinformatie",
  "Close information": "Informatie sluiten",
  "Consumables: replacement needed soon": "Verbruiksartikelen: binnenkort vervangen",
  "Cleaning mode": "Reinigingsmodus",
  "Vacuum Power": "Zuigkracht",
  "Water level": "Waterniveau",
  "Clean repetitions": "Aantal reinigingen",
  "Vacuum": "Stofzuigen",
  "Mop": "Dweilen",
  "Vacuum and Mop": "Stofzuigen en dweilen",
  "Vacuum then Mop": "Stofzuigen, dan dweilen",
  "Auto": "Auto",
  "Boost": "Boost",
  "Quiet": "Stil",
  "Quick": "Snel",
  "Very Low": "Zeer laag",
  "Low": "Laag",
  "Medium": "Gemiddeld",
  "High": "Hoog",
  "One Pass": "Eén keer",
  "Two Passes": "Twee keer",
  "Hot water mopping": "Dweilen met warm water",
  "Hot water self-cleaning": "Zelfreiniging met warm water",
  "Extended roller preparation": "Uitgebreide rolvoorbereiding",
  "Cleaning solution": "Reinigingsmiddel",
  "Self-cleaning frequency": "Frequentie zelfreiniging",
  "Roller drying duration": "Droogtijd van de rol",
  "After each room": "Na elke kamer",
  "Every 15 minutes": "Elke 15 minuten",
  "Every 30 minutes": "Elke 30 minuten",
  "Only as needed": "Alleen indien nodig",
  "2 hours": "2 uur",
  "3 hours": "3 uur",
  "4 hours": "4 uur",
  "5 hours": "5 uur",
  "Empty dust bin": "Stofreservoir legen",
  "Wash mop roller": "Dweilrol wassen",
  "Dry mop roller": "Dweilrol drogen",
  "Press": "Drukken",
  "on": "aan",
  "off": "uit",
  "Brush bar": "Borstelrol",
  "Mop roller": "Dweilrol",
  "Side brushes": "Zijborstels",
  "Robot filter": "Robotfilter",
  "Dock filter": "Stationfilter",
  "Ready to use": "Klaar voor gebruik",
  "Refill required": "Bijvullen nodig",
  "Enabled": "Ingeschakeld",
  "Disabled": "Uitgeschakeld",
  "Status unavailable": "Status niet beschikbaar",
  "Show robot error": "Robotfout weergeven",
  "Dismiss error message": "Foutmelding verbergen",
  "Docked": "In het station",
  "Idle": "Inactief",
  "Unavailable": "Niet beschikbaar",
  "Not available": "Niet beschikbaar",
  "{percent}% remaining": "{percent}% resterend",
  "{name} remaining life": "Resterende levensduur van {name}",
  "Save settings": "Instellingen opslaan",
  "Start clean": "Reiniging starten",
  "Saving …": "Opslaan …",
  "Discard draft": "Concept verwerpen",
  "Local draft": "Lokaal concept",
  "From Home Assistant": "Uit Home Assistant",
  "{selected} of {total} rooms selected": "{selected} van {total} kamers geselecteerd",
  "Select {name}": "{name} selecteren",
  "Settings for {name}": "Instellingen voor {name}",
  "Room settings unavailable": "Kamerinstellingen niet beschikbaar",
  "Room ID unavailable": "Kamer-ID niet beschikbaar",
  "Room ID unavailable. Check the updated integration and refresh rooms.": "Kamer-ID niet beschikbaar. Controleer de bijgewerkte integratie en vernieuw de kamers.",
  "No enabled rooms found. Check the card configuration and room discovery.": "Geen ingeschakelde kamers gevonden. Controleer de kaartconfiguratie en kamerdetectie.",
  "The updated Dyson integration actions are not available. Reload the integration and refresh this dashboard.": "De bijgewerkte Dyson-integratieacties zijn niet beschikbaar. Herlaad de integratie en vernieuw dit dashboard.",
  "Settings changed outside this card. Your edited values remain in the local draft.": "Instellingen zijn buiten deze kaart gewijzigd. Je wijzigingen blijven in het lokale concept staan.",
  "Pause": "Pauzeren",
  "Resume": "Hervatten",
  "Home": "Naar station",
  "Cleaning map": "Reinigingskaart",
  "Refreshes about every 5 seconds": "Wordt ongeveer elke 5 seconden vernieuwd",
  "Drying time remaining": "Resterende droogtijd",
  "Cancel drying": "Drogen stoppen",
  "Skip current room": "Huidige kamer overslaan",
  "Remaining time: unavailable": "Resterende tijd: niet beschikbaar",
  "Remaining time: {time} (hh:mm)": "Resterende tijd: {time} (uu:mm)",
  "Drying cancellation requires a connected robot and the integration cancel_drying action.": "Om het drogen te stoppen zijn een verbonden robot en de integratieactie cancel_drying nodig.",
  "This action is not available in the current robot state.": "Deze actie is niet beschikbaar in de huidige robotstatus.",
  "Robot unavailable": "Robot niet beschikbaar",
  "Robot needs attention": "Robot heeft aandacht nodig",
  "Paused": "Gepauzeerd",
  "Cleaning mop roller": "Dweilrol wordt gereinigd",
  "Drying mop roller": "Dweilrol wordt gedroogd",
  "Emptying dust bin": "Stofreservoir wordt geleegd",
  "Vacuuming": "Bezig met stofzuigen",
  "Mopping": "Bezig met dweilen",
  "Vacuuming and mopping": "Bezig met stofzuigen en dweilen",
  "Cleaning": "Bezig met reinigen",
  "Returning / mapping": "Terugkeren / in kaart brengen",
  "Robot disconnected": "Verbinding met robot verbroken",
  "Mapping / navigation in progress": "Bezig met in kaart brengen / navigeren",
  "Returning to dock / finishing cleanup": "Terug naar station / reiniging afronden",
  "A cleaning job is still active": "Er is nog een reinigingsopdracht actief",
  "Waiting for the robot to be ready": "Wachten tot de robot klaar is",
  "The integration is not ready to start a new clean": "De integratie is niet klaar om een nieuwe reiniging te starten",
  "Wait for the map switch to finish before starting a clean.": "Wacht tot de kaartwisseling is voltooid voordat je een reiniging start.",
  "Wait for the dock cycle to finish before starting a clean": "Wacht tot de stationscyclus is voltooid voordat je een reiniging start",
  "Waiting for a connection to the robot.": "Wachten op verbinding met de robot.",
  "Cleaning session active": "Reinigingssessie actief",
  "Cleaning session paused": "Reinigingssessie gepauzeerd",
  "Robot returning": "Robot keert terug",
  "The integration is reporting a return or mapping operation.": "De integratie meldt een terugkeer of het in kaart brengen van de ruimte.",
  "Check the robot or the Dyson app for details.": "Controleer de robot of de Dyson-app voor meer informatie.",
  "Starting clean": "Reiniging wordt gestart",
  "Waiting for the robot to report its status.": "Wachten tot de robot zijn status meldt.",
  "Waiting for robot status": "Wachten op robotstatus",
  "The robot is not reporting a ready state.": "De robot meldt niet dat hij gereed is.",
  "Battery and charging": "Accu en opladen",
  "Battery level unavailable": "Accuniveau niet beschikbaar",
  "Battery: {percent}%": "Accu: {percent}%",
  "Charging": "Bezig met opladen",
  "Not charging": "Laadt niet op",
  "Charging status unavailable": "Laadstatus niet beschikbaar",
  "{battery}. {charging}.": "{battery}. {charging}.",
  "Live cleaning map": "Live reinigingskaart",
  "Loading cleaning map …": "Reinigingskaart laden …",
  "Waiting for an active robot status.": "Wachten op een actieve robotstatus.",
  "Camera unavailable.": "Camera niet beschikbaar.",
  "No map camera found. Select one in the card editor.": "Geen kaartcamera gevonden. Selecteer er een in de kaarteditor.",
  "The camera image is not available yet.": "Het camerabeeld is nog niet beschikbaar.",
  "Map update unavailable.": "Kaartupdate niet beschikbaar.",
  "{message} Showing the last received image.": "{message} Het laatst ontvangen beeld wordt weergegeven.",
  "Language": "Taal",
  "Automatic": "Automatisch",
  "Dyson device": "Dyson-apparaat",
  "Select a device": "Selecteer een apparaat",
  "Title": "Titel",
  "Theme": "Thema",
  "Classic": "Klassiek",
  "Modern": "Modern",
  "Unsupported settings": "Niet-ondersteunde instellingen",
  "Show disabled": "Uitgeschakeld tonen",
  "Hide": "Verbergen",
  "Always show all settings": "Altijd alle instellingen tonen",
  "Per-room settings are detected automatically. Saving and starting use the Dyson integration batch actions.": "Kamerinstellingen worden automatisch gedetecteerd. Opslaan en starten gebruiken de batchacties van de Dyson-integratie.",
  "Status bar": "Statusbalk",
  "Show status bar": "Statusbalk tonen",
  "Visible status indicators": "Zichtbare statusindicatoren",
  "Show battery percentage": "Accupercentage tonen",
  "Show camera during a cleaning session": "Camera tonen tijdens een reinigingssessie",
  "Turning this off removes the map and stops image requests from this card.": "Als je dit uitschakelt, verdwijnt de kaart en vraagt deze kaart geen beelden meer op.",
  "Map camera": "Kaartcamera",
  "Auto-detect": "Automatisch detecteren",
  "Map rotation": "Kaartrotatie",
  "Rooms in this card": "Kamers op deze kaart",
  "Choose which rooms to show. Arrows change the display order, not the robot cleaning order.": "Kies welke kamers worden getoond. De pijlen veranderen de weergavevolgorde, niet de reinigingsvolgorde.",
  "Move {name} up": "{name} omhoog verplaatsen",
  "Move {name} down": "{name} omlaag verplaatsen",
  "Refresh rooms": "Kamers vernieuwen",
  "Rooms disabled in Home Assistant are not offered. New rooms appear automatically.": "Kamers die in Home Assistant zijn uitgeschakeld, worden niet aangeboden. Nieuwe kamers verschijnen automatisch.",
  "Could not read the entity registry. Check the connection and user permissions.": "Het entiteitenregister kon niet worden gelezen. Controleer de verbinding en gebruikersrechten.",
  "The Dyson device was not found in the entity registry.": "Het Dyson-apparaat is niet gevonden in het entiteitenregister.",
  "The Dyson room list is not currently available.": "De Dyson-kamerlijst is momenteel niet beschikbaar.",
  "Room switch mapping is ambiguous": "De koppeling met de kamerschakelaar is niet eenduidig",
  "Multiple rooms map to the same switch.": "Meerdere kamers zijn aan dezelfde schakelaar gekoppeld.",
  "Select a vacuum entity.": "Selecteer een stofzuigerentiteit.",
  "theme must be classic or modern.": "theme moet classic of modern zijn.",
  "unsupported_settings must be disabled or hidden.": "unsupported_settings moet disabled of hidden zijn.",
  "{key} must be a list of entity IDs.": "{key} moet een lijst met entiteits-ID's zijn.",
  "room_entities must map room names to switch entities.": "room_entities moet kamernamen aan schakelaarentiteiten koppelen.",
  "show_battery_percentage must be true or false.": "show_battery_percentage moet true of false zijn.",
  "show_status_bar must be true or false.": "show_status_bar moet true of false zijn.",
  "hidden_status_items must be a list of indicator keys.": "hidden_status_items moet een lijst met indicatorsleutels zijn.",
  "show_camera must be true or false.": "show_camera moet true of false zijn.",
  "always_show_all_settings must be true or false.": "always_show_all_settings moet true of false zijn.",
  "camera_rotation must be 0, 90, 180 or 270.": "camera_rotation moet 0, 90, 180 of 270 zijn.",
  "Select a camera entity.": "Selecteer een camera-entiteit.",
  "Home Assistant is not connected.": "Home Assistant is niet verbonden.",
  "Update the Dyson integration: {action} is unavailable.": "Werk de Dyson-integratie bij: {action} is niet beschikbaar.",
  "The robot is unavailable.": "De robot is niet beschikbaar.",
  "Start is only available when the Dyson is ready (docked or idle).": "Starten kan alleen als de Dyson gereed is (in het station of inactief).",
  "A room in your draft is unavailable or ambiguous. Review or discard the draft.": "Een kamer in je concept is niet beschikbaar of niet eenduidig gekoppeld. Controleer of verwerp het concept.",
  "{setting} is no longer available for {room}.": "{setting} is niet meer beschikbaar voor {room}.",
  "A selected room has no stable room ID. Refresh rooms and check the integration.": "Een geselecteerde kamer heeft geen stabiele kamer-ID. Vernieuw de kamers en controleer de integratie.",
  "Select at least one room without duplicates.": "Selecteer minstens één kamer, zonder dubbele selecties.",
  "An action for this Dyson is already running in this browser.": "Er wordt in deze browser al een actie voor deze Dyson uitgevoerd.",
  "This action is not available for the current robot state.": "Deze actie is niet beschikbaar in de huidige robotstatus.",
  "This station action is unavailable.": "Deze stationsactie is niet beschikbaar.",
  "This station setting is unavailable.": "Deze stationsinstelling is niet beschikbaar.",
  "Invalid station switch value.": "Ongeldige waarde voor de stationsschakelaar.",
  "Invalid station option.": "Ongeldige stationsoptie.",
  "Sending room settings and start request …": "Kamerinstellingen en startverzoek verzenden …",
  "The start was sent, but the robot has not reported an active session. Check its status before trying again.": "Het startverzoek is verzonden, maar de robot heeft geen actieve sessie gemeld. Controleer zijn status voordat je het opnieuw probeert.",
  "{error} No automatic retry will be made.": "{error} Er wordt niet automatisch opnieuw geprobeerd.",
  "Saving room settings …": "Kamerinstellingen opslaan …",
  "Save was sent, but Home Assistant has not reflected all values yet. The draft was kept; check the robot before retrying.": "Het opslagverzoek is verzonden, maar Home Assistant toont nog niet alle waarden. Het concept is bewaard; controleer de robot voordat je het opnieuw probeert.",
  "Settings sent. Home Assistant values updated. Room selection remains local.": "Instellingen verzonden. Waarden in Home Assistant bijgewerkt. De kamerselectie blijft lokaal.",
  "Zone": "Zone",
  "Zone cleaning": "Zonereiniging",
  "Zone selection": "Zoneselectie",
  "Vacuum · Auto · One pass. Drag the zone or resize its lower-right corner.": "Stofzuigen · Auto · Eén keer. Versleep de zone of pas het formaat aan via de rechteronderhoek.",
  "Reload map": "Kaart herladen",
  "Back to rooms": "Terug naar kamers",
  "Move zone. Use the arrow keys.": "Zone verplaatsen. Gebruik de pijltjestoetsen.",
  "Resize zone. Use the arrow keys.": "Zoneformaat aanpassen. Gebruik de pijltjestoetsen.",
  "The active map changed. Reload the map and select a new zone.": "De actieve kaart is gewijzigd. Herlaad de kaart en selecteer een nieuwe zone.",
  "Loading calibrated map …": "Gekalibreerde kaart laden …",
  "Camera must belong to the selected robot.": "De camera moet bij de geselecteerde robot horen.",
  "Camera image unavailable.": "Camerabeeld niet beschikbaar.",
  "A calibrated PNG image is required.": "Een gekalibreerd PNG-beeld is vereist.",
  "Image and calibration do not match. Reload the map.": "Beeld en kalibratie komen niet overeen. Herlaad de kaart.",
  "Map loading timed out. Reload the map.": "Het laden van de kaart duurde te lang. Herlaad de kaart.",
  "A calibrated map is required. Reload the map.": "Een gekalibreerde kaart is vereist. Herlaad de kaart.",
  "Zone start unavailable: check robot readiness, map and integration action.": "Zonestart niet beschikbaar: controleer of de robot gereed is, de kaart en de integratieactie.",
  "Map frozen for selection. Room settings remain unchanged.": "Kaartbeeld vastgezet voor selectie. Kamerinstellingen blijven ongewijzigd.",
  "Sending zone start …": "Zonestart verzenden …",
  "Zone start failed. Check the robot before retrying.": "Zonestart mislukt. Controleer de robot voordat je het opnieuw probeert.",
  "Mop repetitions": "Aantal dweilbeurten",
  "language must be auto, en, de, nl, fr or cs.": "language moet auto, en, de, nl, fr of cs zijn.",
  "Switch map": "Kaart wisselen",
  "Switch map: {name}": "Kaart wisselen: {name}",
  "Saved maps": "Opgeslagen kaarten",
  "Map switching is unavailable. Refresh the map list and check the robot.": "Kaart wisselen is niet beschikbaar. Vernieuw de kaartenlijst en controleer de robot.",
  "The map switch has not been confirmed. Check the selected map before trying again.": "De kaartwissel is niet bevestigd. Controleer de geselecteerde kaart voordat je het opnieuw probeert.",
  "Create HA schedule": "HA-schema maken",
  "Schedule name": "Naam van het reinigingsschema",
  "Administrator access is required to manage HA zone schedules.": "Beheerdersrechten zijn vereist om HA-zoneschema's te beheren.",
  "Choose a name, weekdays, time and a valid zone.": "Kies een naam, weekdagen, tijd en een geldige zone.",
  "The zone schedule context changed. Reopen the editor.": "De context van het zoneschema is gewijzigd. Open de editor opnieuw.",
  "This HA automation changed outside the card. Reopen the schedule or use the HA automation editor.": "Deze HA-automatisering is buiten de kaart gewijzigd. Open het schema opnieuw of gebruik de HA-automatiseringseditor.",
  "Some HA zone schedules could not be read. Check the automations and permissions in Home Assistant.": "Sommige HA-zoneschema's konden niet worden gelezen. Controleer de automatiseringen en rechten in Home Assistant.",
  "The active map changed. The schedule editor was closed without saving.": "De actieve plattegrond is gewijzigd. De schema-editor is gesloten zonder op te slaan.",
  "This removes the schedule automation from Home Assistant.": "Dit verwijdert de schema-automatisering uit Home Assistant.",
  "This schedule runs only when its saved map is active and the robot is ready.": "Dit schema wordt alleen uitgevoerd als de opgeslagen plattegrond actief is en de robot gereed is.",
  "The saved zone is outside the current map image.": "De opgeslagen zone valt buiten de huidige plattegrondafbeelding.",
  "HA schedule request failed. Check the automation before trying again. {error}": "HA-schema-aanvraag mislukt. Controleer de automatisering voordat u het opnieuw probeert. {error}",
  "The change has not been confirmed by Home Assistant. Check the automation before trying again.": "De wijziging is niet bevestigd door Home Assistant. Controleer de automatisering voordat u het opnieuw probeert.",
  "Save zone": "Zone opslaan",
  "Saved zone": "Opgeslagen zone",
  "Saved zones": "Opgeslagen zones",
  "Save as": "Opslaan als",
  "Schedule": "Schema",
  "Zone name": "Zonenaam",
  "Load saved zones": "Opgeslagen zones laden",
  "Loading saved zones …": "Opgeslagen zones laden …",
  "No saved zones for this map.": "Geen opgeslagen zones voor deze plattegrond.",
  "Select a name to load its zone. Use the play button to start it directly.": "Selecteer een naam om de zone te laden. De afspeelknop start de zone direct.",
  "Start {name}": "{name} starten",
  "Load {name}": "{name} laden",
  "Edit saved zone": "Opgeslagen zone bewerken",
  "Delete saved zone": "Opgeslagen zone verwijderen",
  "Delete saved zone {name}?": "Opgeslagen zone {name} verwijderen?",
  "This also removes its script from Home Assistant.": "Hiermee wordt ook het bijbehorende script uit Home Assistant verwijderd.",
  "This zone can start only when its saved map is active and the robot is ready.": "Deze zone kan alleen starten als de opgeslagen plattegrond actief is en de robot gereed is.",
  "Administrator access is required to manage saved zones.": "Beheerdersrechten zijn vereist om opgeslagen zones te beheren.",
  "Choose a name and a valid zone.": "Kies een naam en een geldige zone.",
  "This saved zone changed outside the card. Reopen it or use the HA script editor.": "Deze opgeslagen zone is buiten de kaart gewijzigd. Open deze opnieuw of gebruik de HA-scripteditor.",
  "Some saved zones could not be read. Check the scripts and permissions in Home Assistant.": "Sommige opgeslagen zones konden niet worden gelezen. Controleer de scripts en rechten in Home Assistant.",
  "Saved zone deleted.": "Opgeslagen zone verwijderd.",
  "Zone saved.": "Zone opgeslagen.",
  "Deleting saved zone …": "Opgeslagen zone verwijderen …",
  "Saving zone …": "Zone opslaan …",
  "The change has not been confirmed by Home Assistant. Check the script before trying again.": "De wijziging is niet bevestigd door Home Assistant. Controleer het script voordat u het opnieuw probeert.",
  "Saved zone request failed. Check the script before trying again. {error}": "Aanvraag voor opgeslagen zone mislukt. Controleer het script voordat u het opnieuw probeert. {error}",
  "Try again": "Opnieuw proberen",
  "The saved zone’s cleaning settings are unavailable. Edit the saved zone or restore the missing options.": "De reinigingsinstellingen van de opgeslagen zone zijn niet beschikbaar. Bewerk de opgeslagen zone of herstel de ontbrekende opties.",
  "Name in Home Assistant": "Naam in Home Assistant",
  "Use automatic name": "Automatische naam gebruiken",
  "Use zone dimensions": "Zoneafmetingen gebruiken",
  "The schedule name or zone label is invalid.": "De schemanaam of zonenaam is ongeldig.",
  "Save in": "Opslaan in",
  "Dyson": "Dyson",
  "Home Assistant": "Home Assistant",
  "When this HA schedule runs, its saved settings update the robot’s general room preferences.": "Wanneer dit HA-schema wordt uitgevoerd, worden de opgeslagen instellingen toegepast op de algemene kamervoorkeuren van de robot.",
  "Choose a name, weekdays, time and valid rooms with cleaning settings.": "Kies een naam, weekdagen, een tijd en geldige kamers met reinigingsinstellingen.",
  "Administrator access is required to manage HA schedules.": "Beheerdersrechten zijn vereist om HA-schema's te beheren.",
  "The schedule context changed. Reopen the editor.": "De schemacontext is gewijzigd. Open de editor opnieuw.",
  "Some HA schedules could not be read. Check the automations and permissions in Home Assistant.": "Sommige HA-schema's konden niet worden gelezen. Controleer de automatiseringen en rechten in Home Assistant.",
  "Map calibration is unavailable. Run a new clean on the current map, then try again.": "Kaartkalibratie is niet beschikbaar. Start een nieuwe schoonmaak op de huidige kaart en probeer het daarna opnieuw."
};

// French UI translations. Dyson terminology is referenced in docs/translations.md.
const fr = {
  "Zones": "Zones",
  "Add zone": "Ajouter une zone",
  "Delete selected zone": "Supprimer la zone sélectionnée",
  "Selected zone": "Zone sélectionnée",
  "Saved zones and schedules support one rectangle.": "Les zones enregistrées et les programmations acceptent un seul rectangle.",
  "Multiple zones are unavailable. Remove extra zones or check the integration.": "Le nettoyage multizone est indisponible. Supprimez les zones supplémentaires ou vérifiez l’intégration.",
  "An administrator must save older templates once in this card to enable their play buttons for non-admin accounts.": "Un administrateur doit enregistrer les anciens modèles une fois dans cette carte pour permettre leur lancement aux comptes non administrateurs.",
  "Use the play button to start a saved zone.": "Utilisez le bouton de lecture pour démarrer une zone enregistrée.",
  "Some saved-zone details are unavailable. An administrator must open this card once to publish existing saved zones.": "Certains détails des zones enregistrées sont indisponibles. Un administrateur doit ouvrir cette carte une fois pour publier les zones existantes.",
  "Could not synchronize shared saved-zone details. Scripts remain saved; synchronization will be retried.": "Impossible de synchroniser les détails partagés des zones enregistrées. Les scripts restent enregistrés ; la synchronisation sera réessayée.",
  "Creating, editing and deleting HA schedules require administrator access.": "La création, la modification et la suppression des programmes HA nécessitent des droits administrateur.",
  "Some HA schedule details are unavailable. An administrator must open this card once to publish existing schedules.": "Certains détails des programmes HA sont indisponibles. Un administrateur doit ouvrir cette carte une fois pour publier les programmes existants.",
  "Could not synchronize shared HA schedule details. Automations remain saved; synchronization will be retried.": "Impossible de synchroniser les détails partagés des programmes HA. Les automatisations restent enregistrées ; la synchronisation sera réessayée.",
  "Could not switch the HA schedule. Check your control permissions and connection. {error}": "Impossible de changer l’état du programme HA. Vérifiez vos droits de contrôle et votre connexion. {error}",
  "Open fullscreen cleaning view": "Ouvrir la vue du nettoyage en plein écran",
  "Open fullscreen zone planner": "Ouvrir la planification de zone en plein écran",
  "Exit fullscreen": "Quitter le plein écran",
  "Some HA schedules need attention in Home Assistant.": "Certaines planifications HA doivent être vérifiées dans Home Assistant.",
  "This configuration is not supported by the card. Edit it in Home Assistant.": "Cette configuration n’est pas prise en charge par la carte. Modifiez-la dans Home Assistant.",
  "Could not read this automation. Check its availability and permissions.": "Impossible de lire cette automatisation. Vérifiez sa disponibilité et les autorisations.",
  "Open {name} in Home Assistant": "Ouvrir {name} dans Home Assistant",
  "Schedules, at least {count} active": "Planifications, au moins {count} actives",
  "At least {count} active schedules. The schedule list is incomplete.": "Au moins {count} planifications actives. La liste est incomplète.",
  "Estimated cleaning time remaining": "Temps de nettoyage restant estim\u00e9",
  "Approx. {time} remaining": "Environ {time} restantes",
  "Cleaning is taking longer than estimated": "Le nettoyage dure plus longtemps que pr\u00e9vu",

  "{selected}/{total} rooms": "{selected}/{total} pi\u00e8ces",
  "Estimated duration": "Dur\u00e9e estim\u00e9e",
  "approx. {minutes} min": "env. {minutes} min",

  "Cleaning mode colours": "Couleurs du mode de nettoyage",
  "Cleaning mode colours (unavailable)": "Couleurs du mode de nettoyage (indisponibles)",
  "Cleaning mode colours are unavailable. Standard room colours are shown.": "Les couleurs du mode de nettoyage sont indisponibles. Les couleurs standard des pièces sont affichées.",
  "Room colours": "Couleurs des pièces",
  "Standard": "Standard",
  "Custom room colours": "Couleurs personnalisées",
  "Colour for {name}": "Couleur de {name}",
  "Reset colour for {name}": "Réinitialiser la couleur de {name}",
  "Custom colours are saved per room and map.": "Les couleurs personnalisées sont enregistrées par pièce et par carte.",
  "room_color_mode must be default, custom or cleaning_mode.": "room_color_mode doit être default, custom ou cleaning_mode.",
  "room_colors must map room colour keys to six-digit hex colours.": "room_colors doit associer les clés de couleur des pièces à des couleurs hexadécimales à six chiffres.",
  "Keep saved setting": "Conserver le réglage enregistré",
  "Settings saved. Room selection remains local.": "Réglages enregistrés. La sélection des pièces reste locale.",
  "Schedule creation is unavailable with multiple maps. Use MyDyson.": "La création de programmes est indisponible avec plusieurs cartes. Utilisez MyDyson.",
  "Reported map": "Carte signalée",
  "Maps are display-only. Change the active map in MyDyson.": "Les cartes sont uniquement affichées. Changez la carte active dans MyDyson.",
  "Uses saved room settings": "Utilise les réglages enregistrés des pièces",
  "Rotation per map": "Rotation par carte",
  "Per-map values override Map rotation. The preview shows the active map.": "Les valeurs par carte remplacent la rotation générale. L’aperçu montre la carte active.",
  "Map rotation: {name}": "Rotation de la carte : {name}",
  "Default ({rotation}°)": "Par défaut ({rotation}°)",
  "map_rotations must map saved map IDs to 0, 90, 180 or 270.": "map_rotations doit associer les identifiants de cartes enregistrées à 0, 90, 180 ou 270.",
  "Map selector style": "Présentation du sélecteur de carte",
  "Header button": "Bouton dans l’en-tête",
  "Map chips": "Boutons de carte",
  "Maps in this card": "Cartes dans cette vue",
  "Choose which saved maps to show. Hidden maps remain available in MyDyson.": "Choisissez les cartes enregistrées à afficher. Les cartes masquées restent disponibles dans MyDyson.",
  "Refresh maps": "Actualiser les cartes",
  "Use the arrows to change the display order.": "Utilisez les flèches pour modifier l’ordre d’affichage.",
  "New maps appear automatically. Visibility and order are stored by map ID.": "Les nouvelles cartes apparaissent automatiquement. La visibilité et l’ordre sont enregistrés par identifiant de carte.",
  "Hidden in this card": "Masquée dans cette vue",
  "Active map: {name} (hidden in this card).": "Carte active : {name} (masquée dans cette vue).",
  "Switching map: {name}": "Changement de carte : {name}",
  "map_selector_style must be menu or chips.": "map_selector_style doit être menu ou chips.",
  "excluded_maps must be a list of saved map IDs (strings).": "excluded_maps doit être une liste d’identifiants de cartes enregistrées sous forme de chaînes.",
  "map_order must be a list of saved map IDs (strings).": "map_order doit être une liste d’identifiants de cartes enregistrées sous forme de chaînes.",
  "Updating setting …": "Modification du réglage …",
  "The setting change has not been confirmed by Home Assistant. Check the robot before trying again.": "Home Assistant n'a pas confirmé la modification du réglage. Vérifiez le robot avant de réessayer.",
  "Suction power · all selected rooms": "Aspiration · toutes les pièces sélectionnées",
  "Robot setting; it may remain active after this clean.": "Réglage du robot ; il peut rester actif après ce nettoyage.",
  "The selected suction power is no longer available. Review or discard the draft.": "La puissance d’aspiration choisie n’est plus disponible. Vérifiez ou abandonnez le brouillon.",
  "The suction power command was sent, but area cleaning was not confirmed. Check the robot before retrying. {error}": "La commande d’aspiration a été envoyée, mais le nettoyage des zones n’a pas été confirmé. Vérifiez le robot avant de réessayer. {error}",
  "Select mapped Home Assistant areas. The robot controls room order.": "Sélectionnez les zones Home Assistant associées. Le robot détermine l’ordre des pièces.",
  "Home Assistant · Area cleaning": "Home Assistant · Nettoyage par zone",
  "Select mapped Home Assistant areas. The robot controls cleaning settings and room order.": "Sélectionnez les zones Home Assistant associées. Le robot détermine les réglages de nettoyage et l’ordre des pièces.",
  "Sending area cleaning request …": "Demande de nettoyage des zones …",
  "The robot was not found in the entity registry.": "Le robot est introuvable dans le registre des entités.",
  "This robot does not report Home Assistant area cleaning support.": "Ce robot ne signale pas la prise en charge du nettoyage par zone de Home Assistant.",
  "Map the robot segments to Home Assistant areas in the vacuum entity settings.": "Associez les segments du robot aux zones Home Assistant dans les paramètres de l’entité aspirateur.",
  "Home Assistant areas are unavailable. Reload the dashboard.": "Les zones Home Assistant sont indisponibles. Rechargez le tableau de bord.",
  "Home Assistant area cleaning is unavailable. Check your Home Assistant version and integration.": "Le nettoyage par zone de Home Assistant est indisponible. Vérifiez votre version de Home Assistant et l’intégration.",
  "Start is only available when the robot is docked or idle.": "Le démarrage est possible uniquement lorsque le robot est à sa station ou inactif.",
  "The room selection changed. Refresh rooms and select the areas again.": "L’association des pièces a changé. Actualisez les pièces et sélectionnez à nouveau les zones.",
  "An action for this robot is already running in this browser.": "Une action pour ce robot est déjà en cours dans ce navigateur.",
  "Next cleaning in {duration}": "Prochain nettoyage dans {duration}",
  "Next known cleaning in {duration}": "Prochain nettoyage connu dans {duration}",
  "No active schedules": "Aucune programmation active",
  "No schedules for this map.": "Aucune programmation pour cette carte.",
  "Next cleaning unknown": "Prochain nettoyage inconnu",
  "Next cleaning unavailable": "Prochain nettoyage indisponible",
  "The Home Assistant time zone is unavailable.": "Le fuseau horaire de Home Assistant est indisponible.",
  "Calculated from reported weekly schedules; actual execution may differ.": "Calculé à partir des programmations hebdomadaires reçues ; l'exécution réelle peut différer.",
  "Schedules, active: {count}": "Plannings, actifs : {count}",
  "Active schedules: {count}": "Plannings actifs : {count}",
  "Schedule created.": "Programme créé.",
  "Schedule saved.": "Programme enregistré.",
  "Schedule deleted.": "Programme supprimé.",
  "Saving schedule …": "Enregistrement du programme …",
  "Updating schedule …": "Mise à jour du programme …",
  "The change has not been confirmed by Home Assistant. Check the schedule in MyDyson before trying again.": "Home Assistant n’a pas encore confirmé la modification. Vérifiez le programme dans MyDyson avant de réessayer.",
  "Discard": "Abandonner",
  "Schedule actions {time} ({days})": "Actions du programme {time} ({days})",
  "Stored settings not reported": "Réglages enregistrés non communiqués",
  "Move room up": "Monter la pièce",
  "Move room down": "Descendre la pièce",
  "Remove room": "Retirer la pièce",
  "Keep stored setting": "Conserver le réglage enregistré",
  "Rooms and cleaning settings": "Pièces et réglages de nettoyage",
  "Some stored settings are not reported. Unchanged settings will be preserved.": "Certains réglages enregistrés ne sont pas communiqués. Les réglages inchangés seront conservés.",
  "Room editing requires the schedule map to be active. You can still change weekdays and time.": "Le plan du programme doit être actif pour modifier les pièces. Les jours et l’heure restent modifiables.",
  "Add room": "Ajouter une pièce",
  "Choose room": "Choisir une pièce",

  "Selected rooms: {rooms}": "Pièces sélectionnées : {rooms}",
  "Delete schedule": "Supprimer le planning",
  "Delete schedule {time} ({days})": "Supprimer le planning {time} ({days})",
  "Delete schedule {time} ({days})?": "Supprimer le planning {time} ({days}) ?",
  "This removes the schedule from the robot and MyDyson.": "Le planning sera supprimé du robot et de MyDyson.",
  "Deleting schedule …": "Suppression du planning …",
  "The integration reuses the robot's stored room selection. This card cannot change it. Check the selected rooms in MyDyson after creating the schedule.": "L'intégration reprend la sélection de pièces enregistrée sur le robot. Cette carte ne peut pas la modifier. Vérifiez les pièces sélectionnées dans MyDyson après la création du planning.",
  "Selected rooms are not reported by this integration. Check them in MyDyson.": "L'intégration ne communique pas les pièces sélectionnées. Vérifiez-les dans MyDyson.",
  "The selected room list is incomplete. Check it in MyDyson.": "La liste des pièces sélectionnées est incomplète. Vérifiez-la dans MyDyson.",
  "No rooms selected.": "Aucune pièce sélectionnée.",
  "Choose time": "Choisir l'heure",
  "Apply time": "Appliquer l'heure",
  "Hour": "Heure",
  "Minute": "Minute",
  "Schedules": "Plannings",
  "Create schedule": "Créer un planning",
  "Edit schedule": "Modifier le planning",
  "Save schedule": "Enregistrer le planning",
  "Weekdays": "Jours de la semaine",
  "Cancel": "Annuler",
  "Sending schedule …": "Envoi du planning …",
  "Times use the Home Assistant time zone: {zone}.": "Les heures utilisent le fuseau horaire de Home Assistant : {zone}.",
  "Schedules are unavailable. Check the robot connection and integration.": "Les plannings sont indisponibles. Vérifiez la connexion du robot et l'intégration.",
  "This schedule is no longer available. Refresh the schedule list.": "Ce planning n'est plus disponible. Actualisez la liste des plannings.",
  "Choose at least one weekday and a valid time.": "Choisissez au moins un jour et une heure valide.",
  "Invalid schedule state.": "État du planning invalide.",
  "The room plan changed. Close the dialog and review your room settings.": "Le plan des pièces a changé. Fermez la fenêtre et vérifiez les réglages des pièces.",
  "The schedule's room selection changed outside the card. Reopen the schedule before saving.": "La sélection des pièces de ce programme a été modifiée en dehors de la carte. Rouvrez le programme avant d'enregistrer.",
  "Schedule request sent. The list updates when Home Assistant reports the change.": "Demande de planning envoyée. La liste sera actualisée lorsque Home Assistant signalera le changement.",
  "Schedule request failed. Check the schedule in MyDyson before trying again. {error}": "La demande de planning a échoué. Vérifiez le planning dans MyDyson avant de réessayer. {error}",
  "Enable schedule {time} ({days})": "Activer le planning {time} ({days})",
  "Edit schedule {time} ({days})": "Modifier le planning {time} ({days})",
  "The schedule list may be incomplete. Turn each schedule off and on in MyDyson while the integration is connected.": "La liste des plannings peut être incomplète. Désactivez puis réactivez chaque planning dans MyDyson pendant que l'intégration est connectée.",
  "No known schedules. Create one from the room planner, or turn existing schedules off and on in MyDyson.": "Aucun planning connu. Créez-en un depuis le planificateur des pièces, ou désactivez puis réactivez les plannings existants dans MyDyson.",
  "Map entity must use the {domain} domain for this integration.": "L’entité du plan doit utiliser le domaine {domain} pour cette intégration.",
  "Map image": "Image du plan",
  "hass-dyson (experimental)": "hass-dyson (expérimental)",
  "Invalid integration selection.": "Sélection d’intégration non valide.",
  "The room map is unavailable or ambiguous. Refresh rooms and check the integration.": "Le plan des pièces est indisponible ou ambigu. Actualisez les pièces et vérifiez l’intégration.",
  "Settings were saved, but cleaning did not start. Review the robot status before retrying. {error}": "Les réglages ont été enregistrés, mais le nettoyage n’a pas démarré. Vérifiez l’état du robot avant de réessayer. {error}",
  "Rooms are sent in the selected order. Changed settings are saved before cleaning starts.": "Les pièces sont transmises dans l’ordre sélectionné. Les réglages modifiés sont enregistrés avant le démarrage.",
  "Integration": "Intégration",
  "Invalid header icon style.": "Style d’icône d’en-tête non valide.",
  "Header icon style": "Style d’icône d’en-tête",
  "Invalid zone dimension unit.": "Unité des dimensions de zone non valide.",
  "Off": "Désactivé",
  "Inches": "Pouces",
  "Centimeters": "Centimètres",
  "Dimension display": "Affichage des dimensions",
  "Voice prompts": "Annonces vocales",
  "Volume": "Volume",
  "Child lock": "Sécurité enfant",
  "Do not disturb": "Ne pas déranger",
  "Start time": "Heure de début",
  "End time": "Heure de fin",
  "This robot setting is unavailable.": "Ce réglage du robot est indisponible.",
  "Invalid robot setting.": "Réglage du robot non valide.",
  "Mop pad": "Patin de lavage",
  "Cleaning selection": "Sélection du nettoyage",
  "Rooms": "Pièces",
  "Close": "Fermer",
  "One pass": "Un passage",
  "Drag the zone or resize its lower-right corner.": "Déplacez la zone ou redimensionnez-la par son coin inférieur droit.",
  "Settings are sent only when you start the zone clean.": "Les réglages sont envoyés uniquement au démarrage du nettoyage de la zone.",
  "YAML for automation": "YAML pour automatisation",
  "Select a valid zone on a calibrated map to export YAML.": "Sélectionnez une zone valide sur une carte calibrée pour exporter le YAML.",
  "Add this action to an automation or script.": "Ajoutez cette action à une automatisation ou à un script.",
  "Back to settings": "Retour aux réglages",
  "Copy YAML": "Copier le YAML",
  "Copied ✓": "Copié ✓",
  "Copying failed. Select the YAML and copy it manually.": "Échec de la copie. Sélectionnez le YAML et copiez-le manuellement.",
  "Two passes are not yet available.": "Deux passages ne sont pas encore disponibles.",
  "Not yet available": "Pas encore disponible",
  "Other cleaning modes are not yet available.": "Les autres modes de nettoyage ne sont pas encore disponibles.",
  "Plan a clean": "Planifier un nettoyage",
  "Cleaning session": "Nettoyage en cours",
  "Cleaning session preview": "Aperçu du nettoyage",
  "Info": "Info",
  "Settings": "Réglages",
  "Station": "Station",
  "Robot": "Robot",
  "Station settings": "Réglages de la station",
  "Consumables": "Consommables",
  "Supplies": "Conso.",
  "Robot information": "Informations du robot",
  "Close information": "Fermer les informations",
  "Consumables: replacement needed soon": "Consommables : remplacement bientôt nécessaire",
  "Cleaning mode": "Mode de nettoyage",
  "Vacuum Power": "Puissance d’aspiration",
  "Water level": "Niveau d’eau",
  "Clean repetitions": "Passages",
  "Vacuum": "Aspiration",
  "Mop": "Lavage",
  "Vacuum and Mop": "Aspiration et lavage",
  "Vacuum then Mop": "Aspiration puis lavage",
  "Auto": "Auto",
  "Boost": "Boost",
  "Quiet": "Silencieux",
  "Quick": "Rapide",
  "Very Low": "Très faible",
  "Low": "Faible",
  "Medium": "Moyen",
  "High": "Élevé",
  "One Pass": "Un passage",
  "Two Passes": "Deux passages",
  "Hot water mopping": "Lavage à l’eau chaude",
  "Hot water self-cleaning": "Autonettoyage à l’eau chaude",
  "Extended roller preparation": "Préparation prolongée du rouleau",
  "Cleaning solution": "Solution nettoyante",
  "Self-cleaning frequency": "Fréquence d’autonettoyage",
  "Roller drying duration": "Durée de séchage du rouleau",
  "After each room": "Après chaque pièce",
  "Every 15 minutes": "Toutes les 15 minutes",
  "Every 30 minutes": "Toutes les 30 minutes",
  "Only as needed": "Selon les besoins",
  "2 hours": "2 heures",
  "3 hours": "3 heures",
  "4 hours": "4 heures",
  "5 hours": "5 heures",
  "Empty dust bin": "Vider le collecteur",
  "Wash mop roller": "Laver le rouleau",
  "Dry mop roller": "Sécher le rouleau",
  "Press": "Appuyer",
  "on": "activé",
  "off": "désactivé",
  "Brush bar": "Brosse rotative",
  "Mop roller": "Rouleau de lavage",
  "Side brushes": "Brosses latérales",
  "Robot filter": "Filtre du robot",
  "Dock filter": "Filtre de la station",
  "Ready to use": "Prête à l’emploi",
  "Refill required": "Remplissage nécessaire",
  "Enabled": "Activée",
  "Disabled": "Désactivée",
  "Status unavailable": "État indisponible",
  "Show robot error": "Afficher l’erreur du robot",
  "Dismiss error message": "Masquer le message d’erreur",
  "Docked": "À la station",
  "Idle": "Au repos",
  "Unavailable": "Indisponible",
  "Not available": "Non disponible",
  "{percent}% remaining": "{percent} % restants",
  "{name} remaining life": "Durée de vie restante : {name}",
  "Save settings": "Enregistrer",
  "Start clean": "Démarrer",
  "Saving …": "Enregistrement …",
  "Discard draft": "Abandonner les modifications",
  "Local draft": "Brouillon local",
  "From Home Assistant": "Depuis Home Assistant",
  "{selected} of {total} rooms selected": "{selected} pièces sélectionnées sur {total}",
  "Select {name}": "Sélectionner {name}",
  "Settings for {name}": "Réglages de {name}",
  "Room settings unavailable": "Réglages de la pièce indisponibles",
  "Room ID unavailable": "Identifiant de pièce indisponible",
  "Room ID unavailable. Check the updated integration and refresh rooms.": "Identifiant de pièce indisponible. Vérifiez la mise à jour de l’intégration et actualisez les pièces.",
  "No enabled rooms found. Check the card configuration and room discovery.": "Aucune pièce activée trouvée. Vérifiez la configuration de la carte et la détection des pièces.",
  "The updated Dyson integration actions are not available. Reload the integration and refresh this dashboard.": "Les nouvelles actions de l’intégration Dyson sont indisponibles. Rechargez l’intégration et actualisez ce tableau de bord.",
  "Settings changed outside this card. Your edited values remain in the local draft.": "Des réglages ont été modifiés en dehors de cette carte. Vos modifications restent dans le brouillon local.",
  "Pause": "Pause",
  "Resume": "Reprendre",
  "Home": "Station",
  "Cleaning map": "Carte du nettoyage",
  "Refreshes about every 5 seconds": "Actualisation toutes les 5 secondes environ",
  "Drying time remaining": "Temps de séchage restant",
  "Cancel drying": "Arrêter le séchage",
  "Skip current room": "Passer la pièce en cours",
  "Remaining time: unavailable": "Temps restant : indisponible",
  "Remaining time: {time} (hh:mm)": "Temps restant : {time} (hh:mm)",
  "Drying cancellation requires a connected robot and the integration cancel_drying action.": "L’arrêt du séchage nécessite un robot connecté et l’action cancel_drying de l’intégration.",
  "This action is not available in the current robot state.": "Cette action est indisponible dans l’état actuel du robot.",
  "Robot unavailable": "Robot indisponible",
  "Robot needs attention": "Le robot nécessite votre attention",
  "Paused": "En pause",
  "Cleaning mop roller": "Lavage du rouleau",
  "Drying mop roller": "Séchage du rouleau",
  "Emptying dust bin": "Vidage du collecteur",
  "Vacuuming": "Aspiration en cours",
  "Mopping": "Lavage en cours",
  "Vacuuming and mopping": "Aspiration et lavage en cours",
  "Cleaning": "Nettoyage en cours",
  "Returning / mapping": "Retour / cartographie",
  "Robot disconnected": "Robot déconnecté",
  "Mapping / navigation in progress": "Cartographie / navigation en cours",
  "Returning to dock / finishing cleanup": "Retour à la station / fin du nettoyage",
  "A cleaning job is still active": "Un nettoyage est toujours en cours",
  "Waiting for the robot to be ready": "En attente que le robot soit prêt",
  "The integration is not ready to start a new clean": "L’intégration n’est pas prête à démarrer un nouveau nettoyage",
  "Wait for the map switch to finish before starting a clean.": "Attendez la fin du changement de carte avant de démarrer un nettoyage.",
  "Wait for the dock cycle to finish before starting a clean": "Attendez la fin du cycle de la station avant de démarrer un nettoyage",
  "Waiting for a connection to the robot.": "En attente de connexion au robot.",
  "Cleaning session active": "Nettoyage en cours",
  "Cleaning session paused": "Nettoyage en pause",
  "Robot returning": "Retour du robot",
  "The integration is reporting a return or mapping operation.": "L’intégration signale un retour ou une cartographie en cours.",
  "Check the robot or the Dyson app for details.": "Consultez le robot ou l’application Dyson pour plus de détails.",
  "Starting clean": "Démarrage du nettoyage",
  "Waiting for the robot to report its status.": "En attente de l’état du robot.",
  "Waiting for robot status": "En attente de l’état du robot",
  "The robot is not reporting a ready state.": "Le robot ne signale pas qu’il est prêt.",
  "Battery and charging": "Batterie et charge",
  "Battery level unavailable": "Niveau de batterie indisponible",
  "Battery: {percent}%": "Batterie : {percent} %",
  "Charging": "En charge",
  "Not charging": "Pas en charge",
  "Charging status unavailable": "État de charge indisponible",
  "{battery}. {charging}.": "{battery}. {charging}.",
  "Live cleaning map": "Carte du nettoyage en direct",
  "Loading cleaning map …": "Chargement de la carte …",
  "Waiting for an active robot status.": "En attente d’un état actif du robot.",
  "Camera unavailable.": "Caméra indisponible.",
  "No map camera found. Select one in the card editor.": "Aucune caméra de carte trouvée. Sélectionnez-en une dans l’éditeur de la carte.",
  "The camera image is not available yet.": "L’image de la caméra n’est pas encore disponible.",
  "Map update unavailable.": "Actualisation de la carte indisponible.",
  "{message} Showing the last received image.": "{message} Affichage de la dernière image reçue.",
  "Language": "Langue",
  "Automatic": "Automatique",
  "Dyson device": "Appareil Dyson",
  "Select a device": "Sélectionner un appareil",
  "Title": "Titre",
  "Theme": "Thème",
  "Classic": "Classique",
  "Modern": "Moderne",
  "Unsupported settings": "Réglages non pris en charge",
  "Show disabled": "Afficher en grisé",
  "Hide": "Masquer",
  "Always show all settings": "Toujours afficher tous les réglages",
  "Per-room settings are detected automatically. Saving and starting use the Dyson integration batch actions.": "Les réglages par pièce sont détectés automatiquement. L’enregistrement et le démarrage utilisent les actions groupées de l’intégration Dyson.",
  "Status bar": "Barre d’état",
  "Show status bar": "Afficher la barre d’état",
  "Visible status indicators": "Indicateurs d’état visibles",
  "Show battery percentage": "Afficher le pourcentage de batterie",
  "Show camera during a cleaning session": "Afficher la caméra pendant le nettoyage",
  "Turning this off removes the map and stops image requests from this card.": "Désactiver cette option masque la carte et arrête les demandes d’images de cette carte de tableau de bord.",
  "Map camera": "Caméra de la carte",
  "Auto-detect": "Détection automatique",
  "Map rotation": "Rotation de la carte",
  "Rooms in this card": "Pièces affichées",
  "Choose which rooms to show. Arrows change the display order, not the robot cleaning order.": "Choisissez les pièces à afficher. Les flèches modifient l’ordre d’affichage, pas l’ordre de nettoyage du robot.",
  "Move {name} up": "Monter {name}",
  "Move {name} down": "Descendre {name}",
  "Refresh rooms": "Actualiser les pièces",
  "Rooms disabled in Home Assistant are not offered. New rooms appear automatically.": "Les pièces désactivées dans Home Assistant ne sont pas proposées. Les nouvelles pièces apparaissent automatiquement.",
  "Could not read the entity registry. Check the connection and user permissions.": "Impossible de lire le registre des entités. Vérifiez la connexion et les autorisations de l’utilisateur.",
  "The Dyson device was not found in the entity registry.": "L’appareil Dyson est introuvable dans le registre des entités.",
  "The Dyson room list is not currently available.": "La liste des pièces Dyson est actuellement indisponible.",
  "Room switch mapping is ambiguous": "L’association des interrupteurs de pièce est ambiguë",
  "Multiple rooms map to the same switch.": "Plusieurs pièces sont associées au même interrupteur.",
  "Select a vacuum entity.": "Sélectionnez une entité d’aspirateur.",
  "theme must be classic or modern.": "theme doit être classic ou modern.",
  "language must be auto, en, de, nl, fr or cs.": "language doit être auto, en, de, nl, fr ou cs.",
  "unsupported_settings must be disabled or hidden.": "unsupported_settings doit être disabled ou hidden.",
  "{key} must be a list of entity IDs.": "{key} doit être une liste d’identifiants d’entités.",
  "room_entities must map room names to switch entities.": "room_entities doit associer les noms des pièces à des entités d’interrupteur.",
  "show_battery_percentage must be true or false.": "show_battery_percentage doit être true ou false.",
  "show_status_bar must be true or false.": "show_status_bar doit être true ou false.",
  "hidden_status_items must be a list of indicator keys.": "hidden_status_items doit être une liste de clés d’indicateurs.",
  "show_camera must be true or false.": "show_camera doit être true ou false.",
  "always_show_all_settings must be true or false.": "always_show_all_settings doit être true ou false.",
  "camera_rotation must be 0, 90, 180 or 270.": "camera_rotation doit être 0, 90, 180 ou 270.",
  "Select a camera entity.": "Sélectionnez une entité de caméra.",
  "Home Assistant is not connected.": "Home Assistant n’est pas connecté.",
  "Update the Dyson integration: {action} is unavailable.": "Mettez à jour l’intégration Dyson : {action} est indisponible.",
  "The robot is unavailable.": "Le robot est indisponible.",
  "Start is only available when the Dyson is ready (docked or idle).": "Le démarrage est possible uniquement lorsque le Dyson est prêt (à la station ou au repos).",
  "A room in your draft is unavailable or ambiguous. Review or discard the draft.": "Une pièce de votre brouillon est indisponible ou ambiguë. Vérifiez ou abandonnez le brouillon.",
  "{setting} is no longer available for {room}.": "{setting} n’est plus disponible pour {room}.",
  "A selected room has no stable room ID. Refresh rooms and check the integration.": "Une pièce sélectionnée n’a pas d’identifiant stable. Actualisez les pièces et vérifiez l’intégration.",
  "Select at least one room without duplicates.": "Sélectionnez au moins une pièce, sans doublons.",
  "An action for this Dyson is already running in this browser.": "Une action pour ce Dyson est déjà en cours dans ce navigateur.",
  "This action is not available for the current robot state.": "Cette action est indisponible dans l’état actuel du robot.",
  "This station action is unavailable.": "Cette action de la station est indisponible.",
  "This station setting is unavailable.": "Ce réglage de la station est indisponible.",
  "Invalid station switch value.": "Valeur d’interrupteur de station non valide.",
  "Invalid station option.": "Option de station non valide.",
  "Sending room settings and start request …": "Envoi des réglages des pièces et de la demande de démarrage …",
  "The start was sent, but the robot has not reported an active session. Check its status before trying again.": "La demande de démarrage a été envoyée, mais le robot n’a pas signalé de nettoyage actif. Vérifiez son état avant de réessayer.",
  "{error} No automatic retry will be made.": "{error} Aucune nouvelle tentative automatique ne sera effectuée.",
  "Saving room settings …": "Enregistrement des réglages des pièces …",
  "Save was sent, but Home Assistant has not reflected all values yet. The draft was kept; check the robot before retrying.": "La demande d’enregistrement a été envoyée, mais Home Assistant n’a pas encore actualisé toutes les valeurs. Le brouillon est conservé ; vérifiez le robot avant de réessayer.",
  "Settings sent. Home Assistant values updated. Room selection remains local.": "Réglages envoyés. Valeurs Home Assistant actualisées. La sélection des pièces reste locale.",
  "Zone": "Zone",
  "Zone cleaning": "Nettoyage ciblé",
  "Zone selection": "Sélection de zone",
  "Vacuum · Auto · One pass. Drag the zone or resize its lower-right corner.": "Aspiration · Auto · Un passage. Déplacez la zone ou redimensionnez-la par son coin inférieur droit.",
  "Reload map": "Actualiser la carte",
  "Back to rooms": "Retour aux pièces",
  "Move zone. Use the arrow keys.": "Déplacer la zone. Utilisez les touches fléchées.",
  "Resize zone. Use the arrow keys.": "Redimensionner la zone. Utilisez les touches fléchées.",
  "The active map changed. Reload the map and select a new zone.": "La carte active a changé. Actualisez la carte et sélectionnez une nouvelle zone.",
  "Loading calibrated map …": "Chargement de la carte calibrée …",
  "Camera must belong to the selected robot.": "La caméra doit appartenir au robot sélectionné.",
  "Camera image unavailable.": "Image de la caméra indisponible.",
  "A calibrated PNG image is required.": "Une image PNG calibrée est requise.",
  "Image and calibration do not match. Reload the map.": "L’image et la calibration ne correspondent pas. Actualisez la carte.",
  "Map loading timed out. Reload the map.": "Le chargement de la carte a expiré. Actualisez la carte.",
  "A calibrated map is required. Reload the map.": "Une carte calibrée est requise. Actualisez la carte.",
  "Zone start unavailable: check robot readiness, map and integration action.": "Démarrage de zone indisponible : vérifiez la disponibilité du robot, la carte et l’action de l’intégration.",
  "Map frozen for selection. Room settings remain unchanged.": "Image figée pour la sélection. Les réglages des pièces restent inchangés.",
  "Sending zone start …": "Envoi de la demande de nettoyage ciblé …",
  "Zone start failed. Check the robot before retrying.": "Échec du démarrage de zone. Vérifiez le robot avant de réessayer.",
  "Mop repetitions": "Passages de lavage",
  "Switch map": "Changer de carte",
  "Switch map: {name}": "Changer de carte : {name}",
  "Saved maps": "Cartes enregistrées",
  "Map switching is unavailable. Refresh the map list and check the robot.": "Le changement de carte est indisponible. Actualisez la liste des cartes et vérifiez le robot.",
  "The map switch has not been confirmed. Check the selected map before trying again.": "Le changement de carte n’a pas été confirmé. Vérifiez la carte sélectionnée avant de réessayer.",
  "Create HA schedule": "Créer un programme HA",
  "Schedule name": "Nom du programme de nettoyage",
  "Administrator access is required to manage HA zone schedules.": "Des droits administrateur sont nécessaires pour gérer les programmes de zone HA.",
  "Choose a name, weekdays, time and a valid zone.": "Choisissez un nom, des jours, une heure et une zone valide.",
  "The zone schedule context changed. Reopen the editor.": "Le contexte du programme de zone a changé. Rouvrez l'éditeur.",
  "This HA automation changed outside the card. Reopen the schedule or use the HA automation editor.": "Cette automatisation HA a été modifiée hors de la carte. Rouvrez le programme ou utilisez l'éditeur d'automatisations HA.",
  "Some HA zone schedules could not be read. Check the automations and permissions in Home Assistant.": "Certains programmes de zone HA n'ont pas pu être lus. Vérifiez les automatisations et les autorisations dans Home Assistant.",
  "The active map changed. The schedule editor was closed without saving.": "Le plan actif a changé. L'éditeur de programme a été fermé sans enregistrer.",
  "This removes the schedule automation from Home Assistant.": "Cela supprime l'automatisation du programme de Home Assistant.",
  "This schedule runs only when its saved map is active and the robot is ready.": "Ce programme s'exécute uniquement si son plan enregistré est actif et si le robot est prêt.",
  "The saved zone is outside the current map image.": "La zone enregistrée se trouve hors de l'image du plan actuel.",
  "HA schedule request failed. Check the automation before trying again. {error}": "Échec de la demande de programme HA. Vérifiez l'automatisation avant de réessayer. {error}",
  "The change has not been confirmed by Home Assistant. Check the automation before trying again.": "La modification n'a pas été confirmée par Home Assistant. Vérifiez l'automatisation avant de réessayer.",
  "Save zone": "Enregistrer la zone",
  "Saved zone": "Zone enregistrée",
  "Saved zones": "Zones enregistrées",
  "Save as": "Enregistrer comme",
  "Schedule": "Programme",
  "Zone name": "Nom de la zone",
  "Load saved zones": "Charger les zones enregistrées",
  "Loading saved zones …": "Chargement des zones enregistrées …",
  "No saved zones for this map.": "Aucune zone enregistrée pour ce plan.",
  "Select a name to load its zone. Use the play button to start it directly.": "Sélectionnez un nom pour charger la zone. Le bouton de lecture la démarre directement.",
  "Start {name}": "Démarrer {name}",
  "Load {name}": "Charger {name}",
  "Edit saved zone": "Modifier la zone enregistrée",
  "Delete saved zone": "Supprimer la zone enregistrée",
  "Delete saved zone {name}?": "Supprimer la zone enregistrée {name} ?",
  "This also removes its script from Home Assistant.": "Cela supprime également son script de Home Assistant.",
  "This zone can start only when its saved map is active and the robot is ready.": "Cette zone ne peut démarrer que si son plan enregistré est actif et si le robot est prêt.",
  "Administrator access is required to manage saved zones.": "Des droits administrateur sont nécessaires pour gérer les zones enregistrées.",
  "Choose a name and a valid zone.": "Choisissez un nom et une zone valide.",
  "This saved zone changed outside the card. Reopen it or use the HA script editor.": "Cette zone enregistrée a été modifiée hors de la carte. Rouvrez-la ou utilisez l’éditeur de scripts HA.",
  "Some saved zones could not be read. Check the scripts and permissions in Home Assistant.": "Certaines zones enregistrées n’ont pas pu être lues. Vérifiez les scripts et les autorisations dans Home Assistant.",
  "Saved zone deleted.": "Zone enregistrée supprimée.",
  "Zone saved.": "Zone enregistrée.",
  "Deleting saved zone …": "Suppression de la zone enregistrée …",
  "Saving zone …": "Enregistrement de la zone …",
  "The change has not been confirmed by Home Assistant. Check the script before trying again.": "La modification n’a pas été confirmée par Home Assistant. Vérifiez le script avant de réessayer.",
  "Saved zone request failed. Check the script before trying again. {error}": "Échec de la demande de zone enregistrée. Vérifiez le script avant de réessayer. {error}",
  "Try again": "Réessayer",
  "The saved zone’s cleaning settings are unavailable. Edit the saved zone or restore the missing options.": "Les réglages de nettoyage de la zone enregistrée sont indisponibles. Modifiez la zone enregistrée ou rétablissez les options manquantes.",
  "Name in Home Assistant": "Nom dans Home Assistant",
  "Use automatic name": "Utiliser le nom automatique",
  "Use zone dimensions": "Utiliser les dimensions de la zone",
  "The schedule name or zone label is invalid.": "Le nom du programme ou de la zone est invalide.",
  "Save in": "Enregistrer dans",
  "Dyson": "Dyson",
  "Home Assistant": "Home Assistant",
  "When this HA schedule runs, its saved settings update the robot’s general room preferences.": "Lors de l’exécution de ce programme HA, les réglages enregistrés sont appliqués aux préférences générales des pièces du robot.",
  "Choose a name, weekdays, time and valid rooms with cleaning settings.": "Choisissez un nom, des jours, une heure et des pièces valides avec leurs réglages de nettoyage.",
  "Administrator access is required to manage HA schedules.": "Des droits administrateur sont nécessaires pour gérer les programmes HA.",
  "The schedule context changed. Reopen the editor.": "Le contexte du programme a changé. Rouvrez l’éditeur.",
  "Some HA schedules could not be read. Check the automations and permissions in Home Assistant.": "Certains programmes HA n’ont pas pu être lus. Vérifiez les automatisations et les autorisations dans Home Assistant.",
  "Map calibration is unavailable. Run a new clean on the current map, then try again.": "La calibration de la carte est indisponible. Lancez un nouveau nettoyage sur la carte actuelle, puis réessayez."
};

// Czech messages. Keys are the English phrases (stable translation keys), only values are translated.
const cs = {
  "Zones": "Zóny",
  "Add zone": "Přidat zónu",
  "Delete selected zone": "Odstranit vybranou zónu",
  "Selected zone": "Vybraná zóna",
  "Saved zones and schedules support one rectangle.": "Uložené zóny a plány podporují jeden obdélník.",
  "Multiple zones are unavailable. Remove extra zones or check the integration.": "Více zón není k dispozici. Odeberte další zóny nebo zkontrolujte integraci.",
  "An administrator must save older templates once in this card to enable their play buttons for non-admin accounts.": "Správce musí starší šablony jednou uložit v této kartě, aby je mohly spouštět i účty bez práv správce.",
  "Use the play button to start a saved zone.": "Uloženou zónu spustíte tlačítkem přehrávání.",
  "Some saved-zone details are unavailable. An administrator must open this card once to publish existing saved zones.": "Některé údaje uložených zón nejsou dostupné. Správce musí jednou otevřít tuto kartu a zveřejnit stávající zóny.",
  "Could not synchronize shared saved-zone details. Scripts remain saved; synchronization will be retried.": "Sdílené údaje uložených zón se nepodařilo synchronizovat. Skripty zůstávají uložené; synchronizace se zkusí znovu.",
  "Creating, editing and deleting HA schedules require administrator access.": "Vytváření, úpravy a mazání plánů HA vyžadují přístup správce.",
  "Some HA schedule details are unavailable. An administrator must open this card once to publish existing schedules.": "Některé údaje plánů HA nejsou dostupné. Správce musí jednou otevřít tuto kartu a zveřejnit stávající plány.",
  "Could not synchronize shared HA schedule details. Automations remain saved; synchronization will be retried.": "Sdílené údaje plánů HA se nepodařilo synchronizovat. Automatizace zůstávají uložené; synchronizace se zkusí znovu.",
  "Could not switch the HA schedule. Check your control permissions and connection. {error}": "Plán HA se nepodařilo přepnout. Zkontrolujte oprávnění k ovládání a připojení. {error}",
  "Open fullscreen cleaning view": "Otevřít zobrazení úklidu na celou obrazovku",
  "Open fullscreen zone planner": "Otevřít plánování zóny na celou obrazovku",
  "Exit fullscreen": "Ukončit celou obrazovku",
  "Some HA schedules need attention in Home Assistant.": "Některé plány HA vyžadují pozornost v Home Assistantu.",
  "This configuration is not supported by the card. Edit it in Home Assistant.": "Tuto konfiguraci karta nepodporuje. Upravte ji v Home Assistantu.",
  "Could not read this automation. Check its availability and permissions.": "Tuto automatizaci se nepodařilo načíst. Zkontrolujte její dostupnost a oprávnění.",
  "Open {name} in Home Assistant": "Otevřít {name} v Home Assistantu",
  "Schedules, at least {count} active": "Plány, aktivních alespoň {count}",
  "At least {count} active schedules. The schedule list is incomplete.": "Aktivních plánů je alespoň {count}. Seznam plánů je neúplný.",
  "Estimated cleaning time remaining": "Odhadovaný zbývající čas úklidu",
  "Approx. {time} remaining": "Zbývá přibližně {time}",
  "Cleaning is taking longer than estimated": "Úklid trvá déle, než se odhadovalo",

  "{selected}/{total} rooms": "{selected}/{total} místností",
  "Estimated duration": "Odhadovaná doba",
  "approx. {minutes} min": "přibl. {minutes} min",

  "Cleaning mode colours": "Barvy podle režimu úklidu",
  "Cleaning mode colours (unavailable)": "Barvy podle režimu úklidu (nedostupné)",
  "Cleaning mode colours are unavailable. Standard room colours are shown.": "Barvy podle režimu úklidu nejsou dostupné. Zobrazují se standardní barvy místností.",
  "Room colours": "Barvy místností",
  "Standard": "Standardní",
  "Custom room colours": "Vlastní barvy místností",
  "Colour for {name}": "Barva pro {name}",
  "Reset colour for {name}": "Obnovit barvu pro {name}",
  "Custom colours are saved per room and map.": "Vlastní barvy se ukládají pro každou místnost a mapu.",
  "room_color_mode must be default, custom or cleaning_mode.": "room_color_mode musí být default, custom nebo cleaning_mode.",
  "room_colors must map room colour keys to six-digit hex colours.": "room_colors musí přiřazovat klíčům barev místností šestimístné hexadecimální barvy.",
  "Keep saved setting": "Ponechat uložené nastavení",
  "Settings saved. Room selection remains local.": "Nastavení uloženo. Výběr místností zůstává pouze lokální.",
  "Schedule creation is unavailable with multiple maps. Use MyDyson.": "Vytváření plánů není u více map dostupné. Použijte MyDyson.",
  "Reported map": "Hlášená mapa",
  "Maps are display-only. Change the active map in MyDyson.": "Mapy slouží jen k zobrazení. Aktivní mapu změníte v MyDyson.",
  "Uses saved room settings": "Používá uložené nastavení místností",
  "Rotation per map": "Otočení podle mapy",
  "Per-map values override Map rotation. The preview shows the active map.": "Hodnoty pro jednotlivé mapy přepisují otočení mapy. Náhled zobrazuje aktivní mapu.",
  "Map rotation: {name}": "Otočení mapy: {name}",
  "Default ({rotation}°)": "Výchozí ({rotation}°)",
  "map_rotations must map saved map IDs to 0, 90, 180 or 270.": "map_rotations musí přiřazovat uloženým ID map hodnoty 0, 90, 180 nebo 270.",
  "Map selector style": "Styl výběru mapy",
  "Header button": "Tlačítko v záhlaví",
  "Map chips": "Čipy map",
  "Maps in this card": "Mapy na této kartě",
  "Choose which saved maps to show. Hidden maps remain available in MyDyson.": "Vyberte, které uložené mapy se mají zobrazit. Skryté mapy zůstávají dostupné v MyDyson.",
  "Refresh maps": "Obnovit mapy",
  "Use the arrows to change the display order.": "Pořadí zobrazení změníte šipkami.",
  "New maps appear automatically. Visibility and order are stored by map ID.": "Nové mapy se objeví automaticky. Viditelnost a pořadí se ukládají podle ID mapy.",
  "Hidden in this card": "Skryto na této kartě",
  "Active map: {name} (hidden in this card).": "Aktivní mapa: {name} (skrytá na této kartě).",
  "Switching map: {name}": "Přepínání mapy: {name}",
  "map_selector_style must be menu or chips.": "map_selector_style musí být menu nebo chips.",
  "excluded_maps must be a list of saved map IDs (strings).": "excluded_maps musí být seznam uložených ID map (řetězce).",
  "map_order must be a list of saved map IDs (strings).": "map_order musí být seznam uložených ID map (řetězce).",
  "Updating setting …": "Aktualizace nastavení …",
  "The setting change has not been confirmed by Home Assistant. Check the robot before trying again.": "Změnu nastavení Home Assistant nepotvrdil. Před dalším pokusem zkontrolujte robota.",
  "Suction power · all selected rooms": "Sací výkon · všechny vybrané místnosti",
  "Robot setting; it may remain active after this clean.": "Nastavení robota; může zůstat aktivní i po tomto úklidu.",
  "The selected suction power is no longer available. Review or discard the draft.": "Vybraný sací výkon už není dostupný. Zkontrolujte nebo zahoďte koncept.",
  "The suction power command was sent, but area cleaning was not confirmed. Check the robot before retrying. {error}": "Příkaz pro sací výkon byl odeslán, ale úklid oblasti nebyl potvrzen. Před dalším pokusem zkontrolujte robota. {error}",
  "Select mapped Home Assistant areas. The robot controls room order.": "Vyberte namapované oblasti Home Assistantu. Pořadí místností určuje robot.",
  "Home Assistant · Area cleaning": "Home Assistant · Úklid oblastí",
  "Select mapped Home Assistant areas. The robot controls cleaning settings and room order.": "Vyberte namapované oblasti Home Assistantu. Nastavení úklidu a pořadí místností určuje robot.",
  "Sending area cleaning request …": "Odesílání požadavku na úklid oblasti …",
  "The robot was not found in the entity registry.": "Robot nebyl nalezen v registru entit.",
  "This robot does not report Home Assistant area cleaning support.": "Tento robot nehlásí podporu úklidu oblastí Home Assistantu.",
  "Map the robot segments to Home Assistant areas in the vacuum entity settings.": "Namapujte segmenty robota na oblasti Home Assistantu v nastavení entity vysavače.",
  "Home Assistant areas are unavailable. Reload the dashboard.": "Oblasti Home Assistantu nejsou dostupné. Načtěte dashboard znovu.",
  "Home Assistant area cleaning is unavailable. Check your Home Assistant version and integration.": "Úklid oblastí Home Assistantu není dostupný. Zkontrolujte verzi Home Assistantu a integraci.",
  "Start is only available when the robot is docked or idle.": "Spuštění je možné jen tehdy, když je robot ve stanici nebo nečinný.",
  "The room selection changed. Refresh rooms and select the areas again.": "Výběr místností se změnil. Obnovte místnosti a vyberte oblasti znovu.",
  "An action for this robot is already running in this browser.": "Akce pro tohoto robota už v tomto prohlížeči běží.",
  "Next cleaning in {duration}": "Další úklid za {duration}",
  "Next known cleaning in {duration}": "Další známý úklid za {duration}",
  "No active schedules": "Žádné aktivní plány",
  "No schedules for this map.": "Pro tuto mapu nejsou žádné plány.",
  "Next cleaning unknown": "Další úklid není znám",
  "Next cleaning unavailable": "Další úklid není dostupný",
  "The Home Assistant time zone is unavailable.": "Časové pásmo Home Assistantu není dostupné.",
  "Calculated from reported weekly schedules; actual execution may differ.": "Vypočteno z nahlášených týdenních plánů; skutečné spuštění se může lišit.",
  "Schedules, active: {count}": "Plány, aktivní: {count}",
  "Active schedules: {count}": "Aktivní plány: {count}",
  "Schedule created.": "Plán vytvořen.",
  "Schedule saved.": "Plán uložen.",
  "Schedule deleted.": "Plán smazán.",
  "Saving schedule …": "Ukládání plánu …",
  "Updating schedule …": "Aktualizace plánu …",
  "The change has not been confirmed by Home Assistant. Check the schedule in MyDyson before trying again.": "Změnu Home Assistant nepotvrdil. Před dalším pokusem zkontrolujte plán v MyDyson.",
  "Discard": "Zahodit",
  "Schedule actions {time} ({days})": "Akce plánu {time} ({days})",
  "Stored settings not reported": "Uložená nastavení nejsou hlášena",
  "Move room up": "Posunout místnost nahoru",
  "Move room down": "Posunout místnost dolů",
  "Remove room": "Odebrat místnost",
  "Keep stored setting": "Ponechat uložené nastavení",
  "Rooms and cleaning settings": "Místnosti a nastavení úklidu",
  "Some stored settings are not reported. Unchanged settings will be preserved.": "Některá uložená nastavení nejsou hlášena. Nezměněná nastavení zůstanou zachována.",
  "Room editing requires the schedule map to be active. You can still change weekdays and time.": "Úprava místností vyžaduje, aby byla mapa plánu aktivní. Dny v týdnu a čas můžete měnit i tak.",
  "Add room": "Přidat místnost",
  "Choose room": "Vybrat místnost",

  "Selected rooms: {rooms}": "Vybrané místnosti: {rooms}",
  "Delete schedule": "Smazat plán",
  "Delete schedule {time} ({days})": "Smazat plán {time} ({days})",
  "Delete schedule {time} ({days})?": "Smazat plán {time} ({days})?",
  "This removes the schedule from the robot and MyDyson.": "Tím se plán odstraní z robota i z MyDyson.",
  "Deleting schedule …": "Mazání plánu …",
  "The integration reuses the robot's stored room selection. This card cannot change it. Check the selected rooms in MyDyson after creating the schedule.": "Integrace použije výběr místností uložený v robotu. Tato karta jej nemůže změnit. Po vytvoření plánu zkontrolujte vybrané místnosti v MyDyson.",
  "Selected rooms are not reported by this integration. Check them in MyDyson.": "Tato integrace vybrané místnosti nehlásí. Zkontrolujte je v MyDyson.",
  "The selected room list is incomplete. Check it in MyDyson.": "Seznam vybraných místností je neúplný. Zkontrolujte jej v MyDyson.",
  "No rooms selected.": "Nejsou vybrány žádné místnosti.",
  "Choose time": "Vybrat čas",
  "Apply time": "Použít čas",
  "Hour": "Hodina",
  "Minute": "Minuta",
  "Schedules": "Plány",
  "Create schedule": "Vytvořit plán",
  "Edit schedule": "Upravit plán",
  "Save schedule": "Uložit plán",
  "Weekdays": "Dny v týdnu",
  "Cancel": "Zrušit",
  "Sending schedule …": "Odesílání plánu …",
  "Times use the Home Assistant time zone: {zone}.": "Časy používají časové pásmo Home Assistantu: {zone}.",
  "Schedules are unavailable. Check the robot connection and integration.": "Plány nejsou dostupné. Zkontrolujte připojení robota a integraci.",
  "This schedule is no longer available. Refresh the schedule list.": "Tento plán už není dostupný. Obnovte seznam plánů.",
  "Choose at least one weekday and a valid time.": "Vyberte alespoň jeden den v týdnu a platný čas.",
  "Invalid schedule state.": "Neplatný stav plánu.",
  "The room plan changed. Close the dialog and review your room settings.": "Plán místností se změnil. Zavřete dialog a zkontrolujte nastavení místností.",
  "The schedule's room selection changed outside the card. Reopen the schedule before saving.": "Výběr místností plánu se změnil mimo kartu. Před uložením plán znovu otevřete.",
  "Schedule request sent. The list updates when Home Assistant reports the change.": "Požadavek na plán odeslán. Seznam se aktualizuje, jakmile Home Assistant změnu nahlásí.",
  "Schedule request failed. Check the schedule in MyDyson before trying again. {error}": "Požadavek na plán selhal. Před dalším pokusem zkontrolujte plán v MyDyson. {error}",
  "Enable schedule {time} ({days})": "Zapnout plán {time} ({days})",
  "Edit schedule {time} ({days})": "Upravit plán {time} ({days})",
  "The schedule list may be incomplete. Turn each schedule off and on in MyDyson while the integration is connected.": "Seznam plánů může být neúplný. V MyDyson každý plán vypněte a znovu zapněte, zatímco je integrace připojená.",
  "No known schedules. Create one from the room planner, or turn existing schedules off and on in MyDyson.": "Žádné známé plány. Vytvořte jeden v plánovači místností, nebo existující plány v MyDyson vypněte a znovu zapněte.",
  "Map entity must use the {domain} domain for this integration.": "Entita mapy musí u této integrace používat doménu {domain}.",
  "Map image": "Obrázek mapy",
  "hass-dyson (experimental)": "hass-dyson (experimentální)",
  "Invalid integration selection.": "Neplatný výběr integrace.",
  "The room map is unavailable or ambiguous. Refresh rooms and check the integration.": "Mapa místností není dostupná nebo je nejednoznačná. Obnovte místnosti a zkontrolujte integraci.",
  "Settings were saved, but cleaning did not start. Review the robot status before retrying. {error}": "Nastavení bylo uloženo, ale úklid se nespustil. Před dalším pokusem zkontrolujte stav robota. {error}",
  "Rooms are sent in the selected order. Changed settings are saved before cleaning starts.": "Místnosti se předávají ve zvoleném pořadí. Změněná nastavení se uloží před spuštěním úklidu.",
  "Integration": "Integrace",
  "Invalid header icon style.": "Neplatný styl ikony v záhlaví.",
  "Header icon style": "Styl ikony v záhlaví",
  "Invalid zone dimension unit.": "Neplatná jednotka rozměrů zóny.",
  "Off": "Vypnuto",
  "Inches": "Palce",
  "Centimeters": "Centimetry",
  "Dimension display": "Zobrazení rozměrů",
  "Voice prompts": "Hlasová hlášení",
  "Volume": "Hlasitost",
  "Child lock": "Dětský zámek",
  "Do not disturb": "Nerušit",
  "Start time": "Čas zahájení",
  "End time": "Čas ukončení",
  "This robot setting is unavailable.": "Toto nastavení robota není dostupné.",
  "Invalid robot setting.": "Neplatné nastavení robota.",
  "Mop pad": "Mopovací podložka",
  "Cleaning selection": "Výběr úklidu",
  "Rooms": "Místnosti",
  "Close": "Zavřít",
  "One pass": "Jeden průjezd",
  "Drag the zone or resize its lower-right corner.": "Přetáhněte zónu nebo změňte její velikost tažením pravého dolního rohu.",
  "Settings are sent only when you start the zone clean.": "Nastavení se odešle až po spuštění úklidu zóny.",
  "YAML for automation": "YAML pro automatizaci",
  "Select a valid zone on a calibrated map to export YAML.": "Pro export YAML vyberte platnou zónu na kalibrované mapě.",
  "Add this action to an automation or script.": "Přidejte tuto akci do automatizace nebo skriptu.",
  "Back to settings": "Zpět na nastavení",
  "Copy YAML": "Kopírovat YAML",
  "Copied ✓": "Zkopírováno ✓",
  "Copying failed. Select the YAML and copy it manually.": "Kopírování selhalo. Označte YAML a zkopírujte jej ručně.",
  "Two passes are not yet available.": "Dva průjezdy zatím nejsou dostupné.",
  "Not yet available": "Zatím nedostupné",
  "Other cleaning modes are not yet available.": "Další režimy úklidu zatím nejsou dostupné.",
  "Plan a clean": "Naplánovat úklid",
  "Cleaning session": "Úklid",
  "Cleaning session preview": "Náhled úklidu",
  "Info": "Informace",
  "Settings": "Nastavení",
  "Station": "Stanice",
  "Robot": "Robot",
  "Station settings": "Nastavení stanice",
  "Consumables": "Spotřební materiál",
  "Supplies": "Zásoby",
  "Robot information": "Informace o robotu",
  "Close information": "Zavřít informace",
  "Consumables: replacement needed soon": "Spotřební materiál: brzy bude potřeba výměna",
  "Cleaning mode": "Režim úklidu",
  "Vacuum Power": "Sací výkon",
  "Water level": "Množství vody",
  "Clean repetitions": "Počet průjezdů",
  "Vacuum": "Vysávání",
  "Mop": "Mytí",
  "Vacuum and Mop": "Vysávání a mytí",
  "Vacuum then Mop": "Vysávání, poté mytí",
  "Auto": "Auto",
  "Boost": "Boost",
  "Quiet": "Tichý",
  "Quick": "Rychlý",
  "Very Low": "Velmi nízká",
  "Low": "Nízká",
  "Medium": "Střední",
  "High": "Vysoká",
  "One Pass": "Jeden průjezd",
  "Two Passes": "Dva průjezdy",
  "Hot water mopping": "Mytí horkou vodou",
  "Hot water self-cleaning": "Samočištění horkou vodou",
  "Extended roller preparation": "Prodloužená příprava válce",
  "Cleaning solution": "Čisticí roztok",
  "Self-cleaning frequency": "Četnost samočištění",
  "Roller drying duration": "Doba sušení válce",
  "After each room": "Po každé místnosti",
  "Every 15 minutes": "Každých 15 minut",
  "Every 30 minutes": "Každých 30 minut",
  "Only as needed": "Jen podle potřeby",
  "2 hours": "2 hodiny",
  "3 hours": "3 hodiny",
  "4 hours": "4 hodiny",
  "5 hours": "5 hodin",
  "Empty dust bin": "Vyprázdnit nádobu na prach",
  "Wash mop roller": "Vyprat mopovací válec",
  "Dry mop roller": "Vysušit mopovací válec",
  "Press": "Provést",
  "on": "zapnuto",
  "off": "vypnuto",
  "Brush bar": "Kartáč",
  "Mop roller": "Mopovací válec",
  "Side brushes": "Boční kartáče",
  "Robot filter": "Filtr robota",
  "Dock filter": "Filtr stanice",
  "Ready to use": "Připraveno k použití",
  "Refill required": "Nutné doplnit",
  "Enabled": "Zapnuto",
  "Disabled": "Vypnuto",
  "Status unavailable": "Stav není dostupný",
  "Show robot error": "Zobrazit chybu robota",
  "Dismiss error message": "Zavřít chybovou zprávu",
  "Docked": "Ve stanici",
  "Idle": "Nečinný",
  "Unavailable": "Nedostupný",
  "Not available": "Není k dispozici",
  "{percent}% remaining": "Zbývá {percent} %",
  "{name} remaining life": "{name}: zbývající životnost",
  "Save settings": "Uložit nastavení",
  "Start clean": "Spustit úklid",
  "Saving …": "Ukládání …",
  "Discard draft": "Zahodit koncept",
  "Local draft": "Místní koncept",
  "From Home Assistant": "Z Home Assistantu",
  "{selected} of {total} rooms selected": "Vybráno {selected} z {total} místností",
  "Select {name}": "Vybrat {name}",
  "Settings for {name}": "Nastavení pro {name}",
  "Room settings unavailable": "Nastavení místnosti není dostupné",
  "Room ID unavailable": "ID místnosti není dostupné",
  "Room ID unavailable. Check the updated integration and refresh rooms.": "ID místnosti není dostupné. Zkontrolujte aktualizovanou integraci a obnovte místnosti.",
  "No enabled rooms found. Check the card configuration and room discovery.": "Nenalezeny žádné povolené místnosti. Zkontrolujte konfiguraci karty a vyhledání místností.",
  "The updated Dyson integration actions are not available. Reload the integration and refresh this dashboard.": "Akce aktualizované integrace Dyson nejsou dostupné. Načtěte integraci znovu a obnovte tento dashboard.",
  "Settings changed outside this card. Your edited values remain in the local draft.": "Nastavení se změnilo mimo tuto kartu. Vaše upravené hodnoty zůstávají v místním konceptu.",
  "Pause": "Pozastavit",
  "Resume": "Pokračovat",
  "Home": "Do stanice",
  "Cleaning map": "Mapa úklidu",
  "Refreshes about every 5 seconds": "Obnovuje se přibližně každých 5 sekund",
  "Drying time remaining": "Zbývající doba sušení",
  "Cancel drying": "Zrušit sušení",
  "Skip current room": "Přeskočit aktuální místnost",
  "Remaining time: unavailable": "Zbývající čas: není k dispozici",
  "Remaining time: {time} (hh:mm)": "Zbývající čas: {time} (hh:mm)",
  "Drying cancellation requires a connected robot and the integration cancel_drying action.": "Zrušení sušení vyžaduje připojeného robota a akci cancel_drying integrace.",
  "This action is not available in the current robot state.": "Tato akce není v aktuálním stavu robota dostupná.",
  "Robot unavailable": "Robot není dostupný",
  "Robot needs attention": "Robot vyžaduje pozornost",
  "Paused": "Pozastaveno",
  "Cleaning mop roller": "Čištění mopovacího válce",
  "Drying mop roller": "Sušení mopovacího válce",
  "Emptying dust bin": "Vyprazdňování nádoby na prach",
  "Vacuuming": "Vysává",
  "Mopping": "Myje",
  "Vacuuming and mopping": "Vysává a myje",
  "Cleaning": "Uklízí",
  "Returning / mapping": "Vrací se / mapuje",
  "Robot disconnected": "Robot je odpojen",
  "Mapping / navigation in progress": "Probíhá mapování / navigace",
  "Returning to dock / finishing cleanup": "Návrat do stanice / dokončování úklidu",
  "A cleaning job is still active": "Úklid stále probíhá",
  "Waiting for the robot to be ready": "Čekání, až bude robot připraven",
  "The integration is not ready to start a new clean": "Integrace není připravena spustit nový úklid",
  "Wait for the map switch to finish before starting a clean.": "Před spuštěním úklidu počkejte na dokončení přepnutí mapy.",
  "Wait for the dock cycle to finish before starting a clean": "Před spuštěním úklidu počkejte na dokončení cyklu ve stanici",
  "Waiting for a connection to the robot.": "Čekání na připojení k robotu.",
  "Cleaning session active": "Úklid probíhá",
  "Cleaning session paused": "Úklid je pozastaven",
  "Robot returning": "Robot se vrací",
  "The integration is reporting a return or mapping operation.": "Integrace hlásí návrat nebo mapování.",
  "Check the robot or the Dyson app for details.": "Podrobnosti zkontrolujte na robotu nebo v aplikaci Dyson.",
  "Starting clean": "Spouštění úklidu",
  "Waiting for the robot to report its status.": "Čekání, až robot nahlásí svůj stav.",
  "Waiting for robot status": "Čekání na stav robota",
  "The robot is not reporting a ready state.": "Robot nehlásí stav připravenosti.",
  "Battery and charging": "Baterie a nabíjení",
  "Battery level unavailable": "Úroveň baterie není dostupná",
  "Battery: {percent}%": "Baterie: {percent} %",
  "Charging": "Nabíjí se",
  "Not charging": "Nenabíjí se",
  "Charging status unavailable": "Stav nabíjení není dostupný",
  "{battery}. {charging}.": "{battery}. {charging}.",
  "Live cleaning map": "Mapa úklidu naživo",
  "Loading cleaning map …": "Načítání mapy úklidu …",
  "Waiting for an active robot status.": "Čekání na aktivní stav robota.",
  "Camera unavailable.": "Kamera není dostupná.",
  "No map camera found. Select one in the card editor.": "Nebyla nalezena kamera mapy. Vyberte ji v editoru karty.",
  "The camera image is not available yet.": "Obraz z kamery zatím není dostupný.",
  "Map update unavailable.": "Aktualizace mapy není dostupná.",
  "{message} Showing the last received image.": "{message} Zobrazuje se poslední přijatý obraz.",
  "Language": "Jazyk",
  "Automatic": "Automaticky",
  "Dyson device": "Zařízení Dyson",
  "Select a device": "Vyberte zařízení",
  "Title": "Název",
  "Theme": "Motiv",
  "Classic": "Klasický",
  "Modern": "Moderní",
  "Unsupported settings": "Nepodporovaná nastavení",
  "Show disabled": "Zobrazit jako vypnutá",
  "Hide": "Skrýt",
  "Always show all settings": "Vždy zobrazit všechna nastavení",
  "Per-room settings are detected automatically. Saving and starting use the Dyson integration batch actions.": "Nastavení pro jednotlivé místnosti se zjišťují automaticky. Ukládání a spuštění používají dávkové akce integrace Dyson.",
  "Status bar": "Stavový řádek",
  "Show status bar": "Zobrazit stavový řádek",
  "Visible status indicators": "Viditelné ukazatele stavu",
  "Show battery percentage": "Zobrazit procenta baterie",
  "Show camera during a cleaning session": "Zobrazit kameru během úklidu",
  "Turning this off removes the map and stops image requests from this card.": "Vypnutím se odstraní mapa a karta přestane žádat o obrázky.",
  "Map camera": "Kamera mapy",
  "Auto-detect": "Automaticky zjistit",
  "Map rotation": "Otočení mapy",
  "Rooms in this card": "Místnosti na této kartě",
  "Choose which rooms to show. Arrows change the display order, not the robot cleaning order.": "Vyberte, které místnosti se mají zobrazit. Šipky mění pořadí zobrazení, nikoli pořadí úklidu robota.",
  "Move {name} up": "Posunout {name} nahoru",
  "Move {name} down": "Posunout {name} dolů",
  "Refresh rooms": "Obnovit místnosti",
  "Rooms disabled in Home Assistant are not offered. New rooms appear automatically.": "Místnosti zakázané v Home Assistantu se nenabízejí. Nové místnosti se objeví automaticky.",
  "Could not read the entity registry. Check the connection and user permissions.": "Registr entit se nepodařilo načíst. Zkontrolujte připojení a oprávnění uživatele.",
  "The Dyson device was not found in the entity registry.": "Zařízení Dyson nebylo nalezeno v registru entit.",
  "The Dyson room list is not currently available.": "Seznam místností Dysonu momentálně není dostupný.",
  "Room switch mapping is ambiguous": "Přiřazení přepínačů místností je nejednoznačné",
  "Multiple rooms map to the same switch.": "Více místností je přiřazeno ke stejnému přepínači.",
  "Select a vacuum entity.": "Vyberte entitu vysavače.",
  "theme must be classic or modern.": "theme musí být classic nebo modern.",
  "language must be auto, en, de, nl, fr or cs.": "language musí být auto, en, de, nl, fr nebo cs.",
  "unsupported_settings must be disabled or hidden.": "unsupported_settings musí být disabled nebo hidden.",
  "{key} must be a list of entity IDs.": "{key} musí být seznam ID entit.",
  "room_entities must map room names to switch entities.": "room_entities musí přiřazovat názvům místností entity přepínačů.",
  "show_battery_percentage must be true or false.": "show_battery_percentage musí být true nebo false.",
  "show_status_bar must be true or false.": "show_status_bar musí být true nebo false.",
  "hidden_status_items must be a list of indicator keys.": "hidden_status_items musí být seznam klíčů ukazatelů.",
  "show_camera must be true or false.": "show_camera musí být true nebo false.",
  "always_show_all_settings must be true or false.": "always_show_all_settings musí být true nebo false.",
  "camera_rotation must be 0, 90, 180 or 270.": "camera_rotation musí být 0, 90, 180 nebo 270.",
  "Select a camera entity.": "Vyberte entitu kamery.",
  "Home Assistant is not connected.": "Home Assistant není připojen.",
  "Update the Dyson integration: {action} is unavailable.": "Aktualizujte integraci Dyson: {action} není dostupná.",
  "The robot is unavailable.": "Robot není dostupný.",
  "Start is only available when the Dyson is ready (docked or idle).": "Spuštění je možné jen tehdy, když je Dyson připraven (ve stanici nebo nečinný).",
  "A room in your draft is unavailable or ambiguous. Review or discard the draft.": "Místnost ve vašem konceptu není dostupná nebo je nejednoznačná. Zkontrolujte nebo zahoďte koncept.",
  "{setting} is no longer available for {room}.": "{setting} už pro {room} není dostupné.",
  "A selected room has no stable room ID. Refresh rooms and check the integration.": "Vybraná místnost nemá stabilní ID. Obnovte místnosti a zkontrolujte integraci.",
  "Select at least one room without duplicates.": "Vyberte alespoň jednu místnost bez duplicit.",
  "An action for this Dyson is already running in this browser.": "Akce pro tento Dyson už v tomto prohlížeči běží.",
  "This action is not available for the current robot state.": "Tato akce není v aktuálním stavu robota dostupná.",
  "This station action is unavailable.": "Tato akce stanice není dostupná.",
  "This station setting is unavailable.": "Toto nastavení stanice není dostupné.",
  "Invalid station switch value.": "Neplatná hodnota přepínače stanice.",
  "Invalid station option.": "Neplatná volba stanice.",
  "Sending room settings and start request …": "Odesílání nastavení místností a požadavku na spuštění …",
  "The start was sent, but the robot has not reported an active session. Check its status before trying again.": "Spuštění bylo odesláno, ale robot nenahlásil aktivní úklid. Před dalším pokusem zkontrolujte jeho stav.",
  "{error} No automatic retry will be made.": "{error} Automaticky se to znovu nezopakuje.",
  "Saving room settings …": "Ukládání nastavení místností …",
  "Save was sent, but Home Assistant has not reflected all values yet. The draft was kept; check the robot before retrying.": "Uložení bylo odesláno, ale Home Assistant zatím nepřevzal všechny hodnoty. Koncept byl zachován; před dalším pokusem zkontrolujte robota.",
  "Settings sent. Home Assistant values updated. Room selection remains local.": "Nastavení odesláno. Hodnoty v Home Assistantu aktualizovány. Výběr místností zůstává pouze lokální.",
  "Zone": "Zóna",
  "Zone cleaning": "Úklid zóny",
  "Zone selection": "Výběr zóny",
  "Vacuum · Auto · One pass. Drag the zone or resize its lower-right corner.": "Vysávání · Auto · Jeden průjezd. Přetáhněte zónu nebo změňte její velikost tažením pravého dolního rohu.",
  "Reload map": "Načíst mapu znovu",
  "Back to rooms": "Zpět na místnosti",
  "Move zone. Use the arrow keys.": "Přesunout zónu. Použijte šipky na klávesnici.",
  "Resize zone. Use the arrow keys.": "Změnit velikost zóny. Použijte šipky na klávesnici.",
  "The active map changed. Reload the map and select a new zone.": "Aktivní mapa se změnila. Načtěte mapu znovu a vyberte novou zónu.",
  "Loading calibrated map …": "Načítání kalibrované mapy …",
  "Camera must belong to the selected robot.": "Kamera musí patřit vybranému robotu.",
  "Camera image unavailable.": "Obraz z kamery není dostupný.",
  "A calibrated PNG image is required.": "Je vyžadován kalibrovaný obrázek PNG.",
  "Image and calibration do not match. Reload the map.": "Obrázek a kalibrace si neodpovídají. Načtěte mapu znovu.",
  "Map loading timed out. Reload the map.": "Načítání mapy vypršelo. Načtěte mapu znovu.",
  "A calibrated map is required. Reload the map.": "Je vyžadována kalibrovaná mapa. Načtěte mapu znovu.",
  "Zone start unavailable: check robot readiness, map and integration action.": "Spuštění zóny není dostupné: zkontrolujte připravenost robota, mapu a akci integrace.",
  "Map frozen for selection. Room settings remain unchanged.": "Mapa je pro výběr zastavena. Nastavení místností zůstává beze změny.",
  "Sending zone start …": "Odesílání spuštění zóny …",
  "Zone start failed. Check the robot before retrying.": "Spuštění zóny selhalo. Před dalším pokusem zkontrolujte robota.",
  "Mop repetitions": "Počet průjezdů při mytí",
  "Switch map": "Přepnout mapu",
  "Switch map: {name}": "Přepnout mapu: {name}",
  "Saved maps": "Uložené mapy",
  "Map switching is unavailable. Refresh the map list and check the robot.": "Přepínání map není dostupné. Obnovte seznam map a zkontrolujte robota.",
  "The map switch has not been confirmed. Check the selected map before trying again.": "Přepnutí mapy nebylo potvrzeno. Před dalším pokusem zkontrolujte vybranou mapu.",
  "Create HA schedule": "Vytvořit plán HA",
  "Schedule name": "Název plánu",
  "Administrator access is required to manage HA zone schedules.": "Ke správě plánů zón HA je potřeba přístup správce.",
  "Choose a name, weekdays, time and a valid zone.": "Vyberte název, dny v týdnu, čas a platnou zónu.",
  "The zone schedule context changed. Reopen the editor.": "Kontext plánu zóny se změnil. Otevřete editor znovu.",
  "This HA automation changed outside the card. Reopen the schedule or use the HA automation editor.": "Tato automatizace HA se změnila mimo kartu. Otevřete plán znovu nebo použijte editor automatizací HA.",
  "Some HA zone schedules could not be read. Check the automations and permissions in Home Assistant.": "Některé plány zón HA se nepodařilo načíst. Zkontrolujte automatizace a oprávnění v Home Assistantu.",
  "The active map changed. The schedule editor was closed without saving.": "Aktivní mapa se změnila. Editor plánu byl zavřen bez uložení.",
  "This removes the schedule automation from Home Assistant.": "Tím se automatizace plánu odstraní z Home Assistantu.",
  "This schedule runs only when its saved map is active and the robot is ready.": "Tento plán se spustí jen tehdy, když je jeho uložená mapa aktivní a robot je připraven.",
  "The saved zone is outside the current map image.": "Uložená zóna leží mimo aktuální obrázek mapy.",
  "HA schedule request failed. Check the automation before trying again. {error}": "Požadavek na plán HA selhal. Před dalším pokusem zkontrolujte automatizaci. {error}",
  "The change has not been confirmed by Home Assistant. Check the automation before trying again.": "Změnu Home Assistant nepotvrdil. Před dalším pokusem zkontrolujte automatizaci.",
  "Save zone": "Uložit zónu",
  "Saved zone": "Uložená zóna",
  "Saved zones": "Uložené zóny",
  "Save as": "Uložit jako",
  "Schedule": "Plán",
  "Zone name": "Název zóny",
  "Load saved zones": "Načíst uložené zóny",
  "Loading saved zones …": "Načítání uložených zón …",
  "No saved zones for this map.": "Pro tuto mapu nejsou uložené žádné zóny.",
  "Select a name to load its zone. Use the play button to start it directly.": "Vyberte název a načtěte zónu. Tlačítkem přehrát ji spustíte přímo.",
  "Start {name}": "Spustit {name}",
  "Load {name}": "Načíst {name}",
  "Edit saved zone": "Upravit uloženou zónu",
  "Delete saved zone": "Smazat uloženou zónu",
  "Delete saved zone {name}?": "Smazat uloženou zónu {name}?",
  "This also removes its script from Home Assistant.": "Tím se odstraní i její skript z Home Assistantu.",
  "This zone can start only when its saved map is active and the robot is ready.": "Tato zóna se může spustit jen tehdy, když je její uložená mapa aktivní a robot je připraven.",
  "Administrator access is required to manage saved zones.": "Ke správě uložených zón je potřeba přístup správce.",
  "Choose a name and a valid zone.": "Vyberte název a platnou zónu.",
  "This saved zone changed outside the card. Reopen it or use the HA script editor.": "Tato uložená zóna se změnila mimo kartu. Otevřete ji znovu nebo použijte editor skriptů HA.",
  "Some saved zones could not be read. Check the scripts and permissions in Home Assistant.": "Některé uložené zóny se nepodařilo načíst. Zkontrolujte skripty a oprávnění v Home Assistantu.",
  "Saved zone deleted.": "Uložená zóna smazána.",
  "Zone saved.": "Zóna uložena.",
  "Deleting saved zone …": "Mazání uložené zóny …",
  "Saving zone …": "Ukládání zóny …",
  "The change has not been confirmed by Home Assistant. Check the script before trying again.": "Změnu Home Assistant nepotvrdil. Před dalším pokusem zkontrolujte skript.",
  "Saved zone request failed. Check the script before trying again. {error}": "Požadavek na uloženou zónu selhal. Před dalším pokusem zkontrolujte skript. {error}",
  "Try again": "Zkusit znovu",
  "The saved zone’s cleaning settings are unavailable. Edit the saved zone or restore the missing options.": "Nastavení úklidu uložené zóny není dostupné. Upravte uloženou zónu nebo obnovte chybějící možnosti.",
  "Name in Home Assistant": "Název v Home Assistantu",
  "Use automatic name": "Použít automatický název",
  "Use zone dimensions": "Použít rozměry zóny",
  "The schedule name or zone label is invalid.": "Název plánu nebo popisek zóny je neplatný.",
  "Save in": "Uložit do",
  "Dyson": "Dyson",
  "Home Assistant": "Home Assistant",
  "When this HA schedule runs, its saved settings update the robot’s general room preferences.": "Když se tento plán HA spustí, jeho uložená nastavení aktualizují obecné předvolby místností robota.",
  "Choose a name, weekdays, time and valid rooms with cleaning settings.": "Vyberte název, dny v týdnu, čas a platné místnosti s nastavením úklidu.",
  "Administrator access is required to manage HA schedules.": "Ke správě plánů HA je potřeba přístup správce.",
  "The schedule context changed. Reopen the editor.": "Kontext plánu se změnil. Otevřete editor znovu.",
  "Some HA schedules could not be read. Check the automations and permissions in Home Assistant.": "Některé plány HA se nepodařilo načíst. Zkontrolujte automatizace a oprávnění v Home Assistantu.",
  "Map calibration is unavailable. Run a new clean on the current map, then try again.": "Kalibrace mapy není dostupná. Spusťte nový úklid na aktuální mapě a zkuste to znovu."
};



const LANGUAGES = { en, de, nl, fr, cs };
function resolveLanguage(config = {}, hass) {
  config ??= {};
  const requested = config.language && config.language !== 'auto' ? config.language : hass?.locale?.language ?? hass?.language ?? 'en';
  const base = String(requested).toLowerCase().split(/[-_]/)[0];
  return Object.hasOwn(LANGUAGES, base) ? base : 'en';
}
// Structured messages preserve parameters until rendering, including a language change.
function uiMessage(key, params = {}) { return { key, params }; }
class UiError extends Error {
  constructor(key, params = {}) { super(translate('en', key, params)); this.key = key; this.params = params; }
}
function translate(language, key, params = {}) {
  if (key instanceof UiError || (key && typeof key === 'object' && typeof key.key === 'string')) {
    return translate(language, key.key, key.params);
  }
  // Integration/backend errors are external prose, not translation keys.
  if (key instanceof Error) return key.message;
  if (key == null) return '';
  const dictionary = LANGUAGES[language] ?? en;
  const text = Object.hasOwn(dictionary, key) ? dictionary[key] : Object.hasOwn(en, key) ? en[key] : String(key);
  return text.replace(/\{(\w+)\}/g, (match, name) => Object.hasOwn(params, name) ? String(params[name] instanceof Error || typeof params[name] === 'object' ? translate(language, params[name]) : params[name]) : match);
}



const ROOM_FIELDS = { cleaning_mode: 'Cleaning mode', cleaning_strategy: 'Vacuum Power', water_level: 'Water level', mop_repetitions: 'Clean repetitions' };
const ROOM_COLORS = ['#18c5d9', '#e9b85b', '#b99ae4', '#79b9a5', '#e49baf'];
// Preserve existing entity-based Dyson configuration while allowing opaque
// selection keys for rooms which have no HA entity of their own.
const roomKey = room => room.key ?? room.entity ?? '';
const isRoomColor = value => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);
function normalizeCleaningPathColors(palette) {
  if (!palette || typeof palette !== 'object' || Array.isArray(palette)) return null;
  const entries = ['VACUUMING', 'MOPPING', 'VACUUMING_AND_MOPPING'].flatMap(action =>
    Object.hasOwn(palette, action) && isRoomColor(palette[action]) ? [[action, palette[action].toLowerCase()]] : []);
  return entries.length ? Object.fromEntries(entries) : null;
}

// Colour preferences have their own map scope; existing selection/order keys
// remain unchanged. JSON encoding keeps opaque keys and delimiters distinct.
function roomColorKey(config, room, mapId = room?.mapId) {
  const key = room && roomKey(room);
  if (typeof config?.entity !== 'string' || !config.entity.startsWith('vacuum.')
      || typeof key !== 'string' || !key
      || (mapId != null && typeof mapId !== 'string' && !Number.isSafeInteger(mapId))) return '';
  return JSON.stringify([config.entity, mapId == null || mapId === '' ? null : String(mapId), key]);
}

// Callers supply their existing palette index, including a schedule's fallback
// for unmatched rooms. The same policy is used by the editor and both planners.
function resolveRoomColors(config, room, { index = 0, mapId = room?.mapId, palette, actions, action } = {}) {
  const rank = Number.isSafeInteger(index) && index >= 0 ? index : 0;
  const fallback = ROOM_COLORS[rank % ROOM_COLORS.length];
  const single = color => ({color, colors:[color]});
  if (config?.room_color_mode === 'cleaning_mode') {
    const colors = normalizeCleaningPathColors(palette);
    const requested = actions ?? (action ? [action] : []);
    const known = Array.isArray(requested) && (requested.length === 1
      || requested.length === 2 && requested[0] === 'VACUUMING' && requested[1] === 'MOPPING');
    if (!known || !colors || !requested.every(key => Object.hasOwn(colors, key))) return single(fallback);
    const phases = requested.map(key => colors[key]);
    if (phases.length === 1) return single(phases[0]);
    // A flat average remains usable by borders, colour-mix and native accents.
    const mixed = '#' + [1,3,5].map(offset => Math.round(phases.reduce((sum, color) =>
      sum + parseInt(color.slice(offset, offset + 2), 16), 0) / 2).toString(16).padStart(2, '0')).join('');
    return {color:mixed, colors:phases};
  }
  if (config?.room_color_mode !== 'custom') return single(fallback);
  const key = roomColorKey(config, room, mapId), colors = config.room_colors ?? {};
  const color = key && Object.hasOwn(colors, key) ? colors[key] : undefined;
  return single(isRoomColor(color) ? color.toLowerCase() : fallback);
}
function resolveRoomColor(config, room, options) {
  return resolveRoomColors(config, room, options).color;
}

const isSavedMapId = value => typeof value === 'string' && /^[1-9]\d*$/.test(value) && Number.isSafeInteger(Number(value));
function mapRotation(config = {}, mapId) {
  const id = mapId == null ? null : String(mapId);
  return isSavedMapId(id) && Object.hasOwn(config.map_rotations ?? {}, id)
    ? config.map_rotations[id] : config.camera_rotation ?? 0;
}
const available = state => !!state && !['unavailable', 'unknown'].includes(state.state) && !state.attributes?.restored;

function switchSettingConfirmed(hass, registry, field, request) {
  const entry = registry.find(row => row.entity_id === request.entity);
  return hass?.connected !== false && field?.domain === 'switch' && field.supported && field.entity === request.entity
    && !!entry && !entry.disabled_by && !!request.uniqueId && !!request.deviceId
    && entry.unique_id === request.uniqueId && entry.device_id === request.deviceId && entry.platform === request.platform
    && available(hass?.states?.[request.entity]) && hass.states[request.entity].state === request.value;
}
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const STATUS_BAR_ITEMS = [
  ['hot_water_mopping', 'Hot water mopping'],
  ['hot_water_self_cleaning', 'Hot water self-cleaning'],
  ['extended_roller_preparation', 'Extended roller preparation'],
  ['cleaning_solution', 'Cleaning solution'],
  ['self_cleaning_frequency', 'Self-cleaning frequency'],
  ['roller_drying_duration', 'Roller drying duration'],
  ['battery', 'Battery and charging'],
];

function normalizeConfig(config) {
  if (!config || typeof config.entity !== 'string' || !config.entity.startsWith('vacuum.')) throw new UiError('Select a vacuum entity.');
  if (config.integration !== undefined && !['auto', 'dyson_spot_scrub', 'hass_dyson', 'ha_rooms'].includes(config.integration)) throw new UiError('Invalid integration selection.');
  if (config.language !== undefined && !['auto', 'en', 'de', 'nl', 'fr', 'cs'].includes(config.language)) throw new UiError('language must be auto, en, de, nl, fr or cs.');
  if (config.theme !== undefined && !['classic', 'modern'].includes(config.theme)) throw new UiError('theme must be classic or modern.');
  if (config.room_color_mode !== undefined && !['default', 'custom', 'cleaning_mode'].includes(config.room_color_mode)) throw new UiError('room_color_mode must be default, custom or cleaning_mode.');
  if (config.room_colors !== undefined && (Object.prototype.toString.call(config.room_colors) !== '[object Object]'
    || Object.entries(config.room_colors).some(([key, color]) => !key.trim() || !isRoomColor(color)))) throw new UiError('room_colors must map room colour keys to six-digit hex colours.');
  if (config.unsupported_settings && !['disabled', 'hidden'].includes(config.unsupported_settings)) throw new UiError('unsupported_settings must be disabled or hidden.');
  for (const key of ['excluded_rooms', 'room_order']) {
    if (config[key] !== undefined && (!Array.isArray(config[key]) || config[key].some(x => typeof x !== 'string'))) throw new UiError('{key} must be a list of entity IDs.', { key });
  }
  if (config.map_selector_style !== undefined && !['menu','chips'].includes(config.map_selector_style)) throw new UiError('map_selector_style must be menu or chips.');
  for (const key of ['excluded_maps', 'map_order']) {
    if (config[key] !== undefined && (!Array.isArray(config[key]) || config[key].some(value => !isSavedMapId(value)))) throw new UiError(`${key} must be a list of saved map IDs (strings).`);
  }
  if (config.map_rotations !== undefined && (Object.prototype.toString.call(config.map_rotations) !== '[object Object]'
    || Object.entries(config.map_rotations).some(([id, rotation]) => !isSavedMapId(id) || ![0,90,180,270].includes(rotation)))) throw new UiError('map_rotations must map saved map IDs to 0, 90, 180 or 270.');
  if (config.room_entities !== undefined && (!config.room_entities || typeof config.room_entities !== 'object' || Array.isArray(config.room_entities) || Object.values(config.room_entities).some(x => typeof x !== 'string' || !x.startsWith('switch.')))) throw new UiError('room_entities must map room names to switch entities.');
  if (config.show_battery_percentage !== undefined && typeof config.show_battery_percentage !== 'boolean') throw new UiError('show_battery_percentage must be true or false.');
  if (config.show_status_bar !== undefined && typeof config.show_status_bar !== 'boolean') throw new UiError('show_status_bar must be true or false.');
  if (config.hidden_status_items !== undefined && (!Array.isArray(config.hidden_status_items) || config.hidden_status_items.some(item => typeof item !== 'string'))) throw new UiError('hidden_status_items must be a list of indicator keys.');
  if (config.show_camera !== undefined && typeof config.show_camera !== 'boolean') throw new UiError('show_camera must be true or false.');
  if (config.always_show_all_settings !== undefined && typeof config.always_show_all_settings !== 'boolean') throw new UiError('always_show_all_settings must be true or false.');
  if (config.camera_rotation !== undefined && ![0, 90, 180, 270].includes(config.camera_rotation)) throw new UiError('camera_rotation must be 0, 90, 180 or 270.');
  if (config.camera_entity && (typeof config.camera_entity !== 'string' || !/^(camera|image)\./.test(config.camera_entity))) throw new UiError('Select a camera entity.');
  const mapDomain = { dyson_spot_scrub:'camera', hass_dyson:'image' }[config.integration];
  if (config.camera_entity && mapDomain && !config.camera_entity.startsWith(`${mapDomain}.`)) throw new UiError('Map entity must use the {domain} domain for this integration.', { domain:mapDomain });
  if (config.zone_dimension_unit !== undefined && !['off','auto','cm','inch'].includes(config.zone_dimension_unit)) throw new UiError('Invalid zone dimension unit.');
  if (config.header_icon_style !== undefined && !['home_assistant','integration'].includes(config.header_icon_style)) throw new UiError('Invalid header icon style.');
  return { ...config, room_color_mode: config.room_color_mode ?? 'default', room_colors: Object.fromEntries(Object.entries(config.room_colors ?? {}).map(([key, color]) => [key, color.toLowerCase()])), header_icon_style: config.header_icon_style ?? 'integration', zone_dimension_unit: config.zone_dimension_unit ?? 'auto', language: config.language ?? 'auto', theme: config.theme ?? 'modern', show_battery_percentage: config.show_battery_percentage ?? false, show_status_bar: config.show_status_bar ?? true, hidden_status_items: config.hidden_status_items ?? [], title: config.title ?? '', always_show_all_settings: config.always_show_all_settings ?? false, unsupported_settings: 'hidden', excluded_rooms: config.excluded_rooms ?? [], room_order: config.room_order ?? [], map_selector_style: config.map_selector_style ?? 'menu', excluded_maps: [...new Set(config.excluded_maps ?? [])], map_order: [...new Set(config.map_order ?? [])], map_rotations: {...config.map_rotations}, show_camera: config.show_camera ?? true, camera_rotation: config.camera_rotation ?? 0 };
}

function fitMap(width, height, boxWidth, rotation, boxHeight = Infinity) {
  if (![width, height, boxWidth].every(n => Number.isFinite(n) && n > 0)
    || !(boxHeight === Infinity || Number.isFinite(boxHeight) && boxHeight > 0)) return { width: 0, height: 0, frameHeight: 0 };
  const sideways = rotation === 90 || rotation === 270;
  const scale = Math.min(boxWidth / (sideways ? height : width), boxHeight / (sideways ? width : height));
  return { width: width * scale, height: height * scale, frameHeight: (sideways ? width : height) * scale };
}


function mapSelectionState(hass, registry, vacuum) {
  const robot = registry.find(row => row.entity_id === vacuum && row.platform === 'dyson_spot_scrub' && !row.disabled_by);
  const serial = String(robot?.unique_id ?? '').replace(/_vacuum$/, '');
  const entries = robot?.device_id ? registry.filter(row => row.platform === robot.platform && row.device_id === robot.device_id
    && !row.disabled_by && row.entity_id.startsWith('select.') && row.unique_id === `${serial}_active_map`) : [];
  const entry = entries.length === 1 ? entries[0] : null, source = hass?.states?.[entry?.entity_id], attrs = source?.attributes ?? {};
  const raw = attrs.maps, options = attrs.options;
  const valid = Array.isArray(raw) && Array.isArray(options) && raw.length === options.length
    && raw.every(item => item && isSavedMapId(item.map_id) && typeof item.name === 'string' && !!item.name.trim()
      && typeof item.option === 'string' && !!item.option.trim() && options.includes(item.option))
    && new Set(raw.map(item => item.map_id)).size === raw.length && new Set(raw.map(item => item.option)).size === raw.length;
  const maps = valid ? raw.map(item => ({...item})) : [];
  const current = maps.find(item => item.map_id === attrs.map_id && item.option === source?.state);
  const live = !!entry && valid && hass?.connected !== false && available(source) && available(hass?.states?.[vacuum]);
  return {supported:!!entry,entity:entry?.entity_id,uniqueId:entry?.unique_id,deviceId:entry?.device_id,maps,
    currentId:current?.map_id ?? null,available:live,
    canChange:live && !!current && String(hass.states[vacuum].attributes?.map_id) === current.map_id
      && attrs.can_change === true && attrs.switching !== true && !!hass?.services?.select?.select_option};
}

function orderedSavedMaps(maps, order = []) {
  const ranks = new Map([...new Set(order)].map((id, index) => [id, index]));
  return [...maps].sort((a, b) => (ranks.get(a.map_id) ?? ranks.size) - (ranks.get(b.map_id) ?? ranks.size));
}

// Visibility and order are local presentation. Keep the complete catalogue authoritative
// for identity, readiness and confirmation, including a hidden active map.
function mapSelectionPresentation(state, config = {}) {
  if (!state.supported) return {current:null,visibleMaps:[],hiddenCurrent:null,showSelector:false,displayMaps:[]};
  const maps = orderedSavedMaps(state.maps ?? [], config.map_order), excluded = new Set(config.excluded_maps ?? []);
  const current = maps.find(map => map.map_id === state.currentId) ?? null;
  const visibleMaps = maps.filter(map => !excluded.has(map.map_id));
  const hiddenCurrent = current && excluded.has(current.map_id) ? current : null;
  const showSelector = !!state.supported && (visibleMaps.length > 1 || (!!hiddenCurrent && visibleMaps.length > 0));
  return {current,visibleMaps,hiddenCurrent,showSelector,
    displayMaps:showSelector ? hiddenCurrent ? [hiddenCurrent,...visibleMaps] : visibleMaps : []};
}

function selectMap(hass, registry, vacuum, identity) {
  const state = mapSelectionState(hass, registry, vacuum), map = state.maps.find(item => item.map_id === identity);
  if (!state.canChange || !map) throw new UiError('Map switching is unavailable. Refresh the map list and check the robot.');
  if (state.currentId === identity) return Promise.resolve();
  return hass.callService('select','select_option',{entity_id:state.entity,option:map.option});
}

function mapSelectionConfirmed(hass, registry, vacuum, request) {
  const state = mapSelectionState(hass, registry, vacuum);
  return state.available && state.entity === request.entity && state.uniqueId === request.uniqueId && state.deviceId === request.deviceId
    && state.currentId === request.mapId && String(hass?.states?.[vacuum]?.attributes?.map_id) === request.mapId;
}

const mapSelectionStyles = `
.map-picker{position:relative}.map-toggle{display:flex;align-items:center;justify-content:center;min-height:32px;padding:3px 10px;background:transparent;color:var(--dp-muted)}.map-toggle ha-icon{--mdc-icon-size:20px}.map-toggle.pending ha-icon{visibility:hidden}
.map-toggle.pending:after{content:"";position:absolute;width:18px;height:18px;border:2px solid var(--dp-line);border-top-color:var(--dp-accent);border-radius:50%;animation:schedule-spin .7s linear infinite}
.map-menu{position:absolute;z-index:4;inset-inline-end:0;top:calc(100% + 6px);width:min(260px,calc(100vw - 64px));max-height:320px;overflow-y:auto;padding:8px;background:var(--dp-bg);border:1px solid var(--dp-line);border-radius:12px;box-shadow:0 6px 24px #0003}
.map-menu-label{margin:4px 8px 8px;color:var(--dp-muted);font-size:12px}.map-menu button{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:42px;padding:9px 10px;border:0;border-radius:8px;background:transparent;color:var(--primary-text-color);text-align:start;overflow-wrap:anywhere;font-size:14px}
.map-menu button[aria-checked=true]{background:var(--dp-soft);color:var(--dp-accent)}.map-menu button span{min-width:0}.map-menu-note{font-size:12px;line-height:1.5;margin:6px 8px;color:var(--dp-muted)}
.map-hidden-label{display:block;font-size:11px;font-weight:400;line-height:1.4;color:var(--dp-muted)}
.map-editor-id{display:block;font-size:11px;color:var(--dp-muted);overflow-wrap:anywhere}
.map-options .entry label,.map-options .entry label>span{min-width:0;overflow-wrap:anywhere}
.map-visibility-note{margin:0 var(--dp-padding,20px) 12px;font-size:12px;line-height:1.5;color:var(--dp-muted);overflow-wrap:anywhere}
.map-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 var(--dp-padding,20px) 14px;min-width:0}
.map-chip{position:relative;display:flex;align-items:center;justify-content:center;min-width:0;max-width:100%;min-height:32px;padding:5px 11px;border:1px solid var(--dp-line);border-radius:18px;background:var(--dp-modern-surface,var(--dp-bg));color:var(--primary-text-color);font:inherit;font-size:13px;line-height:1.35;text-align:start;white-space:normal}
.map-chip[aria-pressed=true],.map-chip[aria-current=true]{border-color:var(--dp-accent);background:var(--dp-soft);color:var(--dp-accent)}
.map-chip-copy{min-width:0;overflow-wrap:anywhere}.map-chip[aria-busy=true] .map-chip-copy{visibility:hidden}
.map-chip-spinner{position:absolute;inset:0;margin:auto;width:14px;height:14px;border:2px solid var(--dp-line);border-top-color:var(--dp-accent);border-radius:50%;animation:schedule-spin .7s linear infinite}.map-chip[aria-busy=true]{opacity:1}
:host([map-switching]) :is(.rooms,.planning-settings,.planning-tabs,footer,dyson-planner-zone){opacity:.55}
@media(prefers-reduced-motion:reduce){.map-toggle.pending:after,.map-chip-spinner{animation:none}}
`;

const mapSelectionCardMethods = {
  getMapSelection() { return this.adapter.mapSelectionState?.(this._hass,this.registry,this.config.entity) ?? {supported:false,maps:[]}; },
  getMapPresentation() {
    const state = this.getMapSelection(), request = this._mapRequest;
    const currentId = request && !mapSelectionConfirmed(this._hass,this.registry,this.config.entity,request) ? request.currentId : state.currentId;
    return mapSelectionPresentation({...state,currentId},this.config);
  },
  mapControlsLocked() {
    return !!(this._previewDialog || this.busy || this.controlBusy || this.stationBusy || this.scheduleSending || this.scheduleDialog
      || this.view.active || this._mapRequest || (this.zonePlanner?.() ?? this.shadowRoot.querySelector('dyson-planner-zone'))?.sending);
  },
  mapPickerHtml() {
    const state = this.getMapSelection(), presentation = this.getMapPresentation();
    if (state.readOnly || this.config.map_selector_style === 'chips' || !presentation.showSelector) return '';
    const {current,displayMaps,hiddenCurrent} = presentation, pending = !!this._mapRequest;
    const locked = this.mapControlsLocked();
    const label = current ? this.t('Switch map: {name}',{name:current.option}) : this.t('Switch map');
    const note = !state.canChange
      ? 'Map switching is unavailable. Refresh the map list and check the robot.' : null;
    return `<div class="map-picker"><button class="map-toggle ${pending ? 'pending' : ''}" data-action="maps" data-focus="maps" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}" aria-haspopup="menu" aria-controls="saved-map-menu" aria-expanded="${!!this.mapMenuOpen}" ${pending ? 'aria-busy="true"' : ''} ${locked ? 'disabled' : ''}><ha-icon icon="mdi:map-marker-path" aria-hidden="true"></ha-icon></button>${this.mapMenuOpen ? `<div class="map-menu" id="saved-map-menu" role="menu" aria-label="${this.ht('Saved maps')}"><p class="map-menu-label">${this.ht('Saved maps')}</p>${displayMaps.map(map => `<button role="menuitemradio" aria-checked="${map.map_id === current?.map_id}" data-map-id="${map.map_id}" data-focus="map-${map.map_id}" ${locked || !state.canChange || map.map_id === current?.map_id ? 'disabled' : ''}><span>${escapeHtml(map.option)}${map.map_id === hiddenCurrent?.map_id ? `<small class="map-hidden-label">${this.ht('Hidden in this card')}</small>` : ''}</span>${map.map_id === current?.map_id ? '<ha-icon icon="mdi:check" aria-hidden="true"></ha-icon>' : ''}</button>`).join('')}${note ? `<p class="map-menu-note">${this.ht(note)}</p>` : ''}</div>` : ''}</div>`;
  },
  mapSelectorHtml() {
    const state = this.getMapSelection(), {current,displayMaps,hiddenCurrent,showSelector} = this.getMapPresentation();
    if (state.readOnly && showSelector) return `<div class="map-chips" role="list" aria-label="${this.ht('Reported map')}">${displayMaps.map(map => `<span class="map-chip" role="listitem" ${map.map_id === current?.map_id ? 'aria-current="true"' : ''} data-reported-map="${map.map_id}"><span class="map-chip-copy">${escapeHtml(map.option)}${map.map_id === hiddenCurrent?.map_id ? `<small class="map-hidden-label">${this.ht('Hidden in this card')}</small>` : ''}</span></span>`).join('')}</div>`;
    if (this.config.map_selector_style === 'chips' && showSelector) {
      const locked = this.mapControlsLocked() || !state.canChange;
      return `<div class="map-chips" role="group" aria-label="${this.ht('Saved maps')}">${displayMaps.map(map => {
        const active = map.map_id === current?.map_id, pending = map.map_id === this._mapRequest?.mapId;
        return `<button class="map-chip" data-map-id="${map.map_id}" data-focus="map-chip-${map.map_id}" aria-pressed="${active}" ${pending ? 'aria-busy="true"' : ''} aria-label="${this.ht(pending ? 'Switching map: {name}' : 'Switch map: {name}',{name:map.option})}${map.map_id === hiddenCurrent?.map_id ? ` · ${this.ht('Hidden in this card')}` : ''}" ${locked ? 'disabled' : ''}><span class="map-chip-copy">${escapeHtml(map.option)}${map.map_id === hiddenCurrent?.map_id ? `<small class="map-hidden-label">${this.ht('Hidden in this card')}</small>` : ''}</span>${pending ? '<span class="map-chip-spinner" aria-hidden="true"></span>' : ''}</button>`;
      }).join('')}</div>`;
    }
    return hiddenCurrent ? `<p class="map-visibility-note" role="status">${this.ht('Active map: {name} (hidden in this card).',{name:hiddenCurrent.option})}</p>` : '';
  },
  closeMapMenu() {
    this.mapMenuOpen = false;
    this.shadowRoot.querySelector('.map-menu')?.remove();
    this.shadowRoot.querySelector('.map-toggle')?.setAttribute('aria-expanded','false');
    // Invalidate the paint cache without replacing native controls mid-click.
    this._html = null;
  },
  mapClick(event) {
    if (this.mapMenuOpen && !event.target.closest('.map-picker')) this.closeMapMenu();
    const button = event.target.closest('button');
    if (button?.dataset.action === 'maps') {
      if (!button.disabled) {
        this.mapMenuOpen = !this.mapMenuOpen; this.render();
        if (this.mapMenuOpen) this.shadowRoot.querySelector('.map-menu button:not(:disabled)')?.focus({preventScroll:true});
      }
      return true;
    }
    if (button?.dataset.mapId !== undefined) {
      if (!button.disabled) this.switchSavedMap(button.dataset.mapId);
      return true;
    }
    return false;
  },
  mapKeydown(event) {
    if (!this.mapMenuOpen) return false;
    if (event.key === 'Escape') {
      event.preventDefault(); event.stopPropagation(); this.closeMapMenu();
      this.shadowRoot.querySelector('.map-toggle')?.focus({preventScroll:true}); return true;
    }
    if (event.target.closest('.map-menu') && ['ArrowDown','ArrowUp','Home','End'].includes(event.key)) {
      event.preventDefault();
      const buttons = [...this.shadowRoot.querySelectorAll('.map-menu button:not(:disabled)')], index = buttons.indexOf(event.target);
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1
        : (index + (event.key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length;
      buttons[next]?.focus({preventScroll:true}); return true;
    }
    return false;
  },
  mapRequestCurrent(request) { return this.config === request.config && this.isConnected && this._detachRevision === request.detach; },
  applyConfirmedMapSwitch(request) {
    if (!this.mapRequestCurrent(request) || !mapSelectionConfirmed(this._hass,this.registry,this.config.entity,request)) return false;
    if (!request.applied) {
      request.applied = true;
      // Only discard the old map's draft. A late reply must preserve a newer
      // draft already created on the target map after the request timed out.
      const oldContext = this.draftContext !== this.adapter.roomContext(this._hass,this.config.entity,this.registry);
      if (oldContext) {
        this.model = this.getModel(); this.resetDraft(false);
      }
      if (oldContext || this._mapRequest === request) this.expanded.clear();
      if (this.zoneDraft?.calibration && String(this.zoneDraft.calibration.map_id) !== request.mapId) this.zoneDraft = null;
    }
    return true;
  },
  cancelMapSwitch() {
    this._mapRequest?.complete?.('cancelled'); this._mapRequest = null; this._unconfirmedMapSwitch = null; this.mapMenuOpen = false;
  },
  reconcileMapSwitch() {
    const request = this._mapRequest;
    if (request && this.applyConfirmedMapSwitch(request)) request.complete?.('confirmed');
    const late = this._unconfirmedMapSwitch;
    if (late && this.applyConfirmedMapSwitch(late.request)) {
      if (this.message === late.notice) { this.message = ''; this.error = false; }
      this._unconfirmedMapSwitch = null;
    }
    if (this.getMapSelection().readOnly || this.config.map_selector_style === 'chips' || !this.getMapPresentation().showSelector) this.mapMenuOpen = false;
  },
  applyMapLock() {
    const locked = !!this._mapRequest;
    this.toggleAttribute('map-switching',locked);
    this.shadowRoot.querySelectorAll('.rooms,.schedules,.planning-settings,.planning-tabs,.planner-content>footer,dyson-planner-zone')
      .forEach(element => { element.inert = locked; });
  },
  async switchSavedMap(identity) {
    if (this._previewDialog || !this.isConnected || this._mapRequest || this.busy || this.controlBusy || this.stationBusy
        || this.scheduleSending || this.scheduleDialog || this.view.active || (this.zonePlanner?.() ?? this.shadowRoot.querySelector('dyson-planner-zone'))?.sending) return;
    const state = this.getMapSelection();
    if (!state.canChange || !mapSelectionPresentation(state,this.config).visibleMaps.some(item => item.map_id === identity) || state.currentId === identity) return;
    const request = {...state,mapId:identity,config:this.config,detach:this._detachRevision};
    this._mapRequest = request; this.mapMenuOpen = false; this._unconfirmedMapSwitch = null; this.message = ''; this.error = false; this.render();
    try {
      await this.adapter.selectMap(this._hass,this.registry,this.config.entity,identity);
      if (!this.mapRequestCurrent(request)) return;
      let result = 'confirmed';
      if (!this.applyConfirmedMapSwitch(request)) {
        result = await new Promise(resolve => {
          const timer = setTimeout(() => request.complete?.('timeout'),10000);
          request.complete = value => { clearTimeout(timer); request.complete = null; resolve(value); };
        });
      }
      if (!this.mapRequestCurrent(request) || result === 'cancelled') return;
      if (result !== 'confirmed') {
        const notice = uiMessage('The map switch has not been confirmed. Check the selected map before trying again.');
        this.message = notice; this.error = true; this._unconfirmedMapSwitch = {request,notice};
      } else this.applyConfirmedMapSwitch(request);
    } catch (error) {
      if (this.mapRequestCurrent(request) && !this.applyConfirmedMapSwitch(request)) {
        this.error = true; this.message = error;
        this._unconfirmedMapSwitch = {request,notice:error};
      }
    } finally {
      if (this._mapRequest === request) {
        this._mapRequest = null;
        if (this.mapRequestCurrent(request)) {
          this.update();
          const focus = this.config.map_selector_style === 'chips' ? `.map-chip[data-map-id="${identity}"]:not(:disabled)` : '.map-toggle';
          (this.shadowRoot.querySelector(focus) ?? this.shadowRoot.querySelector('.planning-tabs [aria-selected="true"]')
            ?? this.shadowRoot.querySelector('.consumables-info'))?.focus({preventScroll:true});
        }
      }
    }
  }
};

// Geometry is expressed in the displayed, rotated image's normalised coordinates.
function validZoneCalibration(c) {
  return c?.version === 1 && c.units === 'm' && /^\d+$/.test(String(c.map_id)) && Number(c.map_id) > 0
    && ['image_width', 'image_height', 'pixels_per_metre'].every(k => Number.isFinite(c[k]) && c[k] > 0)
    && (c.world_to_image === undefined
      ? ['padding', 'min_x', 'max_y'].every(k => Number.isFinite(c[k])) && c.padding >= 0
      : validZoneTransform(c.world_to_image, c.pixels_per_metre))
    && /^[a-f0-9]{64}$/.test(c.image_sha256);
}

// Quarter-turn, uniformly scaled transforms preserve the robot's axis-aligned
// rectangles. Reject shear/arbitrary angles rather than enlarging a target.
function validZoneTransform(matrix, scale) {
  if (!Array.isArray(matrix) || matrix.length !== 6 || !matrix.every(Number.isFinite)) return false;
  const [a,b,,d,e] = matrix, near = value => Math.abs(Math.abs(value)-scale) <= scale*1e-10;
  const determinant=a*e-b*d;
  return Number.isFinite(determinant) && determinant !== 0
    && ((b === 0 && d === 0 && near(a) && near(e)) || (a === 0 && e === 0 && near(b) && near(d)));
}

function zoneRobotRectangle(rect, calibration, rotation = 0) {
  if (!validZoneCalibration(calibration) || ![0, 90, 180, 270].includes(rotation)
      || !Array.isArray(rect) || rect.length !== 4 || rect.some(v => !Number.isFinite(v) || v < 0 || v > 1)
      || rect[0] >= rect[2] || rect[1] >= rect[3]) throw new Error('Invalid zone geometry');
  const points = [[rect[0], rect[1]], [rect[2], rect[1]], [rect[2], rect[3]], [rect[0], rect[3]]].map(([u, v]) => {
    const [x, y] = rotation === 90 ? [v, 1-u] : rotation === 180 ? [1-u, 1-v] : rotation === 270 ? [1-v, u] : [u, v];
    if (calibration.world_to_image) {
      const [a,b,tx,d,e,ty] = calibration.world_to_image, determinant = a*e-b*d;
      const px=x*calibration.image_width-tx, py=y*calibration.image_height-ty;
      return [(e*px-b*py)/determinant, (a*py-d*px)/determinant];
    }
    return [calibration.min_x + (x * calibration.image_width - calibration.padding) / calibration.pixels_per_metre,
      calibration.max_y - (y * calibration.image_height - calibration.padding) / calibration.pixels_per_metre];
  });
  return [Math.min(...points.map(p => p[0])), Math.min(...points.map(p => p[1])),
    Math.max(...points.map(p => p[0])), Math.max(...points.map(p => p[1]))];
}

// Reproject saved robot metres onto the current verified image. Image bounds,
// dimensions and display rotation are not persistent zone coordinates.
function zoneImageRectangle(rectangle, c, rotation = 0) {
  if (!validZoneCalibration(c) || ![0,90,180,270].includes(rotation)
      || !Array.isArray(rectangle) || rectangle.length !== 4 || rectangle.some(v => !Number.isFinite(v))
      || rectangle[0] >= rectangle[2] || rectangle[1] >= rectangle[3]) throw new Error('Invalid zone geometry');
  const points = [[rectangle[0],rectangle[1]],[rectangle[0],rectangle[3]],
    [rectangle[2],rectangle[1]],[rectangle[2],rectangle[3]]].map(([x,y]) => {
    const [a,b,tx,d,e,ty] = c.world_to_image ?? [c.pixels_per_metre,0,c.padding-c.min_x*c.pixels_per_metre,0,-c.pixels_per_metre,c.padding+c.max_y*c.pixels_per_metre];
    const u = (a*x+b*y+tx)/c.image_width;
    const v = (d*x+e*y+ty)/c.image_height;
    return rotation === 90 ? [1-v,u] : rotation === 180 ? [1-u,1-v] : rotation === 270 ? [v,1-u] : [u,v];
  });
  const rect = [Math.min(...points.map(p => p[0])),Math.min(...points.map(p => p[1])),
    Math.max(...points.map(p => p[0])),Math.max(...points.map(p => p[1]))];
  if (rect.some(v => v < -1e-8 || v > 1+1e-8)) throw new Error('The saved zone is outside the current map image.');
  return rect.map(v => Math.max(0,Math.min(1,v)));
}

// SHA-256 fallback for HA served over plain HTTP, where crypto.subtle is absent.
// The hash binds a camera snapshot to its calibration; it is not authentication.
function zoneSha256(bytes) {
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const primes = [];
  for (let n = 2; primes.length < 64; n++) if (!primes.some(p => n % p === 0)) primes.push(n);
  const h = primes.slice(0, 8).map(p => (Math.sqrt(p) % 1 * 2 ** 32) >>> 0);
  const k = primes.map(p => (Math.cbrt(p) % 1 * 2 ** 32) >>> 0);
  const padded = new Uint8Array(Math.ceil((bytes.length + 9) / 64) * 64);
  padded.set(bytes); padded[bytes.length] = 128;
  const data = new DataView(padded.buffer), bits = bytes.length * 8;
  data.setUint32(padded.length - 8, Math.floor(bits / 2 ** 32)); data.setUint32(padded.length - 4, bits >>> 0);
  const w = new Uint32Array(64);
  for (let offset = 0; offset < padded.length; offset += 64) {
    for (let i = 0; i < 16; i++) w[i] = data.getUint32(offset + i * 4);
    for (let i = 16; i < 64; i++) {
      const a = w[i-15], b = w[i-2];
      w[i] = w[i-16] + (rotr(a,7)^rotr(a,18)^(a>>>3)) + w[i-7] + (rotr(b,17)^rotr(b,19)^(b>>>10));
    }
    let [a,b,c,d,e,f,g,j] = h;
    for (let i = 0; i < 64; i++) {
      const t1 = (j + (rotr(e,6)^rotr(e,11)^rotr(e,25)) + ((e&f)^(~e&g)) + k[i] + w[i]) | 0;
      const t2 = ((rotr(a,2)^rotr(a,13)^rotr(a,22)) + ((a&b)^(a&c)^(b&c))) | 0;
      j=g; g=f; f=e; e=(d+t1)|0; d=c; c=b; b=a; a=(t1+t2)|0;
    }
    [a,b,c,d,e,f,g,j].forEach((v,i) => { h[i]=(h[i]+v)>>>0; });
  }
  return h.map(v => v.toString(16).padStart(8,'0')).join('');
}


// Trial UI minimum, not a confirmed firmware limit. Each side must meet it.
function zoneMinimumSize(c, rotation = 0) {
  const rotated = rotation === 90 || rotation === 270;
  return [.55 * c.pixels_per_metre / (rotated ? c.image_height : c.image_width),
    .55 * c.pixels_per_metre / (rotated ? c.image_width : c.image_height)];
}
function zoneHasMinimumSize(rect, c, rotation = 0) {
  if (!rect || !validZoneCalibration(c)) return false;
  const [w,h] = zoneMinimumSize(c, rotation);
  return rect[2]-rect[0]+1e-10 >= w && rect[3]-rect[1]+1e-10 >= h;
}

// Beta planning limit based on an observed RB05 run. The firmware limit is unknown.
const MAX_ZONE_COUNT = 12;

// Both adapters use the same ordered metric targets for live starts and export.
// In a multi-zone draft, rect is only the active selection inside rects.
function zoneTargetPayload({ rect, rects, calibration, rotation }) {
  const convert = selection => {
    const target = zoneRobotRectangle(selection, calibration, rotation);
    if (!zoneHasMinimumSize(selection, calibration, rotation) || !target.every(Number.isFinite)
        || target[0] >= target[2] || target[1] >= target[3]) throw new Error('Invalid zone geometry');
    return target;
  };
  if (rects === undefined) return { rectangle:convert(rect) };
  if (!Array.isArray(rects) || rects.length < 2 || rects.length > MAX_ZONE_COUNT) throw new Error('Invalid zone count');
  // Visit sparse entries too. Reject incomplete lists and preserve deliberate repeats.
  return { rectangles:Array.from(rects, convert) };
}

function fitZoneMinimum(rect, c, rotation = 0) {
  const [mw,mh] = zoneMinimumSize(c, rotation);
  const w=Math.min(1,Math.max(mw,rect[2]-rect[0])), h=Math.min(1,Math.max(mh,rect[3]-rect[1]));
  const x=Math.max(0,Math.min(rect[0],1-w)), y=Math.max(0,Math.min(rect[1],1-h));
  return [x,y,x+w,y+h];
}

// Presentation-only bounds of the original PNG. Composite transparency onto
// white, ignore near-white margins, and keep every visible component (dock,
// disconnected rooms and labels included). This does not infer room geometry.
function zoneContentBounds({data, width, height}) {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1
      || width*height > 16*1024*1024 || data?.length !== width*height*4) return null;
  let left=width, top=height, right=-1, bottom=-1, count=0;
  for (let y=0, i=0; y<height; y++) for (let x=0; x<width; x++, i+=4) {
    const alpha=data[i+3]/255;
    if (255-(255-Math.min(data[i],data[i+1],data[i+2]))*alpha >= 245) continue;
    left=Math.min(left,x); top=Math.min(top,y); right=Math.max(right,x); bottom=Math.max(bottom,y); count++;
  }
  if (count < 16 || right-left < 2 || bottom-top < 2) return null;
  const padding=Math.max(16,Math.ceil(Math.max(right-left+1,bottom-top+1)*.04));
  return [Math.max(0,left-padding)/width, Math.max(0,top-padding)/height,
    Math.min(width,right+1+padding)/width, Math.min(height,bottom+1+padding)/height];
}

// Normalised full-image coordinates remain the source of truth. Rotate only
// the viewport and expand it to retain a restored/saved selection outside it.
function zoneViewport(bounds, rotation=0, rect=null) {
  const [x,y,x2,y2]=bounds ?? [0,0,1,1];
  const view=rotation===90 ? [1-y2,x,1-y,x2] : rotation===180 ? [1-x2,1-y2,1-x,1-y]
    : rotation===270 ? [y,1-x2,y2,1-x] : [x,y,x2,y2];
  return rect ? [Math.min(view[0],rect[0]),Math.min(view[1],rect[1]),Math.max(view[2],rect[2]),Math.max(view[3],rect[3])] : view;
}

// Display-space helpers keep movement separate from resizing.
function adjustZone(rect, dx, dy, resize, minimum, bounds=[0,0,1,1]) {
  const [x,y,x2,y2]=rect, [mw,mh]=minimum;
  if (resize) return [x,y,Math.min(bounds[2],Math.max(x+mw,x2+dx)),Math.min(bounds[3],Math.max(y+mh,y2+dy))];
  const w=x2-x,h=y2-y,nx=Math.max(bounds[0],Math.min(bounds[2]-w,x+dx)),ny=Math.max(bounds[1],Math.min(bounds[3]-h,y+dy));
  return [nx,ny,nx+w,ny+h];
}
function zonePillPosition(rect, width, height, pillWidth, pillHeight, gap=6, horizontalOverflow=14) {
  const [x,y,x2]=rect;
  // Use the map frame's free margin, keeping six screen pixels to the card
  // edge. The pill stays above the zone using the existing space above the map.
  const left=Math.max(-horizontalOverflow,Math.min(width+horizontalOverflow-pillWidth,(x+x2)*width/2-pillWidth/2));
  return [left,y*height-pillHeight-gap];
}

// Presentation only: robot geometry and minimum sizes remain metric.
function zoneDimensionText(widthCm, heightCm, lengthUnit) {
  const imperial = ['mi', 'ft', 'in', 'yd'].includes(lengthUnit);
  const divisor = imperial ? 2.54 : 1;
  return `${Math.round(widthCm/divisor)} \u00d7 ${Math.round(heightCm/divisor)} ${imperial ? 'in' : 'cm'}`;
}


function dysonCleaningModeActions(mode) {
  return mode === 'Vacuum' ? ['VACUUMING'] : mode === 'Mop' ? ['MOPPING']
    : mode === 'Vacuum and Mop' ? ['VACUUMING_AND_MOPPING']
    : mode === 'Vacuum then Mop' ? ['VACUUMING', 'MOPPING'] : [];
}

// Shared Dyson presentation policy. Native modes and field identities belong
// here; the card only renders the resulting descriptors.
function dysonRoomPresentation(room, draft = {}, config = {}) {
  const mode = draft.cleaning_mode ?? room.settings?.cleaning_mode?.value;
  return {
    summary: mode ?? 'Room settings unavailable',
    issue: room.roomId ? null : 'Room ID unavailable. Check the updated integration and refresh rooms.',
    fields: Object.entries(ROOM_FIELDS).filter(([key]) => room.settings?.[key]).map(([key, label]) => ({
      key, label, wide: key === 'cleaning_mode',
      control: key === 'cleaning_mode' ? 'select' : key === 'mop_repetitions' ? 'segments' : 'slider',
      optionLabels: key === 'mop_repetitions' ? { 'One Pass':'1×', 'Two Passes':'2×' } : {},
      omitted: !config.always_show_all_settings &&
        ((mode === 'Vacuum' && key === 'water_level') || (mode === 'Mop' && key === 'cleaning_strategy')),
    })),
  };
}


// Keep backend identities, telemetry and action policy inside this adapter.
// The local scope also isolates implementation names in the dependency-free bundle.
const spotScrubAdapter = (() => {
const DOMAIN = 'dyson_spot_scrub';
// A missing map ID remains compatible with integrations that do not expose it.
const roomContext = (hass, entity) => JSON.stringify([entity, hass?.states?.[entity]?.attributes?.map_id == null ? null : String(hass.states[entity].attributes.map_id)]);

// Entity IDs are user-editable. Match registry identity within ONE integration device.
function discover(hass, registry, config, previousRooms = []) {
  const issues = [];
  const context = roomContext(hass, config.entity);
  const vacuum = registry.find(e => e.entity_id === config.entity && e.platform === DOMAIN && !e.disabled_by);
  if (!vacuum?.device_id) return { rooms: [], issues: ['The Dyson device was not found in the entity registry.'] };
  const entries = registry.filter(e => e.device_id === vacuum.device_id && e.platform === DOMAIN && !e.disabled_by);
  const serial = String(vacuum.unique_id ?? '').replace(/_vacuum$/, '');
  const pick = (explicit, suffix, domain) => {
    const candidates = entries.filter(e => e.entity_id.startsWith(`${domain}.`) && (explicit ? e.entity_id === explicit : e.unique_id === `${serial}_${suffix}`));
    return candidates.length === 1 ? candidates[0].entity_id : undefined;
  };
  const cameraEntity = pick(config.camera_entity, 'floor_map', 'camera');
  const batteryEntity = pick(undefined, 'battery', 'sensor');
  const chargingEntity = pick(undefined, 'charging', 'binary_sensor');
  const names = hass.states[config.entity]?.attributes?.rooms;
  if (!Array.isArray(names) || !names.length || names.some(n => typeof n !== 'string')) issues.push('The Dyson room list is not currently available.');
  const rooms = (Array.isArray(names) ? names.filter(n => typeof n === 'string') : []).flatMap(name => {
    const explicit = config.room_entities?.[name];
    const uid = `${serial}_room_${name.toLowerCase().replaceAll(' ', '_')}`;
    const allMatches = registry.filter(e => e.device_id === vacuum.device_id && e.platform === DOMAIN && e.entity_id.startsWith('switch.') && (explicit ? e.entity_id === explicit : e.unique_id === uid));
    if (allMatches.length === 1 && allMatches[0].disabled_by) return [];
    const matches = allMatches.filter(e => !e.disabled_by);
    if (matches.length !== 1) return [{ name, entity: '', available: false, error: 'Room switch mapping is ambiguous' }];
    const entry = matches[0];
    const settings = {};
    const roomIds = new Set();
    for (const key of Object.keys(ROOM_FIELDS)) {
      const candidates = entries.filter(e => e.entity_id.startsWith('select.') && e.unique_id === `${entry.unique_id}_${key}`);
      if (candidates.length !== 1) continue;
      const entity = candidates[0].entity_id, state = hass.states[entity];
      const previous = previousRooms.find(r => r.entity === entry.entity_id && r.context === context);
      const prior = previous?.settings?.[key]?.entity === entity ? previous.settings[key] : undefined;
      const nativeId = state?.attributes?.room_id ?? (!available(state) ? previous?.roomId : undefined);
      const options = state?.attributes?.options;
      if (nativeId !== undefined && nativeId !== null && String(nativeId) !== '') roomIds.add(String(nativeId));
      // Presence in the registry defines support; connectivity defines usability.
      settings[key] = { entity, value: state?.state,
        options: Array.isArray(options) ? options.filter(o => typeof o === 'string') : (!available(state) ? prior?.options ?? [] : []),
        available: hass.connected !== false && available(state) };
    }
    const roomId = roomIds.size === 1 ? [...roomIds][0] : undefined;
    return [{ name, key:entry.entity_id, entity: entry.entity_id, context, roomId, settings, available: available(hass.states[entry.entity_id]), excluded: config.excluded_rooms.includes(entry.entity_id) }];
  });
  const ids = rooms.map(r => r.entity).filter(Boolean);
  if (new Set(ids).size !== ids.length) issues.push('Multiple rooms map to the same switch.');
  const rank = id => { const i = config.room_order.indexOf(id); return i < 0 ? Number.MAX_SAFE_INTEGER : i; };
  rooms.sort((a, b) => rank(a.entity) - rank(b.entity));
  return { rooms, cameraEntity, batteryEntity, chargingEntity, issues };
}

function batteryStatus(hass, model) {
  const battery = hass?.states?.[model?.batteryEntity];
  const charging = hass?.states?.[model?.chargingEntity];
  const connected = hass?.connected !== false;
  const raw = battery?.state;
  const value = (typeof raw === 'string' && raw.trim() !== '') || typeof raw === 'number' ? Number(raw) : NaN;
  const percent = connected && available(battery) && Number.isFinite(value) && value >= 0 && value <= 100 ? Math.round(value) : null;
  const chargeState = connected && available(charging) && ['on', 'off'].includes(charging.state) ? charging.state : null;
  const level = percent === null ? 'unknown' : percent < 20 ? 'low' : percent < 50 ? 'medium' : 'high';
  const label = `${percent === null ? 'Battery level unavailable' : `Battery: ${percent}%`}. ${chargeState === 'on' ? 'Charging' : chargeState === 'off' ? 'Not charging' : 'Charging status unavailable'}.`;
  return { percent, charging: chargeState === 'on', level, label };
}

// Only the integration converts labels to Dyson protocol values. One HA action
// receives the complete draft; never fan out to select.select_option here.
const draftRequests = new Set();
async function sendRoomDraft({ hass, model, config, selected = [], draft = {}, start = false, context = roomContext(hass, config.entity) }) {
  if (context !== roomContext(hass, config.entity)) throw new UiError('A room in your draft is unavailable or ambiguous. Review or discard the draft.');
  const service = start ? 'start_rooms_with_settings' : 'save_room_settings';
  if (hass?.connected === false) throw new UiError('Home Assistant is not connected.');
  if (!hass.services?.[DOMAIN]?.[service]) throw new UiError('Update the Dyson integration: {action} is unavailable.', { action: `${DOMAIN}.${service}` });
  const vacuum = hass.states[config.entity];
  if (!available(vacuum)) throw new UiError('The robot is unavailable.');
  if (start && !['docked', 'idle'].includes(vacuum.state) && !(vacuum.state === 'error' && vacuum.attributes?.ready_to_start === true)) throw new UiError('Start is only available when the Dyson is ready (docked or idle).');
  if (start && startBlockReason(hass, config.entity)) throw new UiError(startBlockReason(hass, config.entity));
  const byId = new Map();
  for (const room of model.rooms) {
    if (!room.roomId) continue;
    const list = byId.get(room.roomId) ?? [];
    list.push(room); byId.set(room.roomId, list);
  }
  const resolve = id => {
    const rooms = byId.get(id);
    if (rooms?.length !== 1 || !rooms[0].available || rooms[0].excluded) throw new UiError('A room in your draft is unavailable or ambiguous. Review or discard the draft.');
    const room = rooms[0];
    const liveIds = new Set(Object.values(room.settings ?? {}).flatMap(field => {
      const state = hass.states[field.entity];
      const nativeId = state?.attributes?.room_id;
      return available(state) && nativeId != null && String(nativeId) !== '' ? [String(nativeId)] : [];
    }));
    if (room.context !== context || liveIds.size !== 1 || !liveIds.has(String(id)))
      throw new UiError('A selected room has no stable room ID. Refresh rooms and check the integration.');
    return room;
  };
  const settings = {};
  for (const [id, values] of Object.entries(draft)) {
    const room = resolve(id);
    for (const [key, value] of Object.entries(values)) {
      const field = room.settings?.[key];
      if (!field || !available(hass.states[field.entity]) || !field.options.includes(value)) throw new UiError('{setting} is no longer available for {room}.', { setting: { key: ROOM_FIELDS[key] ?? key }, room: room.name });
      if (hass.states[field.entity].state !== value) (settings[id] ??= {})[key] = value;
    }
  }
  const rooms = start ? selected.map(entity => {
    const room = model.rooms.find(r => roomKey(r) === entity);
    if (!room?.roomId) throw new UiError('A selected room has no stable room ID. Refresh rooms and check the integration.');
    return resolve(room.roomId);
  }) : [];
  if (start && (!rooms.length || new Set(rooms.map(r => r.roomId)).size !== rooms.length)) throw new UiError('Select at least one room without duplicates.');
  if (draftRequests.has(config.entity)) throw new UiError('An action for this Dyson is already running in this browser.');
  if (!start && !Object.keys(settings).length) return { rooms: [], settings, sent: false };
  const data = { entity_id: config.entity, room_settings: settings };
  if (start) data.room_ids = rooms.map(r => r.roomId);
  draftRequests.add(config.entity);
  try { await hass.callService(DOMAIN, service, data); }
  finally { draftRequests.delete(config.entity); }
  return { rooms: rooms.map(r => ({ entity_id: r.entity, room_id: r.roomId, name: r.name })), settings, sent: true };
}

const DOCK_PHASES = {
  WASHING_MOP: ['Cleaning mop roller', 'mdi:waves'],
  DRYING_MOP: ['Drying mop roller', 'mdi:weather-windy'],
  COLLECTING_DUST: ['Emptying dust bin', 'mdi:delete-empty-outline']
};

function dockBusy(hass, entity) {
  const state = hass?.states?.[entity];
  return hass?.connected !== false && available(state) && Object.hasOwn(DOCK_PHASES, state.attributes?.dock_state);
}

// A new cleaning request lets the integration cancel roller drying automatically.
function dockBlocksStart(hass, entity) {
  return dockBusy(hass, entity) && hass.states[entity].attributes.dock_state !== 'DRYING_MOP';
}

// Prefer the integration's explicit veto; keep legacy dock checks as fallback.
function startBlockReason(hass, entity) {
  const attrs = hass?.states?.[entity]?.attributes ?? {};
  if (attrs.ready_to_start === false) {
    return {
      disconnected: 'Robot disconnected',
      robot_fault: 'Robot needs attention',
      washing_mop: 'Cleaning mop roller',
      emptying_bin: 'Emptying dust bin',
      mapping_or_navigation: 'Mapping / navigation in progress',
      returning_or_finishing: 'Returning to dock / finishing cleanup',
      cleaning_job_active: 'A cleaning job is still active',
      map_switching: 'Wait for the map switch to finish before starting a clean.',
      waiting_for_ready_state: 'Waiting for the robot to be ready'
    }[attrs.start_block_reason] ?? 'The integration is not ready to start a new clean';
  }
  return dockBlocksStart(hass, entity) ? 'Wait for the dock cycle to finish before starting a clean' : null;
}

// Report live telemetry, never the selected mode or the colours of old map paths.
function activityStatus(hass, entity, pendingStart = false) {
  const state = hass?.states?.[entity];
  const view = cleaningView(hass, entity, pendingStart);
  const notice = available(state) && hass?.connected !== false && state.state !== 'error'
    && state.attributes?.ready_to_start === false && state.attributes?.start_block_reason === 'map_switching'
    ? startBlockReason(hass,entity) : null;
  const result = (text, icon = 'mdi:robot-vacuum', drying = false) => ({ text, icon, drying,
    ...(notice ? {notice} : {}) });
  if (!available(state) || hass?.connected === false) return result('Robot unavailable', 'mdi:alert-circle-outline');
  if (state.state === 'error') return result('Robot needs attention', 'mdi:alert-circle-outline');
  if (state.state === 'paused') return result('Paused', 'mdi:pause');
  if (dockBusy(hass, entity)) {
    const phase = state.attributes.dock_state;
    return result(...DOCK_PHASES[phase], phase === 'DRYING_MOP');
  }
  if (state.state === 'cleaning') {
    const modes = { VACUUMING: 'Vacuuming', MOPPING: 'Mopping', VACUUMING_AND_MOPPING: 'Vacuuming and mopping' };
    return result(modes[state.attributes?.full_clean_action] ?? 'Cleaning');
  }
  if (state.state === 'returning') return result('Returning / mapping', 'mdi:home-import-outline');
  const blocked = startBlockReason(hass, entity);
  if (blocked && blocked !== notice) return result(blocked, 'mdi:timer-sand');
  return view.active ? result(view.title) : notice ? {notice} : null;
}

// Confirmation and completion use positive telemetry, independently of views
// retained for a return trip, fault or temporary loss of robot status.
function confirmsCleaning(hass, entity) {
  const state = hass?.states?.[entity];
  return hass?.connected !== false && available(state) && ['cleaning','paused'].includes(state.state);
}
function completedCleaning(hass, entity) {
  const state = hass?.states?.[entity];
  return hass?.connected !== false && available(state) && ['idle','docked'].includes(state.state)
    && state.attributes?.ready_to_start === true && !dockBlocksStart(hass,entity);
}
function cleaningView(hass, entity, pendingStart = false) {
  const state = hass?.states?.[entity];
  if (!available(state) || hass?.connected === false) return { active: true, title: 'Robot unavailable', detail: 'Waiting for a connection to the robot.', live: false };
  const states = {
    cleaning: ['Cleaning session active', ''],
    paused: ['Cleaning session paused', ''],
    returning: ['Robot returning', 'The integration is reporting a return or mapping operation.'],
    error: ['Robot needs attention', 'Check the robot or the Dyson app for details.']
  };
  // A retained fault does not imply an active job when the integration permits a new start.
  // Keep pending starts in the session view until fresh robot telemetry arrives.
  if (state.state === 'error' && state.attributes?.ready_to_start === true) {
    return pendingStart
      ? { active: true, title: 'Starting clean', detail: 'Waiting for the robot to report its status.', live: false }
      : { active: false, live: false };
  }
  if (states[state.state]) return { active: true, title: states[state.state][0], detail: states[state.state][1], live: true };
  if (pendingStart) return { active: true, title: 'Starting clean', detail: 'Waiting for the robot to report its status.', live: false };
  if (['docked', 'idle'].includes(state.state)) {
    // HA can already report idle/docked while the integration still reports
    // return travel. Keep its view and map, without confirming a new Start.
    if (state.attributes?.ready_to_start === false && state.attributes?.start_block_reason === 'returning_or_finishing'
      && !dockBusy(hass,entity)) return { active:true, live:false, returning:true, title:'Robot returning', detail:'' };
    return { active: false, live: false };
  }
  return { active: true, title: 'Waiting for robot status', detail: 'The robot is not reporting a ready state.', live: false };
}

// Display the integration's last confirmed sample; do not invent elapsed time.
function dryingTelemetry(hass, entity, registry = []) {
  const state = hass?.states?.[entity];
  if (hass?.connected === false || !available(state) || state.attributes?.dock_state !== 'DRYING_MOP') return null;
  // A registered but disabled, ambiguous or unavailable sensor must not revive stale legacy data.
  const matches = deviceEntities(registry, entity, 'sensor', 'drying_remaining');
  if (matches.length) {
    if (matches.length !== 1 || matches[0].disabled_by) return null;
    const sensor = hass.states[matches[0].entity_id];
    if (!available(sensor) || typeof sensor.state !== 'string' || !sensor.state.trim()) return null;
    return { remaining: Number(sensor.state), total: sensor.attributes?.total_seconds };
  }
  return { remaining: state.attributes.drying_remaining_seconds, total: state.attributes.drying_total_seconds };
}

function dryingRemainingTime(hass, entity, registry = []) {
  const seconds = dryingTelemetry(hass, entity, registry)?.remaining;
  if (!Number.isFinite(seconds) || seconds < 0) return null;
  const minutes = Math.ceil(seconds / 60);
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}

// Fraction of the configured drying duration still remaining, from confirmed telemetry.
function dryingRemainingPercent(hass, entity, registry = []) {
  if (dryingRemainingTime(hass, entity, registry) === null) return null;
  const { total, remaining } = dryingTelemetry(hass, entity, registry);
  if (!Number.isFinite(total) || total <= 0 || remaining > total) return null;
  return remaining / total * 100;
}

function supportsRoomSkip(hass) {
  return !!hass?.services?.[DOMAIN]?.skip_current_room;
}

function canControl(hass, entity, action) {
  const state = hass?.states?.[entity];
  if (action === 'cancel_drying') return !!(hass?.connected !== false && available(state) &&
    state.attributes?.dock_state === 'DRYING_MOP' && hass.services?.[DOMAIN]?.cancel_drying);
  // The backend validates the room-cleaning mode, which it does not expose to HA.
  if (action === 'skip_current_room') return !!(supportsRoomSkip(hass) &&
    hass?.connected !== false && available(state) && !dockBusy(hass, entity) &&
    ['cleaning', 'paused'].includes(state.state));
  const feature = { pause: 4, start: 8192, return_to_base: 16 }[action];
  const allowedStates = { pause: ['cleaning'], start: ['paused'], return_to_base: ['cleaning', 'paused', 'returning', 'error'] }[action] ?? [];
  return !!(feature && hass?.connected !== false && available(state) &&
    !dockBusy(hass, entity) &&
    allowedStates.includes(state.state) &&
    (Number(state.attributes?.supported_features) & feature) && hass.services?.vacuum?.[action]);
}

async function controlCleaning(hass, entity, action) {
  if (!canControl(hass, entity, action)) throw new UiError('This action is not available for the current robot state.');
  // Queue cancellation belongs to the integration. Do not toggle room switches here.
  await hass.callService(['cancel_drying', 'skip_current_room'].includes(action) ? DOMAIN : 'vacuum', action, { entity_id: entity });
}

const CONSUMABLES = [
  ['brushBar', 'Brush bar'], ['mopRoller', 'Mop roller'], ['mopPad', 'Mop pad'],
  ['sideBrushes', 'Side brushes'], ['robotFilter', 'Robot filter'],
  ['dockFilter', 'Dock filter'], ['cleaningSolution', 'Cleaning solution']
];

function consumableStatus(hass, registry, entity) {
  const vacuum = registry.find(e => e.entity_id === entity && e.platform === DOMAIN && !e.disabled_by);
  const serial = String(vacuum?.unique_id ?? '').replace(/_vacuum$/, '');
  const suffixes = { brushBar:'brush_bar_usage', mopRoller:'mop_roller_usage', mopPad:'mop_pad_usage', sideBrushes:'side_brushes_usage', robotFilter:'robot_filter_usage', dockFilter:'dock_filter_usage', cleaningSolution:'cleaning_solution' };
  return CONSUMABLES.map(([type, name]) => {
    const sensors = vacuum?.device_id ? registry.filter(e => e.platform === DOMAIN && e.device_id === vacuum.device_id && !e.disabled_by && e.entity_id.startsWith('sensor.')) : [];
    const exact = sensors.filter(e => e.unique_id === `${serial}_consumable_${suffixes[type]}`);
    // Identity takes precedence, including when its sensor is temporarily unavailable.
    const candidates = exact.length ? exact : sensors.filter(e => hass?.states?.[e.entity_id]?.attributes?.consumable_type === type);
    const state = candidates.length === 1 ? hass?.states?.[candidates[0].entity_id] : null;
    const live = hass?.connected !== false && available(state);
    if (type === 'cleaningSolution') {
      const value = live && state.attributes?.value_kind === 'refill_status' ? state.state : null;
      return { type, name, supported: candidates.length === 1, remaining: null, level: 'unknown', refillStatus: value, text: value === 'ok' ? 'Ready to use' : value === 'refill_required' ? 'Refill required' : 'Unavailable' };
    }
    const raw = state?.state;
    const usage = typeof raw === 'number' || (typeof raw === 'string' && raw.trim() !== '') ? Number(raw) : NaN;
    const remaining = live && state.attributes?.value_kind === 'usage_percent' && Number.isFinite(usage) && usage >= 0 && usage <= 100 ? Math.round((100 - usage) * 10) / 10 : null;
    return { type, name, supported: candidates.length === 1, remaining, level: remaining === null ? 'unknown' : remaining <= 10 ? 'low' : remaining <= 25 ? 'medium' : 'high', text: remaining === null ? 'Unavailable' : `${remaining}% remaining` };
  });
}


const ROBOT_FIELDS = [
  ['voice_prompts', 'Voice prompts', 'switch'],
  ['volume', 'Volume', 'number', 'voice_prompts'],
  ['child_lock', 'Child lock', 'switch'],
  ['do_not_disturb', 'Do not disturb', 'switch'],
  ['do_not_disturb_start', 'Start time', 'time', 'do_not_disturb'],
  ['do_not_disturb_end', 'End time', 'time', 'do_not_disturb'],
];
function robotSettings(hass, registry, entity) {
  const fields = ROBOT_FIELDS.map(([key, label, domain, parent]) => {
    const matches = deviceEntities(registry, entity, domain, `setting_${key}`).filter(e => !e.disabled_by);
    const id = matches.length === 1 ? matches[0].entity_id : undefined;
    const state = hass?.states?.[id], value = state?.state;
    const valid = domain === 'switch' ? ['on', 'off'].includes(value) : domain === 'number'
      ? value !== '' && Number.isFinite(Number(value)) && Number(value) >= 0 && Number(value) <= 100
      : /^([01]\d|2[0-3]):[0-5]\d(:00)?$/.test(value || '');
    const service = domain === 'switch' ? hass?.services?.switch?.turn_on && hass?.services?.switch?.turn_off : hass?.services?.[domain]?.set_value;
    return { key, label, domain, parent, entity:id, supported:!!id, value, available:hass?.connected !== false && available(state) && valid && !!service };
  });
  return fields.map(field => ({ ...field, enabled:!field.parent || fields.some(p => p.key === field.parent && p.available && p.value === 'on') }));
}
async function changeRobotSetting(hass, registry, entity, key, value) {
  const field = robotSettings(hass, registry, entity).find(f => f.key === key);
  if (!field?.available || !field.enabled) throw new UiError('This robot setting is unavailable.');
  if (field.domain === 'switch') {
    if (typeof value !== 'boolean') throw new UiError('Invalid robot setting.');
    return hass.callService('switch', value ? 'turn_on' : 'turn_off', { entity_id:field.entity });
  }
  if (field.domain === 'number') {
    if (typeof value !== 'number' || !Number.isInteger(value) || value < 0 || value > 100 || value % 10) throw new UiError('Invalid robot setting.');
    return hass.callService('number', 'set_value', { entity_id:field.entity, value });
  }
  if (typeof value !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) throw new UiError('Invalid robot setting.');
  return hass.callService('time', 'set_value', { entity_id:field.entity, time:`${value}:00` });
}

const STATION_FIELDS = [
  ['hot_water_mopping', 'Hot water mopping', 'switch'],
  ['cleaning_solution', 'Cleaning solution', 'switch'],
  ['extended_roller_preparation', 'Extended roller preparation', 'switch'],
  ['hot_water_self_cleaning', 'Hot water self-cleaning', 'switch'],
  ['self_cleaning_frequency', 'Self-cleaning frequency', 'select'],
  ['roller_drying_duration', 'Roller drying duration', 'select']
];

const STATION_ACTIONS = [
  ['empty_bin', 'Empty dust bin'],
  ['wash_mop', 'Wash mop roller'],
  ['dry_mop', 'Dry mop roller']
];

function deviceEntities(registry, entity, domain, suffix) {
  const vacuum = registry.find(e => e.entity_id === entity && e.platform === DOMAIN && !e.disabled_by);
  const serial = String(vacuum?.unique_id ?? '').replace(/_vacuum$/, '');
  return vacuum?.device_id ? registry.filter(e => e.platform === DOMAIN && e.device_id === vacuum.device_id && e.entity_id.startsWith(`${domain}.`) && e.unique_id === `${serial}_${suffix}`) : [];
}

function stationActions(hass, registry, entity) {
  return STATION_ACTIONS.map(([key, label]) => {
    const matches = deviceEntities(registry, entity, 'button', key);
    const id = matches.length === 1 && !matches[0].disabled_by ? matches[0].entity_id : undefined;
    const state = hass?.states?.[id];
    // Button states are timestamps, or unknown before the first press.
    return { key, label, entity: id, supported: !!id, available: hass?.connected !== false && !!state && state.state !== 'unavailable' && !state.attributes?.restored && !!hass?.services?.button?.press };
  });
}

async function pressStationAction(hass, registry, entity, key) {
  const action = stationActions(hass, registry, entity).find(item => item.key === key);
  if (!action?.available) throw new UiError('This station action is unavailable.');
  await hass.callService('button', 'press', { entity_id: action.entity });
}

function stationSettings(hass, registry, entity) {
  const vacuum = registry.find(e => e.entity_id === entity && e.platform === DOMAIN && !e.disabled_by);
  const serial = String(vacuum?.unique_id ?? '').replace(/_vacuum$/, '');
  return STATION_FIELDS.map(([key, label, domain]) => {
    const matches = vacuum?.device_id ? registry.filter(e => e.platform === DOMAIN && e.device_id === vacuum.device_id && !e.disabled_by && e.entity_id.startsWith(`${domain}.`) && e.unique_id === `${serial}_station_${key}`) : [];
    const id = matches.length === 1 ? matches[0].entity_id : undefined;
    const state = hass?.states?.[id];
    const options = Array.isArray(state?.attributes?.options) ? state.attributes.options.filter(v => typeof v === 'string') : [];
    const valid = domain === 'switch' ? ['on', 'off'].includes(state?.state) : options.includes(state?.state);
    const service = domain === 'switch' ? hass?.services?.switch?.turn_on && hass?.services?.switch?.turn_off : hass?.services?.select?.select_option;
    return { key, label, domain, entity: id, supported: !!id, value: state?.state, options, available: hass?.connected !== false && available(state) && valid && !!service };
  });
}

async function changeStationSetting(hass, registry, entity, key, value) {
  const field = stationSettings(hass, registry, entity).find(f => f.key === key);
  if (!field?.available) throw new UiError('This station setting is unavailable.');
  if (field.domain === 'switch') {
    if (typeof value !== 'boolean') throw new UiError('Invalid station switch value.');
    await hass.callService('switch', value ? 'turn_on' : 'turn_off', { entity_id: field.entity });
  } else {
    if (!field.options.includes(value)) throw new UiError('Invalid station option.');
    await hass.callService('select', 'select_option', { entity_id: field.entity, option: value });
  }
}

// Mirror the integration's current RB05-only zone support. Product 804 covers
// Spot+Scrub AI and R3. Other models need an integration capability contract first.
function supportsZoneDevice(registry, devices, entity) {
  const vacuum = registry.find(e => e.entity_id === entity && e.platform === DOMAIN && !e.disabled_by);
  const device = devices.find(d => d.id === vacuum?.device_id);
  return /^(804[A-Z]?|RB05)$/i.test(String(device?.model ?? ''));
}

// Only expose protocol values both understood by the zone adapter and offered
// by this device's room selects. This restricts options, not zone-model support.
const ZONE_CHOICES = {
  mode: [['Vacuum','vacuum'], ['Vacuum and Mop','vacuumAndMop'], ['Mop','mop'], ['Vacuum then Mop','vacuumThenMop']],
  strategy: [['Auto','auto'], ['Boost','boost'], ['Quiet','quiet'], ['Quick','quick']],
  water: [['Very Low','veryLow'], ['Low','low'], ['Medium','medium'], ['High','high']],
  passes: [['One Pass',1], ['Two Passes',2]],
};
function zoneDeviceOptions(rooms) {
  const keys = { mode:'cleaning_mode', strategy:'cleaning_strategy', water:'water_level', passes:'mop_repetitions' };
  return Object.fromEntries(Object.entries(keys).map(([key, field]) => {
    const fields = rooms.map(r => r.settings?.[field]).filter(Boolean);
    const options = ZONE_CHOICES[key].filter(([label]) => fields.length && fields.every(f => f.options.includes(label)));
    return [key, { supported: fields.length > 0, available: fields.length > 0 && fields.every(f => f.available), options }];
  }));
}

function vacuumEntries(registry) {
  return registry.filter(e => e.platform === DOMAIN && !e.disabled_by && e.entity_id.startsWith('vacuum.'));
}
function cameraEntries(registry, entity) {
  const device = registry.find(e => e.entity_id === entity)?.device_id;
  return registry.filter(e => e.platform === DOMAIN && !e.disabled_by && e.device_id === device && e.entity_id.startsWith('camera.'));
}
function defaultEntity(hass) {
  const entry = Object.values(hass.entities ?? {}).find(e => e.platform === DOMAIN && e.entity_id.startsWith('vacuum.'));
  return entry?.entity_id ?? Object.keys(hass.states).find(id => id.startsWith('vacuum.') && Array.isArray(hass.states[id].attributes.rooms)) ?? '';
}
function roomSelectionState(hass, entity) { return hass.states[entity]?.state; }
function hasRoomList(hass, entity) { return Array.isArray(hass.states[entity]?.attributes?.rooms); }
function roomActionAvailable(hass, start) { return !!hass?.services?.[DOMAIN]?.[start ? 'start_rooms_with_settings' : 'save_room_settings']; }
function roomPlanningState(hass, registry, config, model) {
  const saveAvailable = roomActionAvailable(hass, false), startAvailable = roomActionAvailable(hass, true);
  const ready = hass?.connected !== false && available(hass?.states?.[config.entity])
    && vacuumEntries(registry).some(entry => entry.entity_id === config.entity);
  const blocked = model.startBlockReason || startBlockReason(hass, config.entity);
  return { supportsSave:true, supportsStart:true, ordered:true,
    canSave:ready && saveAvailable, canStart:ready && startAvailable && !blocked,
    notice:model.startBlockReason || (!saveAvailable || !startAvailable
      ? 'The updated Dyson integration actions are not available. Reload the integration and refresh this dashboard.' : null) };
}
function mapId(hass, entity) { return hass?.states?.[entity]?.attributes?.map_id; }
function mapPicture(hass, entity) { return hass?.states?.[entity]?.attributes?.entity_picture; }
// Empirical app prediction, not a measured runtime or a completion deadline.
function planningEstimate({ hass, registry, config, model, selected, draft = {} }) {
  const camera = model?.cameraEntity;
  const activeMap = mapId(hass, config.entity);
  if (!selected?.length || activeMap == null || ['', '0', 'unknown', 'unavailable'].includes(String(activeMap))
      || !trustedCamera(registry, config.entity, camera)
      || !available(hass?.states?.[camera]) || !available(hass?.states?.[config.entity])) return null;
  const areas = hass.states[camera].attributes?.room_areas;
  if (areas?.unit !== 'm\u00b2' || String(areas.map_id) !== String(activeMap)) return null;
  const ids = new Set(), modes = new Set();
  let area = 0, weightedArea = 0;
  for (const key of selected) {
    const matches = model.rooms.filter(room => roomKey(room) === key);
    if (matches.length !== 1) return null;
    const room = matches[0], id = room.roomId;
    if (!room.available || room.excluded || room.context !== roomContext(hass, config.entity)
        || id == null || ids.has(String(id))) return null;
    ids.add(String(id));
    const value = areas.rooms?.[id];
    if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) return null;
    const mode = draft[id]?.cleaning_mode ?? room.settings?.cleaning_mode?.value;
    const passes = draft[id]?.mop_repetitions ?? room.settings?.mop_repetitions?.value;
    if (!room.settings?.cleaning_mode?.available || !room.settings?.mop_repetitions?.available
        || !['Vacuum', 'Mop', 'Vacuum and Mop', 'Vacuum then Mop'].includes(mode) || passes !== 'One Pass') return null;
    modes.add(mode);
    area += value;
    weightedArea += value * (mode === 'Vacuum then Mop' ? 2 : 1);
  }
  if (!Number.isFinite(area) || !Number.isFinite(weightedArea)) return null;
  // Mixed plans are an approximation: one overhead, sequential room areas twice.
  if (modes.size > 1) return Math.round(1 + 1.2 * weightedArea);
  const singleModeMinutes = Math.round(1 + 1.2 * area);
  // Match the observed app preview: double the rounded single-mode estimate.
  return modes.has('Vacuum then Mop') ? 2 * singleModeMinutes - 2 : singleModeMinutes;
}

function estimateTelemetry(hass, entity) {
  const state = hass?.states?.[entity];
  const connected = available(state) && hass?.connected !== false;
  const phase = !connected ? 'waiting' : state.state === 'paused' ? 'paused'
    : state.state === 'cleaning' && !dockBusy(hass,entity) ? 'running' : 'waiting';
  const changedAt = Date.parse(state?.last_changed);
  // HA last_changed is stable through attribute updates, but changes on pause/end.
  const signature = connected && Number.isFinite(changedAt)
    ? JSON.stringify([state.state,changedAt,state.attributes?.dock_state ?? null]) : null;
  return {phase,signature,changedAt:Number.isFinite(changedAt) ? changedAt : null,
    holdForDock:connected && ['WASHING_MOP','COLLECTING_DUST'].includes(state.attributes?.dock_state)};
}

function mapCalibration(hass, entity) { return hass?.states?.[entity]?.attributes?.map_calibration; }
function trustedCamera(registry, entity, camera) {
  const robotEntry = registry.find(e => e.entity_id === entity);
  const cameraEntry = registry.find(e => e.entity_id === camera);
  return !!(robotEntry?.device_id && robotEntry.platform === DOMAIN && cameraEntry?.platform === DOMAIN && robotEntry.device_id === cameraEntry.device_id);
}
function robotTelemetry(hass, entity, camera) {
  const vacuum = hass?.states?.[entity], image = hass?.states?.[camera];
  const attrs = vacuum?.attributes ?? {};
  return { state: vacuum?.state, available: available(vacuum), name: attrs.friendly_name,
    dockState: attrs.dock_state, fault: attrs.fault, faultCode: attrs.fault_code,
    cleaning: hass?.connected !== false && vacuum?.state === 'cleaning' && !Object.hasOwn(DOCK_PHASES, attrs.dock_state),
    bumperColor: available(image) ? image.attributes?.robot_bumper_color : undefined };
}
function cleaningPathColors(hass, entity, camera, registry = []) {
  if (hass?.connected === false || typeof camera !== 'string' || !camera.startsWith('camera.') || !trustedCamera(registry, entity, camera)
      || registry.some(entry => [entity, camera].includes(entry.entity_id) && entry.disabled_by)) return null;
  const state = hass?.states?.[camera];
  return available(state) ? normalizeCleaningPathColors(state.attributes?.cleaning_path_colors) : null;
}
function dockActivity(hass, entity) {
  const phase = hass?.states?.[entity]?.attributes?.dock_state;
  return DOCK_PHASES[phase] ? { text: DOCK_PHASES[phase][0], icon: DOCK_PHASES[phase][1], drying: phase === 'DRYING_MOP' } : null;
}
// Spot+Scrub zone tests confirm mopPasses controls repetitions even for vacuum.
// In vacuumThenMop it repeats only mopping; dryPasses stays at one.
function zoneSettingsPayload(mode, strategy, water, passes) {
  if (!['vacuum','vacuumAndMop','mop','vacuumThenMop'].includes(mode)
      || !['auto','boost','quiet','quick'].includes(strategy)
      || !['veryLow','low','medium','high'].includes(water)
      || ![1,2].includes(passes)) throw new Error('Invalid zone settings');
  return { clean_type:mode, cleaning_strategy:mode==='mop'?'auto':strategy,
    water_level:mode==='vacuum'?'low':water,
    mop_passes:passes, dry_passes:1 };
}


function zoneReady(hass, vacuum, camera, calibration, trusted, preview) {
  const state = hass?.states?.[vacuum], cameraState = hass?.states?.[camera];
  return !!(!preview && trusted && hass?.connected !== false && hass?.services?.[DOMAIN]?.clean_zone
    && state && !['unknown', 'unavailable'].includes(state.state) && state.attributes?.ready_to_start === true
    && cameraState && !['unknown', 'unavailable'].includes(cameraState.state) && validZoneCalibration(calibration)
    && String(mapId(hass, vacuum)) === String(calibration.map_id)
    && String(mapCalibration(hass, camera)?.map_id) === String(calibration.map_id));
}
function supportsMultiZone(hass) {
  return !!hass?.services?.[DOMAIN]?.clean_zones;
}
function zoneAction(request, hass) {
  const { vacuum, calibration, mode, strategy, water, passes } = request;
  const target = zoneTargetPayload(request);
  if (target.rectangles && !supportsMultiZone(hass)) throw new UiError('This action is not available for the current robot state.');
  return { service:target.rectangles ? 'clean_zones' : 'clean_zone',
    data:{ entity_id:vacuum, map_id:calibration.map_id, ...target, ...zoneSettingsPayload(mode, strategy, water, passes) } };
}
function zoneAutomationYaml(request, hass) {
  const { service, data } = zoneAction(request, hass);
  // JSON scalars/arrays are valid YAML and preserve map IDs, signs and precision.
  const scalar = value => Array.isArray(value) ? `[${value.map(n => JSON.stringify(n)).join(', ')}]` : JSON.stringify(value);
  return [`action: ${DOMAIN}.${service}`, 'data:',
    ...Object.entries(data).map(([key,value]) => `  ${key}: ${scalar(value)}`)].join('\n');
}
function startZone(hass, request) {
  const { vacuum, camera, calibration, trusted, preview } = request;
  if (!zoneReady(hass, vacuum, camera, calibration, trusted, preview)) throw new UiError('This action is not available for the current robot state.');
  const { service, data } = zoneAction(request, hass);
  return hass.callService(DOMAIN, service, data);
}

// Integration v2.2.0: sensor metadata is authoritative for selection and per-model
// write capability. Never infer support from globally registered services alone.
const scheduleDays = ['mon','tue','wed','thu','fri','sat','sun'];
function scheduleRoomSettings(raw, roomIds) {
  // Saved settings are optional metadata. Missing/unknown fields must never fall back to
  // general room preferences or become implicit writes on the next edit.
  return Object.fromEntries(roomIds.map(id => [id, Object.fromEntries(Object.keys(ROOM_FIELDS).flatMap(key => {
    const value = raw?.[id]?.[key];
    return typeof value === 'string' && value.trim() ? [[key,value]] : [];
  }))]));
}
function scheduleState(hass, registry, entity) {
  const vacuum = vacuumEntries(registry).find(entry => entry.entity_id === entity);
  const matches = vacuum ? deviceEntities(registry, entity, 'sensor', 'schedules') : [];
  const sensor = matches.length === 1 && !matches[0].disabled_by ? matches[0].entity_id : undefined;
  const state = hass?.states?.[sensor], attrs = state?.attributes ?? {};
  const raw = attrs.schedules;
  const valid = Array.isArray(raw) && raw.every(s => s && Number.isSafeInteger(s.schedule_id) && s.schedule_id > 0
    && typeof s.enabled === 'boolean' && Array.isArray(s.days) && s.days.length > 0 && s.days.every(day => scheduleDays.includes(day))
    && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(s.time) && Array.isArray(s.rooms) && s.rooms.every(name => typeof name === 'string')
    && Array.isArray(s.room_ids) && s.room_ids.length === s.rooms.length && s.room_ids.every(id => typeof id === 'string' && /^\d+$/.test(id))
    && new Set(s.room_ids).size === s.room_ids.length && (s.map_id === null || typeof s.map_id === 'string'))
    && new Set(raw.map(s => s.schedule_id)).size === raw.length;
  const activeMap = mapId(hass, entity) == null ? null : String(mapId(hass, entity));
  const mapKnown = activeMap !== null && /^[1-9]\d*$/.test(activeMap);
  const scoped = attrs.map_id != null;
  const summaryMatches = mapKnown && (scoped ? String(attrs.map_id) === activeMap : valid && raw.every(s => s.map_id === activeMap));
  const readable = !!sensor && hass?.connected !== false && available(state) && valid && mapKnown
    && (!scoped || summaryMatches);
  const schedules = readable ? raw.filter(s => s.map_id === activeMap) : [];
  const inSync = summaryMatches ? attrs.in_sync : undefined;
  const canChange = attrs.can_change === true;
  const online = readable && available(hass?.states?.[entity]);
  const selection = mapSelectionState(hass,registry,entity);
  const switching = selection.entity && hass?.states?.[selection.entity]?.attributes?.switching === true;
  return { supported:!!sensor, available:readable, context:roomContext(hass,entity), mapId:activeMap,
    writable:online && !switching && canChange && !!hass?.services?.[DOMAIN]?.set_schedule,
    createSupported:!!sensor && canChange && !!hass?.services?.[DOMAIN]?.set_schedule,
    createReady:mapKnown && !switching,
    deleteSupported:!!sensor && canChange && !!hass?.services?.[DOMAIN]?.delete_schedule,
    schedules:schedules.map(s => ({id:s.schedule_id, enabled:s.enabled, days:[...s.days], time:s.time,
      rooms:[...s.rooms], roomIds:[...s.room_ids], roomSettings:scheduleRoomSettings(s.room_settings,s.room_ids), mapId:s.map_id, repeat:s.repeat})),
    inSync, robotTotal:readable && summaryMatches && /^\d+$/.test(String(state.state)) ? Number(state.state) : null,
    enabledCount:!readable || !summaryMatches ? null : inSync === true ? schedules.filter(schedule => schedule.enabled).length
      : Number.isSafeInteger(attrs.on) && attrs.on >= 0 ? attrs.on : null,
    roomSelectionKnown:true, creationUsesSelectedRooms:true };
}
function scheduleRoomOptions(hass, registry, config, schedule) {
  if (!schedule?.mapId || schedule.mapId !== String(mapId(hass, config.entity))) return null;
  const model = discover(hass, registry, config);
  return model.rooms.filter(room => room.available && !room.excluded && room.roomId
    && model.rooms.filter(other => other.roomId === room.roomId).length === 1);
}
async function setSchedule({ hass, registry, config, id, days, time, enabled, selected = [], draft = {}, context, roomPlan }) {
  const state = scheduleState(hass, registry, config.entity);
  if (!state.writable) throw new UiError('Schedules are unavailable. Check the robot connection and integration.');
  const data = {entity_id:config.entity};
  if (id !== undefined) {
    if (!Number.isSafeInteger(id) || !state.schedules.some(s => s.id === id)) throw new UiError('This schedule is no longer available. Refresh the schedule list.');
    data.schedule_id = id;
  }
  if (days !== undefined || time !== undefined || id === undefined) {
    if (!Array.isArray(days) || !days.length || days.some(day => !scheduleDays.includes(day))
        || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) throw new UiError('Choose at least one weekday and a valid time.');
    data.days = scheduleDays.filter(day => days.includes(day)); data.time = time;
  }
  if (enabled !== undefined) {
    if (typeof enabled !== 'boolean') throw new UiError('Invalid schedule state.');
    data.enabled = enabled;
  }
  if (id === undefined || roomPlan !== undefined) {
    if (!state.createReady || context !== roomContext(hass, config.entity)) throw new UiError('The room plan changed. Close the dialog and review your room settings.');
    const schedule = state.schedules.find(s => s.id === id);
    if (id !== undefined && !scheduleRoomOptions(hass,registry,config,schedule)) throw new UiError('The room plan changed. Close the dialog and review your room settings.');
    const model = discover(hass, registry, config);
    const resolve = roomId => {
      const matches = model.rooms.filter(room => room.roomId === roomId);
      const room = matches.length === 1 ? matches[0] : null;
      if (!room?.available || room.excluded || room.context !== context) throw new UiError('A room in your draft is unavailable or ambiguous. Review or discard the draft.');
      const liveIds = new Set(Object.values(room.settings).flatMap(field => {
        const source = hass.states[field.entity];
        return available(source) && source.attributes?.room_id != null ? [String(source.attributes.room_id)] : [];
      }));
      if (liveIds.size !== 1 || !liveIds.has(roomId)) throw new UiError('A selected room has no stable room ID. Refresh rooms and check the integration.');
      return room;
    };
    const roomIds = id !== undefined ? roomPlan?.roomIds : selected.map(entity => {
      const room = model.rooms.find(room => room.entity === entity);
      if (!room?.roomId) throw new UiError('A selected room has no stable room ID. Refresh rooms and check the integration.');
      return resolve(room.roomId).roomId;
    });
    if (!Array.isArray(roomIds) || !roomIds.length || roomIds.some(roomId => typeof roomId !== 'string') || new Set(roomIds).size !== roomIds.length) throw new UiError('Select at least one room without duplicates.');
    // Existing rooms can be retained/reordered even if their switch was disabled.
    // Added rooms and changed settings must resolve against this map's live entities.
    for (const roomId of roomIds) if (id === undefined || !schedule.roomIds.includes(roomId)) resolve(roomId);
    const settings = {};
    for (const [roomId, values] of Object.entries(id === undefined ? draft : roomPlan.settings ?? {})) {
      if (id !== undefined && !roomIds.includes(roomId)) throw new UiError('A room in your draft is unavailable or ambiguous. Review or discard the draft.');
      const room = resolve(roomId);
      for (const [key, value] of Object.entries(values)) {
        const field = room.settings[key];
        if (!Object.hasOwn(ROOM_FIELDS,key) || !field?.available || !field.options.includes(value)) throw new UiError('A room in your draft is unavailable or ambiguous. Review or discard the draft.');
        (settings[roomId] ??= {})[key] = value;
      }
    }
    data.room_ids = roomIds;
    if (Object.keys(settings).length) data.room_settings = settings;
  }
  if (draftRequests.has(config.entity)) throw new UiError('An action for this Dyson is already running in this browser.');
  draftRequests.add(config.entity);
  try { await hass.callService(DOMAIN, 'set_schedule', data); }
  finally { draftRequests.delete(config.entity); }
}
async function deleteSchedule({ hass, registry, config, id }) {
  const state = scheduleState(hass, registry, config.entity);
  if (!state.writable) throw new UiError('Schedules are unavailable. Check the robot connection and integration.');
  if (!state.deleteSupported) throw new UiError('Update the Dyson integration: {action} is unavailable.', {action:`${DOMAIN}.delete_schedule`});
  if (!Number.isSafeInteger(id) || !state.schedules.some(s => s.id === id)) throw new UiError('This schedule is no longer available. Refresh the schedule list.');
  if (draftRequests.has(config.entity)) throw new UiError('An action for this Dyson is already running in this browser.');
  draftRequests.add(config.entity);
  try { await hass.callService(DOMAIN, 'delete_schedule', {entity_id:config.entity, schedule_id:id}); }
  finally { draftRequests.delete(config.entity); }
}

return Object.freeze({ id: DOMAIN, label:'Dyson Spot+Scrub', shortLabel:'Spot+Scrub', deviceLabel:'Dyson device',
  editorHint:'Per-room settings are detected automatically. Saving and starting use the Dyson integration batch actions.',
  roomStartMessage:'Sending room settings and start request …',
  estimateTelemetry, planningEstimate, roomPlanningState, roomPresentation:dysonRoomPresentation, roomContext, discover, batteryStatus, sendRoomDraft, dockBusy, dockBlocksStart, startBlockReason, activityStatus, cleaningView, confirmsCleaning, completedCleaning, dryingRemainingTime, dryingRemainingPercent, canControl, controlCleaning, CONSUMABLES, consumableStatus, ROBOT_FIELDS, robotSettings, changeRobotSetting, STATION_FIELDS, STATION_ACTIONS, stationActions, pressStationAction, stationSettings, changeStationSetting, supportsZoneDevice, ZONE_CHOICES, zoneDeviceOptions, vacuumEntries, cameraEntries, defaultEntity, roomSelectionState, hasRoomList, roomActionAvailable, mapId, mapPicture, mapCalibration, trustedCamera, robotTelemetry, dockActivity, zoneReady, startZone, zoneSettingsPayload,
  supportsMultiZone, zoneAutomationYaml, scheduleState, scheduleRoomOptions, setSchedule, deleteSchedule, mapSelectionState, selectMap, supportsRoomSkip,
  cleaningPathColors, cleaningModeActions:dysonCleaningModeActions,
  mapPictureAllowed:picture => typeof picture === 'string' && picture.startsWith('/api/camera_proxy/'),
});
})();


// Experimental RB05 adapter. No protocol commands or fabricated HA entities.
const hassDysonAdapter = (() => {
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


// Home Assistant's vacuum contract, not a manufacturer's command dialect.
const haRoomsAdapter = (() => {
const CLEAN_AREA = 16384;
const pending = new Set();
const unsupported = () => { throw new UiError('This action is not available for the current robot state.'); };
const object = value => value && typeof value === 'object' && !Array.isArray(value);
const supports = (hass, entity) => !!(Number(hass?.states?.[entity]?.attributes?.supported_features) & CLEAN_AREA);
const vacuumEntries = (registry, hass) => registry.filter(entry => !entry.disabled_by && entry.entity_id.startsWith('vacuum.') && supports(hass, entry.entity_id));
const entryFor = (registry, entity) => registry.find(entry => entry.entity_id === entity && !entry.disabled_by && entry.entity_id.startsWith('vacuum.'));
function mapping(entry) {
  const raw = entry?.options?.vacuum?.area_mapping;
  if (!object(raw)) return [];
  return Object.entries(raw).filter(([id, segments]) => id && Array.isArray(segments) && segments.length
    && segments.every(id => typeof id === 'string' && id.length > 0))
    .map(([id, segments]) => [id, [...new Set(segments)].sort()]).sort(([a],[b]) => a.localeCompare(b));
}
function roomContext(hass, entity, registry = []) {
  const entry = entryFor(registry, entity);
  return JSON.stringify([entity, entry?.id ?? null, entry?.unique_id ?? null, entry?.platform ?? null,
    entry?.device_id ?? null, mapping(entry)]);
}
function discover(hass, registry, config) {
  const entry = entryFor(registry, config.entity), context = roomContext(hass, config.entity, registry);
  const issues = [];
  if (!entry) issues.push('The robot was not found in the entity registry.');
  else if (!supports(hass, config.entity)) issues.push('This robot does not report Home Assistant area cleaning support.');
  else if (!mapping(entry).length) issues.push('Map the robot segments to Home Assistant areas in the vacuum entity settings.');
  else if (!object(hass?.areas)) issues.push('Home Assistant areas are unavailable. Reload the dashboard.');
  const rooms = supports(hass, config.entity) ? mapping(entry).flatMap(([areaId, segmentIds]) => {
    const area = hass?.areas?.[areaId];
    if (!area || typeof area.name !== 'string') return [];
    const key = `area:${areaId}`;
    return [{key, roomId:areaId, areaId, segmentIds, name:area.name, context, settings:{},
      available:hass?.connected !== false && available(hass?.states?.[config.entity]),
      excluded:config.excluded_rooms?.includes(key) ?? false}];
  }) : [];
  if (!issues.length && !rooms.length) issues.push('Map the robot segments to Home Assistant areas in the vacuum entity settings.');
  const rank = key => { const index = config.room_order?.indexOf(key) ?? -1; return index < 0 ? Number.MAX_SAFE_INTEGER : index; };
  rooms.sort((a,b) => rank(a.key) - rank(b.key));
  const sameDevice = registry.filter(row => entry?.device_id && row.device_id === entry.device_id
    && row.platform === entry.platform && !row.disabled_by);
  const single = (domain, deviceClass) => {
    const matches = sameDevice.filter(row => row.entity_id.startsWith(`${domain}.`)
      && hass?.states?.[row.entity_id]?.attributes?.device_class === deviceClass);
    return matches.length === 1 ? matches[0].entity_id : undefined;
  };
  return {rooms, issues, startBlockReason:issues[0] ?? null,
    batteryEntity:single('sensor','battery'), chargingEntity:single('binary_sensor','battery_charging')};
}
function startBlockReason(hass, entity) {
  const state = hass?.states?.[entity];
  if (hass?.connected === false || !available(state)) return 'The robot is unavailable.';
  if (!supports(hass, entity)) return 'This robot does not report Home Assistant area cleaning support.';
  if (!hass.services?.vacuum?.clean_area) return 'Home Assistant area cleaning is unavailable. Check your Home Assistant version and integration.';
  return ['docked','idle'].includes(state.state) ? null : 'Start is only available when the robot is docked or idle.';
}
function planningSettings(hass, registry, config) {
  const state = hass?.states?.[config.entity], raw = state?.attributes?.fan_speed_list;
  const entry = entryFor(registry, config.entity);
  if (!entry || !(Number(state?.attributes?.supported_features) & 32)
      || !hass?.services?.vacuum?.set_fan_speed || !Array.isArray(raw)
      || !raw.length || raw.some(option => typeof option !== 'string' || !option.trim())) return [];
  // Spot+Scrub exposes its cleaning-mode selector through HA's fan API. These
  // values must not appear as suction levels or be written by a suction draft.
  if (entry.platform === 'dyson_spot_scrub' && raw.some(option =>
    ['Room settings','Vacuum','Vacuum and Mop','Mop','Vacuum then Mop'].includes(option))) return [];
  return [{key:'fan_speed',label:'Suction power · all selected rooms',
    value:state.attributes.fan_speed,options:[...new Set(raw)],
    available:hass?.connected !== false && available(state),
    hint:'Robot setting; it may remain active after this clean.'}];
}
function validatePlanningDraft(hass, registry, config, draft) {
  if (!object(draft) || Object.keys(draft).some(key => key !== 'fan_speed')) unsupported();
  if (!Object.hasOwn(draft, 'fan_speed')) return;
  const field = planningSettings(hass, registry, config)[0];
  if (!field?.available || !field.options.includes(draft.fan_speed)) throw new UiError('The selected suction power is no longer available. Review or discard the draft.');
}
function roomPlanningState(hass, registry, config, model, _roomDraft, planningDraft = {}) {
  let notice = model.startBlockReason || startBlockReason(hass, config.entity);
  try { validatePlanningDraft(hass, registry, config, planningDraft); }
  catch (error) { notice ||= error; }
  return {supportsSave:false, supportsStart:true, canSave:false, ordered:false,
    canStart:!!entryFor(registry, config.entity) && !notice, notice};
}
async function sendRoomDraft({hass, registry = [], config, model, selected = [], draft = {}, start = false,
  planningDraft = {}, context = roomContext(hass, config.entity, registry), getCurrent}) {
  if (!start || Object.keys(draft).length) unsupported();
  const connection = hass.connection;
  const current = () => {
    if (getCurrent) {
      const now = getCurrent();
      if (!now || now.active === false || now.config !== config || now.hass?.connection !== connection) throw new UiError('The room selection changed. Refresh rooms and select the areas again.');
      hass = now.hass; registry = now.registry;
    }
    if (context !== roomContext(hass, config.entity, registry)) throw new UiError('The room selection changed. Refresh rooms and select the areas again.');
    const blocked = startBlockReason(hass, config.entity);
    if (blocked) throw new UiError(blocked);
    validatePlanningDraft(hass, registry, config, planningDraft);
  };
  current();
  if (!selected.length || new Set(selected).size !== selected.length) throw new UiError('Select at least one room without duplicates.');
  const lockKey = config.entity;
  if (pending.has(lockKey)) throw new UiError('An action for this robot is already running in this browser.');
  pending.add(lockKey);
  let fanSent = false;
  const validateRooms = async () => {
    // Read current persisted mapping and areas immediately before the command.
    // No admin-only get_segments call or manufacturer action is needed.
    const [entry, areas] = await Promise.all([
      hass.callWS({type:'config/entity_registry/get', entity_id:config.entity}),
      hass.callWS({type:'config/area_registry/list'}),
    ]);
    current();
    if (!entry || entry.entity_id !== config.entity || !Array.isArray(areas)) throw new UiError('The room selection changed. Refresh rooms and select the areas again.');
    const freshRegistry = registry.filter(row => row.entity_id !== config.entity).concat(entry);
    if (context !== roomContext(hass, config.entity, freshRegistry)) throw new UiError('The room selection changed. Refresh rooms and select the areas again.');
    const fresh = discover({...hass, areas:Object.fromEntries(areas.map(area => [area.area_id, area]))}, freshRegistry, config);
    if (fresh.startBlockReason) throw new UiError(fresh.startBlockReason);
    return selected.map(key => {
      const previous = model.rooms.filter(room => roomKey(room) === key);
      const matches = fresh.rooms.filter(room => roomKey(room) === key && room.available && !room.excluded);
      if (previous.length !== 1 || previous[0].context !== context || matches.length !== 1) throw new UiError('The room selection changed. Refresh rooms and select the areas again.');
      return matches[0];
    });
  };
  try {
    let rooms = await validateRooms();
    if (Object.hasOwn(planningDraft, 'fan_speed') && planningDraft.fan_speed !== hass.states[config.entity].attributes.fan_speed) {
      current();
      await hass.callService('vacuum', 'set_fan_speed', {entity_id:config.entity, fan_speed:planningDraft.fan_speed});
      fanSent = true;
      // A setting write can publish new HA state or outlive this card. Recheck
      // the current lifecycle, readiness and persisted mapping before Start.
      current();
      rooms = await validateRooms();
    }
    current();
    await hass.callService('vacuum', 'clean_area', {entity_id:config.entity, cleaning_area_id:rooms.map(room => room.areaId)});
    return {rooms:rooms.map(room => ({room_id:room.areaId,name:room.name})),settings:{},sent:true};
  } catch (error) {
    if (fanSent) throw new UiError('The suction power command was sent, but area cleaning was not confirmed. Check the robot before retrying. {error}', {error});
    throw error;
  } finally { pending.delete(lockKey); }
}
function canControl(hass, entity, action, registry = []) {
  const state = hass?.states?.[entity];
  const feature = {pause:4, start:8192, return_to_base:16}[action];
  const states = {pause:['cleaning'], start:['paused'], return_to_base:['cleaning','paused','returning','error']}[action] ?? [];
  return !!(entryFor(registry, entity) && feature && hass?.connected !== false && available(state)
    && states.includes(state.state) && (Number(state.attributes?.supported_features) & feature) && hass.services?.vacuum?.[action]);
}
async function controlCleaning(hass, entity, action, registry) {
  if (!canControl(hass, entity, action, registry)) unsupported();
  await hass.callService('vacuum', action, {entity_id:entity});
}
function cleaningView(hass, entity, pendingStart) {
  const state = hass?.states?.[entity];
  const titles = {cleaning:'Cleaning session',paused:'Paused',returning:'Robot returning',error:'Robot needs attention'};
  if (hass?.connected !== false && available(state) && titles[state.state]) return {active:true,live:true,title:titles[state.state],detail:''};
  return pendingStart ? {active:true,live:false,title:'Starting clean',detail:'Waiting for the robot to report its status.'} : {active:false,live:false};
}
function batteryStatus(hass, model) {
  const state = hass?.states?.[model.batteryEntity], charge = hass?.states?.[model.chargingEntity];
  const raw = state?.state;
  const value = typeof raw === 'string' && raw.trim() ? Number(raw) : NaN;
  const percent = hass?.connected !== false && available(state) && Number.isFinite(value) && value >= 0 && value <= 100 ? Math.round(value) : null;
  return {percent,charging:hass?.connected !== false && available(charge) && charge.state === 'on',
    level:percent === null ? 'unknown' : percent < 20 ? 'low' : percent < 50 ? 'medium' : 'high'};
}
return Object.freeze({id:'ha_rooms', label:'Home Assistant · Area cleaning', shortLabel:'Home Assistant', deviceLabel:'Robot',
  editorHint:'Select mapped Home Assistant areas. The robot controls room order.',
  planningHint:'Select mapped Home Assistant areas. The robot controls room order.',
  roomStartMessage:'Sending area cleaning request …',
  infoTabs:[], supportsIntegrationIcon:false, supportsRoomSettings:false, supportsSessionMap:false, supportsZoneEditor:false,
  statusBarItems:[['battery','Battery and charging']],
  supports, vacuumEntries, discover, roomContext, roomPlanningState, planningSettings, sendRoomDraft,
  roomPresentation:() => ({fields:[]}), roomSelectionState:() => 'off', hasRoomList:() => true,
  defaultEntity:hass => vacuumEntries(Object.values(hass?.entities ?? {}),hass)[0]?.entity_id ?? '',
  startBlockReason, canControl, controlCleaning, cleaningView, batteryStatus,
  robotTelemetry:(hass,entity) => ({state:hass?.states?.[entity]?.state, available:hass?.connected !== false && available(hass?.states?.[entity]),
    name:hass?.states?.[entity]?.attributes?.friendly_name, cleaning:hass?.connected !== false && hass?.states?.[entity]?.state === 'cleaning'}),
  activityStatus:(hass,entity,pendingStart) => {
    if (hass?.connected === false || !available(hass?.states?.[entity])) return {text:'Robot unavailable',icon:'mdi:alert-circle-outline'};
    const view = cleaningView(hass,entity,pendingStart);
    return view.active ? {text:view.title,icon:'mdi:robot-vacuum'} : null;
  },
  dockBusy:() => false, dockBlocksStart:() => false, dockActivity:() => null,
  dryingRemainingTime:() => null, dryingRemainingPercent:() => null,
  consumableStatus:() => [], stationSettings:() => [], stationActions:() => [], robotSettings:() => [],
  changeStationSetting:unsupported, pressStationAction:unsupported, changeRobotSetting:unsupported,
  cameraEntries:() => [], trustedCamera:() => false, mapId:() => undefined, mapPicture:() => undefined, mapCalibration:() => undefined,
  supportsZoneDevice:() => false, zoneDeviceOptions:() => ({}), zoneReady:() => false, startZone:unsupported,
  scheduleState:() => ({supported:false}),
});
})();


const integrationAdapters = [spotScrubAdapter, hassDysonAdapter, haRoomsAdapter];

function getIntegrationAdapter(config = {}, registry = [], hass) {
  const explicit = integrationAdapters.find(a => a.id === config?.integration);
  if (explicit) return explicit;
  // The configured robot wins over priority, even when its live state is offline.
  const entry = registry.find(e => e.entity_id === config?.entity)
    ?? Object.values(hass?.entities ?? {}).find(e => e.entity_id === config?.entity);
  const specialized = integrationAdapters.find(a => a.id === entry?.platform);
  if (specialized) return specialized;
  // Keep a configured foreign robot on the generic adapter even while offline
  // or after losing a capability; never reinterpret it as a Dyson.
  return entry || haRoomsAdapter.supports(hass, config?.entity) ? haRoomsAdapter : spotScrubAdapter;
}

function integrationVacuumEntries(config = {}, registry = [], hass) {
  const adapters = config.integration && config.integration !== 'auto'
    ? integrationAdapters.filter(a => a.id === config.integration) : integrationAdapters;
  const seen = new Set();
  return adapters.flatMap(a => a.vacuumEntries(registry, hass)).filter(entry => {
    if (seen.has(entry.entity_id)) return false;
    seen.add(entry.entity_id); return true;
  });
}

function defaultIntegrationEntity(hass, config = {}, registry, registryLoaded = true) {
  const metadata = Object.values(hass?.entities ?? {});
  const choose = entries => entries.find(entry => entry.entity_id === config.entity)?.entity_id ?? entries[0]?.entity_id;
  const match = choose(integrationVacuumEntries(config, registry ?? metadata, hass));
  if (match) return match;
  if (!registryLoaded) return choose(integrationVacuumEntries(config, metadata, hass)) ?? '';
  // Explicit completed registries, including empty ones, are authoritative.
  // Only stub generation without a registry retains the legacy state fallback.
  return registry === undefined && (!config.integration || config.integration === 'auto' || config.integration === spotScrubAdapter.id)
    ? spotScrubAdapter.defaultEntity(hass) : '';
}



// Compatibility exports for existing consumers and regression tests.
// Card/editor/zone use the adapter directly; only Spot+Scrub is supported here.
const DOMAIN = spotScrubAdapter.id;
const roomContext = (...args) => spotScrubAdapter.roomContext(...args);
const discover = (...args) => spotScrubAdapter.discover(...args);
const batteryStatus = (...args) => spotScrubAdapter.batteryStatus(...args);
const sendRoomDraft = (...args) => spotScrubAdapter.sendRoomDraft(...args);
const dockBusy = (...args) => spotScrubAdapter.dockBusy(...args);
const dockBlocksStart = (...args) => spotScrubAdapter.dockBlocksStart(...args);
const startBlockReason = (...args) => spotScrubAdapter.startBlockReason(...args);
const activityStatus = (...args) => spotScrubAdapter.activityStatus(...args);
const cleaningView = (...args) => spotScrubAdapter.cleaningView(...args);
const dryingRemainingTime = (...args) => spotScrubAdapter.dryingRemainingTime(...args);
const dryingRemainingPercent = (...args) => spotScrubAdapter.dryingRemainingPercent(...args);
const canControl = (...args) => spotScrubAdapter.canControl(...args);
const controlCleaning = (...args) => spotScrubAdapter.controlCleaning(...args);
const CONSUMABLES = spotScrubAdapter.CONSUMABLES;
const consumableStatus = (...args) => spotScrubAdapter.consumableStatus(...args);
const ROBOT_FIELDS = spotScrubAdapter.ROBOT_FIELDS;
const robotSettings = (...args) => spotScrubAdapter.robotSettings(...args);
const changeRobotSetting = (...args) => spotScrubAdapter.changeRobotSetting(...args);
const STATION_FIELDS = spotScrubAdapter.STATION_FIELDS;
const STATION_ACTIONS = spotScrubAdapter.STATION_ACTIONS;
const stationActions = (...args) => spotScrubAdapter.stationActions(...args);
const pressStationAction = (...args) => spotScrubAdapter.pressStationAction(...args);
const stationSettings = (...args) => spotScrubAdapter.stationSettings(...args);
const changeStationSetting = (...args) => spotScrubAdapter.changeStationSetting(...args);
const supportsZoneDevice = (...args) => spotScrubAdapter.supportsZoneDevice(...args);
const ZONE_CHOICES = spotScrubAdapter.ZONE_CHOICES;
const zoneDeviceOptions = (...args) => spotScrubAdapter.zoneDeviceOptions(...args);


// Compatibility facade; backend policy lives in the Spot+Scrub adapter.
const zoneCanStart = (...args) => spotScrubAdapter.zoneReady(...args);
const zoneSettingsPayload = (...args) => spotScrubAdapter.zoneSettingsPayload(...args);

// Three existing 40px zone-handle targets keep the map's shorter side usable.
// Width remains the hard limit, including unusually wide or tall floor plans.
const MAP_MINIMUM_SHORT_SIDE = 120;

function mapMinimumHeight(width, height, availableWidth, rotation = 0) {
  if (!(Number.isFinite(availableWidth) && availableWidth > 0)) return 0;
  if (![width,height].every(value => Number.isFinite(value) && value > 0)) {
    width = 4; height = 3; rotation = 0;
  }
  if (rotation === 90 || rotation === 270) [width,height] = [height,width];
  const scale = Math.min(MAP_MINIMUM_SHORT_SIDE / Math.min(width,height),availableWidth / width);
  return height * scale;
}


// Owns image refresh independently from card rendering. No direct Dyson calls.
class DysonPlannerMap extends HTMLElement {
  constructor() {
    super(); this.language = 'en'; this.messageKey = 'Loading cleaning map …'; this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>
      :host{display:block;min-width:0}.viewport{position:relative;width:100%;aspect-ratio:4/3;overflow:hidden;background:var(--secondary-background-color,#f5f7f9);isolation:isolate}
      :host([fit-height]),:host([manual-height]){display:flex;flex-direction:column;min-height:0}:host([fit-height]) .viewport,:host([manual-height]) .viewport{flex:1;min-height:0;aspect-ratio:auto;background:transparent}
      :host([manual-height]) .viewport{min-height:var(--manual-map-min-height,0px)}:host([manual-height]) .caption{flex-shrink:0}
      :host([fullscreen]){display:flex;flex-direction:column;width:100%;height:100%;min-height:0;overflow:hidden}
      :host([fullscreen]) .viewport{flex:1;min-height:0;aspect-ratio:auto;background:transparent}
      img{position:absolute;left:50%;top:50%;max-width:none;max-height:none;transform-origin:center;visibility:hidden}.placeholder{position:absolute;inset:0;display:grid;place-items:center;padding:16px;text-align:center;color:var(--secondary-text-color,#52616e);font:13px/1.5 Arial,sans-serif}
      .session-fullscreen-open{position:absolute;z-index:3;top:6px;right:6px;display:flex;align-items:center;justify-content:center;width:44px;height:44px;min-height:44px;box-sizing:border-box;padding:8px;border:1px solid var(--dp-line);border-radius:12px;background:var(--dp-modern-surface,var(--dp-bg));color:inherit;font:inherit;box-shadow:0 2px 8px #0003;cursor:pointer}
      .session-fullscreen-open:focus-visible{outline:2px solid var(--dp-accent);outline-offset:2px}.session-fullscreen-open ha-icon{width:24px;height:24px;--mdc-icon-size:24px}
      .caption{display:none;margin:8px 0 0;padding:0 var(--dp-padding,24px);color:var(--secondary-text-color,#52616e);font:12px/1.5 Arial,sans-serif}.caption:empty{display:none}[hidden]{display:none}
      </style><div class="viewport"><img alt="Live cleaning map"><div class="placeholder">Loading cleaning map …</div><button class="session-fullscreen-open" type="button" aria-haspopup="dialog" hidden><ha-icon icon="mdi:fullscreen" aria-hidden="true"></ha-icon></button></div><p class="caption" role="status" aria-live="polite"></p>`;
    this.img = this.shadowRoot.querySelector('img');
    this.viewport = this.shadowRoot.querySelector('.viewport');
    this.placeholder = this.shadowRoot.querySelector('.placeholder');
    this.caption = this.shadowRoot.querySelector('.caption');
    this.fullscreenButton = this.shadowRoot.querySelector('.session-fullscreen-open');
    this.fullscreenButton.addEventListener('click', event => {
      event.preventDefault(); event.stopPropagation();
      if (this._fullscreenAvailable && !this.hasAttribute('fullscreen')) {
        this.dispatchEvent(new CustomEvent('session-fullscreen',{detail:{open:true},bubbles:true,composed:true}));
      }
    });
    this.inView = false;
    this.visibilityChanged = () => this.schedule();
  }
  connectedCallback() {
    if (this._presentationMove) return;
    this.resizeObserver = new ResizeObserver(() => {
      if (!this.hasAttribute('manual-height')) { this.resize(); return; }
      // Width can change the required minimum height. Commit outside observer
      // delivery so resizing the observed viewport cannot feed the same pass.
      if (this._manualResizeFrame) return;
      this._manualResizeFrame = requestAnimationFrame(() => { this._manualResizeFrame = null; this.resize(); });
    });
    this.resizeObserver.observe(this.viewport);
    if (this.hasAttribute('manual-height')) this.resizeObserver.observe(this.caption);
    this.intersectionObserver = new IntersectionObserver(entries => {
      this.inView = entries.some(e => e.isIntersecting);
      this.schedule();
    });
    this.intersectionObserver.observe(this);
    document.addEventListener('visibilitychange', this.visibilityChanged);
  }
  disconnectedCallback() {
    if (this._presentationMove) return;
    cancelAnimationFrame(this._manualResizeFrame); this._manualResizeFrame = null;
    this.cancel(); this.resizeObserver?.disconnect(); this.intersectionObserver?.disconnect();
    document.removeEventListener('visibilitychange', this.visibilityChanged);
    if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
    this.objectUrl = undefined; this.img.removeAttribute('src'); this.img.style.visibility = 'hidden';
  }
  // Synchronous presentation changes retain this polling owner, its decoded
  // current image and any in-flight request. Ordinary removal still cleans up.
  movePresentation(callback) {
    this._presentationMove = (this._presentationMove || 0) + 1;
    try { return callback(); }
    finally {
      this._presentationMove--;
      if (!this._presentationMove && this.isConnected) this.resize();
    }
  }
  setFullscreen(enabled) {
    const fullscreen = !!enabled;
    if (this.hasAttribute('fullscreen') === fullscreen) return;
    this.toggleAttribute('fullscreen',fullscreen);
    if (fullscreen) this.viewport.style.removeProperty('height');
    this.fullscreenLabels(); this.resize();
  }
  setFullscreenAvailable(enabled) {
    const available = !!enabled;
    if (this._fullscreenAvailable === available) return;
    this._fullscreenAvailable = available;
    this.fullscreenLabels();
  }
  fullscreenLabels() {
    const label = translate(this.language,'Open fullscreen cleaning view');
    this.fullscreenButton.hidden = !this._fullscreenAvailable || this.hasAttribute('fullscreen');
    this.fullscreenButton.title = label; this.fullscreenButton.setAttribute('aria-label',label);
  }
  setFitHeight(enabled) {
    const fit = !!enabled;
    if (this.hasAttribute('fit-height') === fit) return;
    this.toggleAttribute('fit-height',fit);
    if (fit) this.viewport.style.removeProperty('height');
    this.resize();
  }
  setManualHeight(enabled) {
    const manual = !!enabled;
    if (this.hasAttribute('manual-height') === manual) return;
    this.toggleAttribute('manual-height',manual);
    if (manual) {
      this.viewport.style.removeProperty('height');
      this.resizeObserver?.observe(this.caption);
    } else {
      cancelAnimationFrame(this._manualResizeFrame); this._manualResizeFrame = null;
      this.viewport.style.removeProperty('--manual-map-min-height');
      this.resizeObserver?.unobserve(this.caption);
      this._manualHeightMinimum = undefined;
    }
    this.resize();
  }
  getManualHeightMinimum(extraWidth = 0) {
    const whole = this.updateManualHeightMinimum();
    if (this.hasAttribute('fullscreen')) return whole;
    if (!this.hasAttribute('manual-height') || !(Number.isFinite(extraWidth) && extraWidth > 0)) return whole;
    const width = this.viewport.getBoundingClientRect().width;
    const current = mapMinimumHeight(this.imageWidth,this.imageHeight,width,this.rotation);
    const expanded = mapMinimumHeight(this.imageWidth,this.imageHeight,width+extraWidth,this.rotation);
    // Compare against a scrollbar-free width without mutating the real viewport.
    return whole + Math.max(0,expanded-current);
  }
  updateManualHeightMinimum() {
    if (this.hasAttribute('fullscreen')) return this._manualHeightMinimum ?? 0;
    if (!this.hasAttribute('manual-height')) return 0;
    const minimum = mapMinimumHeight(this.imageWidth,this.imageHeight,this.viewport.getBoundingClientRect().width,this.rotation);
    const target = `${minimum}px`;
    if (this.viewport.style.getPropertyValue('--manual-map-min-height') !== target) this.viewport.style.setProperty('--manual-map-min-height',target);
    const css = getComputedStyle(this.caption);
    const caption = css.display === 'none' ? 0 : this.caption.getBoundingClientRect().height + (parseFloat(css.marginTop) || 0) + (parseFloat(css.marginBottom) || 0);
    const whole = minimum + caption;
    if (whole !== this._manualHeightMinimum) {
      this._manualHeightMinimum = whole;
      this.dispatchEvent(new CustomEvent('planner-layout',{bubbles:true,composed:true}));
    }
    return whole;
  }
  setOptions(hass, entity, rotation, live, language = 'en', adapter = getIntegrationAdapter()) {
    const adapterChanged = this.adapter && this.adapter !== adapter;
    this.adapter = adapter;
    this.language = language;
    this.img.alt = translate(language, 'Live cleaning map');
    this.fullscreenLabels();
    if (this.messageKey) this.showMessage(this.messageKey);
    if (adapterChanged || this.entity !== entity || this.hass?.connection !== hass.connection) {
      this.cancel();
      if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
      this.objectUrl = undefined; this.img.removeAttribute('src'); this.img.style.visibility = 'hidden';
      this.imageWidth = undefined; this.imageHeight = undefined;
      this.lastAttempt = 0; this.placeholder.hidden = false;
    }
    this.hass = hass; this.entity = entity; this.rotation = rotation; this.live = live;
    this.resize(); this.schedule();
  }
  cancel() {
    clearTimeout(this.timer); this.timer = undefined;
    this.abortController?.abort(); this.abortController = undefined;
  }
  schedule() {
    clearTimeout(this.timer); this.timer = undefined;
    if (!this.isConnected || !this.inView || document.hidden) { this.cancel(); return; }
    if (!this.live) { this.cancel(); this.showMessage('Waiting for an active robot status.'); return; }
    if (!this.entity || !available(this.hass?.states?.[this.entity])) {
      this.cancel();
      this.showMessage(this.entity ? 'Camera unavailable.' : 'No map camera found. Select one in the card editor.');
      return;
    }
    if (this.abortController) return;
    const delay = Math.max(0, 5000 - (Date.now() - (this.lastAttempt ?? 0)));
    this.timer = setTimeout(() => this.refresh(), delay);
  }
  showMessage(key) {
    this.messageKey = key;
    const message = translate(this.language, key);
    this.placeholder.hidden = !!this.objectUrl;
    this.placeholder.textContent = message;
    this.caption.textContent = this.objectUrl ? translate(this.language, '{message} Showing the last received image.', { message }) : message;
    this.headerMessage = this.caption.textContent;
    this.updateManualHeightMinimum();
    this.dispatchEvent(new CustomEvent('planner-notice', { bubbles: true, composed: true }));
  }
  async refresh() {
    if (!this.isConnected || !this.inView || document.hidden || !this.live) return;
    const picture = this.adapter.mapPicture(this.hass, this.entity);
    this.lastAttempt = Date.now();
    // Use the HA-provided proxy path/token; never save or log tokens in config.
    if (!this.adapter.mapPictureAllowed(picture)) {
      this.showMessage('The camera image is not available yet.'); this.schedule(); return;
    }
    const url = new URL(this.hass.hassUrl ? this.hass.hassUrl(picture) : picture, location.href);
    url.searchParams.set('_planner', String(this.lastAttempt));
    const controller = new AbortController(); this.abortController = controller;
    const timeout = setTimeout(() => controller.abort(), 10000);
    let objectUrl;
    try {
      const response = await fetch(url, { signal: controller.signal, cache: 'no-store', credentials: 'same-origin' });
      if (!response.ok) throw new Error('Image request failed');
      const blob = await response.blob();
      if (!blob.type.startsWith('image/')) throw new Error('Invalid camera image');
      objectUrl = URL.createObjectURL(blob);
      const image = new Image(); image.src = objectUrl; await image.decode();
      if (controller !== this.abortController || controller.signal.aborted || !this.isConnected) return;
      const previous = this.objectUrl;
      this.objectUrl = objectUrl; objectUrl = undefined;
      this.imageWidth = image.naturalWidth; this.imageHeight = image.naturalHeight;
      this.img.src = this.objectUrl; this.img.style.visibility = 'visible';
      this.placeholder.hidden = true; this.resize();
      this.caption.textContent = ''; this.messageKey = null; this.headerMessage = '';
      this.updateManualHeightMinimum();
      this.dispatchEvent(new CustomEvent('planner-notice', { bubbles: true, composed: true }));
      if (previous) URL.revokeObjectURL(previous);
    } catch {
      if (controller === this.abortController) this.showMessage('Map update unavailable.');
    } finally {
      clearTimeout(timeout);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      if (controller === this.abortController) { this.abortController = undefined; this.schedule(); }
    }
  }
  resize() {
    this.updateManualHeightMinimum();
    const fit = this.hasAttribute('fit-height') || this.hasAttribute('manual-height') || this.hasAttribute('fullscreen'), box = this.viewport.getBoundingClientRect();
    const size = fitMap(this.imageWidth, this.imageHeight, box.width, this.rotation, fit ? box.height : undefined);
    // Wide matched views own both bounds; other layouts retain width-based
    // height and the initial CSS aspect-ratio placeholder.
    if (!fit) this.viewport.style.height = size.frameHeight > 0 ? `${size.frameHeight}px` : '';
    this.img.style.width = `${size.width}px`; this.img.style.height = `${size.height}px`;
    this.img.style.transform = `translate(-50%, -50%) rotate(${this.rotation ?? 0}deg)`;
  }
}
if (!customElements.get('dyson-planner-map')) customElements.define('dyson-planner-map', DysonPlannerMap);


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


const haNameWeekdays=['mon','tue','wed','thu','fri','sat','sun'];
const haNameDayLabels=['mo','di','mi','do','fr','sa','so'];

function haZoneDimensionLabel(rectangle) {
  if(!Array.isArray(rectangle) || rectangle.length!==4)return '';
  const width=Math.round((rectangle[2]-rectangle[0])*100),height=Math.round((rectangle[3]-rectangle[1])*100);
  return Number.isFinite(width) && Number.isFinite(height) && width>0 && height>0 ? `${width} × ${height} cm` : '';
}

const haNameSlug=value=>String(value??'').normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-+|-+$/g,'');
function automaticHaScheduleName(plan) {
  const days=haNameWeekdays.flatMap((day,index)=>plan.days?.includes(day)?[haNameDayLabels[index]]:[]);
  const time=/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(plan.time)?plan.time.replace(':',''):'';
  const zone=plan.targetKind!=='rooms';
  const label=plan.naming?.zoneLabel ?? plan.zoneLabel ?? haZoneDimensionLabel(plan.rectangle);
  const labelMode=plan.naming?.zoneLabelMode ?? plan.zoneLabelMode;
  const destination=zone ? ['zone',haNameSlug(labelMode==='auto'?label.replaceAll(' × ','x').replaceAll(' ',''):label)]
    : (plan.rooms?.map(haNameSlug).filter(Boolean).length?plan.rooms.map(haNameSlug).filter(Boolean):['rooms']);
  const full=['clean',...days,time,...destination].filter(Boolean).join('-');
  // HA names are limited to 100 UTF-16 code units by the existing editor.
  // Truncate complete code points so long Unicode room names remain valid text.
  let name='';for(const character of full){if(name.length+character.length>100)break;name+=character;}
  return name.replace(/-+$/,'');
}

function validateHaScheduleNaming(naming,zone=false) {
  if(naming===undefined)return undefined;
  const allowed=zone?['nameMode','zoneLabelMode','zoneLabel']:['nameMode'];
  if(!naming || typeof naming!=='object' || Array.isArray(naming) || Object.keys(naming).some(key=>!allowed.includes(key))
    || !['auto','manual'].includes(naming.nameMode)
    || (zone && (!['auto','manual'].includes(naming.zoneLabelMode) || typeof naming.zoneLabel!=='string' || !naming.zoneLabel.trim() || naming.zoneLabel.trim().length>100))) {
    throw new UiError('The schedule name or zone label is invalid.');
  }
  return {nameMode:naming.nameMode,...(zone?{zoneLabelMode:naming.zoneLabelMode,zoneLabel:naming.zoneLabel.trim()}:{})};
}

function effectiveHaNameMode(plan) {
  return plan.naming?.nameMode==='auto' && plan.name===automaticHaScheduleName(plan)?'auto':'manual';
}


// Persist in HA's automation configuration, never in dashboard/browser storage.
const HA_ZONE_PREFIX = 'dyson_planner_zone_';
const HA_ZONE_MARKER = 'Dyson Cleaning Planner Card zone v1\n';
const HA_ZONE_NAMED_MARKER = 'Dyson Cleaning Planner Card zone v2\n';
const haZoneDays = ['mon','tue','wed','thu','fri','sat','sun'];
const haZoneId = id => typeof id === 'string' && /^dyson_planner_zone_[a-f0-9]{32}$/.test(id);
const haZoneWrites = new WeakMap();
const orderedJson = value => JSON.stringify(value && typeof value === 'object'
  ? Array.isArray(value) ? value.map(item => JSON.parse(orderedJson(item)))
    : Object.fromEntries(Object.keys(value).sort().map(key => [key,JSON.parse(orderedJson(value[key]))])) : value);

const haZoneConfigEqual = (a,b) => orderedJson(a)===orderedJson(b);

// Only the marked JSON object belongs to the card. Notes before/after it are
// retained verbatim; multiple marked blocks are ambiguous and cannot be edited.
function readHaScheduleDescription(description, markers) {
  if (typeof description !== 'string') return null;
  const matches = markers.flatMap(marker => {
    const index = description.indexOf(marker);
    return index < 0 ? [] : [{marker,index,duplicate:description.indexOf(marker,index+marker.length)>=0}];
  });
  if (matches.length !== 1 || matches[0].duplicate) return null;
  const {marker,index} = matches[0];
  let start = index+marker.length;
  while (start < description.length && /\s/.test(description[start])) start++;
  if (description[start] !== '{') return null;
  let depth=0,quoted=false,escaped=false;
  for (let cursor=start;cursor<description.length;cursor++) {
    const char=description[cursor];
    if (quoted) {
      if (escaped) escaped=false;
      else if (char==='\\') escaped=true;
      else if (char==='"') quoted=false;
    } else if (char==='"') quoted=true;
    else if (char==='{') depth++;
    else if (char==='}' && --depth===0) {
      try {
        return {metadata:JSON.parse(description.slice(start,cursor+1)),
          notes:{prefix:description.slice(0,index),suffix:description.slice(cursor+1)}};
      } catch { return null; }
    }
  }
  return null;
}

function haScheduleDescription(marker, metadata, notes) {
  if (notes !== undefined && (!notes || typeof notes.prefix !== 'string' || typeof notes.suffix !== 'string')) {
    throw new Error('Invalid HA schedule description notes');
  }
  return (notes?.prefix ?? '') + marker + JSON.stringify(metadata) + (notes?.suffix ?? '');
}

function validateHaZonePlan(plan, timed = true) {
  if (!plan || typeof plan.vacuum !== 'string' || !/^vacuum\.[a-z0-9_]+$/.test(plan.vacuum)
      || typeof plan.mapId !== 'string' || !/^[1-9]\d*$/.test(plan.mapId)
      || typeof plan.name !== 'string' || !plan.name.trim() || plan.name.trim().length > 100
      || (timed && (!Array.isArray(plan.days) || !plan.days.length || new Set(plan.days).size !== plan.days.length
        || plan.days.some(day => !haZoneDays.includes(day)) || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(plan.time)))
      || !Array.isArray(plan.rectangle) || plan.rectangle.length !== 4
      || plan.rectangle.some(value => typeof value !== 'number' || !Number.isFinite(value))
      || plan.rectangle[0] >= plan.rectangle[2] || plan.rectangle[1] >= plan.rectangle[3]
      || !['vacuum','mop','vacuumAndMop','vacuumThenMop'].includes(plan.settings?.clean_type)
      || !['auto','boost','quiet','quick'].includes(plan.settings.cleaning_strategy)
      || !['veryLow','low','medium','high'].includes(plan.settings.water_level)
      || ![1,2].includes(plan.settings.mop_passes) || plan.settings.dry_passes !== 1) {
    throw new UiError(timed ? 'Choose a name, weekdays, time and a valid zone.' : 'Choose a name and a valid zone.');
  }
  const naming=timed?validateHaScheduleNaming(plan.naming,true):undefined;
  const backend=validateHaZoneBackend(plan.backend);
  return {vacuum:plan.vacuum,mapId:plan.mapId,name:plan.name.trim(),...(backend?{backend}:{}),...(naming?{naming}:{}),
    ...(timed ? {days:haZoneDays.filter(day => plan.days.includes(day)),time:plan.time} : {}),rectangle:[...plan.rectangle],
    settings:Object.fromEntries(['clean_type','cleaning_strategy','water_level','mop_passes','dry_passes'].map(key => [key,plan.settings[key]]))};
}

function validateHaZoneBackend(backend) {
  if (backend === undefined) return undefined;
  const b=backend;
  if (!b || b.integration !== 'hass_dyson' || typeof b.deviceId !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(b.deviceId)
      || ![b.mapEntity,b.dockEntity].every(entity => typeof entity === 'string' && /^sensor\.[a-z0-9_]+$/.test(entity))) throw new UiError('The Dyson device was not found in the entity registry.');
  return {integration:b.integration,deviceId:b.deviceId,mapEntity:b.mapEntity,dockEntity:b.dockEntity};
}

function haZoneReadinessTemplate(plan) {
  if (plan.backend) return getIntegrationAdapter({integration:plan.backend.integration}).zonePlanReadinessTemplate(plan);
  return `{{ states('${plan.vacuum}') in ['docked', 'idle', 'error'] and state_attr('${plan.vacuum}', 'map_id') | string == '${plan.mapId}' and state_attr('${plan.vacuum}', 'ready_to_start') == true }}`;
}

function haZoneAction(plan) {
  return plan.backend ? getIntegrationAdapter({integration:plan.backend.integration}).zonePlanAction(plan)
    : {action:'dyson_spot_scrub.clean_zone',data:{entity_id:plan.vacuum,map_id:plan.mapId,rectangle:plan.rectangle,...plan.settings}};
}

function haZoneAutomation(id, input) {
  if (!haZoneId(id)) throw new Error('Invalid managed automation ID');
  const plan = validateHaZonePlan(input);
  const metadata = {vacuum:plan.vacuum,mapId:plan.mapId,rectangle:plan.rectangle,settings:plan.settings,...(plan.backend?{backend:plan.backend}:{}),...(plan.naming?{naming:plan.naming}:{})};
  // A time condition keeps weekday filtering compatible with older HA versions.
  // Runtime checks also run with the dashboard closed. The backend revalidates
  // readiness/map identity in the integration immediately before starting.
  return {id,alias:plan.name,description:haScheduleDescription(plan.naming?HA_ZONE_NAMED_MARKER:HA_ZONE_MARKER,metadata,input.descriptionNotes),
    triggers:[{trigger:'time',at:plan.time+':00'}],
    conditions:[{condition:'time',weekday:plan.days},
      {condition:'template',value_template:haZoneReadinessTemplate(plan)}],
    actions:[haZoneAction(plan)],
    mode:'single'};
}

function readHaZoneAutomation(raw) {
  try {
    const description=readHaScheduleDescription(raw?.description,[HA_ZONE_MARKER,HA_ZONE_NAMED_MARKER]);
    if (!haZoneId(raw?.id) || !description) return null;
    const {metadata,notes}=description;
    const plan = validateHaZonePlan({...metadata,name:raw.alias,days:raw.conditions?.[0]?.weekday,time:raw.triggers?.[0]?.at?.slice(0,5)});
    // Unknown/manual actions, conditions or fields must not be overwritten by
    // the simple editor. Keep the full fetched config as a concurrency baseline.
    const expected=haZoneAutomation(raw.id,plan);
    const canonical=readHaScheduleDescription(expected.description,[HA_ZONE_MARKER,HA_ZONE_NAMED_MARKER]);
    if (!haZoneConfigEqual(metadata,canonical.metadata) || !haZoneConfigEqual(raw,{...expected,description:raw.description})) return null;
    return {...plan,id:raw.id,source:'ha',targetKind:'zone',nameMode:effectiveHaNameMode({...plan,targetKind:'zone'}),
      ...(notes.prefix || notes.suffix ? {descriptionNotes:notes} : {}),
      zoneLabel:plan.naming?.zoneLabel??plan.name,zoneLabelMode:plan.naming?.zoneLabelMode??'manual',
      repeat:true,mapId:plan.mapId,rooms:[plan.name],raw:structuredClone(raw)};
  } catch { return null; }
}

function haZoneCandidates(hass) {
  return Object.entries(hass?.states ?? {}).filter(([entity,state]) => entity.startsWith('automation.') && haZoneId(state.attributes?.id))
    .map(([entity,state]) => ({entity,id:state.attributes.id,state:state.state,updated:state.last_updated}));
}

async function writeHaZoneAutomation(hass, {kind,id,plan,baseline,entity}, current = () => true) {
  return writeHaManagedAutomation(hass,{kind,id,plan,baseline,entity},current,{isId:haZoneId,read:readHaZoneAutomation,build:haZoneAutomation});
}

async function writeHaManagedAutomation(hass, request, current, codec) {
  return withHaZoneWrite(hass,request.id,()=>performHaZoneWrite(hass,request,current,codec));
}

async function withHaZoneWrite(hass, key, action) {
  const owner=hass.connection ?? hass;
  const writes=haZoneWrites.get(owner) ?? new Set();
  if (writes.has(key)) throw new UiError('An action for this Dyson is already running in this browser.');
  haZoneWrites.set(owner,writes);writes.add(key);
  try { return await action(); }
  finally { writes.delete(key); }
}

async function performHaZoneWrite(hass, {kind,id,plan,baseline,entity}, current, codec) {
  if (hass?.user?.is_admin !== true || hass.connected === false || typeof hass.callApi !== 'function') {
    throw new UiError('Administrator access is required to manage HA schedules.');
  }
  if (!codec.isId(id) || !current()) throw new UiError('The schedule context changed. Reopen the editor.');
  let existing;
  if (kind !== 'create') {
    const fresh = await hass.callApi('GET',`config/automation/config/${id}`);
    existing=codec.read(fresh);
    if (!existing || orderedJson(fresh) !== orderedJson(baseline)) {
      throw new UiError('This HA automation changed outside the card. Reopen the schedule or use the HA automation editor.');
    }
    if (!current()) throw new UiError('The schedule context changed. Reopen the editor.');
  }
  if (kind === 'toggle') {
    const state = hass.states?.[entity];
    if (state?.attributes?.id !== id || !['on','off'].includes(state.state)) throw new UiError('This schedule is no longer available. Refresh the schedule list.');
    return hass.callService('automation',plan.enabled ? 'turn_on' : 'turn_off',{entity_id:entity,...(!plan.enabled ? {stop_actions:true} : {})});
  }
  if (kind === 'delete') return hass.callApi('DELETE',`config/automation/config/${id}`);
  const config = codec.build(id,{...plan,...(kind==='edit' ? {descriptionNotes:existing.descriptionNotes} : {})});
  if (kind === 'create' && await haCreationAlreadySaved(hass,id,config,current,codec)) return {rediscovered:true};
  if (!current()) throw new UiError('The schedule context changed. Reopen the editor.');
  try {
    const result=await hass.callApi('POST',`config/automation/config/${id}`,config);
    return kind==='create' ? {rediscovered:false} : result;
  } catch (error) {
    // HA may have committed the config even when the response was lost.
    // Reconcile by ID without automatically repeating the write.
    if (kind === 'create' && current() && await haCreationAlreadySaved(hass,id,config,current,codec)) return {rediscovered:true};
    throw error;
  }
}

async function haCreationAlreadySaved(hass,id,config,current,codec) {
  let fresh;
  try { fresh = await hass.callApi('GET',`config/automation/config/${id}`); }
  catch (error) {
    // Only an explicit 404 proves that this ID is available for creation.
    if (error?.status_code !== 404) throw error;
    if (!current()) throw new UiError('The schedule context changed. Reopen the editor.');
    return false;
  }
  if (!current()) throw new UiError('The schedule context changed. Reopen the editor.');
  if (!codec.read(fresh) || !haZoneConfigEqual(fresh,config)) {
    throw new UiError('This HA automation changed outside the card. Reopen the schedule or use the HA automation editor.');
  }
  return true;
}

function newHaZoneId() {
  const bytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(bytes);
  return HA_ZONE_PREFIX + [...bytes].map(value => value.toString(16).padStart(2,'0')).join('');
}


const HA_ROOM_MARKER='Dyson Cleaning Planner Card rooms v1\n';
const HA_ROOM_NAMED_MARKER='Dyson Cleaning Planner Card rooms v2\n';
const haRoomId=id=>typeof id==='string' && /^dyson_planner_rooms_[a-f0-9]{32}$/.test(id);
const haRoomDays=['mon','tue','wed','thu','fri','sat','sun'];
const haRoomChoices={cleaning_mode:['Vacuum','Vacuum and Mop','Mop','Vacuum then Mop'],
  cleaning_strategy:['Auto','Boost','Quiet','Quick'],water_level:['Very Low','Low','Medium','High'],mop_repetitions:['One Pass','Two Passes']};

function validateHaRoomPlan(plan) {
  const invalid=()=>{throw new UiError('Choose a name, weekdays, time and valid rooms with cleaning settings.');};
  if(!plan || !/^vacuum\.[a-z0-9_]+$/.test(plan.vacuum) || typeof plan.vacuum!=='string'
    || typeof plan.mapId!=='string' || !/^[1-9]\d*$/.test(plan.mapId)
    || typeof plan.name!=='string' || !plan.name.trim() || plan.name.trim().length>100
    || !Array.isArray(plan.days) || !plan.days.length || new Set(plan.days).size!==plan.days.length || plan.days.some(day=>!haRoomDays.includes(day))
    || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(plan.time)
    || !Array.isArray(plan.roomIds) || !plan.roomIds.length || new Set(plan.roomIds).size!==plan.roomIds.length
    || plan.roomIds.some(id=>typeof id!=='string' || !/^\d+$/.test(id))
    || !Array.isArray(plan.rooms) || plan.rooms.length!==plan.roomIds.length || plan.rooms.some(name=>typeof name!=='string' || !name.trim())
    || !plan.roomSettings || Object.keys(plan.roomSettings).some(id=>!plan.roomIds.includes(id)))invalid();
  const settings={};
  for(const id of plan.roomIds){
    const values=plan.roomSettings[id];
    if(!values || Object.entries(values).some(([key,value])=>!haRoomChoices[key]?.includes(value)))invalid();
    const required=['cleaning_mode','mop_repetitions',...(values.cleaning_mode==='Mop'?[]:['cleaning_strategy']),...(values.cleaning_mode==='Vacuum'?[]:['water_level'])];
    if(required.some(key=>!haRoomChoices[key].includes(values[key])))invalid();
    settings[id]=Object.fromEntries(Object.keys(haRoomChoices).filter(key=>values[key]!==undefined).map(key=>[key,values[key]]));
  }
  const naming=validateHaScheduleNaming(plan.naming);
  const backend=validateHaZoneBackend(plan.backend);
  return {vacuum:plan.vacuum,mapId:plan.mapId,name:plan.name.trim(),...(backend?{backend}:{}),...(naming?{naming}:{}),days:haRoomDays.filter(day=>plan.days.includes(day)),time:plan.time,
    roomIds:[...plan.roomIds],rooms:[...plan.rooms],roomSettings:settings};
}

function haRoomAutomation(id,input) {
  if(!haRoomId(id))throw new Error('Invalid managed room automation ID');
  const plan=validateHaRoomPlan(input);
  const metadata={vacuum:plan.vacuum,mapId:plan.mapId,roomIds:plan.roomIds,rooms:plan.rooms,roomSettings:plan.roomSettings,...(plan.backend?{backend:plan.backend}:{}),...(plan.naming?{naming:plan.naming}:{})};
  const adapter=plan.backend ? getIntegrationAdapter({integration:plan.backend.integration}) : null;
  const guard={condition:'template',value_template:adapter ? adapter.roomPlanReadinessTemplate(plan) : haZoneReadinessTemplate(plan)};
  // Repeat the guard at the action boundary, including manual automation runs
  // that skip top-level conditions. Spot+Scrub's combined action has no map_id
  // input; hass-dyson adds a second guard between Save and explicit-map Start.
  return {id,alias:plan.name,description:haScheduleDescription(plan.naming?HA_ROOM_NAMED_MARKER:HA_ROOM_MARKER,metadata,input.descriptionNotes),mode:'single',
    triggers:[{trigger:'time',at:plan.time+':00'}],conditions:[{condition:'time',weekday:plan.days},{...guard}],
    actions:[{...guard},...(adapter ? adapter.roomPlanActions(plan)
      : [{action:'dyson_spot_scrub.start_rooms_with_settings',data:{entity_id:plan.vacuum,room_ids:plan.roomIds,room_settings:plan.roomSettings}}])]};
}

function readHaRoomAutomation(raw) {
  try{
    const description=readHaScheduleDescription(raw?.description,[HA_ROOM_MARKER,HA_ROOM_NAMED_MARKER]);
    if(!haRoomId(raw?.id) || !description)return null;
    const {metadata,notes}=description;
    const plan=validateHaRoomPlan({...metadata,name:raw.alias,days:raw.conditions?.[0]?.weekday,time:raw.triggers?.[0]?.at?.slice(0,5)});
    const expected=haRoomAutomation(raw.id,plan);
    const canonical=readHaScheduleDescription(expected.description,[HA_ROOM_MARKER,HA_ROOM_NAMED_MARKER]);
    if(!haZoneConfigEqual(metadata,canonical.metadata) || !haZoneConfigEqual(raw,{...expected,description:raw.description}))return null;
    return {...plan,id:raw.id,source:'ha',targetKind:'rooms',nameMode:effectiveHaNameMode({...plan,targetKind:'rooms'}),
      ...(notes.prefix || notes.suffix ? {descriptionNotes:notes} : {}),repeat:true,raw:structuredClone(raw)};
  }catch{return null;}
}

function newHaRoomId(){return newHaZoneId().replace('dyson_planner_zone_','dyson_planner_rooms_');}
function writeHaRoomAutomation(hass,request,current=()=>true){
  return writeHaManagedAutomation(hass,request,current,{isId:haRoomId,read:readHaRoomAutomation,build:haRoomAutomation});
}


const displayDays = ['mon','tue','wed','thu','fri','sat','sun'];
const displayModes = ['Vacuum','Mop','Vacuum and Mop','Vacuum then Mop'];
const displayCleanTypes = ['vacuum','mop','vacuumAndMop','vacuumThenMop'];
const sharedScheduleWrites = new WeakMap();
const sharedScheduleGenerations = new WeakMap();
const sharedScheduleUnconfirmed = 'The change has not been confirmed by Home Assistant. Check the automation before trying again.';
const haScheduleDisplayKey = id => `dyson_cleaning_planner.schedule.v1.${id}`;
const haScheduleDisplayCatalogKey = 'dyson_cleaning_planner.schedule-index.v1';
const managedDisplayId = id => haZoneId(id) || haRoomId(id);
const liveDisplayId = (hass,id) => Object.entries(hass?.states ?? {}).some(([entity,state]) =>
  entity.startsWith('automation.') && state.attributes?.id===id);
const displayText = value => typeof value === 'string' && value.trim().length > 0;
const displayFields = (value, fields) => value && typeof value === 'object' && !Array.isArray(value)
  && Object.keys(value).every(key => fields.includes(key));

// This codec deliberately accepts no automation configuration, executable data,
// rectangle or full settings. Use it at both sides of the shared store boundary.
function readHaScheduleDisplay(value, id) {
  try {
    if (!displayFields(value,['version','id','targetKind','adapter','vacuum','mapId','time','days','backend',
      'roomIds','rooms','roomSettings','zoneLabel','settings']) || value.version !== 1 || value.id !== id
      || !(value.targetKind === 'rooms' ? haRoomId(id) : value.targetKind === 'zone' && haZoneId(id))
      || !['dyson_spot_scrub','hass_dyson'].includes(value.adapter)
      || typeof value.vacuum !== 'string' || !/^vacuum\.[a-z0-9_]+$/.test(value.vacuum)
      || typeof value.mapId !== 'string' || !/^[1-9]\d*$/.test(value.mapId)
      || typeof value.time !== 'string' || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value.time)
      || !Array.isArray(value.days) || !value.days.length || new Set(value.days).size !== value.days.length
      || value.days.some(day => !displayDays.includes(day))) return null;
    const backend = validateHaZoneBackend(value.backend);
    if ((value.adapter === 'hass_dyson') !== !!backend
      || (backend && (!displayFields(value.backend,['integration','deviceId','mapEntity','dockEntity'])))) return null;
    const plan = {id,source:'ha',targetKind:value.targetKind,vacuum:value.vacuum,mapId:value.mapId,
      time:value.time,days:displayDays.filter(day => value.days.includes(day)),repeat:true,
      ...(backend ? {backend} : {})};
    if (value.targetKind === 'rooms') {
      if (value.zoneLabel !== undefined || value.settings !== undefined || !Array.isArray(value.roomIds)
        || !value.roomIds.length || new Set(value.roomIds).size !== value.roomIds.length
        || value.roomIds.some(room => typeof room !== 'string' || !/^\d+$/.test(room))
        || !Array.isArray(value.rooms) || value.rooms.length !== value.roomIds.length || !value.rooms.every(displayText)
        || !displayFields(value.roomSettings,value.roomIds)
        || value.roomIds.some(room => !displayFields(value.roomSettings[room],['cleaning_mode'])
          || !displayModes.includes(value.roomSettings[room].cleaning_mode))) return null;
      return {...plan,roomIds:[...value.roomIds],rooms:[...value.rooms],roomSettings:Object.fromEntries(value.roomIds
        .map(room => [room,{cleaning_mode:value.roomSettings[room].cleaning_mode}]))};
    }
    if (value.roomIds !== undefined || value.rooms !== undefined || value.roomSettings !== undefined
      || !displayText(value.zoneLabel) || !displayFields(value.settings,['clean_type'])
      || !displayCleanTypes.includes(value.settings.clean_type)) return null;
    return {...plan,zoneLabel:value.zoneLabel,settings:{clean_type:value.settings.clean_type},rooms:[]};
  } catch { return null; }
}

// Input must come from the strict, full automation parser, never from a draft.
function haScheduleDisplay(plan) {
  const value = {version:1,id:plan.id,targetKind:plan.targetKind,adapter:plan.backend?.integration ?? 'dyson_spot_scrub',
    vacuum:plan.vacuum,mapId:plan.mapId,time:plan.time,days:[...plan.days],
    ...(plan.backend ? {backend:{integration:plan.backend.integration,deviceId:plan.backend.deviceId,
      mapEntity:plan.backend.mapEntity,dockEntity:plan.backend.dockEntity}} : {}),
    ...(plan.targetKind === 'rooms' ? {roomIds:[...plan.roomIds],rooms:[...plan.rooms],
      roomSettings:Object.fromEntries(plan.roomIds.map(id => [id,{cleaning_mode:plan.roomSettings[id].cleaning_mode}]))}
      : {zoneLabel:plan.zoneLabel ?? plan.name,settings:{clean_type:plan.settings.clean_type}})};
  if (!readHaScheduleDisplay(value,plan.id)) throw new Error('Invalid shared HA schedule details');
  return value;
}

function haScheduleDisplayGeneration(hass,id,advance=false) {
  const owner=hass.connection ?? hass;
  const generations=sharedScheduleGenerations.get(owner) ?? new Map();
  sharedScheduleGenerations.set(owner,generations);
  const generation=(generations.get(id) ?? 0)+(advance?1:0);
  if (advance) generations.set(id,generation);
  return generation;
}

async function queueHaScheduleStorage(hass, key, action) {
  const owner = hass.connection ?? hass;
  const writes = sharedScheduleWrites.get(owner) ?? new Map();
  sharedScheduleWrites.set(owner,writes);
  const previous = writes.get(key) ?? Promise.resolve();
  const task = previous.catch(() => {}).then(action);
  writes.set(key,task);
  try { return await task; }
  finally { if (writes.get(key) === task) writes.delete(key); }
}

function readHaScheduleCatalog(value,isId=managedDisplayId) {
  if (value==null) return [];
  if (!displayFields(value,['version','ids']) || value.version!==1 || !Array.isArray(value.ids)
    || value.ids.some(id=>!isId(id)) || new Set(value.ids).size!==value.ids.length) {
    throw new Error('Invalid shared HA schedule catalog');
  }
  return value.ids;
}

async function registerHaScheduleDisplay(hass,id,current,storage) {
  return queueHaScheduleStorage(hass,storage.catalogKey,async()=>{
    if (!current()) return false;
    const stored=await hass.callWS({type:'frontend/get_system_data',key:storage.catalogKey});
    if (!current()) return false;
    const ids=readHaScheduleCatalog(stored?.value,storage.isId);
    if (!ids.includes(id)) await hass.callWS({type:'frontend/set_system_data',key:storage.catalogKey,
      value:{version:1,ids:[...ids,id].sort()}});
    return current();
  });
}

// Recheck the protected configuration AFTER storage/catalog reads. A queue only
// orders this connection's writes; another admin may have edited in the meantime.
const haScheduleStorage = {key:haScheduleDisplayKey,catalogKey:haScheduleDisplayCatalogKey,isId:managedDisplayId,
  configPath:'automation',generationKey:id=>id,isLive:liveDisplayId};

async function publishHaScheduleDisplay(hass, id, publication, current,storage=haScheduleStorage) {
  if (!storage.isId(id)) return false;
  const {value,raw,generation,absent,verify}=publication;
  const active=()=>current() && hass.user?.is_admin===true
    && (generation===undefined || generation===haScheduleDisplayGeneration(hass,storage.generationKey(id))) && (!verify || verify());
  return queueHaScheduleStorage(hass,storage.key(id),async()=>{
    if (!active()) return false;
    if (typeof hass.callWS!=='function') throw new Error('Shared frontend storage is unavailable');
    const key=storage.key(id);
    const stored=await hass.callWS({type:'frontend/get_system_data',key});
    if (!active() || (absent && storage.isLive(hass,id))) return false;
    if ((value!==null || stored?.value!=null) && !await registerHaScheduleDisplay(hass,id,active,storage)) return false;
    if (!active() || (absent && storage.isLive(hass,id))) return false;
    if (haZoneConfigEqual(stored?.value ?? null,value)) return true;
    try {
      const fresh=await hass.callApi('GET',`config/${storage.configPath}/config/${id}`);
      if (absent || !haZoneConfigEqual(fresh,raw)) return false;
    } catch (error) {
      if (!absent || error?.status_code!==404) throw error;
    }
    if (!active() || (absent && storage.isLive(hass,id))) return false;
    await hass.callWS({type:'frontend/set_system_data',key,value});
    return active();
  });
}

// Both schedule and saved-zone projections use this guarded store protocol,
// with separate namespaces, catalogs and protected configuration endpoints.
async function synchronizeHaDisplayRecords(hass,values,current,deletedIds,getHass,storage=haScheduleStorage) {
  let failed=false;
  const jobs=[...values].map(async([id,publication])=>{
    if (!current()) return;
    try { await publishHaScheduleDisplay(hass,id,publication,current,storage); }
    catch { failed=true; }
  });
  jobs.push((async()=>{
    try {
      if (!current()) return;
      const catalog=await hass.callWS({type:'frontend/get_system_data',key:storage.catalogKey});
      if (!current()) return;
      const ids=new Set([...readHaScheduleCatalog(catalog?.value,storage.isId),...(deletedIds ?? [])]);
      for (const id of ids) {
        if (!current()) return;
        if (values.has(id) || storage.isLive(getHass(),id)) continue;
        const cleared=await publishHaScheduleDisplay(hass,id,{value:null,absent:true},
          ()=>current() && !storage.isLive(getHass(),id),storage);
        if (cleared && current()) deletedIds?.delete(id);
      }
    } catch { failed=true; }
  })());
  await Promise.all(jobs);
  return failed;
}

const haScheduleDisplayMethods = {
  haScheduleAccessKey() {
    const hass=this._hass,user=hass?.user;
    return JSON.stringify([user?.id,user?.is_admin,user?.is_owner,user?.is_read_only,user?.group_ids,
      hass?.connected !== false,!!this._previewDialog,this.adapter.id,this.config.entity,
      this.adapter.roomContext(hass,this.config.entity,this.registry),
      String(this.adapter.mapId?.(hass,this.config.entity,this.registry) ?? '')]);
  },
  haScheduleAccessCurrent() {
    return !!this._haZoneAccess && this._haZoneAccess === this.haScheduleAccessKey() && this._haZoneConnection === this._hass?.connection;
  },
  resetHaScheduleDisplay() {
    for (const entry of this._haDisplayEntries?.values() ?? []) entry.unsubscribe?.();
    this._haDisplayEntries = new Map();
    this._haDisplayWriteError = false;
  },
  async refreshHaScheduleDisplay(force=false) {
    const hass=this._hass,config=this.config,access=this._haZoneAccess,connection=hass.connection;
    const revision=this._haZoneRevision;
    const current=()=>this.isConnected && this.config===config && this._haZoneRevision===revision
      && this.haScheduleAccessCurrent() && this._haZoneAccess===access && this._hass.connected!==false && !this._previewDialog;
    const entries=this._haDisplayEntries ??= new Map();
    const ids=new Set(this.haScheduleCandidates().map(row=>row.id));
    for (const [id,entry] of entries) if (!ids.has(id)) { entries.delete(id);entry.unsubscribe?.(); }
    await Promise.all([...ids].map(async id => {
      let entry=entries.get(id);
      if (entry?.pending || (entry && !force) || entry?.unsubscribe) return;
      if (!entry) { entry={plan:null,loaded:false,failed:false};entries.set(id,entry); }
      const active=()=>current() && entries.get(id)===entry;
      const receive=message=>{
        if (!active()) return;
        entry.plan=readHaScheduleDisplay(message?.value,id);entry.loaded=true;entry.failed=false;
        this.update();
      };
      entry.pending=true;
      try {
        if (typeof connection?.subscribeMessage === 'function') {
          try {
            const unsubscribe=await connection.subscribeMessage(receive,{type:'frontend/subscribe_system_data',key:haScheduleDisplayKey(id)});
            if (active()) entry.unsubscribe=unsubscribe; else unsubscribe?.();
            return;
          } catch { if (!active()) return; /* Older HA: fall back to keyed reads. */ }
        }
        if (typeof hass.callWS !== 'function') throw new Error('Shared frontend storage is unavailable');
        receive(await hass.callWS({type:'frontend/get_system_data',key:haScheduleDisplayKey(id)}));
      } catch { if (active()) entry.failed=true; }
      finally { if (active()) { entry.pending=false;this.update(); } }
    }));
  },
  async synchronizeHaScheduleDisplay(values, current) {
    const failed=await synchronizeHaDisplayRecords(this._hass,values,current,this._haZoneDeletedIds,()=>this._hass);
    if (current()) { this._haDisplayWriteError=failed;this.update(); }
  },
  queueHaScheduleDisplay(values,current) {
    const tasks=this._haDisplayTasks ??= new Set();
    const task=this.synchronizeHaScheduleDisplay(values,current);
    tasks.add(task);
    task.catch(()=>{if(current()){this._haDisplayWriteError=true;this.update();}}).finally(()=>tasks.delete(task));
    return task;
  },
  async submitSharedHaScheduleToggle(id, enabled) {
    if (typeof enabled !== 'boolean' || this._hass?.user?.is_admin === true || this._previewDialog
      || this.scheduleSending || this.busy || this._mapRequest || !this.isConnected || this.view.active
      || this._hass?.connected === false || !this.haScheduleAccessCurrent()) return;
    const schedule=this.scheduleByToken(id);
    if (!schedule?.writable || schedule.source!=='ha') return;
    const hass=this._hass,config=this.config,access=this.haScheduleAccessKey(),connection=hass.connection;
    const context=this.getScheduleState().context,detach=this._detachRevision;
    const request={source:'ha',kind:'toggle',id,enabled,context,access,entity:schedule.entity,
      targetKind:schedule.targetKind,mapId:schedule.mapId};
    const operation={request,config,detach,progress:null};
    const current=()=>this.scheduleSending===operation && !operation.cancelled && this.isConnected
      && this.config===config && this._detachRevision===detach && this._hass.connection===connection
      && this.haScheduleAccessKey()===access && this.haScheduleAccessCurrent()
      && this._hass.connected!==false && !this._previewDialog && !this.busy && !this._mapRequest && !this.view.active;
    this.clearScheduleNotice();this._scheduleUnconfirmed=null;this.scheduleSending=operation;
    this.message='';this.error=false;this._dismissedNotice='';this.render();
    try {
      await withHaZoneWrite(hass,id,async()=>{
        const fresh=this.scheduleByToken(id),state=this._hass.states?.[fresh?.entity];
        if (!current() || !fresh?.writable || fresh.entity!==request.entity || fresh.targetKind!==request.targetKind
          || fresh.mapId!==request.mapId || state?.attributes?.id!==id || !['on','off'].includes(state.state)) {
          throw new UiError('This schedule is no longer available. Refresh the schedule list.');
        }
        let timer;
        try {
          await Promise.race([
            this._hass.callService('automation',enabled?'turn_on':'turn_off',
              {entity_id:fresh.entity,...(!enabled?{stop_actions:true}:{})}),
            new Promise((resolve,reject)=>{timer=setTimeout(()=>reject(new UiError(sharedScheduleUnconfirmed)),10000);}),
          ]);
        } finally { clearTimeout(timer); }
      });
      if (!current()) return;
      const result=await this.waitForScheduleConfirmation(operation);
      if (!current() || result==='cancelled') return;
      if (result==='confirmed') this.showScheduleSuccess('toggle');
      else {
        const notice=uiMessage(sharedScheduleUnconfirmed);
        this._scheduleUnconfirmed={request,config,detach,notice};this.message=notice;this.error=true;
      }
    } catch (error) {
      if (!current()) return;
      if (error instanceof UiError && error.key===sharedScheduleUnconfirmed) {
        if (scheduleRequestConfirmed(this.getScheduleState(),request)) { this.showScheduleSuccess('toggle');return; }
        const notice=uiMessage(sharedScheduleUnconfirmed);
        this._scheduleUnconfirmed={request,config,detach,notice};this.message=notice;
      } else this.message=uiMessage('Could not switch the HA schedule. Check your control permissions and connection. {error}',
          {error:new Error(error?.message ?? error?.error ?? 'Home Assistant rejected the request.')});
      this.error=true;
    } finally {
      if (this.scheduleSending===operation) { this.scheduleSending=null;if (this.isConnected && this.config===config) this.render(); }
    }
  },
};


const HA_SAVED_ZONE_MARKER = 'Dyson Cleaning Planner Card saved zone v1\n';
const HA_GUARDED_SAVED_ZONE_MARKER = 'Dyson Cleaning Planner Card saved zone v2\n';

const haSavedZoneStartTarget=(id,plan)=>({version:1,id,adapter:plan.backend?.integration??'dyson_spot_scrub',
  vacuum:plan.vacuum,mapId:plan.mapId,...(plan.backend?{backend:{integration:plan.backend.integration,
    deviceId:plan.backend.deviceId,mapEntity:plan.backend.mapEntity,dockEntity:plan.backend.dockEntity}}:{})});

function haZoneScript(id, input) {
  return buildHaZoneScript(id,input,true);
}

function buildHaZoneScript(id,input,guarded) {
  if(!haZoneId(id))throw new Error('Invalid saved zone ID');
  const plan=validateHaZonePlan(input,false);
  const metadata={vacuum:plan.vacuum,mapId:plan.mapId,rectangle:plan.rectangle,settings:plan.settings,...(plan.backend?{backend:plan.backend}:{})};
  const readiness=haZoneReadinessTemplate(plan);
  // Compare caller expectations with constants in this script, not with caller-
  // overrideable script variables. Normal HA/hardware calls may omit the target.
  const condition=guarded?`{{ (dyson_planner_target is not defined or dyson_planner_target == ${JSON.stringify(haSavedZoneStartTarget(id,plan))}) and (${readiness.slice(3,-3)}) }}`:readiness;
  // Conditions are sequence steps: every caller, including a hardware button,
  // must pass them. Script completion only means the start request completed.
  return {alias:plan.name,description:haScheduleDescription(guarded?HA_GUARDED_SAVED_ZONE_MARKER:HA_SAVED_ZONE_MARKER,metadata,input.descriptionNotes),mode:'single',
    sequence:[{condition:'template',value_template:condition},
      haZoneAction(plan)]};
}

function readHaZoneScript(id,raw) {
  try {
    const description=readHaScheduleDescription(raw?.description,[HA_SAVED_ZONE_MARKER,HA_GUARDED_SAVED_ZONE_MARKER]);
    if(!haZoneId(id) || !description)return null;
    const {metadata,notes}=description;
    const plan=validateHaZonePlan({...metadata,name:raw.alias},false);
    const guarded=raw.description.includes(HA_GUARDED_SAVED_ZONE_MARKER);
    const expected=buildHaZoneScript(id,plan,guarded),canonical=readHaScheduleDescription(expected.description,[HA_SAVED_ZONE_MARKER,HA_GUARDED_SAVED_ZONE_MARKER]);
    if(!haZoneConfigEqual(metadata,canonical.metadata) || !haZoneConfigEqual(raw,{...expected,description:raw.description}))return null;
    return {...plan,id,source:'ha',zoneKind:'saved',startVersion:guarded?1:0,
      ...(notes.prefix || notes.suffix ? {descriptionNotes:notes} : {}),raw:structuredClone(raw)};
  } catch{return null;}
}

function haZoneScriptCandidates(hass,registry=[]) {
  return Object.entries(hass?.states ?? {}).flatMap(([entity,state])=>{
    if(!entity.startsWith('script.'))return [];
    const matches=registry.filter(row=>row.entity_id===entity);
    const entry=matches.length===1 ? matches[0] : null;
    // The registry unique_id is HA's script configuration key and survives an
    // entity rename. New scripts can appear in states before the registry refresh.
    const id=entry && entry.platform==='script' && !entry.disabled_by ? entry.unique_id
      : matches.length===0 ? entity.slice(7) : null;
    return haZoneId(id) ? [{entity,id,state:state.state,updated:state.last_updated}] : [];
  });
}

function haSavedZoneReady(hass,plan,registry=[]) {
  if (plan?.backend) return !!hass?.services?.script?.turn_on
    && getIntegrationAdapter({integration:plan.backend.integration}).zonePlanReady?.(hass,registry,plan);
  const vacuum=hass?.states?.[plan?.vacuum];
  return !!(hass?.connected!==false && ['docked','idle','error'].includes(vacuum?.state)
    && vacuum.attributes?.ready_to_start===true && String(vacuum.attributes?.map_id)===plan.mapId
    && hass.services?.dyson_spot_scrub?.clean_zone && hass.services?.script?.turn_on);
}

async function writeHaZoneScript(hass,{kind,id,plan,baseline},current=()=>true,getHass=()=>hass,onDispatch=()=>{}) {
  return withHaZoneWrite(hass,'script:'+id,async()=>{
    if(hass?.user?.is_admin!==true || hass.connected===false || typeof hass.callApi!=='function') {
      throw new UiError('Administrator access is required to manage saved zones.');
    }
    if(!haZoneId(id) || !current())throw new UiError('The zone schedule context changed. Reopen the editor.');
    let existing;
    if(kind!=='create') {
      const raw=await hass.callApi('GET',`config/script/config/${id}`);
      existing=readHaZoneScript(id,raw);
      if(!existing || !haZoneConfigEqual(raw,baseline))throw new UiError('This saved zone changed outside the card. Reopen it or use the HA script editor.');
      if(!current())throw new UiError('The zone schedule context changed. Reopen the editor.');
    }
    if(kind==='start') {
      const registry=await hass.callWS({type:'config/entity_registry/list'});
      const live=getHass();
      const matches=haZoneScriptCandidates(live,Array.isArray(registry)?registry:[]).filter(row=>row.id===id);
      const entry=matches.length===1 ? matches[0] : null;
      if(!Array.isArray(registry) || !registry.some(row=>row.entity_id===entry?.entity && row.platform==='script' && row.unique_id===id && !row.disabled_by)
        || entry?.state!=='off' || !haSavedZoneReady(live,existing,registry) || !current()) {
        throw new UiError('This action is not available for the current robot state.');
      }
      // Mark the handoff synchronously: callService can publish activity before
      // its promise resolves. Dispatch is not acceptance or robot confirmation.
      onDispatch();
      return live.callService('script','turn_on',{entity_id:entry.entity,
        ...(existing.startVersion===1?{variables:{dyson_planner_target:haSavedZoneStartTarget(id,existing)}}:{})});
    }
    if(kind==='delete')return hass.callApi('DELETE',`config/script/config/${id}`);
    const config=haZoneScript(id,{...plan,...(kind==='edit'?{descriptionNotes:existing.descriptionNotes}:{})});
    if(!current())throw new UiError('The zone schedule context changed. Reopen the editor.');
    if(kind==='create' && await savedZoneAlreadyCreated(hass,id,config,current))return;
    try{
      return await hass.callApi('POST',`config/script/config/${id}`,config);
    }catch(error){
      if(kind==='create' && current() && await savedZoneAlreadyCreated(hass,id,config,current))return;
      throw error;
    }
  });
}

// Non-admin users execute an existing script; they never fetch or write its
// protected configuration, or submit rectangle/settings data as an action.
async function startSharedHaZoneScript(hass,{id,plan},current,getHass,getPlan,onDispatch) {
  return withHaZoneWrite(hass,'script:'+id,async()=>{
    if (!haZoneId(id) || plan?.startVersion!==1 || hass?.user?.is_admin===true || hass?.connected===false || !current()) {
      throw new UiError('The zone schedule context changed. Reopen the editor.');
    }
    const registry=await hass.callWS({type:'config/entity_registry/list'});
    const live=getHass(),latest=getPlan();
    const signature=value=>value?[value.id,value.startVersion,value.vacuum,value.mapId,value.backend??null,value.settings?.clean_type??null,value.widthCm??null,value.heightCm??null]:null;
    const matches=haZoneScriptCandidates(live,Array.isArray(registry)?registry:[]).filter(row=>row.id===id);
    const entry=matches.length===1?matches[0]:null;
    if (!current() || !Array.isArray(registry) || !haZoneConfigEqual(signature(plan),signature(latest))
      || !registry.some(row=>row.entity_id===entry?.entity && row.platform==='script' && row.unique_id===id && !row.disabled_by)
      || latest?.startVersion!==1 || live.user?.is_admin===true || live.user?.is_read_only===true || entry?.state!=='off'
      || !haSavedZoneReady(live,latest,registry)) throw new UiError('This action is not available for the current robot state.');
    onDispatch();
    return live.callService('script','turn_on',{entity_id:entry.entity,variables:{dyson_planner_target:haSavedZoneStartTarget(id,latest)}});
  });
}

async function savedZoneAlreadyCreated(hass,id,config,current) {
  let raw;
  try{raw=await hass.callApi('GET',`config/script/config/${id}`);}
  catch(error){
    if(error?.status_code!==404)throw error;
    if(!current())throw new UiError('The zone schedule context changed. Reopen the editor.');
    return false;
  }
  if(!current())throw new UiError('The zone schedule context changed. Reopen the editor.');
  if(!readHaZoneScript(id,raw) || !haZoneConfigEqual(raw,config)){
    throw new UiError('This saved zone changed outside the card. Reopen it or use the HA script editor.');
  }
  return true;
}

function savedZoneRequestConfirmed(state,request) {
  if(!state.available || state.failedIds?.includes(request.id))return false;
  const row=state.zones.find(zone=>zone.id===request.id);
  if(request.kind==='delete')return !row && !state.entities.includes(request.id);
  return !!row?.editable && (row.raw?.alias ?? row.name)===request.plan.name && row.mapId===request.plan.mapId
    && haZoneConfigEqual(row.backend,request.plan.backend)
    && haZoneConfigEqual(row.rectangle,request.plan.rectangle) && haZoneConfigEqual(row.settings,request.plan.settings);
}


const haSavedZoneDisplayKey=id=>`dyson_cleaning_planner.saved-zone.v1.${id}`;
const haSavedZoneDisplayCatalogKey='dyson_cleaning_planner.saved-zone-index.v1';
const savedDisplayFields=(value,fields)=>value && typeof value==='object' && !Array.isArray(value)
  && Object.keys(value).every(key=>fields.includes(key));

function readHaSavedZoneDisplay(value,id) {
  try {
    if (!savedDisplayFields(value,['version','id','adapter','vacuum','mapId','backend','clean_type','widthCm','heightCm','startVersion'])
      || value.version!==2 || ![0,1].includes(value.startVersion) || !haZoneId(id) || value.id!==id
      || !['dyson_spot_scrub','hass_dyson'].includes(value.adapter)
      || typeof value.vacuum!=='string' || !/^vacuum\.[a-z0-9_]+$/.test(value.vacuum)
      || typeof value.mapId!=='string' || !/^[1-9]\d*$/.test(value.mapId)
      || !['vacuum','mop','vacuumAndMop','vacuumThenMop'].includes(value.clean_type)
      || !['widthCm','heightCm'].every(key=>Number.isFinite(value[key]) && value[key]>0)) return null;
    const backend=validateHaZoneBackend(value.backend);
    if ((value.adapter==='hass_dyson')!==!!backend
      || (backend && !savedDisplayFields(value.backend,['integration','deviceId','mapEntity','dockEntity']))) return null;
    return {id,source:'ha',zoneKind:'saved',startVersion:value.startVersion,vacuum:value.vacuum,mapId:value.mapId,
      ...(backend?{backend}:{}),settings:{clean_type:value.clean_type},widthCm:value.widthCm,heightCm:value.heightCm};
  } catch { return null; }
}

// Only an admin's strict script parser supplies this projection. Position,
// executable sequence and full cleaning settings remain in the HA script.
function haSavedZoneDisplay(plan) {
  const value={version:2,id:plan.id,startVersion:plan.startVersion,adapter:plan.backend?.integration ?? 'dyson_spot_scrub',
    vacuum:plan.vacuum,mapId:plan.mapId,clean_type:plan.settings.clean_type,
    widthCm:(plan.rectangle[2]-plan.rectangle[0])*100,heightCm:(plan.rectangle[3]-plan.rectangle[1])*100,
    ...(plan.backend?{backend:{integration:plan.backend.integration,deviceId:plan.backend.deviceId,
      mapEntity:plan.backend.mapEntity,dockEntity:plan.backend.dockEntity}}:{})};
  if (!readHaSavedZoneDisplay(value,plan.id)) throw new Error('Invalid shared saved-zone details');
  return value;
}

const savedZoneDisplayMethods={
  savedZonesReadable() {
    return this.haZoneScheduleSupport() && this._hass?.connected!==false && !this._previewDialog;
  },
  savedZoneAccessCurrent() {
    return !!this._savedAccess && this._savedAccess===this.haScheduleAccessKey() && this._savedConnection===this._hass?.connection;
  },
  resetSavedZoneDisplay() {
    for (const entry of this._savedDisplayEntries?.values() ?? []) entry.unsubscribe?.();
    this._savedDisplayEntries=new Map();this._savedDisplayWriteError=false;
  },
  async refreshSavedZoneDisplay(force=false) {
    const hass=this._hass,config=this.config,connection=hass.connection,access=this._savedAccess,revision=this._savedRevision;
    const current=()=>this.isConnected && this.config===config && this._savedRevision===revision
      && this.savedZoneAccessCurrent() && this._savedAccess===access && this.savedZonesReadable();
    const entries=this._savedDisplayEntries ??= new Map();
    const ids=new Set(haZoneScriptCandidates(hass,this.registry).map(row=>row.id));
    for (const [id,entry] of entries) if (!ids.has(id)) { entries.delete(id);entry.unsubscribe?.(); }
    await Promise.all([...ids].map(async id=>{
      let entry=entries.get(id);
      if (entry?.pending || (entry && !force) || entry?.unsubscribe) return;
      if (!entry) { entry={plan:null,loaded:false,failed:false};entries.set(id,entry); }
      const active=()=>current() && entries.get(id)===entry;
      const receive=message=>{
        if (!active()) return;
        const plan=readHaSavedZoneDisplay(message?.value,id);
        if(!haZoneConfigEqual(entry.plan,plan))entry.revision=(entry.revision??0)+1;
        entry.plan=plan;entry.loaded=true;entry.failed=false;this.update();
      };
      entry.pending=true;
      try {
        if (typeof connection?.subscribeMessage==='function') {
          try {
            const unsubscribe=await connection.subscribeMessage(receive,{type:'frontend/subscribe_system_data',key:haSavedZoneDisplayKey(id)});
            if (active()) entry.unsubscribe=unsubscribe;else unsubscribe?.();
            return;
          } catch { if (!active()) return; }
        }
        if (typeof hass.callWS!=='function') throw new Error('Shared frontend storage is unavailable');
        receive(await hass.callWS({type:'frontend/get_system_data',key:haSavedZoneDisplayKey(id)}));
      } catch { if (active()) entry.failed=true; }
      finally { if (active()) { entry.pending=false;this.update(); } }
    }));
  },
  queueSavedZoneDisplay(values,current) {
    const tasks=this._savedDisplayTasks ??= new Set();
    const storage={key:haSavedZoneDisplayKey,catalogKey:haSavedZoneDisplayCatalogKey,isId:haZoneId,
      configPath:'script',generationKey:id=>'script:'+id,
      isLive:(hass,id)=>haZoneScriptCandidates(hass,this.registry).some(row=>row.id===id)};
    const task=synchronizeHaDisplayRecords(this._hass,values,current,this._savedDeleted,()=>this._hass,storage);
    tasks.add(task);
    task.then(failed=>{if(current()){this._savedDisplayWriteError=failed;this.update();}},
      ()=>{if(current()){this._savedDisplayWriteError=true;this.update();}}).finally(()=>tasks.delete(task));
    return task;
  },
};


const haScheduleCardMethods = {
  ...haScheduleDisplayMethods,
  haZoneScheduleSupport() {
    return typeof this._hass?.callApi === 'function' && !!this.supportsZone
      && (this.adapter.id === 'dyson_spot_scrub' || !!this.adapter.zonePlanContext?.(this._hass,this.registry,this.config.entity));
  },
  haZoneScheduleWritable() {
    return this.haZoneScheduleSupport() && this._hass.user?.is_admin === true && this._hass.connected !== false && !this._previewDialog;
  },
  haRoomScheduleSupport() {
    return typeof this._hass?.callApi === 'function' && typeof this.adapter.scheduleRoomOptions==='function'
      && (this.adapter.supportsHaRoomSchedules?.(this._hass,this.registry,this.config.entity)
        ?? (this.adapter.id==='dyson_spot_scrub' && !!this._hass.services?.dyson_spot_scrub?.start_rooms_with_settings));
  },
  haRoomScheduleWritable() {
    return this.haRoomScheduleSupport() && this._hass.user?.is_admin===true && this._hass.connected!==false && !this._previewDialog;
  },
  haScheduleSupport(){return this.haZoneScheduleSupport() || this.haRoomScheduleSupport();},
  haScheduleCandidates(){
    return Object.entries(this._hass?.states??{}).filter(([entity,state])=>entity.startsWith('automation.') && (haZoneId(state.attributes?.id) || haRoomId(state.attributes?.id)))
      .map(([entity,state])=>({entity,id:state.attributes.id,name:typeof state.attributes.friendly_name==='string' && state.attributes.friendly_name.trim()?state.attributes.friendly_name:entity,state:state.state,updated:state.last_updated}));
  },
  roomScheduleSettingsSnapshot() {
    return Object.fromEntries(this.model.rooms.filter(room=>room.roomId).map(room=>[room.roomId,Object.fromEntries(Object.entries(room.settings??{})
      .flatMap(([key,field])=>field.options.includes(field.value)?[[key,field.value]]:[]))]));
  },
  syncHaScheduleNames() {
    const dialog=this.scheduleDialog;
    if(dialog?.source!=='ha' || dialog.zoneKind==='saved' || dialog.mode==='delete')return;
    const zone=dialog.targetKind!=='rooms';
    if(zone && dialog.zoneLabelMode==='auto')dialog.zoneLabel=haZoneDimensionLabel(dialog.zonePlan?.rectangle);
    let rooms;
    if(!zone){
      const options=this.adapter.scheduleRoomOptions?.(this._hass,this.registry,this.config,dialog.schedule)??[];
      rooms=dialog.roomPlan?.roomIds.map(id=>options.find(room=>room.roomId===id)?.name ?? dialog.roomNames?.[id] ?? id)??[];
    }
    if(dialog.nameMode==='auto')dialog.name=automaticHaScheduleName({targetKind:zone?'zone':'rooms',days:dialog.days,time:dialog.time,
      rooms,zoneLabel:dialog.zoneLabel,zoneLabelMode:dialog.zoneLabelMode});
    for(const [selector,value] of [['[data-schedule-name]',dialog.name],['[data-schedule-zone-label]',dialog.zoneLabel]]){
      const input=this.shadowRoot?.querySelector(selector);if(input && input.value!==value)input.value=value??'';
    }
    for(const [field,mode] of [['name',dialog.nameMode],['zone-label',dialog.zoneLabelMode]]){
      const button=this.shadowRoot?.querySelector(`[data-schedule-name-reset="${field}"]`);
      if(button){button.hidden=mode!=='manual';button.disabled=!!this.scheduleSending || !this.scheduleDialogWritable();}
    }
  },
  haScheduleNamingFromDialog() {
    const dialog=this.scheduleDialog;
    return {nameMode:dialog.nameMode??'manual',...(dialog.targetKind==='rooms'?{}:{zoneLabelMode:dialog.zoneLabelMode??'manual',zoneLabel:dialog.zoneLabel??dialog.name})};
  },
  haRoomPlanFromDialog() {
    this.syncHaScheduleNames();
    const dialog=this.scheduleDialog,options=this.adapter.scheduleRoomOptions?.(this._hass,this.registry,this.config,dialog?.schedule);
    if(!options || !dialog?.roomPlan)throw new UiError('Choose a name, weekdays, time and valid rooms with cleaning settings.');
    const roomIds=[...dialog.roomPlan.roomIds],roomSettings={},rooms=[];
    for(const id of roomIds){
      const matches=options.filter(room=>room.roomId===id),room=matches.length===1?matches[0]:null;
      if(!room)throw new UiError('A room in your draft is unavailable or ambiguous. Review or discard the draft.');
      const values={...dialog.schedule.roomSettings?.[id],...dialog.roomPlan.settings[id]};
      const entries=Object.keys(ROOM_FIELDS).filter(key=>this.scheduleSettingVisible(key,values.cleaning_mode)).map(key=>{
        const field=room.settings[key];
        if(!field?.available || !field.options.includes(values[key]))throw new UiError('Choose a name, weekdays, time and valid rooms with cleaning settings.');
        return [key,values[key]];
      });
      roomSettings[id]=Object.fromEntries(entries);rooms.push(room.name);
    }
    return validateHaRoomPlan({vacuum:this.config.entity,mapId:dialog.schedule.mapId,name:dialog.name,days:dialog.days,time:dialog.time,roomIds,roomSettings,rooms,naming:this.haScheduleNamingFromDialog(),
      ...(this.adapter.zonePlanContext?{backend:this.adapter.zonePlanContext(this._hass,this.registry,this.config.entity)}:{})});
  },
  haRoomDialogReady(){try{this.haRoomPlanFromDialog();return true;}catch{return false;}},
  openHaRoomSchedule(id,mode='edit') {
    const schedule=this.scheduleByToken(id);
    if(!this.haRoomScheduleWritable() || schedule?.targetKind!=='rooms' || !this.scheduleCanEdit(schedule)
      || this.busy || this._mapRequest || this.scheduleSending || this.view.active || !this.isConnected)return;
    const context=this.adapter.roomContext(this._hass,this.config.entity,this.registry);
    this.closeScheduleMenu();
    const stored=structuredClone(schedule),roomSettings=this.roomScheduleSettingsSnapshot();
    for(const [id,settings] of Object.entries(stored.roomSettings))roomSettings[id]={...roomSettings[id],...settings};
    this.scheduleDialog={id,source:'ha',targetKind:'rooms',mode,name:schedule.name,nameMode:schedule.nameMode??'manual',days:[...schedule.days],time:schedule.time,
      baseline:schedule.raw,entity:schedule.entity,config:this.config,context,
      schedule:{...stored,roomSettings},
      roomPlan:{roomIds:[...schedule.roomIds],settings:{}},roomNames:Object.fromEntries(schedule.roomIds.map((id,index)=>[id,schedule.rooms[index]])),roomsChanged:false};
    this.render();this.shadowRoot.querySelector(mode==='delete'?'[data-focus="schedule-cancel"]':'[data-focus="schedule-name"]')?.focus({preventScroll:true});
  },
  resetHaZoneSchedules() {
    if(this.scheduleDialog?.source==='ha'){this.scheduleDialog=null;this.scheduleMenu=null;}
    if(['ha','ha_saved'].includes(this.scheduleSending?.request?.source))this.cancelScheduleFeedback();
    this.resetSavedZones?.();
    this.resetHaScheduleDisplay();
    this._haZoneRevision = (this._haZoneRevision ?? 0)+1;
    this._haZoneConfigs = new Map(); this._haZoneSignature = null; this._haZoneRead = null;
    this._haZoneLoaded = false; this._haZoneError = false; this._haZoneFailedIds = new Set(); this._haZoneIssues = []; this._haZonePendingIds = new Set();
    if (this._haZoneConnection!==this._hass?.connection) this._haZoneDeletedIds=new Set();
    else this._haZoneDeletedIds ??= new Set();
    this._haZoneRefreshAgain=false;
  },
  async refreshHaZoneSchedules(force = false) {
    if (!this._hass || !this.config) return;
    const hass = this._hass, config = this.config, connection = hass.connection;
    const access = this.haScheduleAccessKey();
    if (this._haZoneAccess !== access || this._haZoneConnection !== connection) {
      this.resetHaZoneSchedules(); this._haZoneAccess = access; this._haZoneConnection = connection;
    }
    if (!this.haScheduleSupport() || !this.isConnected || this._previewDialog || hass.connected === false) return;
    // The configuration API is admin-only. Do not retain privileged cached
    // configuration after a user/connection change.
    if (hass.user?.is_admin !== true) return this.refreshHaScheduleDisplay(force);
    if (this._haZoneRead) { if (force) this._haZoneRefreshAgain = true; return this._haZoneRead; }
    const candidates = this.haScheduleCandidates();
    for (const row of candidates) this._haZonePendingIds?.delete(row.id);
    const signature = JSON.stringify(candidates);
    if (!force && signature === this._haZoneSignature) return;
    this._haZoneSignature = signature;
    const revision = this._haZoneRevision;
    const current = () => this.isConnected && this.config === config && this._hass.connection === connection
      && this._haZoneRevision === revision && this.haScheduleAccessCurrent() && this._hass.connected !== false
      && this._hass.user?.is_admin === true && !this._previewDialog;
    const ids = [...new Set([...candidates.map(row => row.id),...(this._haZonePendingIds ?? [])])];
    this._haZoneRead = (async () => {
      const configs = new Map();
      const publications = new Map();
      const failedIds = new Set(),issues=[];
      // Bound concurrent API reads, including when many other robots have plans.
      for (let offset=0;offset<ids.length;offset+=4) {
        const results = await Promise.allSettled(ids.slice(offset,offset+4).map(async id => {
          const generation=haScheduleDisplayGeneration(hass,id);
          const raw = await hass.callApi('GET',`config/automation/config/${id}`);
          const plan = readHaZoneAutomation(raw) ?? readHaRoomAutomation(raw);
          return {plan,raw,generation,name:raw?.alias,confirmed:!!raw && typeof raw==='object' && !Array.isArray(raw) && raw.id===id};
        }));
        if (!current()) return;
        results.forEach((result,index) => {
          const id=ids[offset+index];
          if (result.status === 'fulfilled' && result.value.plan?.id===id) {
            const plan=result.value.plan;
            configs.set(id,plan);
            this._haZoneDeletedIds.delete(id);
            const backendAdapter=plan.backend?getIntegrationAdapter({integration:plan.backend.integration}):null;
            const matches=()=>!backendAdapter || backendAdapter.zonePlanMatches?.(this._hass,this.registry,plan);
            const mismatched=()=>!!backendAdapter?.zonePlanContext?.(this._hass,this.registry,plan.vacuum) && !matches();
            if (matches()) {
              publications.set(id,{value:haScheduleDisplay(plan),raw:result.value.raw,generation:result.value.generation,verify:matches});
            } else if (mismatched()) {
              publications.set(id,{value:null,raw:result.value.raw,generation:result.value.generation,verify:mismatched});
            }
          }
          else {
            // A successful config read proves an unsupported change. Transport,
            // permission and 404 failures never invalidate the shared record.
            if (this._haZoneDeletedIds.has(id) && result.status==='rejected' && result.reason?.status_code===404) return;
            if (result.status === 'fulfilled' && result.value.confirmed) publications.set(id,
              {value:null,raw:result.value.raw,generation:result.value.generation});
            failedIds.add(id);
            const candidate=candidates.find(row=>row.id===id);
            const name=result.status==='fulfilled'?result.value.name:undefined;
            issues.push({id,name:typeof name==='string' && name.trim()?name:candidate?.name || candidate?.entity || id,
              reason:result.status==='fulfilled' && result.value.confirmed?'unsupported':'unreadable'});
          }
        });
      }
      if (!current()) return;
      for(const id of this._haZoneDeletedIds)if(candidates.some(row=>row.id===id) && this._haZoneConfigs.has(id))configs.set(id,this._haZoneConfigs.get(id));
      this._haZoneConfigs = configs; this._haZoneLoaded = true; this._haZoneFailedIds = failedIds; this._haZoneIssues = issues; this._haZoneError = failedIds.size > 0;
      this.queueHaScheduleDisplay(publications,current);
    })();
    const read=this._haZoneRead;
    try { await read; }
    finally {
      if (this._haZoneRead===read) {
        this._haZoneRead=null;
        if (!current()) this._haZoneSignature=null;
      }
      if (current()) {
        if (this._haZoneRefreshAgain) { this._haZoneRefreshAgain=false; this._haZoneSignature=null; }
        this.update();
      }
    }
  },
  haScheduleIssuesHtml() {
    if (!this._haZoneError || this._hass?.user?.is_admin!==true || !this.haScheduleAccessCurrent()) return '';
    const issues=this._haZoneIssues ?? [];
    return `<div class="schedule-note schedule-warning ha-schedule-warning" role="status"><p>${this.ht('Some HA schedules need attention in Home Assistant.')}</p>
      <ul class="ha-schedule-issues">${issues.map(issue=>`<li><a href="/config/automation/edit/${encodeURIComponent(issue.id)}" target="_blank" rel="noopener" aria-label="${this.ht('Open {name} in Home Assistant',{name:issue.name})}">${escapeHtml(issue.name)}</a>: ${this.ht(issue.reason==='unsupported'
        ?'This configuration is not supported by the card. Edit it in Home Assistant.'
        :'Could not read this automation. Check its availability and permissions.')}</li>`).join('')}</ul></div>`;
  },
  haZoneScheduleState() {
    const supported = this.haScheduleSupport(), writable = this.haZoneScheduleWritable() || this.haRoomScheduleWritable();
    const mapId = String(this.adapter.mapId?.(this._hass,this.config.entity,this.registry) ?? '');
    const candidates = this.haScheduleCandidates(), rows = [];
    const admin=this._hass?.user?.is_admin===true;
    const accessCurrent=this.haScheduleAccessCurrent();
    if (accessCurrent) {
      const plans=admin ? [...(this._haZoneConfigs?.values() ?? [])] : [...(this._haDisplayEntries?.values() ?? [])].flatMap(entry=>entry.plan?[entry.plan]:[]);
      for (const plan of plans) {
        if (plan.vacuum !== this.config.entity || plan.mapId !== mapId
            || (plan.backend?.integration ?? 'dyson_spot_scrub') !== this.adapter.id
            || (this.adapter.zonePlanMatches && !this.adapter.zonePlanMatches(this._hass,this.registry,plan))) continue;
        const matches = candidates.filter(row => row.id === plan.id);
        const entity = matches.length === 1 ? matches[0] : null;
        if (!entity) continue;
        const canManage=(plan.targetKind==='rooms'?this.haRoomScheduleWritable():this.haZoneScheduleWritable()) && !this._haZoneDeletedIds.has(plan.id);
        const planSupported=plan.targetKind==='rooms'?this.haRoomScheduleSupport():this.haZoneScheduleSupport();
        const canControl=admin ? canManage : planSupported && this._hass.connected!==false && !this._previewDialog
          && this._hass.user?.is_read_only!==true && typeof this._hass.callService==='function';
        rows.push({...plan,name:entity.name,entity:entity.entity,enabled:entity.state === 'on',enabledKnown:['on','off'].includes(entity.state),
          writable:canControl && ['on','off'].includes(entity.state),editable:canManage,
          deleteSupported:canManage,roomSelectionKnown:true});
      }
    }
    const entries=this._haDisplayEntries;
    const loaded=accessCurrent && (!admin || this._haZoneLoaded);
    const identitiesKnown=candidates.length===new Set(candidates.map(row=>row.id)).size && candidates.every(row=>['on','off'].includes(row.state));
    const complete=loaded && identitiesKnown && (admin ? !this._haZoneError
      : candidates.every(row=>{const entry=entries?.get(row.id);return entry?.loaded && !entry.failed && !!entry.plan;}));
    return {supported,writable,available:supported && loaded && this._hass.connected !== false,
      complete, schedules:rows,entities:candidates.map(row=>row.id),failedIds:[...(this._haZoneFailedIds ?? [])]};
  },
  scheduleByToken(token) {
    return this.scheduleDialog?.zoneKind==='saved' ? this.savedZoneById(token)
      : this.getScheduleState().schedules.find(row => String(row.id) === String(token));
  },
  scheduleCanWrite(schedule) { return !!schedule && (schedule.source === 'ha' ? !!schedule.writable : !!this.nativeScheduleState().writable); },
  scheduleCanEdit(schedule) { return !!schedule && (schedule.source === 'ha' ? !!schedule.editable : !!this.nativeScheduleState().writable); },
  scheduleCanDelete(schedule) { return !!schedule && (schedule.source === 'ha' ? !!schedule.deleteSupported : !!this.nativeScheduleState().deleteSupported && !!this.nativeScheduleState().writable); },
  scheduleDialogWritable() {
    return this.scheduleDialog?.source === 'ha' ? this.scheduleDialog.targetKind==='rooms'?this.haRoomScheduleWritable():this.haZoneScheduleWritable()
      : !!this.nativeScheduleState().writable && (!this.scheduleDialog?.requiresNativeRoomSelection || !!this.nativeScheduleState().roomSelectionKnown);
  },
  openHaZoneSchedule(id, zonePlan, mode = 'edit', zoneKind = 'schedule') {
    if (!this.haZoneScheduleWritable() || this.busy || this._mapRequest || this.scheduleSending || this.view.active || !this.isConnected) return;
    const schedule = id ? zoneKind==='saved' ? this.savedZoneById(id) : this.scheduleByToken(id) : null;
    if (id && (!schedule || schedule.source !== 'ha' || !this.scheduleCanEdit(schedule))) return;
    const plan = schedule ?? zonePlan;
    if (!plan || plan.mapId !== String(this.adapter.mapId(this._hass,this.config.entity,this.registry))) return;
    const context = this.adapter.roomContext(this._hass,this.config.entity,this.registry);
    this.closeScheduleMenu();
    this.scheduleDialog = {id,...(id?{}:{haCreateId:newHaZoneId()}),source:'ha',targetKind:'zone',zoneKind,mode,name:schedule?.name ?? '',days:[...(schedule?.days ?? [])],
      nameMode:schedule?.nameMode??(id?'manual':'auto'),zoneLabel:schedule?.zoneLabel??schedule?.name??haZoneDimensionLabel(plan.rectangle),
      zoneLabelMode:schedule?.zoneLabelMode??(id?'manual':'auto'),
      time:schedule?.time ?? '',zonePlan:structuredClone({mapId:plan.mapId,rectangle:plan.rectangle,settings:plan.settings,...(plan.backend?{backend:plan.backend}:{})}),
      zoneReady:false,baseline:schedule?.raw,entity:schedule?.entity,config:this.config,context};
    this.render();
    this.shadowRoot.querySelector(mode === 'delete' ? '[data-focus="schedule-cancel"]' : '[data-focus="schedule-name"]')?.focus({preventScroll:true});
  },
  updateScheduleZoneEditor() {
    const editor = this.shadowRoot.querySelector('[data-schedule-zone]'), dialog = this.scheduleDialog;
    if (!editor || dialog?.source !== 'ha') return;
    editor.inert=!!this.scheduleSending;
    const camera=this.zoneCamera;
    editor.setOptions({hass:this._hass,vacuum:this.config.entity,adapter:this.adapter,camera,registry:this.registry,devices:this.devices,
      trusted:this.adapter.trustedCamera(this.registry,this.config.entity,camera),
      dimensionUnit:this.config.zone_dimension_unit,supported:this.supportsZone,capabilities:this.adapter.zoneDeviceOptions(this.model.rooms),
      theme:this.config.theme,rotation:this.mapRotation,language:this.language,preview:!!this._previewDialog,
      editorOnly:true,editorPlan:dialog.zonePlan});
    dialog.zoneReady=editor.exportReady();
  },
  async submitHaZoneSchedule(id, enabled) {
    if (enabled !== undefined && this._hass?.user?.is_admin !== true) return this.submitSharedHaScheduleToggle(id,enabled);
    const dialog = enabled === undefined ? this.scheduleDialog : null;
    const schedule = this.scheduleByToken(dialog?.id ?? id);
    const rooms=(dialog?.targetKind ?? schedule?.targetKind)==='rooms';
    const writable=()=>rooms?this.haRoomScheduleWritable():this.haZoneScheduleWritable();
    if (!writable() || this.scheduleSending || this.busy || this._mapRequest || !this.isConnected || this.view.active) return;
    if (dialog && (dialog.source !== 'ha' || dialog.config !== this.config || dialog.context !== this.getScheduleState().context)) return;
    const kind = !dialog ? 'toggle' : dialog.mode === 'delete' ? 'delete' : dialog.id ? 'edit' : 'create';
    if (kind !== 'create' && (!schedule || schedule.source !== 'ha'
        || !(kind==='toggle' ? this.scheduleCanWrite(schedule) : kind==='delete' ? this.scheduleCanDelete(schedule) : this.scheduleCanEdit(schedule)))) return;
    let plan;
    try {
      if (kind === 'create' || kind === 'edit') {
        if(dialog.timePicker)return;
        if(rooms)plan=this.haRoomPlanFromDialog();
        else{
          this.updateScheduleZoneEditor();if(!dialog.zoneReady)return;
          this.syncHaScheduleNames();
          plan = validateHaZonePlan({...dialog.zonePlan,vacuum:this.config.entity,name:dialog.name,days:dialog.days,time:dialog.time,naming:this.haScheduleNamingFromDialog()});
        }
      } else plan = {enabled};
    } catch (error) { dialog.error=error; this.updateScheduleDialog(); return; }
    // Keep creation identity separate from dialog.id, which denotes an edit.
    // The fallback also gives programmatically opened drafts a stable identity.
    if(kind==='create')dialog.haCreateId ??= rooms?newHaRoomId():newHaZoneId();
    const config=this.config,detach=this._detachRevision,context=this.getScheduleState().context;
    const request={source:'ha',kind,id:dialog?.id ?? id ?? dialog?.haCreateId,context,...(kind==='create'?{enabled:true}:{}),
      ...(kind === 'toggle' ? {enabled} : kind === 'delete' ? {} : {name:plan.name,naming:plan.naming,days:plan.days,time:plan.time,
        ...(rooms?{roomIds:plan.roomIds,roomSettings:plan.roomSettings,mapId:plan.mapId,backend:plan.backend}:{zone:plan})})};
    const operation={request,config,detach,progress:dialog ? uiMessage(kind === 'delete' ? 'Deleting schedule …' : 'Saving schedule …') : null};
    const ownsOperation=()=>this.scheduleSending===operation && this.isConnected && this.config===config
      && this._detachRevision===detach && !operation.cancelled && this.getScheduleState().context===context;
    const current=()=>ownsOperation() && writable()
      && (!plan?.backend || this.adapter.zonePlanMatches(this._hass,this.registry,plan));
    this.clearScheduleNotice();this._scheduleUnconfirmed=null;this.scheduleSending=operation;
    this.message=operation.progress ?? '';this.error=false;this._dismissedNotice='';if(dialog)dialog.error='';this.render();
    try {
      const outcome=await (rooms?writeHaRoomAutomation:writeHaZoneAutomation)(this._hass,{kind,id:request.id,plan,baseline:dialog?.baseline ?? schedule?.raw,entity:schedule?.entity},current);
      if (!current()) return;
      // Retire reads started before this confirmed mutation. Their results and
      // queued publications must not supersede the following fresh readback.
      if (kind!=='toggle') {
        haScheduleDisplayGeneration(this._hass,request.id,true);
        this._haZoneRevision=(this._haZoneRevision ?? 0)+1;this._haZoneRead=null;this._haZoneSignature=null;
      }
      // Rediscovery preserves HA's enabled state instead of enabling again.
      if(kind==='create' && outcome.rediscovered)delete request.enabled;
      if (kind === 'delete') {
        this._haZonePendingIds.delete(request.id);
        this._haZoneDeletedIds.add(request.id);
      } else if (kind !== 'toggle') this._haZonePendingIds.add(request.id);
      await this.refreshHaZoneSchedules(true);
      if (!current()) return;
      this.scheduleDialog=null;this.render();
      const result=await this.waitForScheduleConfirmation(operation);
      if (!current() || result==='cancelled') return;
      if(result==='confirmed')this.showScheduleSuccess(kind);
      else {
        const notice=uiMessage('The change has not been confirmed by Home Assistant. Check the automation before trying again.');
        this._scheduleUnconfirmed={request,config,detach,notice};this.message=notice;this.error=true;
      }
    } catch(error) {
      if(!ownsOperation() || (this.scheduleDialog && this.scheduleDialog!==dialog))return;
      const detail=error instanceof Error ? error : new Error(error?.body?.message ?? error?.message ?? error?.error ?? 'Home Assistant rejected the request.');
      const message=uiMessage('HA schedule request failed. Check the automation before trying again. {error}',{error:detail});
      if(dialog && this.scheduleDialog===dialog)dialog.error=message;
      if(this.message===(operation.progress??'')){this.message=message;this.error=true;}
    } finally {
      if(this.scheduleSending===operation){this.scheduleSending=null;if(this.isConnected && this.config===config)this.render();}
    }
  },
};


const savedZoneStyles = `
.saved-zones-overlay{position:absolute;inset:0;z-index:18;padding:12px;background:#0007;overflow:auto;overscroll-behavior:contain;border-radius:inherit}
.saved-zone-panel{max-width:none}.saved-zone-list{display:flex;flex-direction:column;gap:10px;margin-top:12px}
.saved-zone-row{display:flex;align-items:center;gap:6px;min-width:0;border:1px solid var(--dp-line);border-radius:12px;background:var(--dp-modern-surface,var(--dp-bg));padding:6px;position:relative}
.saved-zone-start,.saved-zone-more{display:flex;align-items:center;justify-content:center;flex:0 0 40px;min-height:44px;padding:6px}
.saved-zone-load{flex:1;min-width:0;min-height:44px;text-align:left;background:transparent;border:0;padding:5px}
.saved-zone-load .schedule-room-selection{margin:0}.saved-zone-menu{position:absolute;inset-inline-end:6px;top:calc(100% - 4px);z-index:2;min-width:170px;padding:5px;background:var(--dp-bg);border:1px solid var(--dp-line);border-radius:10px;box-shadow:0 5px 16px #0004}
.saved-zone-menu button{display:flex;align-items:center;gap:8px;width:100%;min-height:44px;border:0;background:transparent;text-align:left;padding:8px}
.zone-kind-picker{display:flex;gap:4px;padding:4px;margin:12px 0;border:1px solid var(--dp-line);border-radius:12px;background:var(--dp-bg)}
.zone-kind-picker button{flex:1;min-width:0;font:inherit;font-size:13px;border:0;padding:8px 5px;background:transparent}
.zone-kind-picker button[aria-pressed=true]{background:var(--dp-accent);color:var(--text-primary-color,#fff)}
`;

const savedZoneCardMethods = {
  ...savedZoneDisplayMethods,
  resetSavedZones() {
    this.resetSavedZoneDisplay();
    this._savedRevision=(this._savedRevision??0)+1;this._savedConfigs=new Map();
    this._savedSignature=null;this._savedRead=null;this._savedLoaded=false;this._savedReadError=false;this._savedFailedIds=new Set();
    this._savedPending=new Set();
    if(this._savedConnection!==this._hass?.connection)this._savedDeleted=new Set();else this._savedDeleted ??= new Set();
    this._savedReadAgain=false;
    this.savedZonesOpen=false;this.savedZoneMenu=null;this.savedZoneError='';this.savedZoneLoading=null;this.savedZoneStarting=null;
  },
  async refreshSavedZones(force=false) {
    if(!this._hass || !this.config)return;
    const hass=this._hass,config=this.config,connection=hass.connection;
    const access=this.haScheduleAccessKey();
    if(this._savedAccess!==access || this._savedConnection!==connection){this.resetSavedZones();this._savedAccess=access;this._savedConnection=connection;}
    if(!this.haZoneScheduleSupport() || !this.isConnected || this._previewDialog || hass.connected===false)return;
    if(hass.user?.is_admin!==true)return this.refreshSavedZoneDisplay(force);
    if(this._savedRead){if(force)this._savedReadAgain=true;return this._savedRead;}
    const candidates=haZoneScriptCandidates(hass,this.registry);
    const signature=JSON.stringify(candidates);
    if(!force && signature===this._savedSignature)return;
    this._savedSignature=signature;
    for(const row of candidates)this._savedPending.delete(row.id);
    const ids=[...new Set([...candidates.map(row=>row.id),...this._savedPending])];
    const revision=this._savedRevision;
    const current=()=>this.isConnected && this.config===config && this._hass.connection===connection
      && this._savedRevision===revision && this.savedZoneAccessCurrent() && this._hass.user?.is_admin===true
      && this._hass.connected!==false && !this._previewDialog;
    this._savedRead=(async()=>{
      const configs=new Map(),failedIds=new Set(),publications=new Map();
      for(let offset=0;offset<ids.length;offset+=4){
        const results=await Promise.allSettled(ids.slice(offset,offset+4).map(async id=>{
          const generation=haScheduleDisplayGeneration(hass,'script:'+id);
          const raw=await hass.callApi('GET',`config/script/config/${id}`),zone=readHaZoneScript(id,raw);
          return {zone,raw,generation,confirmed:!!raw && typeof raw==='object' && !Array.isArray(raw) && Object.hasOwn(raw,'sequence')};
        }));
        if(!current())return;
        results.forEach((result,index)=>{
          const id=ids[offset+index];
          if(result.status==='fulfilled' && result.value.zone){
            const {zone,raw,generation}=result.value;
            configs.set(id,zone);this._savedDeleted.delete(id);
            const backendAdapter=zone.backend?getIntegrationAdapter({integration:zone.backend.integration}):null;
            const matches=()=>!backendAdapter || backendAdapter.zonePlanMatches?.(this._hass,this.registry,zone);
            const mismatched=()=>!!backendAdapter?.zonePlanContext?.(this._hass,this.registry,zone.vacuum) && !matches();
            if(matches())publications.set(id,{value:haSavedZoneDisplay(zone),raw,generation,verify:matches});
            else if(mismatched())publications.set(id,{value:null,raw,generation,verify:mismatched});
          }else{
            if(this._savedDeleted.has(id) && result.status==='rejected' && result.reason?.status_code===404)return;
            failedIds.add(id);
            if(result.status==='fulfilled' && result.value.confirmed)publications.set(id,
              {value:null,raw:result.value.raw,generation:result.value.generation});
          }
        });
      }
      if(!current())return;
      // Keep a pending deletion visible until HA also removes the script entity.
      for(const id of this._savedDeleted)if(candidates.some(row=>row.id===id) && this._savedConfigs.has(id))configs.set(id,this._savedConfigs.get(id));
      this._savedConfigs=configs;this._savedLoaded=true;this._savedFailedIds=failedIds;this._savedReadError=failedIds.size>0;
      this.queueSavedZoneDisplay(publications,current);
    })();
    const read=this._savedRead;
    try{await read;}finally{
      if(this._savedRead===read){this._savedRead=null;if(!current())this._savedSignature=null;}
      if(current()){
        if(this._savedReadAgain){this._savedReadAgain=false;this._savedSignature=null;}
        this.update();
      }
    }
  },
  savedZoneState() {
    const candidates=haZoneScriptCandidates(this._hass,this.registry),mapId=String(this.adapter.mapId?.(this._hass,this.config.entity,this.registry)??'');
    const admin=this._hass?.user?.is_admin===true,visible=this.savedZoneAccessCurrent();
    const zones=[];
    const plans=admin?[...(this._savedConfigs?.values()??[])]:[...(this._savedDisplayEntries?.values()??[])].flatMap(entry=>entry.plan?[entry.plan]:[]);
    if(visible)for(const plan of plans){
      if(plan.vacuum!==this.config.entity || plan.mapId!==mapId
          || (plan.backend?.integration ?? 'dyson_spot_scrub')!==this.adapter.id
          || (this.adapter.zonePlanMatches && !this.adapter.zonePlanMatches(this._hass,this.registry,plan)))continue;
      const matches=candidates.filter(row=>row.id===plan.id),entity=matches.length===1 ? matches[0] : null;
      if(!entity)continue;
      const deleting=!!this._savedDeleted?.has(plan.id);
      const name=this._hass.states[entity.entity]?.attributes?.friendly_name;
      const canControl=admin?this.haZoneScheduleWritable():plan.startVersion===1 && this.savedZonesReadable() && this._hass.user?.is_read_only!==true;
      zones.push({...plan,name:typeof name==='string' && name.trim()?name:entity.entity,entity:entity.entity,deleting,readable:true,
        editable:this.haZoneScheduleWritable() && !!entity && !deleting,
        writable:this.haZoneScheduleWritable() && !!entity && !deleting,
        deleteSupported:this.haZoneScheduleWritable() && !deleting,
        canStart:canControl && entity.state==='off' && !deleting && haSavedZoneReady(this._hass,plan,this.registry)});
    }
    const loaded=visible && (admin?this._savedLoaded:candidates.every(row=>{const entry=this._savedDisplayEntries?.get(row.id);return entry?.loaded||entry?.failed;}));
    const complete=loaded && (admin?!this._savedReadError:candidates.every(row=>{const entry=this._savedDisplayEntries?.get(row.id);return entry?.loaded && !entry.failed && !!entry.plan;}));
    return {available:loaded && this._hass.connected!==false,complete,
      context:this.adapter.roomContext(this._hass,this.config.entity,this.registry),zones,entities:candidates.map(row=>row.id),failedIds:[...(this._savedFailedIds??[])]};
  },
  savedZoneById(id){return this.savedZoneState().zones.find(zone=>zone.id===id);},
  openSavedZones() {
    if(!this.savedZonesReadable() || !this.isConnected || this.busy || !this.zoneView || this.scheduleDialog || this.scheduleSending || this.view.active || this._mapRequest)return;
    this.savedZonesOpen=true;this.savedZoneMenu=null;this.savedZoneError='';
    this._savedListContext=this.savedZoneState().context;this.refreshSavedZones(true);this.render();
    this.shadowRoot.querySelector('[data-saved-zone-close]')?.focus({preventScroll:true});
  },
  closeSavedZones() {
    if(this.savedZoneLoading || this.savedZoneStarting)return;
    this.savedZonesOpen=false;this.savedZoneMenu=null;this.render();
    this.shadowRoot.querySelector('#planning-panel-zones')?.shadowRoot.querySelector('[data-do="saved-zones"]')?.focus({preventScroll:true});
  },
  reconcileSavedZones() {
    if(this.savedZonesOpen && this._savedListContext!==this.savedZoneState().context){this.savedZonesOpen=false;this.savedZoneMenu=null;this.savedZoneError='';}
  },
  savedZonesOverlayHtml() {
    if(!this.savedZonesOpen)return '';
    const state=this.savedZoneState(),busy=!!this.savedZoneLoading || !!this.savedZoneStarting || !!this.scheduleSending;
    return `<div class="saved-zones-overlay"><section class="schedule-dialog saved-zone-panel" role="dialog" aria-modal="true" aria-labelledby="saved-zones-title" tabindex="-1">
      <header><h3 id="saved-zones-title">${this.ht('Saved zones')}</h3><button data-saved-zone-close data-focus="saved-zones-close" aria-label="${this.ht('Close')}" ${busy?'disabled':''}><ha-icon icon="mdi:close"></ha-icon></button></header>
      <p class="schedule-note">${this.ht(this._hass.user?.is_admin===true?'Select a name to load its zone. Use the play button to start it directly.':'Use the play button to start a saved zone.')}</p>
      ${!state.available?`<p class="schedule-note">${this.ht('Loading saved zones …')}</p>`:''}
      ${this._savedReadError?`<p class="schedule-note error">${this.ht('Some saved zones could not be read. Check the scripts and permissions in Home Assistant.')}</p>`:''}
      ${this._hass.user?.is_admin!==true && state.available && !state.complete?`<p class="schedule-note">${this.ht('Some saved-zone details are unavailable. An administrator must open this card once to publish existing saved zones.')}</p>`:''}
      ${state.zones.some(zone=>zone.startVersion===0)?`<p class="schedule-note">${this.ht('An administrator must save older templates once in this card to enable their play buttons for non-admin accounts.')}</p>`:''}
      ${this._savedDisplayWriteError?`<p class="schedule-note error">${this.ht('Could not synchronize shared saved-zone details. Scripts remain saved; synchronization will be retried.')}</p>`:''}
      ${state.available && !state.zones.length?`<p class="schedule-note">${this.ht('No saved zones for this map.')}</p>`:''}
      <div class="saved-zone-list">${state.zones.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(zone=>`<div class="saved-zone-row" data-saved-zone-id="${zone.id}">
        <button class="saved-zone-start" data-saved-zone-start="${zone.id}" data-focus="saved-start-${zone.id}" aria-label="${this.ht('Start {name}',{name:zone.name})}" ${busy||!zone.canStart?'disabled':''}><ha-icon icon="${this.savedZoneStarting===zone.id?'mdi:loading':'mdi:play'}"></ha-icon></button>
        ${this._hass.user?.is_admin===true?`<button class="saved-zone-load" data-saved-zone-load="${zone.id}" data-focus="saved-load-${zone.id}" aria-label="${this.ht('Load {name}',{name:zone.name})}" ${busy||!zone.editable?'disabled':''}>${this.scheduleRoomChipsHtml(zone,{})}</button>
        <button class="saved-zone-more" data-saved-zone-menu="${zone.id}" data-focus="saved-menu-${zone.id}" aria-haspopup="menu" aria-label="${this.ht('Settings for {name}',{name:zone.name})}" aria-expanded="${this.savedZoneMenu===zone.id}" ${busy||!zone.editable?'disabled':''}><ha-icon icon="mdi:dots-vertical"></ha-icon></button>`:`<div class="saved-zone-load">${this.scheduleRoomChipsHtml(zone,{})}</div>`}
        ${zone.editable && this.savedZoneMenu===zone.id?`<div class="saved-zone-menu" role="menu"><button role="menuitem" data-saved-zone-edit="${zone.id}" data-focus="saved-edit-${zone.id}"><ha-icon icon="mdi:pencil-outline"></ha-icon>${this.ht('Edit saved zone')}</button><button role="menuitem" class="schedule-delete" data-saved-zone-delete="${zone.id}" data-focus="saved-delete-${zone.id}"><ha-icon icon="mdi:trash-can-outline"></ha-icon>${this.ht('Delete saved zone')}</button></div>`:''}</div>`).join('')}</div>
      <p class="schedule-note error" role="status">${this.ht(this.savedZoneError)}</p>
    </section></div>`;
  },
  savedZonesClick(event) {
    if(!this.savedZonesOpen)return false;
    if(event.target.classList?.contains('saved-zones-overlay')){this.closeSavedZones();return true;}
    const el=event.target.closest('button');if(!el || el.disabled)return false;
    const d=el.dataset;
    if('savedZoneClose' in d){this.closeSavedZones();return true;}
    if(d.savedZoneMenu){if(!this.haZoneScheduleWritable())return true;this.savedZoneMenu=this.savedZoneMenu===d.savedZoneMenu?null:d.savedZoneMenu;this.render();this.shadowRoot.querySelector('.saved-zone-menu button')?.focus();return true;}
    if(d.savedZoneLoad){this.loadSavedZone(d.savedZoneLoad);return true;}
    if(d.savedZoneStart){this.startSavedZone(d.savedZoneStart);return true;}
    if(d.savedZoneEdit || d.savedZoneDelete){
      if(!this.haZoneScheduleWritable())return true;
      const id=d.savedZoneEdit??d.savedZoneDelete;
      this.savedZonesOpen=false;this.savedZoneMenu=null;this.openHaZoneSchedule(id,undefined,d.savedZoneDelete?'delete':'edit','saved');return true;
    }
    return event.target.closest('.saved-zones-overlay')!=null;
  },
  savedZonesKeydown(event) {
    if(!this.savedZonesOpen || this.scheduleDialog)return false;
    if(event.key==='Escape'){event.preventDefault();event.stopPropagation();if(this.savedZoneMenu){const id=this.savedZoneMenu;this.savedZoneMenu=null;this.render();this.shadowRoot.querySelector(`[data-saved-zone-menu="${id}"]`)?.focus();}else this.closeSavedZones();return true;}
    if(this.savedZoneMenu && ['ArrowDown','ArrowUp','Home','End'].includes(event.key)){
      const items=[...this.shadowRoot.querySelectorAll('.saved-zone-menu button:not(:disabled)')];
      const index=items.indexOf(this.shadowRoot.activeElement);
      event.preventDefault();items[event.key==='Home'?0:event.key==='End'?items.length-1:(index+(event.key==='ArrowDown'?1:-1)+items.length)%items.length]?.focus();return true;
    }
    if(event.key==='Tab'){
      const panel=this.shadowRoot.querySelector('.saved-zone-panel'),items=[...panel.querySelectorAll('button:not(:disabled)')].filter(el=>el.getClientRects().length);
      const active=this.shadowRoot.activeElement;
      if(event.shiftKey && active===items[0]){event.preventDefault();items.at(-1)?.focus();}
      else if(!event.shiftKey && active===items.at(-1)){event.preventDefault();items[0]?.focus();}
    }
    return true;
  },
  async loadSavedZone(id) {
    const selected=this.savedZoneById(id);
    if(!selected?.editable || this.savedZoneLoading || this.savedZoneStarting)return;
    const config=this.config,context=this.savedZoneState().context,detach=this._detachRevision;
    // Session rendering cancels this owner; a late reply must not load a draft
    // after the robot has already returned to the planning view.
    const loading={id};
    const current=()=>this.isConnected && this.savedZoneLoading===loading && this.config===config && this._detachRevision===detach && this.haZoneScheduleWritable() && !this.view.active && this.savedZoneState().context===context;
    this.savedZoneLoading=loading;this.savedZoneError='';this.render();
    try{
      const raw=await this._hass.callApi('GET',`config/script/config/${id}`),plan=readHaZoneScript(id,raw);
      if(!current())return;
      if(!plan || plan.vacuum!==config.entity || plan.mapId!==String(this.adapter.mapId(this._hass,config.entity,this.registry)))throw new UiError('This saved zone changed outside the card. Reopen it or use the HA script editor.');
      const zone=this.shadowRoot.querySelector('#planning-panel-zones');
      if(!zone)return;
      zone.validateSavedPlanSettings(plan);
      this._savedConfigs.set(id,plan);this.savedZonesOpen=false;this.savedZoneMenu=null;this.render();
      if(zone && await zone.loadSavedPlan(plan) && current())this.zoneDraft=zone.snapshot();
    }catch(error){if(current()){this.savedZoneError=error;this.message=error;this.error=true;}}
    finally{if(this.savedZoneLoading===loading){this.savedZoneLoading=null;if(this.isConnected)this.render();}}
  },
  async startSavedZone(id) {
    const plan=this.savedZoneById(id);
    if(!plan?.canStart || this.busy || !this.isConnected || this.savedZoneStarting || this.savedZoneLoading || this.scheduleSending || this.view.active || this._mapRequest)return;
    const config=this.config,context=this.savedZoneState().context,detach=this._detachRevision;
    const shared=this._hass.user?.is_admin!==true,connection=this._hass.connection,access=this.haScheduleAccessKey(),revision=this._savedRevision;
    const metadataEntry=this._savedDisplayEntries?.get(id),metadataRevision=metadataEntry?.revision;
    const account=()=>JSON.stringify([this._hass.user?.id,this._hass.user?.is_admin,this._hass.user?.is_owner,
      this._hass.user?.is_read_only,this._hass.user?.group_ids,!!this._previewDialog]);
    const owner=account();
    const attempt=this.armFullscreenStart?.(true,{dispatched:false});
    if(!attempt)return;
    const ownsAttempt=()=>this.isConnected && this.config===config && this._detachRevision===detach
      && this._zoneStart===attempt && !attempt.invalidated && this.fullscreenStartContextMatches(attempt)
      && (!shared || (this._hass.connection===connection && account()===owner));
    const beforeDispatch=()=>ownsAttempt() && !attempt.dispatched && !this.view.active && !this.busy && !this._mapRequest
      && (shared?this.savedZonesReadable() && this.savedZoneAccessCurrent() && this.haScheduleAccessKey()===access
        && this._savedRevision===revision && this._savedDisplayEntries?.get(id)===metadataEntry && metadataEntry?.revision===metadataRevision:this.haZoneScheduleWritable())
      && this.savedZoneState().context===context;
    const afterDispatch=()=>ownsAttempt() && attempt.dispatched;
    let accepted=false;
    this.savedZoneStarting=id;this.savedZoneError='';this.render();
    try{
      if(shared)await startSharedHaZoneScript(this._hass,{id,plan},beforeDispatch,()=>this._hass,()=>this.savedZoneById(id),()=>{attempt.dispatched=true;});
      else await writeHaZoneScript(this._hass,{kind:'start',id,baseline:plan.raw},beforeDispatch,()=>this._hass,()=>{attempt.dispatched=true;});
      if(afterDispatch()){
        this.savedZonesOpen=false;
        const dimensions=shared?{widthCm:plan.widthCm,heightCm:plan.heightCm}
          :{widthCm:(plan.rectangle[2]-plan.rectangle[0])*100,heightCm:(plan.rectangle[3]-plan.rectangle[1])*100};
        accepted=this.zoneStarted(dimensions,attempt)!==false;
      }
    }catch(error){if(attempt.dispatched ? afterDispatch() : beforeDispatch()){
      this.savedZoneError=error;
      if(attempt.dispatched)this.zoneStartFailed(error,attempt);else this.error=true;
    }}
    finally{
      if(attempt && !accepted)this.failFullscreenStart?.(attempt);
      if(this.savedZoneStarting===id){this.savedZoneStarting=null;if(this.isConnected)this.render();}
    }
  },
  showSavedZoneSuccess(kind) {
    this.clearScheduleNotice();
    const notice=uiMessage(kind==='delete'?'Saved zone deleted.':'Zone saved.');
    this._scheduleNotice=notice;this.message=notice;this.error=false;this._dismissedNotice='';
    this._scheduleNoticeTimer=setTimeout(()=>{if(this.message===notice){this.message='';this._scheduleNotice=null;if(this.isConnected)this.updateHeaderNotice();}},3000);
    this.updateHeaderNotice();
  },
  async submitSavedZone() {
    const dialog=this.scheduleDialog;
    if(dialog?.source!=='ha' || dialog.zoneKind!=='saved' || !this.haZoneScheduleWritable() || this.scheduleSending || this.busy || this._mapRequest || this.view.active)return;
    const config=this.config,context=this.savedZoneState().context,detach=this._detachRevision;
    if(dialog.config!==config || dialog.context!==context)return;
    const kind=dialog.mode==='delete'?'delete':dialog.id?'edit':'create';
    let plan;
    try{
      if(kind!=='delete'){this.updateScheduleZoneEditor();if(!dialog.zoneReady)return;plan=validateHaZonePlan({...dialog.zonePlan,vacuum:config.entity,name:dialog.name},false);}
    }catch(error){dialog.error=error;this.render();return;}
    if(kind==='create')dialog.haCreateId??=newHaZoneId();
    const request={source:'ha_saved',kind,id:dialog.id??dialog.haCreateId,context,plan};
    const operation={request,config,detach,progress:uiMessage(kind==='delete'?'Deleting saved zone …':'Saving zone …'),
      confirmed:()=>savedZoneRequestConfirmed(this.savedZoneState(),request)};
    const ownsOperation=()=>this.scheduleSending===operation && this.isConnected && this.config===config
      && this._detachRevision===detach && !operation.cancelled && this.savedZoneState().context===context;
    const current=()=>ownsOperation() && this.haZoneScheduleWritable()
      && (!plan?.backend || this.adapter.zonePlanMatches(this._hass,this.registry,plan));
    this.clearScheduleNotice();this._scheduleUnconfirmed=null;this.scheduleSending=operation;this.message=operation.progress;this.error=false;this._dismissedNotice='';dialog.error='';this.render();
    try{
      await writeHaZoneScript(this._hass,{kind,id:request.id,plan,baseline:dialog.baseline},current);
      if(!current())return;
      haScheduleDisplayGeneration(this._hass,'script:'+request.id,true);
      this._savedRevision=(this._savedRevision??0)+1;this._savedRead=null;this._savedSignature=null;
      if(kind==='delete')this._savedDeleted.add(request.id);else this._savedPending.add(request.id);
      await this.refreshSavedZones(true);
      if(!current())return;
      this.scheduleDialog=null;this.savedZonesOpen=true;this._savedListContext=context;this.render();
      const result=await this.waitForScheduleConfirmation(operation);
      if(!current() || result==='cancelled')return;
      if(result==='confirmed')this.showSavedZoneSuccess(kind);
      else{
        const notice=uiMessage('The change has not been confirmed by Home Assistant. Check the script before trying again.');
        this._scheduleUnconfirmed={request,config,detach,notice,confirmed:operation.confirmed};this.message=notice;this.error=true;
      }
    }catch(error){if(ownsOperation() && (!this.scheduleDialog || this.scheduleDialog===dialog)){
      const detail=error instanceof Error?error:new Error(error?.body?.message??error?.message??'Home Assistant rejected the request.');
      const message=uiMessage('Saved zone request failed. Check the script before trying again. {error}',{error:detail});
      if(this.scheduleDialog===dialog)dialog.error=message;
      if(this.message===operation.progress){this.message=message;this.error=true;}
    }}finally{if(this.scheduleSending===operation){this.scheduleSending=null;if(this.isConnected && this.config===config)this.render();}}
  },
};


const weekdays = ['mon','tue','wed','thu','fri','sat','sun'];
const weekdayNames = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];

const scheduleAncestors = element => {
  const ancestors = [];
  for (let node=element;node;node=node.parentElement ?? node.getRootNode()?.host) ancestors.push(node);
  return ancestors;
};
const scheduleCssValue = (element, key, value) => {
  if (element.style.getPropertyValue(key)!==value) element.style.setProperty(key,value);
};

// Match HA's first_weekday preference without changing canonical schedule data.
function scheduleWeekdayOrder(locale = {}, language = 'en') {
  let first = weekdayNames.indexOf(locale?.first_weekday);
  if (first < 0 && locale?.first_weekday === 'language') {
    try {
      const regionLocale = new Intl.Locale(locale.language ?? language);
      const firstDay = (regionLocale.getWeekInfo?.() ?? regionLocale.weekInfo)?.firstDay;
      if (Number.isInteger(firstDay) && firstDay >= 1 && firstDay <= 7) first = firstDay - 1;
      else {
        // CLDR regional fallback for browsers with Intl.Locale but no week info.
        const region = regionLocale.maximize().region;
        if (region === 'MV') first = 4;
        else if ('AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY'.split(' ').includes(region)) first = 5;
        else if ('AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN IS JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW'.split(' ').includes(region)) first = 6;
      }
    } catch { /* Missing or malformed locale retains HA's Monday fallback. */ }
  }
  if (first < 0) first = 0;
  return [...weekdays.slice(first),...weekdays.slice(0,first)];
}

// Treat schedule times as HA-local wall times, independently of the browser zone.
// At clock changes use compatible disambiguation: earlier overlap, forward gap.
// This predicts the nominal weekly plan, not the robot's execution/UTC-offset policy.
function nextScheduledClean(state, timeZone, now = Date.now()) {
  const result = {timestamp:null, id:null, knownOnly:state.inSync !== true, reason:'unknown'};
  if (!state.available || !Number.isFinite(now)) return {...result, reason:'unavailable'};
  let format;
  try {
    if (!timeZone) return {...result, reason:'timezone'};
    format = new Intl.DateTimeFormat('en-GB', {timeZone, calendar:'gregory', numberingSystem:'latn',
      year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23'});
  } catch { return {...result, reason:'timezone'}; }
  const wall = timestamp => {
    const parts = Object.fromEntries(format.formatToParts(timestamp).filter(part => part.type !== 'literal').map(part => [part.type,Number(part.value)]));
    return Date.UTC(parts.year,parts.month-1,parts.day,parts.hour,parts.minute,parts.second);
  };
  const local = new Date(wall(now));
  const today = Date.UTC(local.getUTCFullYear(),local.getUTCMonth(),local.getUTCDate());
  const enabled = state.schedules.filter(schedule => schedule.enabled);
  if (!enabled.length && !result.knownOnly) return {...result, reason:'inactive'};
  if (enabled.some(schedule => schedule.repeat !== true)) result.knownOnly = true;
  for (const schedule of enabled) {
    // One-time schedules expose no execution date through the normalized interface.
    if (schedule.repeat !== true || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(schedule.time) || !Array.isArray(schedule.days)) continue;
    const [hour,minute] = schedule.time.split(':').map(Number);
    for (let day = 0; day <= 7; day++) {
      const date = today + day*86400000;
      if (!schedule.days.includes(weekdays[(new Date(date).getUTCDay()+6)%7])) continue;
      const target = date + hour*3600000 + minute*60000;
      const offsets = new Set([-86400000,0,86400000].map(delta => wall(target+delta)-(target+delta)));
      const candidates = [...offsets].map(offset => ({timestamp:target-offset, local:wall(target-offset)}));
      const exact = candidates.filter(candidate => candidate.local === target).sort((a,b) => a.timestamp-b.timestamp);
      const after = candidates.filter(candidate => candidate.local > target).sort((a,b) => a.local-b.local);
      const timestamp = (exact[0] ?? after[0])?.timestamp;
      if (timestamp > now && (result.timestamp === null || timestamp < result.timestamp)) {
        result.timestamp = timestamp; result.id = schedule.id; result.reason = 'next';
      }
    }
  }
  return result;
}

function scheduleCountdownDuration(timestamp, now, language) {
  const minutes = Math.max(0,Math.ceil((timestamp-now)/60000));
  const unit = (value,name) => new Intl.NumberFormat(language,{style:'unit',unit:name,unitDisplay:'narrow'}).format(value);
  if (minutes <= 1) return `${timestamp-now < 60000 ? '< ' : ''}${unit(1,'minute')}`;
  if (minutes >= 1440) return `${unit(Math.floor(minutes/1440),'day')} ${unit(Math.floor(minutes%1440/60),'hour')}`;
  if (minutes >= 60) return `${unit(Math.floor(minutes/60),'hour')} ${unit(minutes%60,'minute')}`;
  return unit(minutes,'minute');
}

// A resolved service call is not yet a reflected HA state. Confirm only fields
// the selected adapter exposes, and do not guess which of several new entries is ours.
function scheduleRequestConfirmed(state, request) {
  if (request.context !== undefined && request.context !== state.context) return false;
  if (request.source === 'ha') {
    if (request.access !== undefined && request.access !== state.haAccess) return false;
    // An unrelated unreadable automation only makes the list incomplete.
    // Confirmation depends on this ID's readback, not the whole list.
    if (!state.haAvailable || state.haFailedIds?.includes(request.id)) return false;
    const schedule=state.schedules.find(row => row.source === 'ha' && row.id === request.id);
    if (request.kind === 'delete') return !schedule && !state.haEntities?.includes(request.id);
    if (request.kind === 'toggle') return !!schedule && schedule.enabledKnown !== false
      && schedule.enabled === request.enabled && (!request.entity || schedule.entity === request.entity)
      && (!request.targetKind || schedule.targetKind === request.targetKind)
      && (!request.mapId || schedule.mapId === request.mapId);
    return !!schedule?.writable && (request.enabled === undefined || schedule.enabled === request.enabled)
      && (!request.naming || JSON.stringify(schedule.naming)===JSON.stringify(request.naming))
      && (!request.roomIds || (schedule.targetKind==='rooms' && (schedule.raw?.alias ?? schedule.name)===request.name && schedule.time===request.time
        && JSON.stringify(schedule.days)===JSON.stringify(request.days) && schedule.mapId===request.mapId
        && JSON.stringify(schedule.backend)===JSON.stringify(request.backend)
        && JSON.stringify(schedule.roomIds)===JSON.stringify(request.roomIds)
        && Object.entries(request.roomSettings).every(([id,settings])=>Object.entries(settings).every(([key,value])=>schedule.roomSettings?.[id]?.[key]===value))))
      && (!request.zone || ((schedule.raw?.alias ?? schedule.name)===request.name && schedule.time===request.time
        && JSON.stringify(schedule.days)===JSON.stringify(request.days)
        && JSON.stringify(schedule.rectangle)===JSON.stringify(request.zone.rectangle)
        && JSON.stringify(schedule.settings)===JSON.stringify(request.zone.settings)
        && JSON.stringify(schedule.backend)===JSON.stringify(request.zone.backend)));
  }
  if (!state.available) return false;
  if (request.kind === 'delete') return (state.nativeInSync ?? state.inSync) !== false && !state.schedules.some(schedule => schedule.id === request.id);
  const matches = schedule => {
    if (request.enabled !== undefined && schedule.enabled !== request.enabled) return false;
    if (request.time !== undefined && schedule.time !== request.time) return false;
    if (request.days && weekdays.some(day => schedule.days.includes(day) !== request.days.includes(day))) return false;
    if (request.roomIds && (schedule.roomSelectionKnown === false || schedule.roomSelectionComplete === false
      || JSON.stringify(schedule.roomIds) !== JSON.stringify(request.roomIds)
      || (schedule.roomMapKnown !== false && schedule.mapId !== request.mapId))) return false;
    return state.roomSettingsKnown === false || Object.entries(request.roomSettings ?? {}).every(([id,settings]) =>
      Object.entries(settings).every(([key,value]) => schedule.roomSettings?.[id]?.[key] === value));
  };
  if (request.kind === 'create') return state.schedules.filter(schedule => (schedule.source??'dyson')==='dyson'
    && !request.previousIds.includes(schedule.id) && matches(schedule)).length === 1;
  const schedule = state.schedules.find(schedule => schedule.id === request.id);
  return !!schedule && matches(schedule);
}
const scheduleStyles = `
.actions.with-schedules{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);flex-direction:row}
.room-secondary-actions{display:flex;gap:8px;min-width:0}.actions .schedule-create{flex:0 0 38px;padding:6px;display:flex;align-items:center;justify-content:center}
.room-secondary-actions button{min-width:0}.schedule-create ha-icon{--mdc-icon-size:22px}
.schedules{padding:8px var(--dp-padding,24px) 18px;container:dyson-schedules / inline-size}
.schedule-countdown{margin:0 0 6px;font-size:12px;line-height:1.4;color:var(--dp-muted);font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.schedule-row{display:grid;grid-template-columns:minmax(44px,15%) minmax(0,1fr);border:1px solid var(--dp-line);border-radius:18px;background:var(--dp-modern-surface,var(--dp-soft));flex-shrink:0;min-width:0;box-sizing:border-box}
.schedule-copy{display:block;min-width:0;container:dyson-schedule-copy / inline-size}.schedule-main{display:flex;align-items:center;gap:16px;min-width:0}
.schedule-time-value{font-size:30px;font-weight:700;line-height:1.2;font-variant-numeric:tabular-nums;letter-spacing:-.6px;white-space:nowrap;padding-right:16px;border-right:1px solid var(--dp-line)}
.schedule-weekdays{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;flex:1;width:100%;max-width:316px;min-width:0}
.schedule-day{display:flex;align-items:center;justify-content:center;min-height:32px;min-width:0;padding:2px;border:1px solid var(--dp-line);border-radius:8px;font-size:13px;white-space:nowrap;color:var(--dp-muted);box-sizing:border-box}
.schedule-day.selected{background:color-mix(in srgb,var(--dp-muted) 38%,var(--dp-bg));color:var(--dp-text)}
.schedule-row.enabled .schedule-day.selected{background:var(--dp-accent);border-color:var(--dp-accent);color:var(--text-primary-color,#fff)}
.schedule-room-selection{display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:12px 0 0;padding:0;font-size:13px;color:var(--dp-muted);overflow-wrap:anywhere}
.schedule-room-chip{display:inline-flex;align-items:center;gap:7px;max-width:100%;padding:4px 9px;border:1px solid var(--dp-line);border-radius:9px;background:color-mix(in srgb,var(--dp-muted) 8%,transparent);color:var(--dp-text);box-sizing:border-box}
.schedule-room-chip::before{content:'';width:9px;height:9px;flex:none;border-radius:50%;background:var(--room-color)}
.schedule-room-chip.has-phase-dots::before{display:none}
.schedule-room-chip span{min-width:0;overflow-wrap:anywhere}
.schedule-toggle-target{position:relative;display:flex;align-items:center;justify-content:center;align-self:stretch;min-width:44px;min-height:44px;cursor:pointer}
.schedule-source{position:absolute;bottom:calc(50% + 20px);inset-inline:0;text-align:center;font-size:10px;line-height:12px;color:var(--dp-muted);pointer-events:none}
.schedule-name{display:block;margin:16px 0;font-size:13px}.schedule-name span{display:block;margin-bottom:6px}.schedule-name input{width:100%;min-width:0;font:inherit;font-size:16px;padding:8px 10px;color:var(--primary-text-color);background:var(--dp-bg);border:1px solid var(--dp-line);border-radius:8px}
.schedule-name label{display:block;margin-bottom:6px}.schedule-name-controls{display:flex;align-items:center;gap:6px}.schedule-name-controls input{flex:1}.schedule-name-controls button{display:flex;align-items:center;justify-content:center;flex:0 0 42px;padding:6px;min-height:42px}
.schedule-zone-heading{margin:16px 0 0;font-size:14px}.schedule-zone-note{margin-top:8px}
.schedule-toggle-target input[type=checkbox]{position:absolute;width:1px;height:1px;margin:0;opacity:0}
.schedule-toggle-target input:checked+.selection-circle{background:var(--dp-bg);border:3px solid ${ROOM_COLORS[0]};color:var(--primary-text-color)}
.schedule-toggle-target input:focus-visible+.selection-circle{outline:2px solid var(--dp-accent);outline-offset:4px}
.schedule-toggle-target:has(input:disabled){cursor:default}.schedule-toggle-target input:disabled+.selection-circle{opacity:.5}
.schedule-toggle-spinner{position:absolute;width:19px;height:19px;border:2px solid var(--dp-line);border-top-color:var(--dp-accent);border-radius:50%;animation:schedule-spin .7s linear infinite;pointer-events:none}
@keyframes schedule-spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.schedule-toggle-spinner{animation:none;border-right-color:var(--dp-accent)}}
.schedule-row .schedule-menu-trigger{display:grid;grid-template-columns:minmax(0,1fr) 24px;align-items:center;gap:12px;min-width:0;min-height:44px;padding:18px 4px 18px 0;border:0;border-radius:0;border-top-right-radius:inherit;border-bottom-right-radius:inherit;background:transparent;text-align:left;white-space:normal}
.schedule-menu-trigger svg{display:block;width:24px;height:24px;fill:currentColor}
.schedule-row .schedule-readonly{grid-template-columns:minmax(0,1fr);padding-inline-end:12px;color:var(--dp-text)}
.schedule-list{display:flex;flex-direction:column;gap:12px;overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable}
.schedule-list.mobile-natural-schedules{max-height:none;overflow:visible;overscroll-behavior:auto;scrollbar-gutter:auto}
.schedule-menu-overlay{position:absolute;inset:0;z-index:12;border-radius:inherit}
.schedule-menu-panel{position:absolute;min-width:160px;max-width:calc(100% - 16px);padding:5px;background:var(--dp-modern-surface,var(--dp-bg));border:1px solid var(--dp-line);border-radius:12px;box-shadow:0 5px 20px #0004;box-sizing:border-box}
.schedule-menu-panel button{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:8px 12px;border:0;border-radius:7px;background:transparent;text-align:left}
.schedule-menu-panel button:hover,.schedule-menu-panel button:focus-visible{background:var(--dp-soft)}
.schedule-menu-panel.mobile-schedule-menu{max-width:var(--mobile-menu-width);max-height:var(--mobile-menu-height);overflow-y:auto;overscroll-behavior:contain}
@container dyson-schedules (max-width:600px){.schedule-row{border-radius:15px}.schedule-row .schedule-menu-trigger{padding-top:14px;padding-bottom:14px;gap:8px}.schedule-main{gap:10px}.schedule-time-value{font-size:25px;padding-right:12px}.schedule-room-selection{margin-top:10px;font-size:12px}.schedule-room-chip{padding:4px 7px}}
@container dyson-schedule-copy (max-width:296px){.schedule-main{display:grid}.schedule-time-value{padding:0;border:0}.schedule-weekdays{gap:4px}}
.schedule-delete{color:var(--error-color,#b3261e)}.schedule-dialog .schedule-delete-confirm{background:var(--error-color,#b3261e);border-color:transparent;color:var(--text-primary-color,#fff)}
.schedule-note{font-size:13px;line-height:1.5;overflow-wrap:anywhere}.schedule-warning{padding:10px;border:1px solid var(--warning-color,#b87900);border-radius:10px;background:var(--dp-soft)}
.ha-schedule-issues{margin:8px 0 0;padding-inline-start:20px}.ha-schedule-issues li+li{margin-top:8px}.ha-schedule-issues a{color:var(--dp-accent);text-underline-offset:2px}
.schedule-overlay{position:absolute;inset:0;z-index:20;background:#0007;padding:12px;display:flex;align-items:flex-start;justify-content:center;overflow:auto;border-radius:var(--ha-card-border-radius,12px)}
.schedule-dialog{background:var(--dp-modern-surface,var(--dp-bg));border:1px solid var(--dp-line);border-radius:14px;padding:16px;width:100%;max-width:480px;box-sizing:border-box}
.schedule-dialog header{display:flex;align-items:center;justify-content:space-between;padding:0;gap:8px}.schedule-dialog h3{margin:0;font-size:17px}.schedule-dialog header button{padding:6px;display:flex}
.schedule-dialog fieldset{border:0;padding:0;margin:16px 0}.schedule-dialog legend{font-size:13px;margin-bottom:8px}.schedule-days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}
.schedule-days label{display:flex;flex-direction:column;align-items:center;gap:5px;font-size:12px;min-width:0}.schedule-time{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:13px}
.schedule-time button{display:flex;align-items:center;gap:8px;min-width:0;font-variant-numeric:tabular-nums}
.schedule-time-picker{box-sizing:border-box;max-width:100%;min-width:0;margin-top:12px;padding:12px;border:1px solid var(--dp-line);border-radius:10px;background:var(--dp-bg)}
.schedule-time-columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.schedule-time-column{min-width:0;font-size:13px}.schedule-time-column>span{display:block;margin-bottom:6px}
.schedule-time-options{position:relative;max-height:160px;overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable;border:1px solid var(--dp-line);border-radius:8px;padding:4px}
.schedule-time-options button{display:block;width:100%;min-height:36px;padding:5px;border:0;border-radius:6px;background:transparent;font-variant-numeric:tabular-nums}
.schedule-time-options button[aria-pressed=true]{background:var(--dp-accent);color:var(--text-primary-color,#fff)}
.schedule-time-picker .actions{flex-direction:row;gap:8px}.schedule-time-picker .actions button{min-height:40px;padding:7px;font-size:13px}
.schedule-dialog .actions{display:flex;margin-top:16px}.schedule-dialog .actions button{min-width:0}.schedule-dialog [role=status]:empty{display:none}
.schedule-overlay:has(>.schedule-room-editor){padding:4px}
.schedule-overlay.mobile-schedule-overlay{inset:auto;top:var(--mobile-dialog-top);left:var(--mobile-dialog-left);width:var(--mobile-dialog-width);height:var(--mobile-dialog-height);box-sizing:border-box;overscroll-behavior:contain}
/* Use the same card container/breakpoint as the planner, not a narrower inner container. */
.schedule-dialog.schedule-room-editor{max-width:none}
.schedule-room-heading{font-size:14px;margin:16px 0 8px}
:host .schedule-dialog .schedule-room-list{padding:0;margin:10px 0 0;list-style:none}
:host([data-theme=modern]) .schedule-dialog .schedule-room-list{padding:0}
.schedule-room-list .pick{position:relative;flex:0 0 44px;min-width:44px;min-height:44px;justify-content:center;cursor:pointer}
.schedule-room-list .pick input{position:absolute;width:1px;height:1px;opacity:0}
.schedule-room-list .room-settings-toggle{flex:1;min-width:0;display:flex;align-items:center;justify-content:space-between;gap:8px;text-align:left;white-space:normal;padding:0 4px;border:0;background:transparent}
.schedule-room-summary strong,.schedule-room-summary small{display:block}.schedule-room-summary small{font-size:12px;font-weight:normal;color:var(--dp-muted);margin-top:4px}
.schedule-room-list .fields{min-width:0}.schedule-room-list .field{min-width:0}
:host([data-theme]) .schedule-dialog footer.schedule-footer{margin:16px 0 0;padding:12px 0 0}
.schedule-dialog .schedule-footer .actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin-top:0}
`;

// Shared schedule UI. Native plans use their adapter; HA room/zone plans use the config API.
const scheduleCardMethods = {
  scheduleScroller() {
    if (this._paintedView !== 'schedules' || (this.matchesMobilePlanningLayout?.() && !this.hasAttribute('fixed-height'))) return null;
    if (this._manualHeightLayout?.view === 'schedules') {
      const manual = this.manualHeightScroller?.();
      if (manual) return manual;
    }
    const root = this.shadowRoot;
    return root.querySelector('ha-card')?.classList.contains('planning-height-overflow')
      ? root.querySelector('.schedules') : root.querySelector('.schedule-list');
  },
  trackScheduleScroll() {
    if (this._scheduleScrollListener) return;
    // Capture follows the current physical owner through list/section/manual
    // swaps. The listener belongs to this shadow root, never the dashboard.
    this._scheduleScrollListener = event => {
      const scroller = this.scheduleScroller();
      if (!scroller?.isConnected || event.target !== scroller) return;
      this.scheduleScrollTop = scroller.scrollTop; this.updateScheduleMenu();
    };
    this.shadowRoot.addEventListener('scroll',this._scheduleScrollListener,{capture:true,passive:true});
  },
  mobileScheduleBounds() {
    const card = this.shadowRoot.querySelector('ha-card');
    if (!card) return null;
    const win = this.ownerDocument.defaultView, viewport = win.visualViewport;
    const left = viewport?.offsetLeft ?? 0, top = viewport?.offsetTop ?? 0;
    const visible = {left,top,right:left+(viewport?.width ?? win.innerWidth),bottom:top+(viewport?.height ?? win.innerHeight)};
    const bounds = card.getBoundingClientRect();
    visible.left=Math.max(visible.left,bounds.left); visible.top=Math.max(visible.top,bounds.top);
    visible.right=Math.min(visible.right,bounds.right); visible.bottom=Math.min(visible.bottom,bounds.bottom);
    for (const ancestor of scheduleAncestors(card).slice(1)) {
      // Root overflow clips the visual viewport, not a second scrolled box.
      if (ancestor===this.ownerDocument.scrollingElement) continue;
      const css = getComputedStyle(ancestor), box = ancestor.getBoundingClientRect();
      if (/^(auto|scroll|hidden|clip)$/.test(css.overflowX)) {
        visible.left=Math.max(visible.left,box.left+ancestor.clientLeft);
        visible.right=Math.min(visible.right,box.left+ancestor.clientLeft+ancestor.clientWidth);
      }
      if (/^(auto|scroll|hidden|clip)$/.test(css.overflowY)) {
        visible.top=Math.max(visible.top,box.top+ancestor.clientTop);
        visible.bottom=Math.min(visible.bottom,box.top+ancestor.clientTop+ancestor.clientHeight);
      }
    }
    return visible;
  },
  clearMobileScheduleViewport({discardReturn=false} = {}) {
    const state = this._mobileScheduleViewport;
    if (state) {
      cancelAnimationFrame(state.frame);
      for (const target of state.targets) target.removeEventListener('scroll',state.changed,true);
      state.win.removeEventListener('resize',state.changed);
      state.win.visualViewport?.removeEventListener('resize',state.changed);
      state.observer.disconnect();
      state.overlay?.classList.remove('mobile-schedule-overlay');
      state.menu?.classList.remove('mobile-schedule-menu');
      for (const key of ['--mobile-dialog-top','--mobile-dialog-left','--mobile-dialog-width','--mobile-dialog-height']) state.overlay?.style.removeProperty(key);
      for (const key of ['--mobile-menu-width','--mobile-menu-height']) state.menu?.style.removeProperty(key);
    }
    this._mobileScheduleViewport = null;
    if (discardReturn) {
      this._mobileScheduleReturn = null;
      cancelAnimationFrame(this._mobileScheduleRestore?.frame); this._mobileScheduleRestore=null;
    }
  },
  captureMobileScheduleScroll() {
    const win = this.ownerDocument.defaultView, card = this.shadowRoot.querySelector('ha-card');
    return {config:this.config,view:this._paintedView,win,x:win.scrollX,y:win.scrollY,
      ancestors:scheduleAncestors(card).filter(node=>node!==this.ownerDocument.body && node!==this.ownerDocument.documentElement)
        .map(node=>[node,node.scrollLeft,node.scrollTop])};
  },
  queueMobileScheduleScroll(saved) {
    cancelAnimationFrame(this._mobileScheduleRestore?.frame);
    const state = this._mobileScheduleRestore = {saved,frame:null};
    const restore = () => {
      if (this._mobileScheduleRestore!==state || !this.isConnected || saved.config!==this.config || saved.view!==this._paintedView) return;
      for (const [node,x,y] of saved.ancestors) if (node.isConnected) { node.scrollLeft=x; node.scrollTop=y; }
      saved.win.scrollTo(saved.x,saved.y);
    };
    // A gesture after this immediate restoration owns the subsequent offsets.
    restore();
    const baseline = {x:saved.win.scrollX,y:saved.win.scrollY,
      ancestors:saved.ancestors.filter(([node])=>node.isConnected).map(([node])=>[node,node.scrollLeft,node.scrollTop])};
    state.frame=requestAnimationFrame(()=>{
      const unchanged = saved.win.scrollX===baseline.x && saved.win.scrollY===baseline.y
        && baseline.ancestors.every(([node,x,y])=>node.isConnected && node.scrollLeft===x && node.scrollTop===y);
      if (unchanged) restore();
      if(this._mobileScheduleRestore===state)this._mobileScheduleRestore=null;
    });
  },
  restoreMobileScheduleScroll() {
    const saved = this._mobileScheduleReturn;
    this._mobileScheduleReturn = null;
    if (!saved || !this.isConnected || saved.config!==this.config) return;
    this.queueMobileScheduleScroll(saved);
  },
  syncMobileScheduleViewport() {
    if (!this.scheduleDialog && this._mobileScheduleReturn) this.restoreMobileScheduleScroll();
    const overlay = this.shadowRoot.querySelector('.schedule-overlay');
    const menu = this.shadowRoot.querySelector('.schedule-menu-panel');
    const mobile = !this._zoneFullscreen && this.matchesMobilePlanningLayout?.();
    if (!mobile || (!overlay && !menu)) {
      this.clearMobileScheduleViewport();
      return;
    }
    const card = this.shadowRoot.querySelector('ha-card'), win = this.ownerDocument.defaultView;
    if (this.scheduleDialog && !this._mobileScheduleReturn) {
      this._mobileScheduleReturn = this.captureMobileScheduleScroll();
    }
    let state = this._mobileScheduleViewport;
    if (!state || state.overlay!==overlay || state.menu!==menu) {
      this.clearMobileScheduleViewport();
      state = this._mobileScheduleViewport = {overlay,menu,win,frame:null};
      state.changed = () => {
        if (this._mobileScheduleViewport!==state || !this.isConnected || state.frame) return;
        state.frame=requestAnimationFrame(()=>{
          state.frame=null;
          if (this._mobileScheduleViewport!==state || !this.isConnected) return;
          this.syncMobileScheduleViewport(); this.updateScheduleMenu();
        });
      };
      state.targets = [...new Set([this.ownerDocument,this.shadowRoot,win.visualViewport,...scheduleAncestors(card)])].filter(Boolean);
      for (const target of state.targets) target.addEventListener('scroll',state.changed,{capture:true,passive:true});
      win.addEventListener('resize',state.changed,{passive:true});
      win.visualViewport?.addEventListener('resize',state.changed,{passive:true});
      state.observer=new ResizeObserver(state.changed);
      for (const node of [card,overlay?.querySelector('.schedule-dialog'),menu].filter(Boolean)) state.observer.observe(node);
    }
    if (overlay) {
      const visible = this.mobileScheduleBounds(), bounds = card.getBoundingClientRect();
      overlay.classList.add('mobile-schedule-overlay');
      for (const [key,value] of Object.entries({top:Math.max(0,visible.top-bounds.top-card.clientTop),
        left:Math.max(0,visible.left-bounds.left-card.clientLeft),width:Math.max(1,visible.right-visible.left-2),height:Math.max(1,visible.bottom-visible.top-2)})) {
        scheduleCssValue(overlay,`--mobile-dialog-${key}`,`${value}px`);
      }
    }
  },
  nativeScheduleState() {
    return this.adapter.scheduleState?.(this._hass, this.registry, this.config.entity) ?? { supported:false, schedules:[] };
  },
  getScheduleState() {
    const native=this.nativeScheduleState(),ha=this.haZoneScheduleState?.();
    if (!ha?.supported) return native;
    const nativeKnown=!native.supported || native.inSync===true;
    const nativeCountKnown=!native.supported || (native.available && Number.isSafeInteger(native.enabledCount) && native.enabledCount>=0);
    const countComplete=nativeCountKnown && ha.complete && ha.schedules.every(row=>row.enabledKnown!==false);
    const countAvailable=native.available || ha.available;
    const nativeCount=!native.supported || !native.available ? 0 : nativeCountKnown ? native.enabledCount : (native.schedules??[]).filter(row=>row.enabled).length;
    const haCount=ha.available ? ha.schedules.filter(row=>row.enabled).length : 0;
    return {...native,supported:native.supported || ha.supported,available:native.available || ha.available,
      writable:native.writable || ha.writable,context:this.adapter.roomContext(this._hass,this.config.entity,this.registry),
      mapId:String(this.adapter.mapId(this._hass,this.config.entity,this.registry) ?? ''),
      inSync:nativeKnown && ha.complete ? true : false,
      nativeAvailable:native.available,nativeInSync:native.inSync,haAvailable:ha.available,haComplete:ha.complete,
      haAccess:this.haScheduleAccessKey?.(),
      haEntities:ha.entities,haFailedIds:ha.failedIds,
      schedules:[...(native.schedules ?? []).map(row => ({...row,source:'dyson'})),...ha.schedules],
      enabledCount:countAvailable ? nativeCount+haCount : null,
      enabledCountIsMinimum:!!countAvailable && !countComplete};
  },
  updateScheduleCountdown() {
    const line = this.shadowRoot.querySelector('.schedule-countdown');
    if (!line) return;
    const state = this.getScheduleState(), timeZone = this._hass?.config?.time_zone, now = Date.now();
    const signature = JSON.stringify([timeZone,state.available,state.inSync,state.schedules.map(({id,enabled,days,time,repeat}) => [id,enabled,days,time,repeat])]);
    let cached = this._scheduleCountdown;
    if (!cached || cached.signature !== signature || now < cached.checkedAt || (cached.next.timestamp !== null && cached.next.timestamp <= now)) {
      cached = this._scheduleCountdown = {signature, checkedAt:now, next:nextScheduledClean(state,timeZone,now)};
    }
    const next = cached.next;
    let text, title;
    if (next.timestamp !== null) {
      text = this.t(next.knownOnly ? 'Next known cleaning in {duration}' : 'Next cleaning in {duration}',
        {duration:scheduleCountdownDuration(next.timestamp,now,this.language)});
      const date = new Intl.DateTimeFormat(this.language,{timeZone,weekday:'long',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZoneName:'short'}).format(next.timestamp);
      title = `${text}\n${date} (${timeZone})\n${this.t('Calculated from reported weekly schedules; actual execution may differ.')}`;
    } else {
      text = this.t(next.reason === 'inactive' ? 'No active schedules' : next.reason === 'unknown' ? 'Next cleaning unknown' : 'Next cleaning unavailable');
      title = next.reason === 'timezone' ? this.t('The Home Assistant time zone is unavailable.') : text;
    }
    if (line.textContent !== text) line.textContent = text;
    if (line.title !== title) { line.title = title; line.setAttribute('aria-label',title); }
  },
  canOfferScheduleCreation() {
    const state = this.nativeScheduleState();
    return (state.supported && state.createSupported !== false) || !!this.haRoomScheduleSupport?.();
  },
  scheduleCreationReady() {
    const state = this.nativeScheduleState();
    return (state.createSupported !== false && state.writable && (state.creationUsesSelectedRooms ? state.createReady && this.selected.length > 0 : !!this.model?.mapId))
      || (!!this.haRoomScheduleWritable?.() && /^[1-9]\d*$/.test(String(this.adapter.mapId(this._hass,this.config.entity,this.registry))) && this.selected.length>0);
  },
  scheduleWeekdays() {
    return scheduleWeekdayOrder(this._hass?.locale, this._hass?.language ?? this.language);
  },
  scheduleDaysText(days) {
    const format = new Intl.DateTimeFormat(this.language, { weekday:'short', timeZone:'UTC' });
    return this.scheduleWeekdays().filter(d => days.includes(d)).map(d => format.format(new Date(Date.UTC(2024,0,1 + weekdays.indexOf(d))))).join(', ');
  },
  scheduleWeekdaysHtml(schedule) {
    const short = new Intl.DateTimeFormat(this.language,{weekday:'short',timeZone:'UTC'});
    const long = new Intl.DateTimeFormat(this.language,{weekday:'long',timeZone:'UTC'});
    return `<span class="schedule-weekdays" role="img" aria-label="${escapeHtml(this.scheduleDaysText(schedule.days))}">${this.scheduleWeekdays().map(day => {
      const date = new Date(Date.UTC(2024,0,1+weekdays.indexOf(day)));
      return `<span class="schedule-day ${schedule.days.includes(day) ? 'selected' : ''}" aria-hidden="true" title="${escapeHtml(long.format(date))}">${escapeHtml(short.format(date).replace(/\.$/,'').slice(0,2))}</span>`;
    }).join('')}</span>`;
  },
  scheduleRoomChipsHtml(schedule, state) {
    if (schedule.source === 'ha' && schedule.targetKind!=='rooms') {
      const mode=this.adapter.ZONE_CHOICES?.mode.find(([,value])=>value===schedule.settings?.clean_type)?.[0] ?? null;
      const sameMap=schedule.mapId!=null && String(schedule.mapId)===String(this.roomColorMapId);
      const appearance=this.colorsForRoom(null,0,schedule.mapId,sameMap ? mode : null);
      return `<span class="schedule-room-selection" id="schedule-rooms-${schedule.id}" role="list"><span class="schedule-room-chip${appearance.colors.length===2 ? ' has-phase-dots' : ''}" role="listitem" style="--room-color:${appearance.color}">${this.phaseDotsHtml(appearance.colors)}<span>${escapeHtml(schedule.zoneLabel??schedule.name)}</span></span></span>`;
    }
    if (!(schedule.roomSelectionKnown ?? state.roomSelectionKnown)) return `<span class="schedule-room-selection" id="schedule-rooms-${schedule.id}">${this.ht('Selected rooms are not reported by this integration. Check them in MyDyson.')}</span>`;
    const rooms = this.model.rooms.filter(room => !room.excluded);
    const sameMap = schedule.roomMapKnown !== false && (schedule.mapId == null || String(schedule.mapId) === String(this.roomColorMapId));
    const note = schedule.roomSelectionComplete === false ? 'The selected room list is incomplete. Check it in MyDyson.'
      : schedule.roomSelectionComplete === true && !schedule.rooms.length ? 'No rooms selected.' : null;
    return `<span class="schedule-room-selection" id="schedule-rooms-${schedule.id}" role="list">${schedule.rooms.map((name,index) => {
      const matches = sameMap ? this.model.rooms.filter(room => schedule.roomIds?.[index] ? room.roomId === schedule.roomIds[index] : room.name === name) : [];
      const room = matches.length === 1 ? matches[0] : undefined;
      const match = rooms.indexOf(room);
      const rank = match >= 0 ? match : [...name].reduce((sum,char) => sum + char.codePointAt(0),0);
      const mode = schedule.roomSettings?.[schedule.roomIds?.[index]]?.cleaning_mode ?? null;
      const appearance = this.colorsForRoom(room, rank, schedule.mapId ?? this.roomColorMapId, sameMap ? mode : null);
      return `<span class="schedule-room-chip${appearance.colors.length === 2 ? ' has-phase-dots' : ''}" role="listitem" style="--room-color:${appearance.color}">${this.phaseDotsHtml(appearance.colors)}<span>${escapeHtml(name)}</span></span>`;
    }).join('')}${note ? `<span role="listitem">${this.ht(note)}</span>` : ''}</span>`;
  },
  scheduleMenuHtml(state) {
    const schedule = state.schedules.find(schedule => schedule.id === this.scheduleMenu);
    if (this.scheduleMenu == null || this.scheduleDialog || this.consumablesOpen || !this.scheduleCanEdit(schedule)
        || !state.schedules.some(schedule => schedule.id === this.scheduleMenu)) { this.scheduleMenu = null; return ''; }
    const id = this.scheduleMenu;
    return `<div class="schedule-menu-overlay"><div class="schedule-menu-panel" id="schedule-actions-${id}" role="menu" aria-labelledby="schedule-menu-${id}">
      <button role="menuitem" data-schedule-edit="${id}" data-focus="schedule-edit-${id}"><ha-icon icon="mdi:pencil-outline" aria-hidden="true"></ha-icon>${this.ht('Edit schedule')}</button>
      ${this.scheduleCanDelete(schedule) ? `<button role="menuitem" class="schedule-delete" data-schedule-delete="${id}" data-focus="schedule-delete-${id}"><ha-icon icon="mdi:trash-can-outline" aria-hidden="true"></ha-icon>${this.ht('Delete schedule')}</button>` : ''}
    </div></div>`;
  },
  closeScheduleMenu(focus = false) {
    const id = this.scheduleMenu; this.scheduleMenu = null;
    const overlay = this.shadowRoot.querySelector('.schedule-menu-overlay');
    if (overlay) { overlay.remove(); this._html = null; }
    const trigger = this.shadowRoot.querySelector(`[data-schedule-menu="${id}"]`);
    trigger?.setAttribute('aria-expanded','false');
    if (focus) trigger?.focus({preventScroll:true});
    this.syncMobileScheduleViewport();
  },
  updateScheduleMenu() {
    this.syncMobileScheduleViewport();
    const panel = this.shadowRoot.querySelector('.schedule-menu-panel');
    if (!panel) return;
    const trigger = this.shadowRoot.querySelector(`[data-schedule-menu="${this.scheduleMenu}"]`);
    if (!trigger || trigger.disabled) { this.closeScheduleMenu(); return; }
    const card = this.shadowRoot.querySelector('ha-card').getBoundingClientRect(), anchor = trigger.getBoundingClientRect();
    const list = (this.scheduleScroller() ?? this.shadowRoot.querySelector('.schedule-list')).getBoundingClientRect();
    if (anchor.bottom <= list.top || anchor.top >= list.bottom) { this.closeScheduleMenu(); return; }
    if (this._mobileScheduleViewport) {
      const visible = this.mobileScheduleBounds();
      if (anchor.bottom<=visible.top || anchor.top>=visible.bottom || visible.right<=visible.left) { this.closeScheduleMenu(); return; }
      panel.classList.add('mobile-schedule-menu');
      scheduleCssValue(panel,'--mobile-menu-width',`${Math.max(1,visible.right-visible.left-16)}px`);
      scheduleCssValue(panel,'--mobile-menu-height',`${Math.max(1,visible.bottom-visible.top-16)}px`);
      const width=panel.offsetWidth, height=panel.offsetHeight;
      const left=Math.max(visible.left+8,Math.min(anchor.right-width,visible.right-width-8));
      const below=anchor.bottom+4;
      const top=Math.max(visible.top+8,Math.min(below+height<=visible.bottom-8 ? below : anchor.top-height-4,visible.bottom-height-8));
      panel.style.left=`${left-card.left}px`; panel.style.top=`${top-card.top}px`;
      return;
    }
    const width = panel.offsetWidth, height = panel.offsetHeight;
    panel.style.left = `${Math.max(8,Math.min(anchor.right-card.left-width,card.width-width-8))}px`;
    const below = anchor.bottom-card.top+4;
    panel.style.top = `${Math.max(8,Math.min(below+height <= card.height-8 ? below : anchor.top-card.top-height-4,card.height-height-8))}px`;
  },
  scheduleTimePickerHtml() {
    const picker = this.scheduleDialog?.timePicker;
    if (!picker) return '';
    return `<section class="schedule-time-picker" role="group" aria-label="${this.ht('Choose time')}"><div class="schedule-time-columns">${[['hour','Hour',24],['minute','Minute',60]].map(([part,label,count]) => `<div class="schedule-time-column"><span id="schedule-time-${part}-label">${this.ht(label)}</span><div class="schedule-time-options" role="group" aria-labelledby="schedule-time-${part}-label">${Array.from({length:count},(_,value) => `<button data-schedule-time-part="${part}" data-schedule-time-value="${value}" data-focus="schedule-time-${part}-${value}" aria-pressed="${picker[part] === value}" tabindex="${picker[part] === value ? 0 : -1}">${String(value).padStart(2,'0')}</button>`).join('')}</div></div>`).join('')}</div><div class="actions"><button data-schedule-action="time-cancel" data-focus="schedule-time-cancel">${this.ht('Cancel')}</button><button class="start" data-schedule-action="time-apply" data-focus="schedule-time-apply">${this.ht('Apply time')}</button></div></section>`;
  },
  updateScheduleTimePicker() {
    const picker = this.scheduleDialog?.timePicker;
    if (!picker) return;
    for (const list of this.shadowRoot.querySelectorAll('.schedule-time-options')) {
      for (const option of list.querySelectorAll('[data-schedule-time-part]')) {
        const selected = Number(option.dataset.scheduleTimeValue) === picker[option.dataset.scheduleTimePart];
        option.setAttribute('aria-pressed', String(selected)); option.tabIndex = selected ? 0 : -1;
        option.disabled = !!this.scheduleSending;
      }
      if (!list.dataset.positioned) {
        const selected = list.querySelector('[aria-pressed="true"]');
        list.scrollTop = selected.offsetTop - (list.clientHeight - selected.offsetHeight) / 2;
        list.dataset.positioned = 'true';
      }
    }
  },
  chooseScheduleTime(part, value) {
    const picker = this.scheduleDialog?.timePicker;
    if (!picker || this.scheduleSending || !['hour','minute'].includes(part)
        || !Number.isInteger(value) || value < 0 || value >= (part === 'hour' ? 24 : 60)) return;
    picker[part] = value; this.updateScheduleTimePicker();
  },
  scheduleTimeAction(action) {
    const dialog = this.scheduleDialog;
    if (!dialog || this.scheduleSending) return;
    if (action === 'time-open') {
      const [hour,minute] = (dialog.time || '09:00').split(':').map(Number);
      dialog.timePicker = {hour,minute}; this.render();
      this.shadowRoot.querySelector(`[data-schedule-time-part="hour"][aria-pressed="true"]`)?.focus({preventScroll:true});
      this.shadowRoot.querySelector('.schedule-time-picker')?.scrollIntoView({block:'nearest'});
      return;
    }
    if (!dialog.timePicker) return;
    if (action === 'time-apply') {
      dialog.time = [dialog.timePicker.hour,dialog.timePicker.minute].map(value => String(value).padStart(2,'0')).join(':');
      dialog.error = '';
    }
    dialog.timePicker = null; this.render();
    this.shadowRoot.querySelector('[data-schedule-time]')?.focus({preventScroll:true});
  },
  scheduleDeleteOverlayHtml(dialog) {
    return `<div class="schedule-overlay"><section class="schedule-dialog" role="dialog" aria-modal="true" aria-labelledby="schedule-dialog-title" aria-describedby="schedule-delete-description" tabindex="-1">
      <header><h3 id="schedule-dialog-title">${this.ht(dialog.zoneKind==='saved'?'Delete saved zone':'Delete schedule')}</h3><button data-schedule-action="close" data-focus="schedule-close" aria-label="${this.ht('Close')}" ${this.scheduleSending ? 'disabled' : ''}><ha-icon icon="mdi:close" aria-hidden="true"></ha-icon></button></header>
      <p class="schedule-note">${dialog.zoneKind==='saved'?this.ht('Delete saved zone {name}?',{name:dialog.name}):this.ht('Delete schedule {time} ({days})?', {time:dialog.time, days:this.scheduleDaysText(dialog.days)})}</p>
      <p class="schedule-note" id="schedule-delete-description">${this.ht(dialog.zoneKind==='saved'?'This also removes its script from Home Assistant.':dialog.source === 'ha' ? 'This removes the schedule automation from Home Assistant.' : 'This removes the schedule from the robot and MyDyson.')}</p>
      <p class="schedule-note error schedule-dialog-message" role="status" aria-live="polite">${this.ht(dialog.error ?? '')}</p>
      <div class="actions"><button data-schedule-action="close" data-focus="schedule-cancel" ${this.scheduleSending ? 'disabled' : ''}>${this.ht('Cancel')}</button><button class="schedule-delete-confirm" data-schedule-action="confirm" data-focus="schedule-confirm">${this.ht(dialog.zoneKind==='saved'?(this.scheduleSending?'Deleting saved zone …':'Delete saved zone'):this.scheduleSending ? 'Deleting schedule …' : 'Delete schedule')}</button></div>
    </section></div>`;
  },
  scheduleSettingVisible(key, mode) {
    return this.config.always_show_all_settings || !((mode === 'Vacuum' && key === 'water_level')
      || (mode === 'Mop' && key === 'cleaning_strategy'));
  },
  scheduleRoomPlanPayload() {
    const dialog = this.scheduleDialog, plan = structuredClone(dialog.roomPlan);
    plan.settings = Object.fromEntries(Object.entries(plan.settings).flatMap(([id,settings]) => {
      if (!plan.roomIds.includes(id)) return [];
      const mode = settings.cleaning_mode ?? dialog.schedule.roomSettings?.[id]?.cleaning_mode;
      const values = Object.fromEntries(Object.entries(settings).filter(([key]) => this.scheduleSettingVisible(key,mode)));
      return Object.keys(values).length ? [[id,values]] : [];
    }));
    return plan;
  },
  scheduleEditorRooms() {
    const dialog = this.scheduleDialog;
    const options = this.adapter.scheduleRoomOptions?.(this._hass,this.registry,this.config,dialog.schedule);
    const rooms = (options ?? []).filter(room => /^\d+$/.test(room.roomId)).map(room => ({...room,editable:true}));
    for (const id of dialog.schedule.roomIds) if (!rooms.some(room => room.roomId === id)) {
      rooms.push({roomId:id,name:dialog.roomNames[id] ?? id,settings:{},editable:false});
    }
    return {options,rooms};
  },
  scheduleRoomPlanEditable(dialog=this.scheduleDialog) {
    return !!dialog?.roomPlan && (dialog.source==='ha' || !!this.nativeScheduleState().roomSelectionKnown);
  },
  scheduleRoomsHtml() {
    const dialog = this.scheduleDialog;
    if (!this.scheduleRoomPlanEditable(dialog)) return '';
    const {options,rooms} = this.scheduleEditorRooms();
    const disabled = !!this.scheduleSending || !this.scheduleDialogWritable() || !options;
    const modern = this.config.theme === 'modern';
    const ordered=(dialog.source==='ha' || this.nativeScheduleState().roomSelectionOrdered!==false) && this.getRoomPlanningState?.()?.ordered !== false;
    const rows = rooms.map((room,index) => {
      const id = room.roomId, selected = dialog.roomPlan.roomIds.includes(id);
      const values = {...dialog.schedule.roomSettings?.[id],...dialog.roomPlan.settings[id]};
      const open = dialog.expandedRoom === id;
      const fields = Object.entries(ROOM_FIELDS).flatMap(([key,label]) => {
        const field = room.settings[key];
        const omitted = !this.scheduleSettingVisible(key,values.cleaning_mode);
        if (!field?.options?.length || (omitted && !modern)) return [];
        const current = values[key] ?? '';
        if (modern && key !== 'cleaning_mode') {
          const control = this.modernControl(key,this.t(label),room,field,current,disabled || !field.available,`schedule-${id}`,'schedule');
          return omitted ? `<div class="mode-spacer" inert aria-hidden="true">${control}</div>` : control;
        }
        return `<label class="field ${key === 'cleaning_mode' ? 'mode' : ''}"><span>${this.ht(label)}</span><select data-schedule-room-setting="${key}" data-schedule-room="${id}" data-focus="schedule-room-${id}-${key}" ${disabled || !field.available ? 'disabled' : ''}><option value="" ${!current ? 'selected' : ''}>${this.ht('Keep stored setting')}</option>${current && !field.options.includes(current) ? `<option value="${escapeHtml(current)}" selected disabled>${this.ht(current)}</option>` : ''}${field.options.map(value => `<option value="${escapeHtml(value)}" ${current === value ? 'selected' : ''}>${this.ht(value)}</option>`).join('')}</select></label>`;
      }).join('');
      const appearance = this.colorsForRoom(room, index, dialog.schedule.mapId ?? this.roomColorMapId, values.cleaning_mode ?? null);
      return `<section class="room ${selected ? 'selected' : ''} ${open ? 'open' : ''}" role="listitem" ${appearance.colors.length === 2 ? 'data-room-split' : ''} data-schedule-plan-room="${id}" style="${this.roomColorStyle(appearance)};--room-row:${index+1}"><div class="room-head">
        <label class="pick"><input type="checkbox" data-schedule-room-toggle="${id}" data-focus="schedule-room-select-${id}" aria-label="${this.ht('Select {name}',{name:room.name})}" ${selected ? 'checked' : ''} ${disabled || (!room.editable && !selected) ? 'disabled' : ''}><span class="selection-circle" aria-hidden="true">${selected ? ordered ? dialog.roomPlan.roomIds.indexOf(id)+1 : '&#10003;' : ''}</span></label>
        <button class="room-settings-toggle schedule-room-summary" data-schedule-room="${id}" data-schedule-room-action="expand" data-focus="schedule-room-${id}" aria-expanded="${open}" aria-controls="schedule-room-fields-${id}" ${disabled || !room.editable ? 'disabled' : ''}><span class="room-settings-copy"><strong class="name">${escapeHtml(room.name)}</strong><small class="summary">${this.ht(values.cleaning_mode || 'Stored settings not reported')}</small></span><span aria-hidden="true">${open ? '&#8963;' : '&#8250;'}</span></button>
        </div><div class="fields schedule-room-fields" id="schedule-room-fields-${id}" ${open ? '' : 'hidden'}>${fields}</div></section>`;
    }).join('');
    const incomplete = dialog.roomPlan.roomIds.some(id => Object.keys(ROOM_FIELDS).some(key =>
      this.scheduleSettingVisible(key,dialog.roomPlan.settings[id]?.cleaning_mode ?? dialog.schedule.roomSettings?.[id]?.cleaning_mode)
        && !dialog.schedule.roomSettings?.[id]?.[key]));
    return `<div class="schedule-room-area"><h4 class="schedule-room-heading">${this.ht('Rooms and cleaning settings')}</h4>${incomplete ? `<p class="schedule-note">${this.ht('Some stored settings are not reported. Unchanged settings will be preserved.')}</p>` : ''}
      ${!options ? `<p class="schedule-note schedule-warning">${this.ht('Room editing requires the schedule map to be active. You can still change weekdays and time.')}</p>` : ''}
      <div class="rooms ${modern ? 'modern-rooms' : ''} schedule-room-list" role="list" style="--room-count:${rooms.length}">${rows}</div></div>`;
  },
  scheduleRoomAction(action, id) {
    const dialog = this.scheduleDialog;
    if (!dialog?.roomPlan || this.scheduleSending || !this.scheduleDialogWritable() || action !== 'expand') return;
    const room = this.adapter.scheduleRoomOptions?.(this._hass,this.registry,this.config,dialog.schedule)?.find(room => room.roomId === id);
    if (!room) return;
    dialog.expandedRoom = dialog.expandedRoom === id ? null : id;
    this.render();
    this.shadowRoot.querySelector(`[data-focus="schedule-room-${id}"]`)?.focus({preventScroll:true});
  },
  updateSchedulePlanChanged() {
    const dialog = this.scheduleDialog;
    dialog.roomsChanged = JSON.stringify(dialog.roomPlan.roomIds) !== JSON.stringify(dialog.schedule.roomIds)
      || Object.keys(this.scheduleRoomPlanPayload().settings).length > 0;
  },
  haScheduleNameFieldsHtml(dialog) {
    if(dialog.zoneKind==='saved')return `<label class="schedule-name"><span>${this.ht('Zone name')}</span><input type="text" data-schedule-name data-focus="schedule-name" maxlength="100" required value="${escapeHtml(dialog.name)}" ${this.scheduleSending?'disabled':''}></label>`;
    const field=(zone=false)=>{
      const key=zone?'zone-label':'name',label=zone?'Zone name':'Name in Home Assistant',reset=zone?'Use zone dimensions':'Use automatic name';
      const value=zone?dialog.zoneLabel:dialog.name,mode=zone?dialog.zoneLabelMode:dialog.nameMode;
      return `<div class="schedule-name"><label for="schedule-${key}-input">${this.ht(label)}</label><div class="schedule-name-controls"><input id="schedule-${key}-input" type="text" ${zone?'data-schedule-zone-label':'data-schedule-name'} data-focus="schedule-${key}" maxlength="100" required value="${escapeHtml(value??'')}" ${this.scheduleSending?'disabled':''}><button data-schedule-name-reset="${key}" data-focus="schedule-${key}-reset" title="${this.ht(reset)}" aria-label="${this.ht(reset)}" ${mode==='manual'?'':'hidden'} ${this.scheduleSending?'disabled':''}><ha-icon icon="mdi:restore" aria-hidden="true"></ha-icon></button></div></div>`;
    };
    return field()+(dialog.targetKind==='rooms'?'':field(true));
  },
  scheduleOverlayHtml() {
    const dialog = this.scheduleDialog;
    if (!dialog) return '';
    if (dialog.mode === 'delete') return this.scheduleDeleteOverlayHtml(dialog);
    this.syncHaScheduleNames?.();
    const state = this.nativeScheduleState();
    const haZone=dialog.source==='ha' && dialog.targetKind!=='rooms';
    return `<div class="schedule-overlay"><section class="schedule-dialog ${dialog.roomPlan || dialog.source === 'ha' ? 'schedule-room-editor' : ''}" role="dialog" aria-modal="true" aria-labelledby="schedule-dialog-title" tabindex="-1">
      <header><h3 id="schedule-dialog-title">${this.ht(haZone && !dialog.id?'Save zone':dialog.zoneKind==='saved'?'Edit saved zone':dialog.id === undefined ? 'Create schedule' : 'Edit schedule')}</h3><button data-schedule-action="close" data-focus="schedule-close" aria-label="${this.ht('Close')}" ${this.scheduleSending ? 'disabled' : ''}><ha-icon icon="mdi:close" aria-hidden="true"></ha-icon></button></header>
      ${haZone && !dialog.id?`<div class="zone-kind-picker" role="group" aria-label="${this.ht('Save as')}">${[['schedule','Schedule'],['saved','Saved zone']].map(([kind,label])=>`<button data-zone-kind="${kind}" aria-pressed="${dialog.zoneKind===kind}" ${this.scheduleSending?'disabled':''}>${this.ht(label)}</button>`).join('')}</div>`:''}
      ${dialog.id===undefined && dialog.targetKind==='rooms' && this.haRoomScheduleSupport?.()?`<div class="zone-kind-picker" role="group" aria-label="${this.ht('Save in')}">${[['dyson','Dyson',!!state.writable && state.createSupported!==false],['ha','Home Assistant',this.haRoomScheduleWritable()]].map(([source,label,available])=>`<button data-schedule-source="${source}" data-focus="schedule-source-${source}" aria-pressed="${dialog.source===source}" ${this.scheduleSending||!available?'disabled':''}>${this.ht(label)}</button>`).join('')}</div>`:''}
      ${dialog.source === 'ha' ? this.haScheduleNameFieldsHtml(dialog) : ''}
      ${dialog.source==='ha' && dialog.targetKind==='rooms'?`<p class="schedule-note">${this.ht('When this HA schedule runs, its saved settings update the robot’s general room preferences.')}</p><p class="schedule-note">${this.ht('This schedule runs only when its saved map is active and the robot is ready.')}</p>`:''}
      ${dialog.source !== 'ha' && dialog.id === undefined && state.creationUsesStoredRooms ? `<p class="schedule-note schedule-warning">${this.ht("The integration reuses the robot's stored room selection. This card cannot change it. Check the selected rooms in MyDyson after creating the schedule.")}</p>` : ''}
      ${dialog.source !== 'ha' && dialog.id === undefined && state.creationUsesSelectedRooms && !dialog.roomPlan ? `<p class="schedule-note">${this.ht('Selected rooms: {rooms}', {rooms:dialog.rooms.join(', ')})}</p>` : ''}
      ${dialog.zoneKind!=='saved'?`<fieldset aria-label="${this.ht('Weekdays')}" ${this.scheduleSending ? 'disabled' : ''}><div class="schedule-days">${this.scheduleWeekdays().map(day => `<label><span>${escapeHtml(this.scheduleDaysText([day]))}</span><input type="checkbox" data-schedule-day="${day}" data-focus="schedule-${day}" ${dialog.days.includes(day) ? 'checked' : ''}></label>`).join('')}</div></fieldset>
      <div class="schedule-time"><span id="schedule-start-time-label">${this.ht('Start time')}</span><button data-schedule-time data-schedule-action="time-open" data-focus="schedule-time" aria-labelledby="schedule-start-time-label schedule-time-value" aria-expanded="${!!dialog.timePicker}" aria-controls="schedule-time-selection" ${this.scheduleSending ? 'disabled' : ''}><span id="schedule-time-value">${dialog.time ? escapeHtml(dialog.time) : this.ht('Choose time')}</span><ha-icon icon="mdi:clock-outline" aria-hidden="true"></ha-icon></button></div>
      <div id="schedule-time-selection">${this.scheduleTimePickerHtml()}</div>
      <p class="schedule-note">${this.ht('Times use the Home Assistant time zone: {zone}.', {zone:this._hass.config?.time_zone ?? this.t('Unavailable')})}</p>`:''}
      ${haZone ? `<h4 class="schedule-zone-heading">${this.ht('Zone')}</h4><p class="schedule-note schedule-zone-note">${this.ht(dialog.zoneKind==='saved'?'This zone can start only when its saved map is active and the robot is ready.':'This schedule runs only when its saved map is active and the robot is ready.')}</p><dyson-planner-zone data-schedule-zone></dyson-planner-zone>` : this.scheduleRoomsHtml()}
      <p class="schedule-note error schedule-dialog-message" role="status" aria-live="polite">${this.ht(dialog.error ?? '')}</p>
      <footer class="schedule-footer"><div class="actions"><button data-schedule-action="close" data-focus="schedule-cancel" ${this.scheduleSending ? 'disabled' : ''}>${this.ht('Discard')}</button><button class="start" data-schedule-action="confirm" data-focus="schedule-confirm">${this.ht(dialog.zoneKind==='saved'?(this.scheduleSending?'Saving zone …':'Save zone'):this.scheduleSending ? 'Sending schedule …' : dialog.id === undefined ? 'Create schedule' : 'Save schedule')}</button></div></footer>
    </section></div>`;
  },
  updateScheduleDialog() {
    this.syncMobileScheduleViewport();
    this.updateScheduleZoneEditor?.();
    this.syncHaScheduleNames?.();
    this.shadowRoot.querySelector('.planner-content')?.toggleAttribute('inert', !!this.scheduleDialog || !!this.consumablesOpen || !!this.savedZonesOpen);
    const confirm = this.shadowRoot.querySelector('[data-schedule-action="confirm"]');
    if (confirm) confirm.disabled = !!this._previewDialog || !!this.scheduleSending || !this.scheduleDialogWritable()
      || (this.scheduleDialog.mode === 'delete' ? !this.scheduleCanDelete(this.scheduleByToken(this.scheduleDialog.id))
        : (this.scheduleDialog.zoneKind!=='saved' && (!!this.scheduleDialog.timePicker || !this.scheduleDialog.days.length || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(this.scheduleDialog.time)))
          || (this.scheduleDialog.source === 'ha' && (this.scheduleDialog.targetKind==='rooms'? !this.haRoomDialogReady():!this.scheduleDialog.name.trim() || !this.scheduleDialog.zoneReady
            || (this.scheduleDialog.zoneKind!=='saved' && !this.scheduleDialog.zoneLabel?.trim())))
          || ((this.scheduleDialog.id === undefined || this.scheduleDialog.roomsChanged) && this.scheduleRoomPlanEditable() && !this.scheduleDialog.roomPlan.roomIds.length)
          || ((this.scheduleDialog.roomsChanged || this.scheduleDialog.id === undefined) && this.scheduleRoomPlanEditable() && !this.adapter.scheduleRoomOptions?.(this._hass,this.registry,this.config,this.scheduleDialog.schedule)));
    this.updateScheduleTimePicker();
    if (this.scheduleDialog?.roomPlan) this.positionModernPointer();
    const panel = this.shadowRoot.querySelector('.schedule-dialog');
    if (panel && (this.scheduleSending || !panel.contains(this.shadowRoot.activeElement))) {
      (panel.querySelector('button:not(:disabled)') ?? panel).focus({preventScroll:true});
    }
  },
  scheduleInput(event) {
    const dialog = this.scheduleDialog, el = event.target;
    if (!dialog || this.scheduleSending) return;
    // Keep the native slider mounted until the drag is committed, as in the planner.
    if (event.type === 'input' && el.type === 'range') return;
    if (el.hasAttribute('data-schedule-name')){dialog.name=el.value;if(dialog.zoneKind!=='saved')dialog.nameMode='manual';}
    else if(el.hasAttribute('data-schedule-zone-label')){dialog.zoneLabel=el.value;dialog.zoneLabelMode='manual';}
    else if (el.dataset.scheduleDay) dialog.days = weekdays.filter(d => d === el.dataset.scheduleDay ? el.checked : dialog.days.includes(d));
    else if (el.matches('[data-schedule-room-toggle], [data-schedule-room-setting]')) {
      const options = this.adapter.scheduleRoomOptions?.(this._hass,this.registry,this.config,dialog.schedule);
      const id = el.dataset.scheduleRoomToggle ?? el.dataset.scheduleRoom, room = options?.find(room => room.roomId === id);
      if (!this.scheduleDialogWritable() || !options || !dialog.roomPlan) return;
      if (el.hasAttribute('data-schedule-room-toggle')) {
        if (el.checked && (!room || dialog.roomPlan.roomIds.includes(id))) return;
        dialog.roomPlan.roomIds = dialog.roomPlan.roomIds.filter(roomId => roomId !== id);
        if (el.checked) { dialog.roomPlan.roomIds.push(id); dialog.roomNames[id] = room.name; }
      } else {
        const key = el.dataset.scheduleRoomSetting;
        const field = room?.settings[key];
        const value = el.dataset.option ?? (el.type === 'range' ? field?.options[Number(el.value)] : el.value);
        if (!field?.available || !this.scheduleSettingVisible(key,dialog.roomPlan.settings[id]?.cleaning_mode ?? dialog.schedule.roomSettings?.[id]?.cleaning_mode) || (value && !field.options.includes(value))) return;
        if (value && value !== dialog.schedule.roomSettings?.[id]?.[key]) (dialog.roomPlan.settings[id] ??= {})[key] = value;
        else { delete dialog.roomPlan.settings[id]?.[key]; if (!Object.keys(dialog.roomPlan.settings[id] ?? {}).length) delete dialog.roomPlan.settings[id]; }
      }
      this.updateSchedulePlanChanged(); dialog.error = ''; this.render(); return;
    } else return;
    dialog.error = '';
    const message = this.shadowRoot.querySelector('.schedule-dialog-message');
    if (message) message.textContent = '';
    this.updateScheduleDialog();
  },
  openSchedule(id, mode = 'edit') {
    if (this.scheduleByToken(id)?.source === 'ha') {
      if(this.scheduleByToken(id).targetKind==='rooms')this.openHaRoomSchedule(id,mode);else this.openHaZoneSchedule(id,undefined,mode);return;
    }
    if (this._previewDialog || this.busy || this._mapRequest || this.scheduleSending || this.view.active || !this.isConnected) return;
    const state = this.getScheduleState(), schedule = state.schedules.find(s => s.id === id);
    if ((!this.nativeScheduleState().writable && !(id===undefined && this.haRoomScheduleWritable?.())) || (id !== undefined && !schedule) || (mode === 'delete' && (!schedule || !this.nativeScheduleState().deleteSupported))) return;
    if (id === undefined && !this.scheduleCreationReady()) return;
    const context = this.adapter.roomContext(this._hass,this.config.entity,this.registry);
    if (id === undefined && this.draftContext !== context) {
      this.message = uiMessage('A room in your draft is unavailable or ambiguous. Review or discard the draft.');
      this.error = true; this._dismissedNotice = ''; this.render(); return;
    }
    this.closeScheduleMenu();
    this.scheduleDialog = { id, source:'dyson',targetKind:'rooms',name:'',nameMode:'auto',mode, days:schedule ? [...schedule.days] : [], time:schedule?.time ?? '',
      requiresNativeRoomSelection:!!state.creationUsesSelectedRooms && mode!=='delete' && (id===undefined || schedule?.roomPlanEditable!==false),
      ...(id===undefined && this.haRoomScheduleSupport?.()?{haCreateId:newHaRoomId()}:{}),
      selected:[...this.selected], rooms:this.selected.map(entity => this.model.rooms.find(room => roomKey(room) === entity)?.name ?? entity),
      draft:structuredClone(this.settingDraft), context:id === undefined ? this.draftContext : context, config:this.config };
    if (schedule?.roomIds && schedule.roomPlanEditable !== false && this.adapter.scheduleRoomOptions && this.nativeScheduleState().roomSelectionKnown) {
      Object.assign(this.scheduleDialog, {schedule:structuredClone(schedule), roomPlan:{roomIds:[...schedule.roomIds],settings:{}},
        roomNames:Object.fromEntries(schedule.roomIds.map((roomId,index) => [roomId,schedule.rooms[index]])), roomsChanged:false});
    } else if (id === undefined && (state.creationUsesSelectedRooms || this.haRoomScheduleSupport?.()) && this.adapter.scheduleRoomOptions) {
      const rooms = this.model.rooms.filter(room => room.roomId);
      const roomIds = this.selected.map(entity => rooms.find(room => roomKey(room) === entity)?.roomId).filter(Boolean);
      Object.assign(this.scheduleDialog, {schedule:{roomIds:[...roomIds],mapId:String(this.adapter.mapId(this._hass,this.config.entity,this.registry)),
        roomSettings:Object.fromEntries(rooms.map(room => [room.roomId,Object.fromEntries(Object.entries(room.settings).flatMap(([key,field]) => field.options.includes(field.value) ? [[key,field.value]] : []))]))},
        roomPlan:{roomIds,settings:structuredClone(this.settingDraft)},roomNames:Object.fromEntries(rooms.map(room => [room.roomId,room.name])),
        roomEntities:Object.fromEntries(rooms.map(room => [room.roomId,roomKey(room)])),roomsChanged:false});
    }
    if(id===undefined && (!this.nativeScheduleState().writable || this.nativeScheduleState().createSupported===false)
      && this.haRoomScheduleWritable?.())this.scheduleDialog.source='ha';
    this.render();
    this.shadowRoot.querySelector(mode === 'delete' ? '[data-focus="schedule-cancel"]' : '[data-schedule-day]')?.focus({preventScroll:true});
  },
  closeSchedule() {
    if (this.scheduleSending) return;
    const id = this.scheduleDialog?.id;
    const saved=this.scheduleDialog?.zoneKind==='saved' && id;
    this.scheduleDialog = null;
    if(saved){this.savedZonesOpen=true;this._savedListContext=this.savedZoneState().context;}
    this.render();
    this.shadowRoot.querySelector(saved ? `[data-saved-zone-menu="${id}"]` : id === undefined ? '[data-action="schedule-create"]' : `[data-schedule-menu="${id}"]`)?.focus({preventScroll:true});
  },
  scheduleKeydown(event) {
    const menuTrigger = event.target.closest('[data-schedule-menu]');
    if (menuTrigger && !menuTrigger.disabled && ['ArrowDown','ArrowUp'].includes(event.key)) {
      event.preventDefault();
      if (this.scheduleMenu == null) menuTrigger.click();
      const items = this.shadowRoot.querySelectorAll('.schedule-menu-panel button');
      (event.key === 'ArrowUp' ? items[items.length-1] : items[0])?.focus({preventScroll:true});
      return true;
    }
    if (this.scheduleMenu != null) {
      if (event.key === 'Escape' || event.key === 'Tab') {
        if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); }
        this.closeScheduleMenu(true); return true;
      }
      if (['ArrowDown','ArrowUp','Home','End'].includes(event.key)) {
        event.preventDefault();
        const items = [...this.shadowRoot.querySelectorAll('.schedule-menu-panel button')];
        const index = items.indexOf(this.shadowRoot.activeElement);
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length-1
          : (index + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        items[next]?.focus(); return true;
      }
    }
    if (!this.scheduleDialog) return false;
    const option = event.target.closest('[data-schedule-time-part]');
    if (option && ['ArrowUp','ArrowDown','Home','End'].includes(event.key)) {
      event.preventDefault();
      const part = option.dataset.scheduleTimePart, count = part === 'hour' ? 24 : 60;
      const value = event.key === 'Home' ? 0 : event.key === 'End' ? count-1
        : (Number(option.dataset.scheduleTimeValue) + (event.key === 'ArrowDown' ? 1 : -1) + count) % count;
      this.chooseScheduleTime(part,value);
      const next = this.shadowRoot.querySelector(`[data-schedule-time-part="${part}"][data-schedule-time-value="${value}"]`);
      next.focus({preventScroll:true}); next.scrollIntoView({block:'nearest'});
    }
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); this.scheduleDialog.timePicker ? this.scheduleTimeAction('time-cancel') : this.closeSchedule(); }
    if (event.key === 'Tab') {
      const panel=this.shadowRoot.querySelector('.schedule-dialog');
      const items=[...panel.querySelectorAll('*')].flatMap(el => el.matches('[data-schedule-zone]') ? [...el.shadowRoot.querySelectorAll('button,input,select,[tabindex]')] : [el])
        .filter(el => el.tabIndex>=0 && !el.disabled && !el.closest('fieldset:disabled,[hidden]') && el.getClientRects().length);
      const active=this.shadowRoot.activeElement?.shadowRoot?.activeElement ?? this.shadowRoot.activeElement;
      if (!items.length) { event.preventDefault(); this.shadowRoot.querySelector('.schedule-dialog')?.focus(); }
      else if (event.shiftKey && active === items[0]) { event.preventDefault(); items.at(-1)?.focus(); }
      else if (!event.shiftKey && active === items.at(-1)) { event.preventDefault(); items[0]?.focus(); }
    }
    return true;
  },
  scheduleClick(event) {
    if (event.target.classList?.contains('schedule-menu-overlay')) { this.closeScheduleMenu(true); return true; }
    if (event.target.classList?.contains('schedule-overlay')) { this.closeSchedule(); return true; }
    const el = event.target.closest('button');
    if(el?.dataset.scheduleNameReset && this.scheduleDialog?.source==='ha' && this.scheduleDialog.zoneKind!=='saved'){
      if(!el.disabled && !this.scheduleSending){
        const zone=el.dataset.scheduleNameReset==='zone-label';
        if(zone && this.scheduleDialog.targetKind==='rooms')return true;
        this.scheduleDialog[zone?'zoneLabelMode':'nameMode']='auto';this.scheduleDialog.error='';this.updateScheduleDialog();
        this.shadowRoot.querySelector(zone?'[data-schedule-zone-label]':'[data-schedule-name]')?.focus({preventScroll:true});
      }
      return true;
    }
    if(el?.dataset.scheduleSource && this.scheduleDialog?.targetKind==='rooms' && this.scheduleDialog.id===undefined){
      const source=el.dataset.scheduleSource;
      if(!el.disabled && !this.scheduleSending && ((source==='ha' && this.haRoomScheduleWritable()) || (source==='dyson' && this.nativeScheduleState().writable && this.nativeScheduleState().createSupported!==false))){
        this.scheduleDialog.source=source;this.scheduleDialog.error='';this.render();
      }
      return true;
    }
    if(el?.dataset.zoneKind && this.scheduleDialog?.source==='ha' && this.scheduleDialog.targetKind!=='rooms' && !this.scheduleDialog.id){
      if(!el.disabled && !this.scheduleSending && ['schedule','saved'].includes(el.dataset.zoneKind)){
        if(el.dataset.zoneKind!==this.scheduleDialog.zoneKind){
          const dialog=this.scheduleDialog;
          if(el.dataset.zoneKind==='saved'){
            dialog.scheduleName={name:dialog.name,nameMode:dialog.nameMode};dialog.name=dialog.savedZoneName??(dialog.nameMode==='manual'?dialog.name:'');
          }else{dialog.savedZoneName=dialog.name;Object.assign(dialog,dialog.scheduleName??{name:'',nameMode:'auto'});}
        }
        this.scheduleDialog.zoneKind=el.dataset.zoneKind;this.scheduleDialog.timePicker=null;this.scheduleDialog.error='';this.render();
      }
      return true;
    }
    if (el?.dataset.scheduleMenu !== undefined) {
      if (!el.disabled) {
        const id = this.scheduleByToken(el.dataset.scheduleMenu)?.id;
        if (this.scheduleMenu === id) this.closeScheduleMenu(true);
        else { this.scheduleMenu = id; this.render(); this.shadowRoot.querySelector('.schedule-menu-panel button')?.focus({preventScroll:true}); }
      }
      return true;
    }
    if (el?.dataset.scheduleRoomAction) { if (!el.disabled) this.scheduleRoomAction(el.dataset.scheduleRoomAction,el.dataset.scheduleRoom); return true; }
    if (el?.dataset.scheduleRoomSetting && el.dataset.option !== undefined) { if (!el.disabled) this.scheduleInput({target:el}); return true; }
    if (el?.dataset.scheduleTimePart) {
      if (!el.disabled) this.chooseScheduleTime(el.dataset.scheduleTimePart, Number(el.dataset.scheduleTimeValue));
      return true;
    }
    if (el?.dataset.scheduleAction) {
      if (!el.disabled) {
        if (el.dataset.scheduleAction.startsWith('time-')) this.scheduleTimeAction(el.dataset.scheduleAction);
        else el.dataset.scheduleAction === 'confirm' ? this.submitSchedule() : this.closeSchedule();
      }
      return true;
    }
    if (this.scheduleDialog) return true;
    if (el?.dataset.action === 'schedule-create') { if (!el.disabled) this.openSchedule(); return true; }
    if (el?.dataset.scheduleEdit !== undefined) { if (!el.disabled) this.openSchedule(this.scheduleByToken(el.dataset.scheduleEdit)?.id); return true; }
    if (el?.dataset.scheduleDelete !== undefined) { if (!el.disabled) this.openSchedule(this.scheduleByToken(el.dataset.scheduleDelete)?.id,'delete'); return true; }
    return false;
  },
  clearScheduleNotice(clearMessage = false) {
    clearTimeout(this._scheduleNoticeTimer); this._scheduleNoticeTimer = null;
    if (clearMessage && this.message === this._scheduleNotice) this.message = '';
    this._scheduleNotice = null;
  },
  showScheduleSuccess(kind) {
    if (kind === 'toggle') return;
    this.clearScheduleNotice();
    const notice = uiMessage(kind === 'create' ? 'Schedule created.' : kind === 'delete' ? 'Schedule deleted.' : 'Schedule saved.');
    this._scheduleNotice = notice; this.message = notice; this.error = false; this._dismissedNotice = '';
    this._scheduleNoticeTimer = setTimeout(() => {
      if (this._scheduleNotice !== notice) return;
      this._scheduleNoticeTimer = null; this._scheduleNotice = null;
      if (this.message === notice) { this.message = ''; if (this.isConnected) this.updateHeaderNotice(); }
    },3000);
    this.updateHeaderNotice();
  },
  cancelScheduleFeedback() {
    this.clearScheduleNotice(true);
    const operation = this.scheduleSending;
    if (operation) {
      operation.cancelled = true;
      if (operation.progress && this.message === operation.progress) { this.message = ''; this.error = false; }
      operation.confirm?.('cancelled');
    }
    this._scheduleConfirmation = null; this._scheduleUnconfirmed = null;
  },
  reconcileScheduleConfirmation() {
    const state = this.getScheduleState();
    const belongsHere = request => (request.context === undefined || request.context === state.context)
      && (request.access === undefined || request.access === state.haAccess);
    if (this.scheduleSending && !belongsHere(this.scheduleSending.request)) this.cancelScheduleFeedback();
    if (this.scheduleDialog && this.adapter.id === 'dyson_spot_scrub'
        && this.scheduleDialog.context !== state.context) {
      const haEditor=this.scheduleDialog.source==='ha';
      this.scheduleDialog = null; this.scheduleMenu = null;
      if(haEditor){this.message=uiMessage('The active map changed. The schedule editor was closed without saving.');this.error=false;}
    }
    if (this._scheduleUnconfirmed && !belongsHere(this._scheduleUnconfirmed.request)) this.cancelScheduleFeedback();
    const operation = this._scheduleConfirmation;
    if (operation && !operation.cancelled && (operation.confirmed?.() ?? scheduleRequestConfirmed(this.getScheduleState(),operation.request))) operation.confirm?.('confirmed');
    const late = this._scheduleUnconfirmed;
    if (late && this.config === late.config && this._detachRevision === late.detach
        && this.message === late.notice && (late.confirmed?.() ?? scheduleRequestConfirmed(this.getScheduleState(),late.request))) {
      this._scheduleUnconfirmed = null; this.message = ''; this.error = false;
      if(late.request.source==='ha_saved')this.showSavedZoneSuccess(late.request.kind);else this.showScheduleSuccess(late.request.kind);
    }
  },
  waitForScheduleConfirmation(operation) {
    if (operation.confirmed?.() ?? scheduleRequestConfirmed(this.getScheduleState(),operation.request)) return Promise.resolve('confirmed');
    return new Promise(resolve => {
      this._scheduleConfirmation = operation;
      operation.confirm = result => {
        clearTimeout(operation.confirmTimer); operation.confirm = null;
        if (this._scheduleConfirmation === operation) this._scheduleConfirmation = null;
        resolve(result);
      };
      operation.confirmTimer = setTimeout(() => operation.confirm?.('timeout'),10000);
    });
  },
  async submitSchedule(id, enabled) {
    if(this.scheduleDialog?.zoneKind==='saved')return this.submitSavedZone();
    if (this.scheduleDialog?.source === 'ha' || this.scheduleByToken(id)?.source === 'ha') return this.submitHaZoneSchedule(id,enabled);
    if (this._previewDialog || this.busy || this._mapRequest || this.scheduleSending || this.view.active || !this.isConnected) return;
    const dialog = enabled === undefined ? this.scheduleDialog : null;
    if (!dialog && enabled === undefined) return;
    if (dialog && !this.scheduleDialogWritable()) return;
    const useRoomPlan=this.scheduleRoomPlanEditable(dialog);
    if (dialog?.mode !== 'delete' && (dialog?.timePicker || (useRoomPlan && (dialog.id === undefined || dialog.roomsChanged) && !dialog.roomPlan.roomIds.length))) return;
    if (dialog && dialog.config !== this.config) return;
    const config = this.config, detach = this._detachRevision, state = this.getScheduleState();
    const request = {kind:!dialog ? 'toggle' : dialog.mode === 'delete' ? 'delete' : dialog.id === undefined ? 'create' : 'edit',id:dialog?.id ?? id,
      ...(state.context === undefined ? {} : {context:state.context})};
    if (!dialog) request.enabled = enabled;
    else if (request.kind !== 'delete') {
      request.days = [...dialog.days]; request.time = dialog.time;
      if (request.kind === 'create') { request.previousIds = state.schedules.map(schedule => schedule.id); request.enabled = true; }
      if (dialog.roomPlan && (dialog.roomsChanged || request.kind === 'create') && state.roomSelectionKnown) {
        const plan = this.scheduleRoomPlanPayload();
        request.roomIds = plan.roomIds; request.roomSettings = plan.settings; request.mapId = dialog.schedule.mapId;
      }
    }
    this.clearScheduleNotice(); this._scheduleUnconfirmed = null;
    const progress = dialog ? uiMessage(request.kind === 'delete' ? 'Deleting schedule …' : 'Saving schedule …') : null;
    const operation = {request,config,detach,progress}; this.scheduleSending = operation;
    const current = () => this.config === config && this._detachRevision === detach && this.isConnected && !operation.cancelled;
    this.message = progress ?? ''; this.error = false;
    this._dismissedNotice = '';
    if (dialog) dialog.error = '';
    this.render();
    try {
      const written = dialog?.mode === 'delete'
        ? await this.adapter.deleteSchedule({hass:this._hass, registry:this.registry, config, id:dialog.id})
        : await this.adapter.setSchedule({hass:this._hass, registry:this.registry, config,
        ...(dialog ? {id:dialog.id, days:[...dialog.days], time:dialog.time,
          selected:dialog.id === undefined && useRoomPlan ? dialog.roomPlan.roomIds.map(roomId => dialog.roomEntities[roomId]) : dialog.selected,
          draft:dialog.id === undefined && useRoomPlan ? this.scheduleRoomPlanPayload().settings : dialog.draft, context:dialog.context,
          ...(useRoomPlan && dialog.roomsChanged ? {roomPlan:this.scheduleRoomPlanPayload(),
            expectedRoomIds:[...dialog.schedule.roomIds]} : {})} : {id, enabled})});
      if (!current()) return;
      // Some adapters preserve an unchanged selection rather than writing it.
      // Confirm only that write's fields; retain context and exposed settings checks.
      if (written?.roomSelectionWritten === false) { delete request.roomIds; delete request.mapId; }
      this.scheduleDialog = null;
      this.render();
      const result = await this.waitForScheduleConfirmation(operation);
      if (!current() || result === 'cancelled') return;
      if (result === 'confirmed') this.showScheduleSuccess(request.kind);
      else {
        const notice = uiMessage('The change has not been confirmed by Home Assistant. Check the schedule in MyDyson before trying again.');
        this._scheduleUnconfirmed = {request,config,detach,notice};
        this.message = notice; this.error = true;
      }
    } catch (error) {
      if (!current()) return;
      const message = uiMessage('Schedule request failed. Check the schedule in MyDyson before trying again. {error}', {error});
      if (dialog) dialog.error = message;
      this.message = message; this.error = true;
    } finally {
      if (this.scheduleSending === operation) {
        this.scheduleSending = null;
        if (this.isConnected && this.config === config && this._detachRevision === detach) {
          this.render();
          if (!this.scheduleDialog) {
            const target = dialog ? dialog.mode === 'delete' ? '.planning-tabs [aria-selected="true"]'
              : dialog.id === undefined ? '[data-action="schedule-create"]' : `[data-schedule-menu="${dialog.id}"]`
              : `[data-schedule-toggle="${id}"]`;
            this.shadowRoot.querySelector(target)?.focus({preventScroll:true});
          }
        }
      }
    }
  },
  updateScheduleListLayout(scrollTop) {
    const list = this.shadowRoot.querySelector('.schedule-list');
    if (!list) return;
    this.trackScheduleScroll();
    // Read before changing overflow: the old owner can be clamped as soon as
    // the measured layout hands scrolling to its list or section.
    const top = scrollTop ?? this.scheduleScroller()?.scrollTop;
    const natural = this.matchesMobilePlanningLayout?.() && !this.hasAttribute('fixed-height');
    list.classList.toggle('mobile-natural-schedules',!!natural);
    const matched = this.updatePlanningHeightLayout?.();
    if (natural) {
      list.style.removeProperty('max-height'); list.removeAttribute('tabindex');
      list.scrollTop=0; this.scheduleScrollTop=0;
      this.updateScheduleMenu(); return;
    }
    if (matched) {
      list.style.removeProperty('max-height');
      const scrollable = this.scheduleScroller() === list && list.scrollHeight > list.clientHeight + 1;
      if (scrollable) list.setAttribute('tabindex','0'); else list.removeAttribute('tabindex');
    } else {
      const rows = [...list.querySelectorAll('.schedule-row')];
      const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
      const height = rows.length > 4 ? `${Math.ceil(rows.slice(0,4).reduce((total,row) => total + row.getBoundingClientRect().height,0) + 3*gap)}px` : '';
      if (list.style.maxHeight !== height) list.style.maxHeight = height;
      if (rows.length > 4) list.setAttribute('tabindex','0'); else list.removeAttribute('tabindex');
    }
    const scroller = this.scheduleScroller();
    if (scroller && top !== undefined && scroller.scrollTop !== top) scroller.scrollTop = top;
    this.scheduleScrollTop = scroller?.scrollTop ?? 0;
    this.updateScheduleMenu();
  },
  renderSchedules(styles) {
    this._planningStyles = styles;
    const previousHtml = this._html;
    const state = this.getScheduleState();
    const pendingToggle = this.scheduleSending?.request?.kind === 'toggle' ? this.scheduleSending.request.id : null;
    const disabled = this.scheduleSending || this._previewDialog;
    const previousList = this.shadowRoot.querySelector('.schedule-list');
    const natural = this.matchesMobilePlanningLayout?.() && !this.hasAttribute('fixed-height');
    const sameView = this._paintedView==='schedules';
    const returning = !this.scheduleDialog && this._mobileScheduleReturn;
    const dashboard = natural && !this._zoneFullscreen && sameView
      ? returning || this.captureMobileScheduleScroll() : null;
    if (dashboard && this.scheduleDialog && !this._mobileScheduleReturn) this._mobileScheduleReturn=dashboard;
    const scrollTop = natural ? 0 : sameView
      ? this.scheduleScroller()?.scrollTop ?? this.scheduleScrollTop ?? 0
      : this.scheduleScrollTop ?? 0;
    const previousHeight = !natural && state.schedules.length > 4 ? previousList?.style.maxHeight ?? '' : '';
    const menu = this.scheduleMenuHtml(state);
    const rows = state.schedules.slice().sort((a,b) => a.time.localeCompare(b.time) || String(a.id).localeCompare(String(b.id))).map(schedule => {
      const readOnly=schedule.source==='ha' && !this.scheduleCanEdit(schedule);
      const copy=`<span class="schedule-copy"><span class="schedule-main"><time class="schedule-time-value" datetime="${escapeHtml(schedule.time)}">${escapeHtml(schedule.time)}</time>${this.scheduleWeekdaysHtml(schedule)}</span>${this.scheduleRoomChipsHtml(schedule,state)}</span>`;
      return `<section class="schedule-row ${schedule.enabled ? 'enabled' : ''}" data-schedule-id="${schedule.id}" data-schedule-source="${schedule.source ?? 'dyson'}" title="${escapeHtml(schedule.name ?? '')}">
      <label class="schedule-toggle-target ${pendingToggle === schedule.id ? 'pending' : ''}"><input type="checkbox" data-schedule-toggle="${schedule.id}" data-focus="schedule-toggle-${schedule.id}" ${schedule.enabled ? 'checked' : ''} ${disabled || !this.scheduleCanWrite(schedule) ? 'disabled' : ''} aria-busy="${pendingToggle === schedule.id}" aria-label="${this.ht('Enable schedule {time} ({days})', {time:schedule.time, days:this.scheduleDaysText(schedule.days)})}"><span class="selection-circle" aria-hidden="true">${pendingToggle === schedule.id ? '' : schedule.enabled ? '✓' : ''}</span><span class="schedule-source">${schedule.source === 'ha' ? 'HA' : 'Dyson'}</span>${pendingToggle === schedule.id ? `<span class="schedule-toggle-spinner" role="status" aria-label="${this.ht('Updating schedule …')}"></span>` : ''}</label>
      ${readOnly ? `<div class="schedule-menu-trigger schedule-readonly">${copy}</div>` : `<button class="schedule-menu-trigger" id="schedule-menu-${schedule.id}" data-schedule-menu="${schedule.id}" data-focus="schedule-menu-${schedule.id}" aria-haspopup="menu" aria-expanded="${this.scheduleMenu === schedule.id}" aria-controls="schedule-actions-${schedule.id}" aria-describedby="schedule-rooms-${schedule.id}" ${disabled || !this.scheduleCanEdit(schedule) ? 'disabled' : ''} aria-label="${this.ht('Schedule actions {time} ({days})', {time:schedule.time, days:this.scheduleDaysText(schedule.days)})}">${copy}<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg></button>`}</section>`;
    }).join('');
    this.paint(`<style>${styles}</style><ha-card><div class="planner-content">${this.headerHtml()}${this.statusHtml()}${this.planningTabsHtml()}<div id="planning-panel-rooms" role="tabpanel" aria-labelledby="planning-tab-rooms" hidden></div>${this.supportsZone ? '<div id="planning-panel-zones" role="tabpanel" aria-labelledby="planning-tab-zones" hidden></div>' : ''}<section id="planning-panel-schedules" role="tabpanel" aria-labelledby="planning-tab-schedules" class="schedules">
      ${!state.available ? `<p class="schedule-note">${this.ht('Schedules are unavailable. Check the robot connection and integration.')}</p>` : ''}
      ${(state.nativeInSync ?? state.inSync) === false && this.nativeScheduleState().supported ? `<p class="schedule-note schedule-warning">${this.ht('The schedule list may be incomplete. Turn each schedule off and on in MyDyson while the integration is connected.')}</p>` : ''}
      ${this.haScheduleSupport() && this._hass.user?.is_admin !== true ? `<p class="schedule-note">${this.ht('Creating, editing and deleting HA schedules require administrator access.')}</p>${!state.haComplete ? `<p class="schedule-note schedule-warning">${this.ht('Some HA schedule details are unavailable. An administrator must open this card once to publish existing schedules.')}</p>` : ''}` : ''}
      ${this._haDisplayWriteError ? `<p class="schedule-note schedule-warning">${this.ht('Could not synchronize shared HA schedule details. Automations remain saved; synchronization will be retried.')}</p>` : ''}
      ${this.haScheduleIssuesHtml()}
      <p class="schedule-countdown"></p>
      <div class="schedule-list${natural?' mobile-natural-schedules':''}" role="region" aria-label="${this.ht('Schedules')}" ${!natural && state.schedules.length > 4 ? 'tabindex="0"' : ''} style="max-height:${previousHeight}">${rows}</div>
      ${!rows && state.available ? `<p class="schedule-note">${this.ht(state.mapId && state.inSync === true && (state.robotTotal === 0 || state.haComplete)
        ? 'No schedules for this map.' : 'No known schedules. Create one from the room planner, or turn existing schedules off and on in MyDyson.')}</p>` : ''}
    </section></div>${this.consumablesHtml()}${menu}${this.scheduleOverlayHtml()}</ha-card>`, 'schedules');
    this.updateBattery(); this.updateConsumables(); this.updateStatus(''); this.updateScheduleDialog();
    this.updateScheduleCountdown();
    this.updateScheduleListLayout(scrollTop);
    if (dashboard && (previousHtml!==this._html || returning)) this.queueMobileScheduleScroll(dashboard);
  },
};

// Browser-local room request with an optional estimate, never robot-reported progress.
function storedRequestRooms(rooms) {
  if (!Array.isArray(rooms) || !rooms.length || rooms.length > 200) return null;
  const ids = new Set();
  const result = [];
  for (const room of rooms) {
    if (!room || typeof room.name !== 'string' || !room.name.trim()
        || room.name.length > 1000 || typeof room.room_id !== 'string' || !room.room_id
        || ids.has(room.room_id)) return null;
    ids.add(room.room_id);
    result.push({room_id:room.room_id, name:room.name,
      ...(typeof room.entity_id === 'string' ? {entity_id:room.entity_id} : {})});
  }
  return result;
}
function createSessionEstimate(minutes, context, telemetry, now = Date.now(), rooms = null) {
  const requestRooms = storedRequestRooms(rooms);
  const totalMs = Number.isFinite(minutes) && minutes > 0 ? minutes * 60000 : null;
  if (totalMs === null && !requestRooms) return null;
  return {version:1, context, totalMs, rooms:requestRooms, elapsedMs:0, updatedAt:now,
    phase:telemetry.phase, signature:telemetry.signature};
}
function advanceSessionEstimate(record, telemetry, now = Date.now()) {
  if (!record) return null;
  // Attribute-only transitions (dock activity, connection) have no reliable time.
  // Stop at the last observation rather than charging unknown time to cleaning.
  let end = now;
  if (record.signature !== telemetry.signature || record.phase !== telemetry.phase) {
    end = Number.isFinite(telemetry.changedAt) && telemetry.changedAt >= record.updatedAt
      ? Math.min(now, telemetry.changedAt) : record.updatedAt;
  }
  return {...record, elapsedMs:record.elapsedMs + (record.phase === 'running' ? Math.max(0,end-record.updatedAt) : 0),
    updatedAt:Math.max(record.updatedAt,now), phase:telemetry.phase, signature:telemetry.signature,
    disconnected:false, resumePhase:null};
}
// Accept the timestamp string used by the first test build as well as epoch ms.
function normalizedEstimateSignature(signature) {
  try {
    const parts = JSON.parse(signature);
    if (!Array.isArray(parts) || parts.length !== 3) return signature;
    const timestamp = typeof parts[1] === 'number' ? parts[1] : Date.parse(parts[1]);
    return Number.isFinite(timestamp) ? JSON.stringify([parts[0],timestamp,parts[2]]) : signature;
  } catch { return signature; }
}
function restoreSessionEstimate(raw, context, telemetry, now = Date.now()) {
  const rooms = storedRequestRooms(raw?.rooms);
  const phase = raw?.disconnected === true && raw.phase === 'waiting' ? raw.resumePhase : raw?.phase;
  if (!raw || raw.version !== 1 || raw.context !== context || !telemetry.signature
      || normalizedEstimateSignature(raw.signature) !== normalizedEstimateSignature(telemetry.signature) || phase !== telemetry.phase
      || !['running','paused'].includes(phase)
      || !(Number.isFinite(raw.totalMs) && raw.totalMs > 0 || raw.totalMs === null && rooms)
      || !Number.isFinite(raw.elapsedMs) || raw.elapsedMs < 0
      || !Number.isFinite(raw.updatedAt) || raw.updatedAt > now
      || now - raw.updatedAt > 24 * 60 * 60000) return null;
  return advanceSessionEstimate({...raw,rooms,signature:telemetry.signature},telemetry,now);
}
function sessionEstimateDisplay(record) {
  const remaining = Math.max(0, record.totalMs - record.elapsedMs);
  const seconds = Math.ceil(remaining / 1000);
  return {remaining, percent:Math.max(0,Math.min(100,remaining/record.totalMs*100)),
    time:`${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`};
}

const sessionEstimateCardMethods = {
  estimateContext() {
    return JSON.stringify([this.adapter.id, this.config.entity,
      this.adapter.roomContext(this._hass,this.config.entity,this.registry)]);
  },
  clearCleaningEstimate() {
    if (this._cleaningEstimate && this._cleaningEstimateKey) {
      try { sessionStorage.removeItem(this._cleaningEstimateKey); } catch { /* Storage is optional. */ }
    }
    this._cleaningEstimate = null;
  },
  beginCleaningEstimate(minutes) {
    this.clearCleaningEstimate();
    const telemetry = this.adapter.estimateTelemetry?.(this._hass,this.config.entity);
    if (!telemetry || this._previewDialog) return;
    const context = this.estimateContext();
    this._cleaningEstimateKey = `dyson-planner:estimate:${context}`;
    this._cleaningEstimate = createSessionEstimate(minutes,context,telemetry,Date.now(),this.requestedPlan?.rooms);
    this._estimateRestoreKey = this._cleaningEstimateKey;
    this.updateCleaningEstimate();
  },
  updateCleaningEstimate() {
    if (!this.config || !this.model || this._previewDialog) return;
    // An observed disconnect holds an existing timer, even during registry reload.
    // A fresh instance must leave the saved snapshot alone until HA is ready.
    if (this._hass?.connected === false) {
      if (this._cleaningEstimate) {
        const record = this._cleaningEstimate;
        // Reload can close the HA connection before the page unloads. Preserve
        // identity but store a held checkpoint, never a running offline interval.
        this._cleaningEstimate = {...record, phase:'waiting', disconnected:true,
          resumePhase:record.disconnected ? record.resumePhase : record.phase,
          updatedAt:Math.max(record.updatedAt,Date.now())};
        try {
          sessionStorage.setItem(this._cleaningEstimateKey,JSON.stringify(this._cleaningEstimate));
        } catch { /* Storage is optional. */ }
        this.paintCleaningEstimate();
      }
      return;
    }
    // A card can receive cached/disconnected HA data before registry loading.

    // Do not consume or delete a saved session until live identity is established.
    if (!this._registryLoaded || this.registryError
        || !this._hass?.states?.[this.config.entity]) return;
    const telemetry = this.adapter.estimateTelemetry?.(this._hass,this.config.entity);
    if (!this._cleaningEstimate && telemetry && (!telemetry.signature
        || this.adapter.mapId?.(this._hass,this.config.entity) == null)) return;
    const context = this.estimateContext();
    const key = `dyson-planner:estimate:${context}`;
    if (this._cleaningEstimate && this._cleaningEstimate.context !== context) {
      if (this._cleaningEstimate.rooms) this.requestedPlan = null;
      this.clearCleaningEstimate();
    }
    if (!telemetry) { this.clearCleaningEstimate(); return; }
    if (!this._cleaningEstimate && this._estimateRestoreKey !== key) {
      try {
        this._cleaningEstimate = restoreSessionEstimate(JSON.parse(sessionStorage.getItem(key)),context,telemetry);
        // Startup snapshots may be incomplete. Retry without deleting the saved
        // record; restore still requires the exact robot, map and state signature.
        if (this._cleaningEstimate) {
          this._estimateRestoreKey = key;
          if (!this.requestedPlan && this._cleaningEstimate.rooms) {
            this.requestedPlan = {rooms:this._cleaningEstimate.rooms.map(room => ({...room}))};
          }
        }
      } catch { /* A missing/corrupt snapshot must not affect robot controls. */ }
    }
    this._cleaningEstimateKey = key;
    if (this._cleaningEstimate) {
      this._cleaningEstimate = advanceSessionEstimate(this._cleaningEstimate,telemetry);
      // Do not recover across unknown offline/error/dock intervals after reload.
      try {
        if (telemetry.signature && ['running','paused'].includes(telemetry.phase))
          sessionStorage.setItem(key,JSON.stringify(this._cleaningEstimate));
        else sessionStorage.removeItem(key);
      } catch { /* Continue the in-memory countdown when storage is disabled. */ }
    }
    this.paintCleaningEstimate();
  },
  cleaningEstimateHtml() {
    return `<div class="cleaning-estimate" hidden><span class="cleaning-estimate-text"></span><div class="cleaning-estimate-track" role="progressbar" aria-label="${this.ht('Estimated cleaning time remaining')}" aria-valuemin="0" aria-valuemax="100"><span></span></div></div>`;
  },
  paintCleaningEstimate() {
    const element = this.shadowRoot.querySelector('.cleaning-estimate');
    if (!element) return;
    const record = this._cleaningEstimate?.totalMs > 0 ? this._cleaningEstimate : null;
    element.hidden = !record;
    const section = element.closest('.session');
    section.classList.toggle('has-countdown',!!record);
    if (!record) return;
    section.hidden = false;
    const {remaining,percent,time} = sessionEstimateDisplay(record);
    const text = remaining > 0 ? this.t('Approx. {time} remaining', {time}) : this.t('Cleaning is taking longer than estimated');
    const label = element.querySelector('.cleaning-estimate-text');
    label.textContent = text; label.title = text;
    const bar = element.querySelector('.cleaning-estimate-track');
    bar.setAttribute('aria-valuenow',String(Math.round(percent)));
    bar.setAttribute('aria-valuetext',text);
    bar.firstElementChild.style.width = `${percent}%`;
    element.classList.toggle('estimate-held', record.phase !== 'running');
  },
};

// Main planner only: natural settings and tile sizes are shared by both wide
// modes. Explicitly sized cards give their common workspace the scrolling.
const roomLayoutStyles = `
.room-height-reference,.room-tile-reference{display:none}
@container(min-width:480px){
  :host([data-theme=modern]) .planner-rooms{--planner-wide:1}
  :host([data-theme=modern]) .modern-rooms.wide-room-layout{position:relative;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);grid-template-rows:auto;column-gap:18px;row-gap:0;align-items:stretch;--room-gap:10px;--visible-rooms:clamp(3,var(--room-count),5);min-height:calc(var(--visible-rooms)*var(--room-min-height,0px) + (var(--visible-rooms) - 1)*var(--room-gap))}
  :host([data-theme=modern]) .wide-room-layout .room-height-reference{display:grid;grid-column:2;grid-row:1;min-width:0;visibility:hidden;pointer-events:none}
  :host([data-theme=modern]) .wide-room-layout .room-height-reference>.fields{grid-area:1/1;align-self:start;height:auto}
  :host([data-theme=modern]) .wide-room-layout .room-tile-reference{display:grid;position:absolute;grid-column:1/2;grid-row:1/2;inset:0;height:max-content;visibility:hidden;pointer-events:none}
  .room-tile-measure{grid-area:1/1;min-width:0;min-height:0;align-self:start}
  :host([data-theme=modern]) .wide-room-layout .room-list{grid-column:1;grid-row:1;min-width:0;min-height:0;contain:size;display:grid;grid-auto-rows:calc((100% - (var(--visible-rooms) - 1)*var(--room-gap))/var(--visible-rooms));gap:var(--room-gap);align-content:start;overflow:hidden;margin:-2px;padding:2px;overscroll-behavior:contain}
  :host([data-theme=modern]) .wide-room-layout:not(:has(.room.open)) .room-list{grid-column:1/-1}
  :host([data-theme=modern]) .wide-room-layout .room-list[data-scrollable]{overflow-y:auto;scrollbar-gutter:stable}
  :host([data-theme=modern]) .wide-room-layout .room-list .room-head{grid-row:auto;min-width:0;min-height:0;margin:0;align-self:stretch}
  .wide-room-layout .room-panels{display:contents}
  :host([data-theme=modern]) .wide-room-layout .room-panels>.fields{grid-column:2;grid-row:1;min-width:0;min-height:0}
  :host([data-theme=modern]) .wide-room-layout .fields[data-pointer-hidden]::before{display:none}
  :host([data-theme=modern]) .modern-rooms.manual-room-layout{min-height:0;flex:none;align-items:start;align-content:start}
  /* The references still measure naturally, without extending scrollable content. */
  :host([data-theme=modern]) .manual-room-layout .room-height-reference{position:absolute;grid-column:2/3;inset:0;height:0;overflow:hidden;grid-template-rows:max-content}
  :host([data-theme=modern]) .manual-room-layout .room-list{contain:none;grid-auto-rows:var(--manual-room-row-height,var(--room-min-height,0px));overflow:visible;scrollbar-gutter:auto}
  :host([data-theme=modern]) .manual-room-layout .room-panels>.fields{align-self:start;height:auto;justify-content:flex-start}
}
`;

function referenceCopy(element) {
  const copy = element.cloneNode(true);
  for (const node of [copy, ...copy.querySelectorAll('*')]) {
    const pressed = node.hasAttribute('aria-pressed');
    for (const {name} of [...node.attributes]) {
      if (name === 'id' || name === 'name' || name === 'for' || name.startsWith('data-') || name.startsWith('aria-')) node.removeAttribute(name);
    }
    // Reserve the bold option labels regardless of which value is selected.
    if (pressed) node.setAttribute('aria-pressed','true');
    node.style.removeProperty('--field-shift');
    node.style.removeProperty('--pointer-y');
  }
  copy.removeAttribute('hidden');
  return copy;
}

const roomLayoutCardMethods = {
  captureRoomPlannerFocus(rooms = this.shadowRoot.querySelector('.planner-rooms')) {
    const active = this.shadowRoot.activeElement;
    return active && rooms?.contains(active) ? active : null;
  },
  restoreRoomPlannerFocus(control) {
    if (control?.isConnected && !control.disabled && control.getClientRects().length
        && !control.closest('[hidden],[inert]') && getComputedStyle(control).visibility === 'visible'
        && this.shadowRoot.activeElement !== control) control.focus({preventScroll:true});
  },
  roomPlannerScrollContext() {
    return JSON.stringify([this.config.entity,this.adapter.id,this.adapter.roomContext(this._hass,this.config.entity,this.registry)]);
  },
  captureRoomPlannerScroll() {
    const rooms = this.shadowRoot.querySelector('.planner-rooms'), layout = rooms?._roomLayout;
    if (layout) return {context:layout.context, top:(layout.scroller ?? layout.list).scrollTop, openPanel:layout.openPanel};
    const scroller = this._paintedView==='planner' && this.matchesManualHeightLayout?.() ? this.manualHeightScroller?.() : null;
    return scroller ? {context:this.roomPlannerScrollContext(),top:scroller.scrollTop,openPanel:rooms?.querySelector('.fields:not([hidden])')?.id ?? null} : null;
  },
  restoreRoomPlannerScroll(state = this._roomPlannerScroll) {
    const layout = this.shadowRoot.querySelector('.planner-rooms')?._roomLayout;
    // A delayed paint restore must not undo revealing newly opened settings.
    if (layout && state?.context === layout.context && !(layout.revealedPanel && layout.revealedPanel === layout.openPanel && state.openPanel !== layout.openPanel)) {
      (layout.scroller ?? layout.list).scrollTop = state.top;
    } else if (!layout && state && this.matchesManualHeightLayout?.() && state.context===this.roomPlannerScrollContext()) {
      const scroller = this.manualHeightScroller?.();
      if (scroller) scroller.scrollTop=state.top;
    }
  },
  syncRoomPlannerScroller(rooms = this.shadowRoot.querySelector('.planner-rooms')) {
    const layout = rooms?._roomLayout;
    if (!layout) {
      const previous = this._roomPlannerScrollBinding;
      previous?.scroller.removeEventListener('scroll',previous.listener);
      this._roomPlannerScrollBinding = null;
      return;
    }
    const manual = rooms.classList.contains('manual-room-layout');
    const fallback = rooms.closest('ha-card')?.classList.contains('manual-height-overflow');
    const scroller = manual ? rooms.closest(fallback ? '.planner-content' : '.manual-main') ?? layout.list : layout.list;
    layout.scroller = scroller;
    if (this._roomPlannerScrollBinding?.layout === layout && this._roomPlannerScrollBinding.scroller === scroller) return;
    const previous = this._roomPlannerScrollBinding;
    previous?.scroller.removeEventListener('scroll',previous.listener);
    const listener = () => {
      if (!rooms.isConnected || rooms._roomLayout !== layout) return;
      this._roomPlannerScroll = this.captureRoomPlannerScroll(); this.positionModernPointer();
    };
    scroller.addEventListener('scroll',listener,{passive:true});
    this._roomPlannerScrollBinding = {layout,scroller,listener};
  },
  updateRoomPlannerLayout(rooms = this.shadowRoot.querySelector('.planner-rooms'), reference = false) {
    const observerKey = reference ? '_referenceRoomObserver' : '_roomLayoutObserver';
    if (!rooms) {
      this[observerKey]?.disconnect();
      if (!reference) this.syncRoomPlannerScroller();
      return;
    }
    const manual = !reference && !!this.matchesManualHeightLayout?.();
    const wide = (!this.hasAttribute('fixed-height') || manual) && getComputedStyle(rooms).getPropertyValue('--planner-wide').trim() === '1';
    let layout = rooms._roomLayout;
    const created = !layout;
    const returningToAutomatic = !reference && !!layout && rooms.classList.contains('manual-room-layout') && !manual;
    let focused = null;
    if (!wide || (!manual && layout && !layout.panels.querySelector('select,input,button'))) {
      if (!layout) { if (!reference) this.syncRoomPlannerScroller(); return; }
      if (!reference) focused = this.captureRoomPlannerFocus(rooms);
      if (!reference) this._roomPlannerScroll = this.captureRoomPlannerScroll();
      for (const room of [...layout.list.children]) {
        const panel = layout.panels.querySelector(`[id="${room.querySelector('[aria-controls]')?.getAttribute('aria-controls')}"]`);
        if (panel) { panel.removeAttribute('data-pointer-hidden'); room.append(panel); }
        rooms.append(room);
      }
      layout.list.remove(); layout.panels.remove(); layout.reference.remove(); layout.probe.remove();
      rooms.classList.remove('wide-room-layout','manual-room-layout');
      for (const key of ['--room-min-height','--manual-room-row-height']) rooms.style.removeProperty(key);
      delete rooms._roomLayout; this[observerKey]?.disconnect();
      if (!reference) { this.syncRoomPlannerScroller(); this.restoreRoomPlannerFocus(focused); }
      return;
    }
    if (!layout) {
      const entries = [...rooms.querySelectorAll(':scope>.room')];
      const panels = entries.map(room => room.querySelector(':scope>.fields')).filter(Boolean);
      if (!entries.length || (!manual && !panels.some(panel => panel.querySelector('select,input,button')))) return;
      if (!reference) focused = this.captureRoomPlannerFocus(rooms);
      this[observerKey]?.disconnect();
      const element = className => { const node = document.createElement('div'); node.className = className; return node; };
      const list = element('room-list'), panelArea = element('room-panels');
      const referenceArea = element('room-height-reference'), probe = element('room-tile-reference');
      for (const node of [referenceArea,probe]) { node.inert = true; node.setAttribute('aria-hidden','true'); }
      const seen = new Set();
      for (const panel of panels) {
        const copy = referenceCopy(panel), signature = copy.outerHTML;
        if (!seen.has(signature)) { seen.add(signature); referenceArea.append(copy); }
        panelArea.append(panel);
      }
      const measures = entries.map(room => {
        const head = room.querySelector('.room-head'), copy = referenceCopy(head);
        const panel = panels.find(panel => panel.id === room.querySelector('[aria-controls]')?.getAttribute('aria-controls'));
        // Plain rooms have no settings reference to reserve their natural size.
        // Read their minimum before wide layout replaces the head's CSS minimum.
        const naturalMinimum = !panel?.querySelector('select,input,button') ? getComputedStyle(head).minHeight : null;
        for (const marker of copy.querySelectorAll('.selection-circle')) marker.classList.replace('selection-circle','room-marker-measure');
        // Reserve both chevrons and every translated mode summary before opening.
        // Their different widths must not change wrapping or tile heights later.
        const chevron = copy.querySelector('.room-settings-toggle>span:last-child');
        if (chevron) {
          chevron.style.display = 'grid'; chevron.replaceChildren();
          for (const text of ['\u2303','\u203a']) {
            const span = document.createElement('span'); span.textContent = text; span.style.gridArea = '1/1'; chevron.append(span);
          }
        }
        const summary = copy.querySelector('.summary');
        const options = panel?.querySelector('select[data-setting="cleaning_mode"]')?.options ?? [];
        if (summary && options.length) {
          const texts = new Set([summary.textContent,...[...options].map(option => option.textContent)]);
          summary.style.display = 'grid'; summary.replaceChildren();
          for (const text of texts) {
            const span = document.createElement('span'); span.textContent = text; span.style.gridArea = '1/1'; summary.append(span);
          }
        }
        copy.className = `room-tile-measure${room.classList.contains('room-plain') ? ' room-plain' : ''}`; probe.append(copy);
        return {head,copy,naturalMinimum};
      });
      list.append(...entries);
      rooms.append(list,panelArea,referenceArea,probe); rooms.classList.add('wide-room-layout');
      const context = JSON.stringify([this.config.entity,this.adapter.id,this.adapter.roomContext(this._hass,this.config.entity,this.registry)]);
      layout = rooms._roomLayout = {list,panels:panelArea,reference:referenceArea,probe,measures,context};
      this[observerKey] ??= new ResizeObserver(() => {
        if (reference) this.refreshPlanningHeightLayout?.();
        else {
          const changed = this.updateRoomPlannerLayout(); this.positionModernPointer();
          if (changed && this.matchesManualHeightLayout?.() && !this._refreshingManualRoomLayout) {
            this._refreshingManualRoomLayout = true;
            try { this.updateManualHeightLayout?.(); } finally { this._refreshingManualRoomLayout = false; }
          }
        }
      });
      this[observerKey].observe(probe);
      for (const panel of referenceArea.children) this[observerKey].observe(panel);
    }
    rooms.classList.toggle('manual-room-layout',manual);
    layout.list.toggleAttribute('data-scrollable',!manual && layout.list.children.length > 5);
    if (!reference) this.syncRoomPlannerScroller(rooms);
    // Measure unconstrained copies at the narrower, open-panel column width.
    // Long names keep the same tile height when opening or closing settings.
    const scrollbar = Math.max(0,layout.list.offsetWidth-layout.list.clientWidth);
    const probeWidth = `calc(100% - ${scrollbar}px)`;
    if (layout.probe.style.width !== probeWidth) layout.probe.style.width = probeWidth;
    for (const {head,copy,naturalMinimum} of layout.measures) {
      if (manual && naturalMinimum) copy.style.minHeight = naturalMinimum;
      else copy.style.removeProperty('min-height');
      const css = getComputedStyle(head);
      for (const key of ['display','align-items','gap','padding','border-width','border-style']) {
        const value = css.getPropertyValue(key);
        if (copy.style.getPropertyValue(key) !== value) copy.style.setProperty(key,value);
      }
    }
    const minimumHeight = Math.ceil(layout.probe.getBoundingClientRect().height);
    const minimum = `${minimumHeight}px`;
    if (rooms.style.getPropertyValue('--room-min-height') !== minimum) rooms.style.setProperty('--room-min-height',minimum);
    let changed = false;
    if (manual) {
      const visibleRows = Math.max(3,Math.min(5,layout.list.children.length));
      const gap = parseFloat(getComputedStyle(layout.list).rowGap) || 0;
      const settingsHeight = Math.max(0,...[...layout.reference.children].map(panel=>panel.getBoundingClientRect().height));
      const rowHeight = Math.max(minimumHeight,(settingsHeight-(visibleRows-1)*gap)/visibleRows);
      changed = layout.rowHeight !== rowHeight;
      layout.rowHeight = rowHeight;
      const value = `${rowHeight}px`;
      if (rooms.style.getPropertyValue('--manual-room-row-height') !== value) rooms.style.setProperty('--manual-room-row-height',value);
    } else {
      delete layout.rowHeight; rooms.style.removeProperty('--manual-room-row-height');
    }
    if ((created || returningToAutomatic) && !reference) this.restoreRoomPlannerScroll();
    if (!reference) {
      const panel = layout.panels.querySelector('.fields:not([hidden])');
      const openPanel = panel?.id ?? null;
      const previousOpen = created && this._roomPlannerScroll?.context === layout.context ? this._roomPlannerScroll.openPanel : layout.openPanel;
      layout.openPanel = openPanel;
      if (manual && panel && openPanel !== previousOpen) {
        layout.revealedPanel = openPanel;
        const viewport = layout.scroller.getBoundingClientRect(), bounds = panel.getBoundingClientRect();
        const top = viewport.top + layout.scroller.clientTop, bottom = top + layout.scroller.clientHeight;
        const shift = bounds.top < top || bounds.height > bottom-top ? bounds.top-top : Math.max(0,bounds.bottom-bottom);
        if (shift) layout.scroller.scrollTop += shift;
      }
      this.restoreRoomPlannerFocus(focused);
    }
    return changed;
  },
};

// A presentation-only reference shared by planning views. No second card instance,
// backend subscriptions or active controls are created by the measurement tree.
const planningHeightStyles = `
ha-card.planning-height-matched{height:var(--planning-view-height)}
.planning-height-matched>.planner-content{display:flex;flex-direction:column;height:100%;min-height:0;overflow:hidden}
.planning-height-matched>.planner-content>:not(.schedules):not(dyson-planner-zone):not(.map-section){flex-shrink:0}
.planning-height-matched>.planner-content>dyson-planner-zone{flex:1;min-height:0}
.planning-height-matched .map-section{display:flex;flex-direction:column;flex:1;min-height:0}
.planning-height-matched .map-section>dyson-planner-map{flex:1;min-height:0}
.planning-height-matched>.planner-content:not(:has(.map-section))>.session-footer{margin-top:auto}
.planning-height-matched .schedules{display:flex;flex-direction:column;flex:1;min-height:0}
.planning-height-matched .schedules>:not(.schedule-list){flex-shrink:0}
.planning-height-matched .schedule-list{flex:1;min-height:0}
.planning-height-matched .schedule-list:empty{flex:none}
/* Exceptional diagnostics must remain readable even when they fill the viewport. */
.planning-height-matched.planning-height-overflow .schedules{overflow-y:auto;overscroll-behavior:contain}
.planning-height-overflow .schedule-list{flex:none;overflow:visible}
`;

const boxProperties = ['padding-top','padding-bottom','padding-left','padding-right',
  'border-top-width','border-bottom-width','border-left-width','border-right-width','border-style'];
const pixels = (css,key) => parseFloat(css.getPropertyValue(key)) || 0;

const planningHeightCardMethods = {
  planningCardWidth() {
    const card = this.shadowRoot?.querySelector('ha-card');
    if (!card) return 0;
    const css = getComputedStyle(card);
    const edges = ['padding-left','padding-right','border-left-width','border-right-width'].reduce((sum,key)=>sum+pixels(css,key),0);
    return pixels(css,'width') - (css.boxSizing === 'border-box' ? edges : 0);
  },
  matchesWidePlanningLayout() {
    return this.config?.theme==='modern' && !this.hasAttribute('fixed-height') && this.planningCardWidth()>=480;
  },
  matchesMobilePlanningLayout() {
    if (this.config?.theme!=='modern') return false;
    const width = this.planningCardWidth();
    return width>0 && width<480;
  },
  clearPlanningHeightLayout() {
    this._planningHeightObserver?.disconnect(); this._referenceRoomObserver?.disconnect();
    this._planningReference?.host.remove(); this._planningReference = null;
    const card = this.shadowRoot?.querySelector('ha-card');
    card?.classList.remove('planning-height-matched','planning-height-overflow');
    card?.style.removeProperty('--planning-view-height');
    this.shadowRoot?.querySelector('#planning-panel-zones')?.setFitHeight?.(false);
    this.shadowRoot?.querySelector('dyson-planner-map')?.setFitHeight?.(false);
  },
  refreshPlanningHeightLayout() {
    if (this._zoneFullscreen) return;
    if (this.matchesManualHeightLayout?.()) { this.updateManualHeightLayout(); return; }
    if (this._manualHeightLayout) this.clearManualHeightLayout();
    if (['zone','session'].includes(this._paintedView)) this.updatePlanningHeightLayout();
    else this.updateScheduleListLayout();
  },
  updatePlanningHeightLayout(styles = this._planningStyles) {
    if (styles) this._planningStyles = styles;
    if (this._zoneFullscreen) return true;
    if (this.matchesManualHeightLayout?.()) {
      if (this._planningReference || this.shadowRoot.querySelector('ha-card')?.classList.contains('planning-height-matched')) this.clearPlanningHeightLayout();
      return this.updateManualHeightLayout();
    }
    if (this._manualHeightLayout) this.clearManualHeightLayout();
    const zoneView = this._paintedView === 'zone', sessionView = this._paintedView === 'session';
    if ((!zoneView && !sessionView && this._paintedView !== 'schedules') || !this.matchesWidePlanningLayout()) {
      this.clearPlanningHeightLayout(); return false;
    }
    const card = this.shadowRoot.querySelector('ha-card'), content = card.querySelector('.planner-content');
    const section = content.querySelector(sessionView ? '.session-footer' : zoneView ? '#planning-panel-zones' : '.schedules');
    if (!section || !styles) return false;
    let ref = this._planningReference;
    if (!ref) {
      const host = document.createElement('div'); host.inert = true; host.setAttribute('aria-hidden','true');
      host.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden;pointer-events:none;height:max-content;font:inherit;color:inherit';
      const root = host.attachShadow({mode:'closed'});
      const sheet = document.createElement('style'); sheet.textContent = styles;
      const box = document.createElement('div');
      box.style.cssText = 'display:block;position:relative;overflow:hidden;container-type:inline-size;box-sizing:border-box';
      const measure = document.createElement('div'); measure.className = 'planner-content';
      const prefix = document.createElement('div'), body = document.createElement('div');
      prefix.style.display = body.style.display = 'contents';
      measure.append(prefix,body); box.append(measure); root.append(sheet,box); this.shadowRoot.append(host);
      ref = this._planningReference = {host,box,prefix,body,prefixHtml:null,bodyHtml:null};
      this._planningHeightObserver ??= new ResizeObserver(()=>this.refreshPlanningHeightLayout());
      this._planningHeightObserver.observe(box);
    }
    const css = getComputedStyle(card), inherited = getComputedStyle(this);
    if (ref.host.getAttribute('data-theme') !== this.config.theme) ref.host.setAttribute('data-theme',this.config.theme);
    // Inherit live theme variables; forward any overrides scoped to ha-card.
    for (const key of css) if (key.startsWith('--dp-')) {
      const value = css.getPropertyValue(key) === inherited.getPropertyValue(key) ? 'inherit' : css.getPropertyValue(key);
      if (ref.host.style.getPropertyValue(key) !== value) ref.host.style.setProperty(key,value);
    }
    const horizontal = ['padding-left','padding-right','border-left-width','border-right-width'].reduce((sum,key)=>sum+pixels(css,key),0);
    const width = `${pixels(css,'width') + (css.boxSizing === 'border-box' ? 0 : horizontal)}px`;
    if (ref.host.style.width !== width) ref.host.style.width = width;
    for (const key of boxProperties) {
      const value = css.getPropertyValue(key);
      if (ref.box.style.getPropertyValue(key) !== value) ref.box.style.setProperty(key,value);
    }
    const before = sessionView ? [content.querySelector('header')]
      : [...content.children].slice(0,[...content.children].indexOf(section)).filter(node=>!node.hidden);
    // A session has no planning navigation. Reconstruct the configured room
    // prefix even on a fresh dashboard, rather than adding guessed tab/chip sizes.
    const prefixHtml = before.map(node=>{
      // The reference is always the room planner, even when Zone has another
      // title whose wrapping differs from the configured room-planning title.
      if ((zoneView || sessionView) && node.tagName === 'HEADER') {
        const copy = node.cloneNode(true);
        const title = copy.querySelector('.header-title h2');
        title.textContent = this.config.title || this.t('Plan a clean');
        title.classList.remove('session-title');
        return copy.outerHTML;
      }
      return node.outerHTML;
    }).join('') + (sessionView ? `${this.statusHtml()}${this.planningTabsHtml()}` : '');
    if (ref.prefixHtml !== prefixHtml) {
      ref.prefix.innerHTML = prefixHtml; ref.prefixHtml = prefixHtml;
      if (sessionView) {
        // The Modern room planner has a compact status row at rest. Live
        // status text, countdown and transient notices must not redefine it.
        const status = ref.prefix.querySelector('.activity-status');
        status.hidden = false; status.classList.add('compact-status');
      }
    }
    const bodyHtml = this.roomPlannerContent(true).html;
    if (ref.bodyHtml !== bodyHtml) {
      this._referenceRoomObserver?.disconnect();
      ref.body.innerHTML = bodyHtml; ref.bodyHtml = bodyHtml;
    }
    this.updateRoomPlannerLayout(ref.body.querySelector('.planner-rooms'),true);
    const height = ref.box.getBoundingClientRect().height;
    if (!(height > 0)) return false;
    const target = `${height}px`;
    if (card.style.getPropertyValue('--planning-view-height') !== target) card.style.setProperty('--planning-view-height',target);
    card.classList.add('planning-height-matched');
    if (sessionView) {
      card.classList.remove('planning-height-overflow');
      content.querySelector('dyson-planner-map')?.setFitHeight(true);
      return true;
    }
    if (zoneView) {
      card.classList.remove('planning-height-overflow');
      section.setFitHeight(true);
      return true;
    }
    // Keep at least one natural row usable. Diagnostics and the list share one
    // section scroller when the remaining list viewport would be smaller.
    const list = section.querySelector('.schedule-list'), cssSection = getComputedStyle(section);
    const children = [...section.children].filter(node=>!node.hidden && node.getClientRects().length);
    const fixed = children.filter(node=>node!==list).reduce((sum,node)=>{
      const child = getComputedStyle(node);
      return sum+node.getBoundingClientRect().height+pixels(child,'margin-top')+pixels(child,'margin-bottom');
    },pixels(cssSection,'padding-top')+pixels(cssSection,'padding-bottom')+Math.max(0,children.length-1)*pixels(cssSection,'row-gap'));
    const row = list.querySelector('.schedule-row'), cssList = getComputedStyle(list);
    const rowCss = row && getComputedStyle(row);
    const minimum = (row ? row.getBoundingClientRect().height+pixels(rowCss,'margin-top')+pixels(rowCss,'margin-bottom') : 0)
      + ['padding-top','padding-bottom','border-top-width','border-bottom-width','margin-top','margin-bottom'].reduce((sum,key)=>sum+pixels(cssList,key),0);
    const overflow = fixed + minimum > section.clientHeight + 1;
    card.classList.toggle('planning-height-overflow',overflow);
    if (overflow) section.setAttribute('tabindex','0'); else section.removeAttribute('tabindex');
    return true;
  },
};

// Manual HA sizing is independent of the automatic room-planner reference.
// Only one base-content scroller is enabled, with a whole-content fallback.
const manualHeightStyles = `
.manual-height>.planner-content{display:flex;flex-direction:column;height:100%;min-height:0;overflow:hidden}
.manual-height>.planner-content>:not(.manual-main){flex-shrink:0}
.manual-height .manual-main{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain}
.manual-height .manual-wrapper{position:relative;scrollbar-gutter:stable}
.manual-height .schedules.manual-main{scrollbar-gutter:stable}
.manual-height .schedules .schedule-list{max-height:none;overflow:visible;flex:none}
.manual-height .map-section.manual-main{display:flex;flex-direction:column;overflow:visible}
.manual-height dyson-planner-zone.manual-main{overflow:visible}
.manual-height .map-section>dyson-planner-map{flex:1;min-height:0}
.manual-height-overflow>.planner-content{overflow-y:auto;overscroll-behavior:contain}
.manual-height-overflow .manual-main{flex:0 0 auto;min-height:var(--manual-main-min-height,0px);overflow:visible}
/* Natural-height lists have no inner scrolling; preserve their gutter so text
   wrapping stays identical when the outer content takes over scrolling. */
.manual-height-overflow .manual-wrapper,.manual-height-overflow .schedules.manual-main{overflow:hidden}
.manual-height-overflow.manual-height-outer-gutter .manual-wrapper,.manual-height-overflow.manual-height-outer-gutter .schedules.manual-main{scrollbar-gutter:auto}
`;

const manualPixels = (css,key) => parseFloat(css.getPropertyValue(key)) || 0;
const manualOuterHeight = node => {
  if (!node || node.hidden || !node.getClientRects().length) return 0;
  const css = getComputedStyle(node);
  return node.getBoundingClientRect().height + manualPixels(css,'margin-top') + manualPixels(css,'margin-bottom');
};

const manualHeightCardMethods = {
  matchesManualHeightLayout() {
    if (this.config?.theme !== 'modern' || !this.hasAttribute?.('fixed-height')) return false;
    return this.planningCardWidth()>0;
  },
  queueManualHeightLayout() {
    if (this._zoneFullscreen) return;
    if (this._manualHeightFrame || !this.isConnected) return;
    this._manualHeightFrame = requestAnimationFrame(() => {
      this._manualHeightFrame = null;
      if (this.isConnected) this.refreshPlanningHeightLayout();
    });
  },
  manualHeightScroller() {
    const layout = this._manualHeightLayout;
    return layout?.main.isConnected ? layout.card.classList.contains('manual-height-overflow') ? layout.content : layout.main : null;
  },
  clearManualHeightLayout() {
    cancelAnimationFrame(this._manualHeightFrame); this._manualHeightFrame = null;
    this._manualHeightObserver?.disconnect();
    const previous = this._manualHeightLayout;
    const mountedRooms = previous?.view === 'planner' && this._paintedView === 'planner' && previous.main.isConnected;
    const focused = mountedRooms ? this.captureRoomPlannerFocus() : null;
    if (mountedRooms) {
      const state = this.captureRoomPlannerScroll(), scroller = this.manualHeightScroller();
      // Removing an explicit HA height may already expand the old scrollport.
      // Its last saved position remains meaningful until the automatic list owns it.
      const saved = this._roomPlannerScroll;
      const clamped = saved && state && saved.context === state.context && saved.top > scroller.scrollHeight-scroller.clientHeight;
      if (state && !clamped) this._roomPlannerScroll = state;
    }
    previous?.main.removeEventListener('scroll',previous.scrolled);
    previous?.content.removeEventListener('scroll',previous.scrolled);
    this._manualHeightLayout = null;
    const card = this.shadowRoot?.querySelector('ha-card');
    card?.classList.remove('manual-height','manual-height-overflow','manual-height-outer-gutter');
    card?.style.removeProperty('--manual-main-min-height');
    const content = card?.querySelector('.planner-content');
    content?.removeAttribute('tabindex');
    for (const main of content?.querySelectorAll(':scope>.manual-main') ?? []) {
      main.classList.remove('manual-main'); main.removeAttribute('tabindex');
      if (main.classList.contains('manual-wrapper')) main.replaceWith(...main.childNodes);
      else if (main.classList.contains('manual-spacer')) main.remove();
    }
    card?.querySelector('dyson-planner-zone')?.setManualHeight?.(false);
    card?.querySelector('dyson-planner-map')?.setManualHeight?.(false);
    this.restoreRoomPlannerFocus(focused);
  },
  updateManualHeightLayout() {
    if (this._zoneFullscreen) return true;
    if (this._updatingManualHeight) return !!this._manualHeightLayout;
    if (!this.matchesManualHeightLayout() || !['planner','schedules','zone','session'].includes(this._paintedView)) {
      if (this._manualHeightLayout) this.clearManualHeightLayout();
      return false;
    }
    this._updatingManualHeight = true;
    try {
      const card = this.shadowRoot.querySelector('ha-card'), content = card.querySelector('.planner-content');
      const enteringRooms = this._paintedView === 'planner' && !content.querySelector(':scope>.manual-wrapper');
      const roomScroll = enteringRooms ? this.captureRoomPlannerScroll() ?? this._roomPlannerScroll : null;
      const focused = enteringRooms ? this.captureRoomPlannerFocus() : null;
      card.classList.add('manual-height');
      let main;
      if (this._paintedView === 'planner') {
        main = content.querySelector(':scope>.manual-wrapper');
        if (!main) {
          main = document.createElement('div'); main.className = 'manual-wrapper';
          const nodes = [...content.children].filter(node=>node.matches('.planner-rooms,.planning-settings,.empty'));
          content.insertBefore(main,nodes[0] ?? content.querySelector('footer'));
          main.append(...nodes);
        }
      } else if (this._paintedView === 'schedules') main = content.querySelector('.schedules');
      else if (this._paintedView === 'zone') main = content.querySelector('#planning-panel-zones');
      else {
        main = content.querySelector('.map-section,.manual-spacer');
        if (!main) {
          main = document.createElement('div'); main.className = 'manual-spacer'; main.setAttribute('aria-hidden','true');
          content.insertBefore(main,content.querySelector('.session-footer'));
        }
      }
      if (!main) return false;
      main.classList.add('manual-main');
      let layout = this._manualHeightLayout;
      const created = !layout || layout.main !== main;
      const changingView = !!layout && layout.view!==this._paintedView;
      if (created) {
        this._manualHeightObserver?.disconnect();
        layout?.main.removeEventListener('scroll',layout.scrolled);
        layout?.content.removeEventListener('scroll',layout.scrolled);
        layout = this._manualHeightLayout = {card,content,main,view:this._paintedView,observed:[]};
        const scrolled = event => {
          if (this._manualHeightLayout !== layout || layout.view !== 'planner' || event.currentTarget !== this.manualHeightScroller()) return;
          const binding = this._roomPlannerScrollBinding;
          // Wide rooms already bind their active physical scroller. Mobile
          // rooms use this generic handler, including the outer fallback.
          if (binding?.scroller === event.currentTarget
              && binding.layout === main.querySelector('.planner-rooms')?._roomLayout) return;
          this._roomPlannerScroll=this.captureRoomPlannerScroll(); this.positionModernPointer();
        };
        layout.scrolled = scrolled;
        if (layout.view === 'planner') {
          main.addEventListener('scroll',scrolled,{passive:true});
          content.addEventListener('scroll',scrolled,{passive:true});
        }
      }
      if (changingView) {
        // The outer fallback node survives tab changes. Do not inherit its
        // previous view's offset before applying view-specific saved scrolling.
        content.scrollTop=0; main.scrollTop=0;
      }
      const zone = content.querySelector('dyson-planner-zone'), map = content.querySelector('dyson-planner-map');
      zone?.setManualHeight?.(true); map?.setManualHeight?.(true);
      const outerGutter = Math.max(0,content.offsetWidth-content.clientWidth);
      let minimum = 0;
      let restoredMobileRooms = false;
      if (layout.view === 'planner') {
        const previousRoomLayout = main.querySelector('.planner-rooms')?._roomLayout;
        this.updateRoomPlannerLayout();
        const rooms = main.querySelector('.planner-rooms');
        restoredMobileRooms = !rooms?._roomLayout && (created || !!previousRoomLayout);
        minimum = rooms?._roomLayout?.rowHeight || manualOuterHeight(rooms?.querySelector('.room-head'));
        if (!minimum) minimum = manualOuterHeight(main.querySelector('.planning-setting,.empty'));
      } else if (layout.view === 'schedules') {
        const list = main.querySelector('.schedule-list');
        list.style.removeProperty('max-height'); list.removeAttribute('tabindex');
        const css = getComputedStyle(main);
        minimum = manualOuterHeight(list.querySelector('.schedule-row'))
          || manualOuterHeight([...main.children].find(node=>manualOuterHeight(node)>0));
        minimum += manualPixels(css,'padding-top') + manualPixels(css,'padding-bottom');
      } else if (layout.view === 'zone') minimum = zone.getManualHeightMinimum(outerGutter);
      else if (map) {
        const css = getComputedStyle(main);
        minimum = map.getManualHeightMinimum(outerGutter) + manualPixels(css,'padding-top') + manualPixels(css,'padding-bottom');
      }
      const value = `${Math.ceil(minimum)}px`;
      if (card.style.getPropertyValue('--manual-main-min-height') !== value) card.style.setProperty('--manual-main-min-height',value);
      const chrome = [...content.children].filter(node=>node!==main).reduce((sum,node)=>sum+manualOuterHeight(node),0);
      const mainCss = getComputedStyle(main);
      const margins = manualPixels(mainCss,'margin-top') + manualPixels(mainCss,'margin-bottom');
      const fallback = chrome + margins + minimum > content.clientHeight + 1;
      const oldScroller = this.manualHeightScroller(), top = oldScroller?.scrollTop ?? 0;
      const changed = card.classList.contains('manual-height-overflow') !== fallback;
      card.classList.toggle('manual-height-overflow',fallback);
      card.classList.toggle('manual-height-outer-gutter',fallback && content.offsetWidth-content.clientWidth > 1);
      this.syncRoomPlannerScroller?.();
      const scroller = this.manualHeightScroller();
      if (changed) {
        if (scroller !== main) main.scrollTop = 0;
        else content.scrollTop = 0;
        scroller.scrollTop = top;
      }
      if (roomScroll) this.restoreRoomPlannerScroll(roomScroll);
      else if (restoredMobileRooms) this.restoreRoomPlannerScroll();
      this.restoreRoomPlannerFocus(focused);
      for (const node of [content,main]) {
        if (node===scroller && node.scrollHeight>node.clientHeight+1) node.setAttribute('tabindex','0');
        else node.removeAttribute('tabindex');
      }
      const observed = [content,...content.children].filter(node=>!node.hidden);
      const unit = main.querySelector('.schedule-row,.planning-setting,.empty');
      if (unit) observed.push(unit);
      if (layout.view==='planner') {
        for (const node of main.querySelectorAll('.planner-rooms,.planning-settings,.empty')) observed.push(node);
        const head = main.querySelector('.room-head'); if (head) observed.push(head);
      }
      if (observed.length!==layout.observed.length || observed.some((node,i)=>node!==layout.observed[i])) {
        this._manualHeightObserver ??= new ResizeObserver(()=>this.queueManualHeightLayout());
        this._manualHeightObserver.disconnect();
        for (const node of observed) this._manualHeightObserver.observe(node);
        layout.observed = observed;
      }
      return true;
    } finally { this._updatingManualHeight = false; }
  },
};


// Zone and Live share one modal shell and the existing mounted content.
// The native modal layer escapes dashboard clipping without a browser fullscreen request.
const zoneFullscreenStyles = `
.zone-fullscreen-dialog{position:fixed;inset:0 auto auto 0;margin:0;width:100vw;height:100dvh;max-width:none;max-height:none;box-sizing:border-box;border:0;border-radius:0;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);background:var(--dp-bg,var(--ha-card-background,var(--card-background-color,#fff)));color:var(--primary-text-color);font:inherit;overflow:hidden;overscroll-behavior:none}
.zone-fullscreen-dialog[open]{display:flex;flex-direction:column}
.zone-fullscreen-dialog::backdrop{background:var(--dp-bg,var(--card-background-color,#fff))}
.zone-fullscreen-dialog>dyson-planner-zone{flex:1;min-width:0;min-height:0;width:100%;height:100%;overflow:hidden}
.zone-fullscreen-dialog>.fullscreen-session{display:flex;flex-direction:column;flex:1;width:100%;height:100%;min-width:0;min-height:0;overflow:hidden}
.zone-fullscreen-dialog .fullscreen-session>header{display:none!important}
.zone-fullscreen-dialog .fullscreen-session>.map-section{order:1;display:flex;flex-direction:column;flex:1;min-width:0;min-height:0;margin:0;padding:12px 24px}
.zone-fullscreen-dialog .fullscreen-session>.map-section>dyson-planner-map{flex:1;min-height:0}
.zone-fullscreen-dialog .fullscreen-session>.activity-status{order:2;flex:none;align-self:center;width:min(100% - 32px,620px);height:auto;min-height:30px;margin:0;padding:4px 0;background:transparent;border:0;border-radius:0;font-size:13px}
.zone-fullscreen-dialog .fullscreen-session>.session{order:3;flex:none;align-self:center;width:min(100% - 32px,620px);height:auto;min-height:0;margin:0;padding:4px 0}
.zone-fullscreen-dialog .fullscreen-session>.session:not(:has(.requested>li)):not(.has-countdown){display:none}
.zone-fullscreen-dialog .fullscreen-session>.session-footer{order:4;flex:none;align-self:center;width:min(100% - 32px,620px);margin:0;padding:8px 0}
.zone-fullscreen-dialog .fullscreen-session>.session-footer button{min-height:44px}
.session-fullscreen-exit{position:absolute;z-index:6;top:max(6px,env(safe-area-inset-top,0px));right:max(6px,env(safe-area-inset-right,0px));display:flex;align-items:center;justify-content:center;width:44px;height:44px;min-height:44px;padding:8px;border-radius:12px;background:var(--dp-modern-surface,var(--dp-bg));box-shadow:0 2px 8px #0003}
.session-fullscreen-exit ha-icon{width:24px;height:24px}
.session-fullscreen-notice{flex:none;margin:10px 64px 0 24px;color:var(--dp-muted);font-size:13px;line-height:1.5;overflow-wrap:anywhere}
.session-fullscreen-notice[hidden],.session-fullscreen-exit[hidden]{display:none}
.zone-fullscreen-placeholder{pointer-events:none;visibility:hidden}
.zone-fullscreen-overlays{position:absolute;inset:0;pointer-events:none}
.zone-fullscreen-overlays>*{pointer-events:auto;border-radius:0;padding-top:max(12px,env(safe-area-inset-top,0px));padding-bottom:max(12px,env(safe-area-inset-bottom,0px));padding-left:max(12px,env(safe-area-inset-left,0px));padding-right:max(12px,env(safe-area-inset-right,0px))}
`;

const dashboardLocks = new WeakMap();
const saveInline = (element, names) => names.map(name => [name,element.style.getPropertyValue(name),element.style.getPropertyPriority(name)]);
const restoreInline = (element, values) => values.forEach(([name,value,priority]) => {
  if (value) element.style.setProperty(name,value,priority); else element.style.removeProperty(name);
});

function lockDashboard(document) {
  let lock = dashboardLocks.get(document);
  if (lock) { lock.owners++; return lock; }
  const win = document.defaultView, body = document.body, root = document.documentElement;
  lock = {owners:1,x:win.scrollX,y:win.scrollY,
    body:saveInline(body,['position','top','left','width','overflow']),root:saveInline(root,['overflow'])};
  const width = getComputedStyle(body).width;
  root.style.setProperty('overflow','hidden');
  body.style.setProperty('position','fixed'); body.style.setProperty('top',`${-lock.y}px`);
  body.style.setProperty('left',`${-lock.x}px`); body.style.setProperty('width',width);
  body.style.setProperty('overflow','hidden');
  dashboardLocks.set(document,lock);
  return lock;
}

function unlockDashboard(document, lock) {
  if (dashboardLocks.get(document)!==lock || --lock.owners) return;
  restoreInline(document.body,lock.body); restoreInline(document.documentElement,lock.root);
  dashboardLocks.delete(document);
  document.defaultView.scrollTo(lock.x,lock.y);
}

function moveEditor(element, move) {
  // Schedule dialogs can contain their own zone editor. Preserve that editor too
  // when its existing dialog is presented above the fullscreen planner.
  const editors = [element,...element.querySelectorAll('dyson-planner-zone,dyson-planner-map')].filter(node=>node.movePresentation);
  const guarded = index => index === editors.length ? move() : editors[index].movePresentation(()=>guarded(index+1));
  guarded(0);
}

function scrollAncestors(element) {
  const nodes = [];
  const document = element.ownerDocument;
  for (let node=element;node;node=node.parentElement ?? node.getRootNode()?.host) {
    if (node!==document.body && node!==document.documentElement
        && (node.scrollHeight>node.clientHeight || node.scrollWidth>node.clientWidth)) nodes.push([node,node.scrollLeft,node.scrollTop]);
  }
  return nodes;
}

const zoneFullscreenCardMethods = {
  zonePlanner() { return this._zoneFullscreen?.zone ?? this.shadowRoot.querySelector('dyson-planner-zone#planning-panel-zones'); },
  openZoneFullscreen() {
    const zone = this.zonePlanner();
    if (this._zoneFullscreen || !this.isConnected || this._paintedView!=='zone' || this.config.theme!=='modern'
        || this._previewDialog || this.scheduleDialog || this.savedZonesOpen || !zone?.movePresentation) return;
    this.openPlannerFullscreen('zone',zone);
  },
  openSessionFullscreen() {
    if (this._zoneFullscreen || !this.isConnected || this._paintedView!=='session' || this.config.theme!=='modern'
        || this._previewDialog || this.scheduleDialog || !this.showSessionMap || !this.model.cameraEntity) return;
    this.openPlannerFullscreen('session',this.shadowRoot.querySelector('.planner-content'));
  },
  fullscreenPlaceholder(element) {
    const placeholder = this.ownerDocument.createElement('div'); placeholder.className = 'zone-fullscreen-placeholder';
    placeholder.setAttribute('aria-hidden','true');
    const css = getComputedStyle(element), box = element.getBoundingClientRect();
    placeholder.style.cssText = `height:${box.height}px;min-height:${box.height}px;flex:none;margin:${css.margin};`;
    element.before(placeholder);
    return placeholder;
  },
  openPlannerFullscreen(mode, element) {
    const document = this.ownerDocument, dialog = document.createElement('dialog');
    if (!dialog.showModal) return;
    dialog.className = 'zone-fullscreen-dialog';
    const overlays = document.createElement('div'); overlays.className = 'zone-fullscreen-overlays';
    const notice = document.createElement('p'); notice.className = 'session-fullscreen-notice'; notice.hidden = true;
    notice.setAttribute('role','status'); notice.setAttribute('aria-live','polite');
    const exit = document.createElement('button'); exit.className = 'session-fullscreen-exit';
    exit.innerHTML = '<ha-icon icon="mdi:fullscreen-exit" aria-hidden="true"></ha-icon>';
    exit.addEventListener('click',()=>this.closeZoneFullscreen());
    const scroller = this.matchesManualHeightLayout?.() ? this.manualHeightScroller?.() : null;
    const manualScroll = scroller ? {view:this._paintedView,context:this.fullscreenScrollContext(),top:scroller.scrollTop,left:scroller.scrollLeft} : null;
    const full = {dialog,mode,element,overlays,notice,exit,manualScroll,scroll:scrollAncestors(this),lock:lockDashboard(document),childOpen:false};
    this._zoneFullscreen = full;
    this._manualHeightObserver?.disconnect();
    if (this._manualHeightLayout) this._manualHeightLayout.observed = [];
    cancelAnimationFrame(this._manualHeightFrame); this._manualHeightFrame = null;
    full.placeholder = this.fullscreenPlaceholder(element);
    this.shadowRoot.append(dialog);
    moveEditor(element,()=>dialog.append(notice,element,overlays,exit));
    if (mode==='zone') { full.zone=element; element.setFullscreen(true); }
    else this.mountSessionFullscreen(full,element);
    full.resize = () => {
      if (this._zoneFullscreen!==full) return;
      const viewport = document.defaultView.visualViewport;
      const width = viewport?.width ?? document.defaultView.innerWidth, height = viewport?.height ?? document.defaultView.innerHeight;
      dialog.style.width = `${width}px`; dialog.style.height = `${height}px`;
      dialog.style.left = `${viewport?.offsetLeft ?? 0}px`; dialog.style.top = `${viewport?.offsetTop ?? 0}px`;
    };
    full.cancel = event => {
      event.preventDefault();
      if (this.scheduleDialog) {
        if (this.scheduleDialog.timePicker) this.scheduleTimeAction('time-cancel'); else this.closeSchedule();
      } else if (this.savedZonesOpen) {
        if (this.savedZoneMenu) { this.savedZoneMenu=null; this.render(); } else this.closeSavedZones();
      } else if (full.zone && !full.zone.dialog.hidden) full.zone.closeSettings();
      else this.closeZoneFullscreen();
    };
    full.closed = () => { if (this._zoneFullscreen===full) this.closeZoneFullscreen(); };
    dialog.addEventListener('cancel',full.cancel); dialog.addEventListener('close',full.closed);
    document.defaultView.addEventListener('resize',full.resize);
    document.defaultView.visualViewport?.addEventListener('resize',full.resize);
    document.defaultView.visualViewport?.addEventListener('scroll',full.resize);
    full.resize();
    try { dialog.showModal(); }
    catch { this.closeZoneFullscreen({focus:false}); return; }
    this.syncZoneFullscreen();
    this.updateHeaderNotice();
    (full.zone?.shadowRoot.querySelector('.zone-fullscreen-exit') ?? exit).focus({preventScroll:true});
  },
  mountSessionFullscreen(full, content) {
    full.mode = 'session'; full.element = content; full.zone = null;
    content.classList.add('fullscreen-session');
    full.map = content.querySelector('dyson-planner-map');
    full.map?.setFullscreen(true);
    full.focusSession = true;
  },
  fullscreenScrollContext() {
    return JSON.stringify([this.config.entity,this.adapter.id,this.adapter.mapId(this._hass,this.config.entity,this.registry),this.mapRotation]);
  },
  fullscreenStartMapId() {
    const value = this.adapter.mapId?.(this._hass,this.config.entity,this.registry);
    return value == null || ['', 'unknown', 'unavailable'].includes(String(value)) ? null : String(value);
  },
  fullscreenStartContextMatches(start) {
    if (!start || start.config!==this.config || start.entity!==this.config.entity || start.adapter!==this.adapter.id
        || start.detach!==(this._detachRevision ?? 0)) return false;
    const mapId = this.fullscreenStartMapId();
    return start.mapId===null || mapId===null || start.mapId===mapId;
  },
  retireFullscreenStartPlan(start) {
    if (start?.plan && this.requestedPlan===start.plan) this.requestedPlan=null;
  },
  retireFullscreenStartWarning(view) {
    const warning = this._fullscreenStartWarning;
    if (!warning || !this.isReportedCleaning(view)) return;
    if (this.message===warning.message) { this.message=''; this.error=false; }
    this._fullscreenStartWarning=null;
  },
  armFullscreenStart(allowFullscreen = true, {dispatched = true} = {}) {
    const full = allowFullscreen && this._zoneFullscreen?.mode==='zone' ? this._zoneFullscreen : null;
    if (full?.start) return;
    if (this._zoneStart) this.failFullscreenStart(this._zoneStart);
    this.retireRoomPlan();
    this.clearSessionEnd(); this.clearCleaningEstimate(); this.sessionObserved=false;
    // Normal, saved and fullscreen Zone commands share the same request owner.
    const start=this._zoneStart={full,editor:this.zonePlanner(),config:this.config,entity:this.config.entity,
      adapter:this.adapter.id,mapId:this.fullscreenStartMapId(),detach:this._detachRevision ?? 0,dispatched,accepted:false,confirmed:false};
    if (full) { full.failed=false; full.start=start; full.zone.setFullscreenPending(true); }
    return start;
  },
  acceptFullscreenStart(start) {
    const full = this._zoneFullscreen;
    if (!start || full?.start!==start || start.invalidated || !this.fullscreenStartContextMatches(start)) {
      if (full?.mode==='zone' && full.failed) full.zone.note='';
      return false;
    }
    start.accepted = true;
    full.zone.note = '';
    full.zone.setFullscreenNotice(this.t('Starting clean'));
    return true;
  },
  beginFullscreenStartConfirmation(start) {
    if (this._pendingFullscreenStart && this._pendingFullscreenStart!==start) this.failFullscreenStart(this._pendingFullscreenStart);
    this._pendingFullscreenStart=start;
    // The accepted request owns its deadline even after the dialog closes.
    // It only manages presentation and never sends or retries a robot action.
    start.timer = setTimeout(()=>{
      if (this._pendingFullscreenStart!==start) return;
      const ownsPlan = this.requestedPlan===start.plan;
      const current = this.fullscreenStartContextMatches(start);
      const inFullscreen = this._zoneFullscreen?.start===start;
      const reported = this.adapter.cleaningView(this._hass,this.config.entity,false,this.registry);
      if (ownsPlan && current && (start.activityObserved || this.isReportedCleaning(reported))) {
        // Activity is known even if the map is still missing. End only the
        // automatic handoff; keep attribution pending until its context returns.
        start.activityObserved=true;
        clearTimeout(start.timer); start.timer=null;
        this.clearPendingStart();
        if (inFullscreen) {
          const full=this._zoneFullscreen;
          full.start=null; full.failed=false;
          full.zone.setFullscreenPending(false); full.zone.setFullscreenNotice('');
        }
        this.render();
        return;
      }
      this.failFullscreenStart(start);
      if (!ownsPlan) return;
      this.clearPendingStart();
      if (!current) { this.update(); return; }
      if (inFullscreen) this.zoneView=true;
      this.error=true;
      this.message=uiMessage('The start was sent, but the robot has not reported an active session. Check its status before trying again.');
      this._fullscreenStartWarning={start,message:this.message};
      this.render();
    },30000);
  },
  clearFullscreenStartConfirmation(start) {
    clearTimeout(start?.timer);
    if (this._pendingFullscreenStart===start) this._pendingFullscreenStart=null;
  },
  reconcileFullscreenStartConfirmation(view) {
    const start = this._zoneStart;
    if (!start) return;
    if (!this.fullscreenStartContextMatches(start)) {
      const full = this._zoneFullscreen?.start===start ? this._zoneFullscreen : null;
      this.failFullscreenStart(start); this.clearPendingStart();
      if (full) full.failed=false;
      return;
    }
    const mapId = this.fullscreenStartMapId();
    const cleaning = this.isReportedCleaning(view);
    if (start.dispatched===false && cleaning) {
      const full = this._zoneFullscreen?.start===start ? this._zoneFullscreen : null;
      this.failFullscreenStart(start);
      if (full) full.failed=false;
      return;
    }
    if (this.observeLocalPlanCompletion(start,view)) {
      // A reported return followed by explicit completion ends attribution.
      // The ordinary five-second grace still covers unexplained brief idle gaps.
      this.failFullscreenStart(start); this.clearPendingStart(); this.clearSessionEnd();
      this.clearCleaningEstimate(); this.sessionObserved=false;
      return;
    }
    if (!start.accepted && start.confirmed && !view.active) {
      this.failFullscreenStart(start);
      return;
    }
    if (cleaning && (start.mapId===null || mapId===start.mapId)) {
      start.confirmed=true;
      this.clearFullscreenStartConfirmation(start);
    }
  },
  failFullscreenStart(start = this._zoneFullscreen?.start) {
    const full = this._zoneFullscreen;
    if (!start) return false;
    const ownsPending = this._pendingFullscreenStart===start && this.requestedPlan===start.plan;
    this.clearFullscreenStartConfirmation(start); start.invalidated=true;
    if (ownsPending) this.clearPendingStart();
    this.retireFullscreenStartPlan(start);
    if (this._zoneStart===start) {
      this._zoneStart=null;
      if (start.editor?.note==='Sending zone start …') start.editor.note='';
    }
    // An old asynchronous preflight may finish after another attempt began.
    // Its cleanup must not release the newer editor lock or timer.
    if (full?.start!==start) return false;
    full.start=null; full.failed=true;
    full.zone?.setFullscreenPending(false); full.zone?.setFullscreenNotice('');
    return true;
  },
  fullscreenRenderView(view) {
    const full = this._zoneFullscreen;
    if (full?.mode!=='zone') return;
    // Use the ordinary adapter view and HA cleaning/paused states, rather than
    // treating its error/returning presentation as a confirmed new clean.
    const cleaning = this.isReportedCleaning(view);
    if (full.start) {
      if (!this.fullscreenStartContextMatches(full.start) || (full.start.dispatched===false && cleaning)) {
        this.failFullscreenStart(full.start); this.clearPendingStart();
        if (full.zone.note==='Sending zone start …') full.zone.note='';
        // A definite context change or activity before dispatch belongs elsewhere.
        full.failed=false;
        return;
      }
      const reported = this.adapter.cleaningView(this._hass,this.config.entity,false,this.registry);
      if (full.start.confirmed && !reported.active) {
        // A briefly observed run already returned to ordinary planning before
        // acceptance. Its late service result must not arm a later job.
        this.failFullscreenStart(full.start);
        if (full.zone.note==='Sending zone start …') full.zone.note='';
        return 'zone';
      }
      const mapId = this.fullscreenStartMapId();
      const mapConfirmed = full.start.mapId===null || mapId===full.start.mapId;
      if (cleaning) full.start.activityObserved=true;
      if (cleaning && mapConfirmed) full.start.confirmed=true;
      if (!full.start.accepted || !full.start.confirmed || !mapConfirmed) return 'zone';
    } else if (full.failed && !cleaning) return 'zone';
  },
  prepareFullscreenPaint(view) {
    const full = this._zoneFullscreen;
    if (!full) return;
    if (full.mode==='zone' && view==='session' && full.start?.accepted && full.start.confirmed
        && this.showSessionMap && this.model.cameraEntity) {
      this.clearFullscreenStartConfirmation(full.start); full.start=null;
      full.zone.setFullscreenPending(false); full.zone.setFullscreen(false); full.zone.setFullscreenNotice('');
      moveEditor(full.zone,()=>full.placeholder.replaceWith(full.zone));
      full.zone=null; full.placeholder=null; full.element=null; full.mode='session-opening';
      this.zoneView=false; this.zoneDraft=null;
    } else if (view!==(full.mode==='zone'?'zone':'session')) this.closeZoneFullscreen({focus:false});
  },
  updateFullscreenNotice(text, error = false) {
    const full = this._zoneFullscreen;
    if (!full) return;
    if (full.mode==='zone') {
      full.zone.setFullscreenNotice(text || (full.start?.accepted ? this.t('Starting clean') : ''),error);
    } else {
      const visible = text && !(text===full.map?.headerMessage && !full.map.objectUrl);
      full.notice.hidden = !visible; full.notice.textContent = text;
      full.notice.classList.toggle('error',error);
    }
  },
  syncZoneFullscreen() {
    const full = this._zoneFullscreen;
    if (!full) return;
    if (full.mode==='session-opening') {
      const content = this.shadowRoot.querySelector('.planner-content');
      full.placeholder = this.fullscreenPlaceholder(content);
      moveEditor(content,()=>full.dialog.insertBefore(content,full.overlays));
      this.mountSessionFullscreen(full,content);
    }
    if (this._paintedView!==(full.mode==='zone'?'zone':'session') || this.config.theme!=='modern') { this.closeZoneFullscreen({focus:false}); return; }
    const {dialog,zone,overlays} = full;
    dialog.dataset.view = full.mode;
    dialog.setAttribute('aria-label',this.t(full.mode==='zone'?'Zone cleaning':'Cleaning session'));
    full.exit.hidden = full.mode!=='session';
    full.exit.title = this.t('Exit fullscreen'); full.exit.setAttribute('aria-label',this.t('Exit fullscreen'));
    const cardCss = getComputedStyle(this.shadowRoot.querySelector('ha-card')), hostCss = getComputedStyle(this);
    for (const key of cardCss) if (key.startsWith('--dp-')) {
      const value = cardCss.getPropertyValue(key) === hostCss.getPropertyValue(key) ? 'inherit' : cardCss.getPropertyValue(key);
      if (dialog.style.getPropertyValue(key)!==value) dialog.style.setProperty(key,value);
    }
    for (const overlay of this.shadowRoot.querySelectorAll('.schedule-overlay,.saved-zones-overlay')) {
      if (overlay.parentElement!==overlays) moveEditor(overlay,()=>overlays.append(overlay));
    }
    const childOpen = !!(this.scheduleDialog || this.savedZonesOpen);
    full.element.inert = childOpen || !!this._mapRequest;
    if (full.childOpen && !childOpen) {
      (zone?.shadowRoot.querySelector(full.start ? '.zone-fullscreen-exit' : '.zone-settings-open') ?? full.exit)?.focus({preventScroll:true});
    }
    full.childOpen = childOpen;
    if (full.focusSession) { full.focusSession=false; full.exit.focus({preventScroll:true}); }
  },
  closeZoneFullscreen({focus=true} = {}) {
    const full = this._zoneFullscreen;
    if (!full) return;
    // Release ownership first; native close and pending resize events are harmless.
    this._zoneFullscreen = null;
    const {dialog,zone,placeholder,overlays,element} = full, document = this.ownerDocument;
    const acceptedStart = full.start?.accepted;
    if (!acceptedStart) this.clearFullscreenStartConfirmation(full.start);
    document.defaultView.removeEventListener('resize',full.resize);
    document.defaultView.visualViewport?.removeEventListener('resize',full.resize);
    document.defaultView.visualViewport?.removeEventListener('scroll',full.resize);
    dialog.removeEventListener('cancel',full.cancel); dialog.removeEventListener('close',full.closed);
    const card = this.shadowRoot.querySelector('ha-card');
    for (const overlay of [...overlays.children]) {
      if (card) moveEditor(overlay,()=>card.append(overlay));
    }
    if (zone) {
      zone.setFullscreenPending(false); zone.setFullscreen(false); zone.setFullscreenNotice('');
      if (acceptedStart) { this.zoneView=false; this.zoneDraft=null; }
    } else {
      element?.classList.remove('fullscreen-session'); full.map?.setFullscreen(false);
    }
    if (element && placeholder) {
      element.inert = !!this._mapRequest;
      moveEditor(element,()=>placeholder.replaceWith(element));
    }
    if (dialog.open) dialog.close(); dialog.remove();
    unlockDashboard(document,full.lock);
    if (this.isConnected) {
      this.refreshPlanningHeightLayout();
      for (const [node,x,y] of full.scroll) if (node.isConnected) { node.scrollLeft=x; node.scrollTop=y; }
      if (focus) {
        this.render();
        (zone?.shadowRoot.querySelector('.zone-fullscreen-open') ?? full.map?.shadowRoot.querySelector('.session-fullscreen-open'))?.focus({preventScroll:true});
      }
      const saved = full.manualScroll;
      if (saved && saved.view===this._paintedView && saved.context===this.fullscreenScrollContext() && this.matchesManualHeightLayout?.()) {
        const scroller = this.manualHeightScroller?.();
        if (scroller) { scroller.scrollTop=saved.top; scroller.scrollLeft=saved.left; }
      }
    }
  },
};


function stationIndicator(field, refillStatus, language = 'en') {
  const t = (key, params) => translate(language, key, params);
  const { key, label, value } = field;
  const refill = key === 'cleaning_solution' && refillStatus === 'refill_required';
  const unknown = !field.available;
  let icon = '', color = '', short = '', description = value;
  switch (key) {
    case 'hot_water_mopping':
    case 'hot_water_self_cleaning':
      icon = key === 'hot_water_mopping' ? 'mdi:waves' : 'mdi:water-boiler';
      color = value === 'on' ? 'active-red' : 'active-blue';
      break;
    case 'extended_roller_preparation':
      icon = 'mdi:roller-skate';
      color = value === 'on' ? 'active-blue with-plus' : 'inactive-muted';
      break;
    case 'cleaning_solution':

      icon = refill || value === 'on' ? 'mdi:bottle-tonic-plus' : 'mdi:bottle-tonic';
      color = refill ? 'alarm-red blink' : value === 'on' ? 'active-cyan' : 'inactive-muted';
      if (refill) description = 'Refill required';
      break;
    case 'self_cleaning_frequency':
      short = { 'After each room': '1R', 'Every 15 minutes': '15m', 'Every 30 minutes': '30m', 'Only as needed': 'Auto' }[value];
      if (!short) short = '\u2013';
      icon = short === '1R' ? 'mdi:door-open' : 'mdi:clock-outline';
      break;
    case 'roller_drying_duration': {
      const hours = /^([2345])\s*(?:h|hours)$/i.exec(value);
      short = hours ? hours[1] + 'h' : '\u2013';
      break;
    }
    default: return '';
  }
  if (unknown) { color = 'inactive-muted'; description = 'Unavailable'; }
  const text = escapeHtml(t(label) + ': ' + t(description));
  return `<span class="station-indicator ${color}" role="img" aria-label="${text}" title="${text}">${icon ? `<ha-icon icon="${icon}" class="status-icon" aria-hidden="true"></ha-icon>` : ''}${short ? `<span class="status-text-5g">${short}</span>` : ''}</span>`;
}

const styles = `
${scheduleStyles}
${savedZoneStyles}
${mapSelectionStyles}
.planning-tabs{display:flex;margin:0 var(--dp-padding) 14px;border-bottom:1px solid var(--dp-line)}.planning-tabs button{flex:1;min-width:0;border:0;border-bottom:3px solid transparent;border-radius:0;background:transparent;color:var(--dp-muted);padding:9px 8px;min-height:42px;white-space:nowrap}.planning-tabs button[aria-selected=true]{color:var(--primary-text-color);border-bottom-color:var(--dp-accent)}
.planning-tab-label{position:relative;display:inline-block;white-space:nowrap}
#planning-tab-schedules .planning-tab-label:has(.schedule-count){transform:translateX(-8px)}
#planning-tab-schedules .planning-tab-label:has(.schedule-count.capped){transform:translateX(-13px)}
.schedule-count{position:absolute;inset-inline-start:calc(100% + 1px);top:-8px;display:flex;align-items:center;justify-content:center;min-width:15px;height:15px;padding:0 3px;border-radius:999px;background:var(--success-color,#2e7d32);color:#fff;font-size:10px;line-height:15px;font-weight:650;font-variant-numeric:tabular-nums;box-shadow:0 0 0 2px var(--dp-bg);pointer-events:none}
.schedule-count.is-zero{background:var(--dp-line);color:var(--dp-muted)}
.schedule-count.is-minimum{background:var(--warning-color,#995000)}

.header-buttons{grid-area:1/3/3/4;display:flex;flex-direction:column;gap:5px;align-self:center}.header-buttons .zone-open{min-height:32px;padding:3px 10px;font-size:12px;background:var(--dp-modern-surface,var(--dp-bg));color:var(--dp-muted)}
/* Only constrain the content when the dashboard assigns an explicit row count. */
:host([fixed-height]){height:100%;min-height:0}
:host([fixed-height]) ha-card{height:100%;min-height:0}
:host([fixed-height]) .planner-content{height:100%;overflow-y:auto;overscroll-behavior:contain}

ha-card{position:relative}.consumables-info{min-height:32px;width:100%;padding:3px 10px;background:transparent;color:var(--dp-muted);display:flex;justify-content:center;align-items:center;font-size:12px}.consumables-info.attention{color:var(--error-color,#b3261e);background:color-mix(in srgb,var(--error-color,#b3261e) 10%,var(--dp-bg));border-color:color-mix(in srgb,var(--error-color,#b3261e) 30%,var(--dp-line))}
.robot-group+.robot-group{border-top:1px solid var(--dp-line);padding-top:18px;margin-top:18px}.robot-group .station-row:last-child{margin-bottom:0}.robot-disabled{opacity:.5}.robot-volume{display:flex;align-items:center;gap:10px;width:55%;min-width:0}.robot-volume input{width:100%;min-width:0;accent-color:var(--dp-accent)}.robot-volume output{min-width:38px;text-align:right}.robot-row input[type=time]{color:var(--primary-text-color);background:var(--dp-bg);border:1px solid var(--dp-line);border-radius:8px;padding:8px;font:inherit;min-width:0}.setting-switch{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:none;min-width:48px;min-height:40px}
.robot-disabled:has(.setting-switch.pending){opacity:1}.setting-switch.pending ha-switch{visibility:hidden}.setting-switch-spinner{position:absolute;width:19px;height:19px;border:2px solid var(--dp-line);border-top-color:var(--dp-accent);border-radius:50%;animation:schedule-spin .7s linear infinite;pointer-events:none}
@media(prefers-reduced-motion:reduce){.setting-switch-spinner{animation:none;border-right-color:var(--dp-accent)}}
.info-toolbar{display:flex;align-items:stretch;gap:8px;margin-bottom:20px}.info-tabs{display:flex;flex:1;min-width:0;gap:0;border-bottom:1px solid var(--dp-line)}.info-tabs button{flex:1;min-width:0;min-height:42px;padding:9px 8px;border:0;border-bottom:3px solid transparent;border-radius:0;background:transparent;color:var(--dp-muted);font-size:13px;overflow-wrap:anywhere}@media(max-width:350px){.info-tabs{gap:0}.info-tabs button{font-size:12px;padding:9px 4px}}.info-tabs [aria-selected=true]{color:var(--primary-text-color);border-bottom-color:var(--dp-accent);background:transparent}.info-tabs .attention{color:var(--error-color,#b3261e)}.info-tabs .attention[aria-selected=true]{border-bottom-color:var(--error-color,#b3261e)}.station-row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:18px;font-size:13px}.station-row.station-action:not(:last-child){margin-bottom:8px}.station-row small{display:block;color:var(--dp-muted);margin-top:4px}.station-row>span{min-width:0;overflow-wrap:anywhere}.station-label{display:flex;align-items:center;gap:8px}.station-label>span:last-child{min-width:0}.station-row select{flex:0 1 190px;width:55%;min-width:140px;margin-left:auto;font-size:14px}.station-row ha-switch,.station-row ha-button{flex:0 0 auto;margin-left:auto}@media(max-width:400px){.station-row select{font-size:16px}}.consumables-overlay{position:absolute;inset:0;z-index:5;background:#0005;padding:4px;display:flex;align-items:flex-start}.consumables-panel{width:100%;max-height:min(100%,75vh);overflow-y:auto;overscroll-behavior:contain;background:var(--dp-bg);border:1px solid var(--dp-line);border-radius:14px;padding:18px;box-shadow:0 8px 30px #0003}.consumables-close{display:flex;align-items:center;justify-content:center;flex:0 0 42px;padding:8px;min-width:42px}.consumables-close ha-icon{width:20px;height:20px;--mdc-icon-size:20px;flex-shrink:0}.consumable-row{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);align-items:center;gap:20px;margin:0 0 24px;min-height:42px}.consumable-row:last-child{margin-bottom:0}.consumable-label{display:flex;flex-direction:column;align-items:flex-start;gap:5px;min-width:0;font-size:13px;line-height:1.4;overflow-wrap:anywhere}.consumable-value{color:var(--dp-muted);font-size:12px}.consumable-track{height:12px;border-radius:999px;background:color-mix(in srgb,var(--dp-accent) 14%,var(--dp-bg));overflow:hidden}.consumable-fill{display:block;height:100%;border-radius:inherit;background:var(--dp-accent)}.consumable-fill.medium{background:var(--warning-color,#ad6800)}.consumable-fill.low{background:var(--error-color,#b3261e)}.consumable-solution{padding-top:18px;border-top:1px solid var(--dp-line)}.consumable-chip{justify-self:end;display:inline-flex;align-items:center;gap:6px;max-width:100%;padding:7px 10px;border-radius:12px;font-size:12px;line-height:1.4;color:var(--dp-muted);background:var(--dp-line)}.consumable-chip.ready{color:var(--dp-accent);background:var(--dp-soft)}.consumable-chip.refill{color:var(--error-color,#b3261e);background:color-mix(in srgb,var(--error-color,#b3261e) 12%,var(--dp-bg))}.consumable-chip ha-icon{width:16px;height:16px;--mdc-icon-size:16px;flex-shrink:0}@media(max-width:400px){.consumable-row{gap:12px;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.consumable-chip{padding:6px 8px}}

:host{--dp-padding:24px}.header-title{flex:1;min-width:0}.header-title h2{overflow-wrap:anywhere}.robot{flex-shrink:0}.battery{display:flex;align-items:center;gap:4px;flex:none}.battery-value{font-size:12px;font-variant-numeric:tabular-nums}.battery svg{width:32px;height:20px;color:var(--dp-muted)}.battery[data-level=high] svg{color:var(--success-color,#2e7d32)}.battery[data-level=medium] svg{color:var(--warning-color,#ad6800)}.battery[data-level=low] svg{color:var(--error-color,#b3261e)}
:host{display:block;color:var(--primary-text-color,#20272d);font-family:var(--paper-font-body1_-_font-family,Arial,sans-serif);--dp-bg:var(--ha-card-background,var(--card-background-color,#fff));--dp-line:var(--divider-color,#dde3e8);--dp-muted:var(--secondary-text-color,#52616e);--dp-accent:var(--primary-color,#007da5);--dp-soft:color-mix(in srgb,var(--dp-accent) 10%,var(--dp-bg))}
*{box-sizing:border-box}ha-card{display:block;background:var(--dp-bg);border:1px solid var(--dp-line);border-radius:var(--ha-card-border-radius,22px);overflow:hidden;box-shadow:var(--ha-card-box-shadow,0 3px 18px #0000000a)}
.station-status-bar,.station-indicators{display:flex;align-items:center;justify-content:flex-end;gap:8px}
.station-status-bar{padding:6px 24px 0}.station-indicators:empty{display:none}
header,.station-rows{--hud-red:var(--error-color,#db4437);--hud-blue:var(--blue-color,#438bc7);--hud-cyan:var(--dp-accent)}
.station-indicator{display:inline-flex;align-items:center;gap:2px;position:relative;flex:none;color:var(--dp-muted);white-space:nowrap}
.station-indicator .status-icon{display:inline-flex;align-items:center;justify-content:center;line-height:0;width:16px;height:16px;--mdc-icon-size:16px}
.active-red,.alarm-red{color:var(--hud-red)}.active-blue{color:var(--hud-blue)}.active-cyan{color:var(--hud-cyan)}.inactive-muted{color:var(--dp-muted)}
.with-plus::after{content:"+";position:absolute;right:-3px;top:-5px;font:bold 11px/1 monospace;color:currentColor}
.status-text-5g{display:inline-flex;align-items:center;justify-content:center;height:16px;box-sizing:border-box;font:bold 11px/1 ui-monospace,monospace;padding:0 3px;border-radius:3px;background:var(--dp-soft)}
.robot-bumper[data-state=paused]{stroke:#ef8c00}:host([data-theme=modern]) .robot-bumper[data-state=paused]{stroke:var(--warning-color,#c47700)}
.robot-bumper[data-state=fault]{stroke:#e11d2a}.robot-bumper.pulsing{animation:bumper-pulse 2.4s ease-in-out infinite}
@keyframes bumper-pulse{0%,100%{opacity:1}50%{opacity:.45}}
@media(prefers-reduced-motion:reduce){.robot-bumper.pulsing{animation:none}}
@keyframes status-blink{50%{opacity:.4}}.blink{animation:status-blink 1.6s ease-in-out infinite}@media(prefers-reduced-motion:reduce){.blink{animation:none}}
.header-main{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr) auto;grid-template-rows:auto auto;align-items:center;column-gap:13px;padding:4px var(--dp-padding) 10px}
.header-main .robot{grid-row:1/3}.header-title{display:contents}.header-title h2{grid-area:1/2;margin:0}.header-title p{grid-area:2/2}.header-main .header-buttons .consumables-info{align-self:stretch;width:100%}
.robot{background:var(--dp-soft);color:var(--dp-accent);padding:13px;border-radius:15px;display:flex}.robot.robot-integration{width:50px;height:50px;padding:0;background:transparent;border-radius:0;align-items:center;justify-content:center}.robot-illustration{display:block;width:48px;height:48px;flex:none;pointer-events:none;overflow:visible}ha-icon{width:24px;height:24px}h2{font-size:22px;font-weight:500;margin:0 0 5px}p{margin:0;font-size:13px;line-height:1.5;color:var(--dp-muted)}.hint{padding:0 24px 16px}.rooms{padding:0 16px;display:grid;gap:10px}.room{border:1px solid var(--dp-line);border-radius:13px;overflow:hidden}.selected{background:var(--dp-soft)}.room-head{display:flex;align-items:center;gap:8px;padding:10px 12px;min-height:74px}.pick{display:flex;align-items:center;gap:11px;flex:1;min-width:0;min-height:44px}.name{display:block;font-size:15px;font-weight:500;margin-bottom:5px;overflow-wrap:anywhere}.summary{display:block;font-size:12px;color:var(--dp-muted);line-height:1.5}.fields{border-top:1px solid var(--dp-line);padding:14px;background:var(--dp-bg);display:grid;grid-template-columns:1fr 1fr;gap:14px}.field{display:flex;flex-direction:column;gap:7px;font-size:12px;color:var(--dp-muted)}.mode{grid-column:1/-1}.fine{grid-column:1/-1;border-top:1px solid var(--dp-line);padding-top:12px;margin-top:2px}.badge{color:var(--warning-color,#995000);font-size:11px;line-height:1.5}button,select,input{font:inherit}button,select{color:inherit;border:1px solid var(--dp-line);background:var(--dp-bg);border-radius:9px;min-height:42px;padding:9px 12px;font-size:13px}button{cursor:pointer}button:disabled{cursor:default;opacity:.5}select{width:100%;min-width:0;background:var(--secondary-background-color,#f5f7f9);font-size:14px}select:disabled{color:var(--dp-muted);opacity:.65}.mode select{background:var(--dp-soft)}input[type=checkbox]{width:19px;height:19px;accent-color:var(--dp-accent);flex-shrink:0}.expand{border:0;background:transparent;white-space:nowrap}.order{display:flex;gap:5px;margin-top:10px}.order button{min-width:42px}footer{padding:20px 24px 24px}.draft-status{position:relative;padding-left:28px}.discard-draft{position:absolute;right:calc(100% - 24px);top:50%;transform:translateY(-50%);display:flex;align-items:center;justify-content:center;width:24px;height:24px;min-height:0;padding:0;border:0;background:transparent;color:var(--dp-muted)}.discard-draft ha-icon{width:20px;height:20px;--mdc-icon-size:20px;pointer-events:none}.summary-line{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:15px;font-size:13px}.summary-line{container-type:inline-size;flex-wrap:nowrap;align-items:center}.planning-count{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.planning-count.with-estimate{display:flex;align-items:center;flex-shrink:0}.planning-estimate{color:var(--dp-muted);white-space:pre}.count-compact{display:none}.summary-line>.status{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.summary-line>.draft-status{overflow:visible}.summary-line:has(.with-estimate)>.status{overflow:hidden}.summary-line:has(.with-estimate)>.draft-status .discard-draft{left:0;right:auto}@container(max-width:600px){.with-estimate .count-full{display:none}.with-estimate .count-compact{display:inline}}
.actions{display:flex;gap:10px}.actions button{flex:1;min-height:46px}.start{background:var(--dp-accent);border-color:transparent;color:var(--text-primary-color,#fff)}.notice{margin-top:12px}.error{color:var(--error-color,#b3261e)}.reset{margin-top:12px;background:transparent}.empty{padding:16px 24px}.status{color:var(--dp-muted)}button:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid var(--dp-accent);outline-offset:3px}[hidden]{display:none!important}
.session{padding:4px 24px 0}.session h3{margin:0 0 8px;font-size:20px;font-weight:500}.session .detail{margin-bottom:18px}.requested-label{font-size:12px;color:var(--dp-muted);margin-bottom:8px}.requested{display:flex;flex-wrap:wrap;gap:7px;list-style:none;padding:0;margin:0 0 10px}.requested li{background:var(--dp-soft);border:1px solid var(--dp-line);border-radius:18px;padding:7px 11px;font-size:13px;overflow-wrap:anywhere}.requested-note{margin-bottom:18px}.map-section{margin-top:20px}.map-title{font-size:13px;font-weight:500;margin:0 0 10px}.session-actions button{display:flex;align-items:center;justify-content:center;gap:8px}.session-actions ha-icon{width:20px;height:20px}.session-footer{padding-top:20px}
.activity-status{display:flex;align-items:center;gap:10px;margin:0 var(--dp-padding) 16px;padding:12px;border-radius:10px;background:var(--dp-soft);font-size:14px}.activity-status ha-icon{flex-shrink:0}.activity-copy{flex:1;min-width:0}.activity-remaining,.activity-start-block,.activity-fault{display:block;margin-top:4px;font-size:12px;line-height:1.5;color:var(--dp-muted);font-variant-numeric:tabular-nums}.drying-progress{display:block;width:100%;height:7px;margin-top:8px;border-radius:999px;background:var(--dp-line);overflow:hidden}.drying-progress-fill{display:block;height:100%;width:0;border-radius:inherit;background:var(--dp-accent)}.drying-control{flex-shrink:0}.cancel-drying{display:flex;align-items:center;justify-content:center;padding:8px;min-width:42px}.map-title{padding:0 var(--dp-padding)}
.map-title{margin-bottom:4px}.map-caption{padding:0 var(--dp-padding);margin:0 0 10px;font-size:12px}.action-message:empty{display:none}.session-actions .pause{background:#ef8c00;color:#171717;border-color:transparent}.session-actions .resume{background:#2e7d32;color:#fff;border-color:transparent}.session-actions .home{background:#c62828;color:#fff;border-color:transparent}
@media(max-width:400px){:host{--dp-padding:15px}.hint{padding:0 15px 14px}.rooms{padding:0 10px}footer{padding:18px 15px}.session{padding:4px 15px 0}.expand span{display:none}.actions{flex-direction:column}.session-actions{flex-direction:row}select{font-size:16px}.fields{gap:12px}}


:host([data-theme=modern]) .header-main{position:relative}
:host([data-theme=modern]) .robot{position:relative}
.robot-warning{position:absolute;inset:0;width:100%;height:100%;padding:0;min-height:0;border:0;border-radius:inherit;background:transparent}
.robot-warning ha-icon{position:absolute;right:-3px;bottom:-3px;width:17px;height:17px;--mdc-icon-size:17px;color:var(--warning-color,#e6ac00);background:var(--dp-bg);border-radius:4px}
.header-notice{position:absolute;inset:2px var(--dp-padding) 6px;z-index:2;display:flex;align-items:center;gap:10px;padding:5px 10px;border-radius:10px;background:var(--dp-soft);border:1px solid var(--dp-line);color:var(--dp-text)}.header-notice-copy{flex:1;min-width:0;max-height:100%;overflow:auto;font-size:14px;overflow-wrap:anywhere}.header-notice.error{color:var(--error-color,#db4437)}
.header-fault{position:absolute;inset:2px var(--dp-padding) 6px;z-index:2;display:flex;align-items:center;gap:10px;padding:5px 10px;border-radius:10px;background:var(--dp-soft);border:1px solid var(--dp-line)}
.header-fault-copy{flex:1;min-width:0;max-height:100%;overflow-y:auto;overscroll-behavior:contain;font-size:14px;overflow-wrap:anywhere}
.header-fault-detail{margin-top:2px;font-size:12px;line-height:1.35}
.header-fault-close{display:flex;align-items:center;justify-content:center;flex:none;min-width:36px;min-height:36px;padding:6px;background:transparent}

/* Normal Modern statuses share one fixed slot; faults retain their existing presentation. */
:host([data-theme=modern]) header{margin-bottom:0}
:host([data-theme=modern]) .activity-status:not(.compact-status){margin-top:12px}
:host([data-theme=modern]) .compact-status{height:44px;margin:0 var(--dp-padding);padding:0;border-radius:0;background:transparent;gap:8px;position:relative;font-size:13px}
:host([data-theme=modern]) .compact-status .activity-icon{display:flex;align-items:center;justify-content:center;width:18px;height:18px;--mdc-icon-size:18px}
:host([data-theme=modern]) .compact-status .activity-copy{flex:0 1 auto;align-self:stretch;position:relative;display:flex;flex-direction:column;justify-content:center;white-space:nowrap;overflow:hidden;line-height:20px}
:host([data-theme=modern]) .compact-status .activity-heading{display:flex;align-items:baseline;min-width:0}
:host([data-theme=modern]) .compact-status .activity-text{min-width:0;overflow:hidden;text-overflow:ellipsis}
:host([data-theme=modern]) .compact-status .activity-remaining{display:inline;flex:none;white-space:pre;margin:0;font-size:12px}
:host([data-theme=modern]) .compact-status .activity-start-block{display:none}
:host([data-theme=modern]) .compact-status.has-drying .activity-start-block:not([hidden]){display:block}
:host([data-theme=modern]) .compact-status .drying-progress{position:absolute;left:0;right:0;bottom:2px;width:auto;height:3px;margin:0}
:host([data-theme=modern]) .compact-status .cancel-drying{min-width:36px;min-height:36px;width:36px;height:36px;padding:7px;background:transparent;border-color:transparent}
:host([data-theme=modern]) .compact-status .cancel-drying ha-icon{width:18px;height:18px;--mdc-icon-size:18px}
:host([data-theme=modern]) .session{height:43px;min-height:43px;margin:0 var(--dp-padding) 14px;padding:0;display:flex;align-items:center}
:host([data-theme=modern]) .requested{width:100%;margin:0;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;scrollbar-width:thin;align-items:center}
:host([data-theme=modern]) .requested li{flex:none;white-space:nowrap;padding:5px 10px}
:host([data-theme=modern]) .map-section{margin:0;padding:20px}
:host([data-theme=modern]) .session-footer{margin:14px var(--dp-padding) 0;padding:12px 0 14px;border-top:1px solid var(--dp-line)}
:host([data-theme=modern]) .session-actions button{min-height:38px;padding:6px 12px;border-radius:13px;border:1px solid color-mix(in srgb,var(--session-color) 45%,var(--dp-line));background:color-mix(in srgb,var(--session-color) 12%,var(--dp-modern-surface));color:var(--session-color)}
.cleaning-estimate{width:100%;min-width:0;height:29px;flex:none}.cleaning-estimate-text{display:block;color:var(--dp-muted);font-size:12px;line-height:18px;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cleaning-estimate-track{height:3px;margin-top:5px;border-radius:999px;background:var(--dp-line);overflow:hidden}.cleaning-estimate-track>span{display:block;height:100%;background:var(--dp-accent);border-radius:inherit}.estimate-held .cleaning-estimate-track>span{opacity:.6}:host([data-theme=modern]) .session.has-countdown{height:auto;min-height:43px;flex-direction:column;align-items:stretch;gap:6px;margin-bottom:0}:host([data-theme=modern]) .session.has-countdown+.map-section{padding-top:8px}
.session-actions.with-skip{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
.session-secondary-actions{display:flex;gap:8px;min-width:0;container-type:inline-size}
.session-secondary-actions .session-toggle{min-width:0}
.session-actions .skip{flex:0 0 38px;min-width:38px;padding:6px;background:#1976d2;color:#fff;border-color:transparent}
:host([data-theme=modern]) .session-actions .skip{--session-color:var(--info-color,#1976d2);padding:6px}
@container(max-width:190px){
  .session-actions.with-skip .session-secondary-actions .session-toggle{padding-inline:4px}
  .session-secondary-actions .session-toggle ha-icon{display:none}
}
:host([data-theme=modern]) .session-actions .pause{--session-color:var(--warning-color,#c47700)}
:host([data-theme=modern]) .session-actions .resume{--session-color:var(--success-color,#2e7d32)}
:host([data-theme=modern]) .session-actions .home{--session-color:var(--error-color,#c62828)}

/* Cool neutral surfaces keep cyan reserved for active controls. */
:host([data-theme=modern]){--dp-modern-surface:color-mix(in srgb,#506773 14%,var(--dp-bg));--dp-modern-control:color-mix(in srgb,#8099a5 18%,var(--dp-modern-surface));--dp-modern-control-border:color-mix(in srgb,var(--primary-text-color,#20272d) 24%,var(--dp-modern-control))}
:host([data-theme=modern]) .mode select,:host([data-theme=modern]) .segments{background:var(--dp-modern-control);border-color:var(--dp-modern-control-border)}
:host([data-theme=modern]) ha-card{container-type:inline-size}
:host([data-theme=modern]) .rooms{padding:0 var(--dp-padding);gap:10px}
:host([data-theme=modern]) .room{border-radius:16px;border-color:var(--dp-line);background:var(--dp-modern-surface)}
:host([data-theme=modern]) .room.selected{background:color-mix(in srgb,var(--room-color) 10%,var(--dp-bg));border-color:color-mix(in srgb,var(--room-color) 55%,var(--dp-line))}
:host([data-theme=modern]) .room.open{border-color:#18c5d9;box-shadow:0 0 0 1px #18c5d9,0 0 12px #18c5d91a}
:host([data-theme=modern]) .room-head{padding:10px 12px;min-height:72px}
:host([data-theme=modern]) .pick{position:relative;flex:0 0 15%;min-width:44px;min-height:44px;justify-content:center;align-self:stretch;cursor:pointer}
:host([data-theme=modern]) .room-settings-toggle{flex:1;min-width:0;align-self:stretch;display:flex;align-items:center;justify-content:space-between;gap:8px;text-align:left;white-space:normal;padding:0 4px}
:host([data-theme=modern]) .room-settings-toggle span{display:block}
:host([data-theme=modern]) .room-plain .pick{flex:1;justify-content:flex-start;gap:12px}.room-settings-copy{min-width:0}
.planning-settings:empty{display:none}.planning-settings{margin:16px var(--dp-padding,24px) 0}.planning-setting{border:1px solid var(--dp-line);border-radius:13px;padding:14px 16px;background:var(--dp-bg)}.planning-setting-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px;font-size:13px}.planning-setting-head>span{min-width:0;line-height:1.4}.planning-setting-head output{flex-shrink:0;border-radius:8px;padding:4px 8px;background:var(--dp-soft);color:var(--primary-text-color);font-size:12px;overflow-wrap:anywhere;max-width:40%}.planning-setting-hint{font-size:11px;line-height:1.4;margin-top:8px}.planning-setting .slider-options{display:flex;justify-content:space-between;gap:6px;margin:2px 0 0;min-height:28px}.planning-settings .planning-setting .slider-options button{position:static;left:auto;transform:none;width:auto;flex:1;font-size:12px;text-align:center;padding:2px;overflow-wrap:anywhere}.planning-setting .slider-options button:first-child{text-align:left}.planning-setting .slider-options button:last-child{text-align:right}

.mode-spacer{display:none}
:host([data-theme=modern]) .pick input{position:absolute;width:1px;height:1px;opacity:0}
.selection-circle,.room-marker-measure{display:flex;align-items:center;justify-content:center;width:32px;height:32px;flex:none;border:2px solid var(--dp-muted);border-radius:50%;font-weight:650;color:var(--primary-text-color)}
.selection-circle{background:var(--dp-bg)}
.selected .selection-circle{border:3px solid var(--room-color);color:var(--primary-text-color)}
.selected[data-room-split] .selection-circle{border-color:transparent;background:linear-gradient(var(--dp-bg),var(--dp-bg)) padding-box,var(--room-ring) border-box}
.cleaning-phase-dots{display:inline-flex;align-items:center;gap:3px;flex:none}
.cleaning-phase-dots i{display:block;width:9px;height:9px;border-radius:50%;flex:none}
.room .pick input[type=checkbox]{accent-color:var(--room-color,var(--dp-accent))}
.pick input:focus-visible+.selection-circle{outline:2px solid var(--dp-accent);outline-offset:4px}
.pick input:disabled~span{opacity:.5}
:host([data-theme=modern]) .fields{display:flex;flex-direction:column;gap:8px;padding:10px 14px;background:var(--dp-modern-surface)}
.modern-control{min-width:0}
.field-label{display:block;font-size:13px;margin-bottom:2px;color:var(--primary-text-color)}
/* Tick centers share the native thumb's travel area (half its width at each end). */
.stepped-slider.unset input::-webkit-slider-thumb{opacity:0}.stepped-slider.unset input::-moz-range-thumb{opacity:0}
.modern-control:has(.stepped-slider.unset) .badge{color:var(--dp-muted)}
.stepped-slider{position:relative;height:24px}
.slider-ticks{position:absolute;inset:0 10px;pointer-events:none;color:var(--dp-muted)}
.slider-ticks::before{content:"";position:absolute;left:0;right:0;top:10.5px;height:3px;border-radius:2px;background:currentColor;opacity:.65}
.slider-tick{position:absolute;left:calc(var(--stop)*100%);top:12px;transform:translate(-50%,-50%);width:10px;height:10px;border-radius:50%;background:currentColor}
.modern-control .stepped-slider input[type=range]{position:relative;z-index:1;display:block;appearance:none;-webkit-appearance:none;width:100%;height:24px;margin:0;padding:0;border:0;background:transparent;cursor:pointer}
.stepped-slider input::-webkit-slider-runnable-track{height:3px;background:transparent;border:0}
.stepped-slider input::-moz-range-track{height:3px;background:transparent;border:0}
.stepped-slider input::-moz-range-progress{background:transparent}
.stepped-slider input::-webkit-slider-thumb{-webkit-appearance:none;box-sizing:border-box;width:20px;height:20px;margin-top:-8.5px;border:3px solid #f4fbfd;border-radius:50%;background:var(--dp-accent);box-shadow:0 1px 3px #0003}
.stepped-slider input::-moz-range-thumb{box-sizing:border-box;width:20px;height:20px;border:3px solid #f4fbfd;border-radius:50%;background:var(--dp-accent);box-shadow:0 1px 3px #0003}
.stepped-slider.disabled{opacity:.45}
.modern-control .stepped-slider input:disabled{cursor:default}
.slider-options{position:relative;min-height:28px;margin:0 10px}.slider-options button{position:absolute;left:calc(var(--stop)*100%);transform:translateX(-50%);width:30%}.slider-options button:first-child{left:-10px;transform:none;text-align:left;padding-left:0}.slider-options button:last-child{left:calc(100% + 10px);transform:translateX(-100%);text-align:right;padding-right:0}
.slider-options button{border:0;background:transparent;padding:2px 2px;min-height:28px;font-size:12px;color:var(--dp-muted);overflow-wrap:anywhere}
.slider-options button[aria-pressed=true]{color:var(--dp-accent);font-weight:650}
.segments{display:flex;gap:3px;padding:3px;border:1px solid var(--dp-line);border-radius:12px}
.segments button{flex:1;min-width:0;min-height:32px;border:0;background:transparent;padding:3px 8px;position:relative}
.segments button::after{content:"";position:absolute;inset:-6px 0}
.segments button[aria-pressed=true]{background:var(--dp-accent);color:var(--text-primary-color,#fff)}
:host([data-theme=modern]) .actions button{border-radius:13px}
/* Compact Modern planner framing. */
:host([data-theme=modern]){--dp-padding:20px}
:host([data-theme=modern]) .station-status-bar{padding-inline:var(--dp-padding)}
:host([data-theme=modern]) header{border-bottom:1px solid var(--dp-line);margin-bottom:0}
:host([data-theme=modern]) .consumables-info:not(.attention),:host([data-theme=modern]) button[data-action=save]{background:var(--dp-modern-surface)}
:host([data-theme=modern]) footer:not(.session-footer){margin:14px var(--dp-padding) 0;padding:12px 0 14px;border-top:1px solid var(--dp-line)}
:host([data-theme=modern]) footer:not(.session-footer) .actions button{min-height:38px;padding-block:6px}
:host([data-theme=modern]) footer:not(.session-footer) .notice:empty{display:none}
:host([data-theme=modern]) .field.mode{font-size:13px;color:var(--primary-text-color,#20272d)}
:host([data-theme=modern]) .mode select:not(:disabled){color:var(--dp-accent)}
:host([data-theme=modern]) .mode select option{color:var(--primary-text-color,#20272d);background:var(--dp-modern-control)}
@media(max-width:400px){:host([data-theme=modern]){--dp-padding:12px}}
:host([data-theme=modern]) .fields .field{gap:4px}
:host([data-theme=modern]) .mode select{min-height:35px;padding:5px 10px;font-size:13px}
@media(max-width:400px){:host([data-theme=modern]) .mode select{font-size:16px}}
/* Keep room rows content-sized; the final flexible row absorbs panel height. */
@container (min-width:480px) and (max-width:620px){
  :host([data-theme=modern]) .room-head{padding:8px;gap:4px}
  :host([data-theme=modern]) .pick{gap:8px}
  :host([data-theme=modern]) .selection-circle,:host([data-theme=modern]) .room-marker-measure{width:28px;height:28px}
  :host([data-theme=modern]) .room-settings-toggle{padding:0;min-height:44px}
}
@container(min-width:480px){
  :host([data-theme=modern]) .modern-rooms:not(.wide-room-layout){display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);column-gap:18px;row-gap:0;grid-template-rows:repeat(var(--room-count),max-content) minmax(0,1fr);align-items:start}
  :host([data-theme=modern]) .modern-rooms:not(.wide-room-layout):not(:has(.room.open)){grid-template-columns:1fr}
  :host([data-theme=modern]) .modern-rooms .room{display:contents}
  :host([data-theme=modern]) .modern-rooms .room-head{grid-column:1;grid-row:var(--room-row);margin-bottom:10px;border:1px solid var(--dp-line);border-radius:16px;background:var(--dp-modern-surface)}
  :host([data-theme=modern]) .modern-rooms .room:last-child .room-head{margin-bottom:0}
  :host([data-theme=modern]) .modern-rooms .fields:not(:has(>.mode-spacer)){justify-content:space-between}
  :host([data-theme=modern]) .modern-rooms .selected .room-head{border-color:color-mix(in srgb,var(--room-color) 55%,var(--dp-line));background:color-mix(in srgb,var(--room-color) 10%,var(--dp-bg))}
  :host([data-theme=modern]) .modern-rooms .open .room-head{border-color:#18c5d9;box-shadow:0 0 0 1px #18c5d9,0 0 12px #18c5d91a}
  :host([data-theme=modern]) .modern-rooms .fields{grid-column:2;grid-row:1 / span calc(var(--room-count) + 1);align-self:stretch;position:relative;border:1px solid var(--dp-line);border-radius:16px;background:var(--dp-modern-surface);overflow:visible}
  /* Reserve the omitted control at the bottom, only in split view. */
  :host([data-theme=modern]) .mode-spacer{display:block;visibility:hidden;order:1}
  :host([data-theme=modern]) .fields:has(>.mode-spacer)>:not(.mode-spacer){translate:0 var(--field-shift,0px)}
  :host([data-theme=modern]) .modern-rooms .fields::before{content:"";position:absolute;left:-8px;top:calc(var(--pointer-y,38px) - 8px);width:14px;height:14px;background:var(--dp-modern-surface);border-left:1px solid var(--dp-line);border-bottom:1px solid var(--dp-line);transform:rotate(45deg)}
}

/* Compact only the tiles, not their 10px gaps, when five or more rooms are shown. */
:host([data-theme=modern]) .modern-rooms:has(>.room:nth-child(5),>.room-list>.room:nth-child(5)) .room-head{min-height:52px;padding-block:3px}
:host([data-theme=modern]) .modern-rooms:has(>.room:nth-child(5),>.room-list>.room:nth-child(5)) .name{margin-bottom:2px;line-height:1.2}
:host([data-theme=modern]) .modern-rooms:has(>.room:nth-child(5),>.room-list>.room:nth-child(5)) .summary{line-height:1.25}

@container(min-width:480px){
  /* With exactly five rooms, share the settings height equally between tiles. */
  :host([data-theme=modern]) .modern-rooms:not(.wide-room-layout):has(>.room:nth-child(5)):not(:has(>.room:nth-child(6))):has(.room.open){grid-template-rows:repeat(5,minmax(52px,1fr));row-gap:10px}
  :host([data-theme=modern]) .modern-rooms:not(.wide-room-layout):has(>.room:nth-child(5)):not(:has(>.room:nth-child(6))):has(.room.open) .room-head{margin-bottom:0;align-self:stretch}
  :host([data-theme=modern]) .modern-rooms:not(.wide-room-layout):has(>.room:nth-child(5)):not(:has(>.room:nth-child(6))):has(.room.open) .fields{grid-row:1 / span 5}
}
@container(max-width:479.99px){
  :host([data-theme=modern]:not([fixed-height])) .session:not(:has(.requested>li)):not(.has-countdown){display:none}
}

${roomLayoutStyles}
${planningHeightStyles}
${manualHeightStyles}
${zoneFullscreenStyles}
`;

const registryRefreshEvents = new EventTarget();

// Each instance owns its draft. Registry refresh also catches disabled or renamed entities.
// HA mounts the visual editor and its preview in separate shadow trees in one dialog.
const sessionPreviewOwners = new WeakMap();
const zonePreviewOwners = new WeakMap();
const previewViewChanged = 'dyson-planner-preview-view';

function cardEditorDialog(element, previewOnly = false) {
  let preview = false;
  for (let node = element; node; node = node.assignedSlot || node.parentElement || node.getRootNode()?.host) {
    if (node.matches?.('hui-card[preview], hui-section[preview]')) preview = true;
    if (node.localName === 'hui-dialog-edit-card') return !previewOnly || preview ? node : null;
  }
  return null;
}

class DysonRegistryElement extends HTMLElement {
  constructor() { super(); this.attachShadow({ mode: 'open' }); this.registry = []; this.devices = []; this.registryError = ''; }
  connectedCallback() {
    this._onRegistryRefresh = event => {
      if (event.detail.source === this || event.detail.connection !== this._hass?.connection) return;
      this.registry = event.detail.rows;
      this.devices = event.detail.devices ?? this.devices;
      this.registryError = '';
      this._registryLoaded = true;
      this.update?.();
    };
    registryRefreshEvents.addEventListener('refresh', this._onRegistryRefresh);
    this.loadRegistry();
    this._registryTimer = setInterval(() => this.loadRegistry(), 30000);
  }
  disconnectedCallback() { clearInterval(this._registryTimer); registryRefreshEvents.removeEventListener('refresh', this._onRegistryRefresh); }
  get adapter() { return getIntegrationAdapter(this.config, this.registry, this._hass); }
  get roomColorMapId() { return this.adapter.mapId?.(this._hass, this.config.entity, this.registry); }
  get cleaningPathColors() {
    return this.adapter.cleaningPathColors?.(this._hass, this.config.entity, this.model?.cameraEntity, this.registry) ?? null;
  }
  colorKeyForRoom(room, mapId = room?.mapId ?? this.roomColorMapId) {
    return roomColorKey(this.config, room, mapId);
  }
  colorsForRoom(room, index, mapId = room?.mapId ?? this.roomColorMapId, mode = room?.settings?.cleaning_mode?.value) {
    const palette = this.config.room_color_mode === 'cleaning_mode' ? this.cleaningPathColors : null;
    return resolveRoomColors(this.config, room, {index, mapId, palette, actions:this.adapter.cleaningModeActions?.(mode)});
  }
  colorForRoom(...args) { return this.colorsForRoom(...args).color; }
  roomColorStyle({color, colors}) {
    return `--room-color:${color}${colors.length === 2 ? `;--room-ring:linear-gradient(135deg,${colors[0]} 50%,${colors[1]} 50%)` : ''}`;
  }
  phaseDotsHtml(colors) {
    return colors.length === 2 ? `<span class="cleaning-phase-dots" aria-hidden="true">${colors.map(color => `<i style="background:${color}"></i>`).join('')}</span>` : '';
  }
  get language() { return resolveLanguage(this.config, this._hass); }
  t(key, params) { return translate(this.language, key, params); }
  ht(key, params) { return escapeHtml(this.t(key, params)); }
  set hass(value) {
    const changed = this._hass?.connection !== value?.connection;
    this._hass = value;
    if (this.config && this._haZoneAccess && !this.haScheduleAccessCurrent()) {
      const before=JSON.parse(this._haZoneAccess),after=JSON.parse(this.haScheduleAccessKey());
      // Only the final context/map fields may differ for a map-only reset.
      // The cached key also detects in-place user/state updates correctly.
      const mapChanged=!changed && this._haZoneConnection===value?.connection
        && this.adapter.id==='dyson_spot_scrub' && this.scheduleDialog?.source==='ha'
        && this.scheduleDialog.zoneKind!=='saved' && before.length===after.length
        && JSON.stringify(before.slice(0,-2))===JSON.stringify(after.slice(0,-2))
        && /^[1-9]\d*$/.test(before.at(-1)) && /^[1-9]\d*$/.test(after.at(-1)) && before.at(-1)!==after.at(-1);
      this.resetHaZoneSchedules();
      if(mapChanged){this.message=uiMessage('The active map changed. The schedule editor was closed without saving.');this.error=false;}
    }
    if (changed) { this.registry = []; this.devices = []; this._registryLoaded = false; }
    if (this.isConnected && !this._registryLoaded && !this._loadingRegistry) this.loadRegistry();
    this.update?.();
  }
  get hass() { return this._hass; }
  async loadRegistry(notifyPeers = false) {
    if (!this._hass || this._loadingRegistry) return;
    this._loadingRegistry = true;
    const connection = this._hass.connection;
    try {
      const [rows, devices] = await Promise.all([
        this._hass.callWS({ type: 'config/entity_registry/list' }),
        this._hass.callWS({ type: 'config/device_registry/list' }).catch(() => null),
      ]);
      if (this._hass.connection !== connection) return;
      this.registry = rows;
      if (devices) this.devices = devices;
      this.registryError = '';
      this._registryLoaded = true;
      if (notifyPeers) registryRefreshEvents.dispatchEvent(new CustomEvent('refresh', { detail: { source: this, connection, rows, devices: this.devices } }));
    } catch {
      this.registryError = 'Could not read the entity registry. Check the connection and user permissions.';
      this._registryLoaded = true;
    } finally { this._loadingRegistry = false; this.update?.(); }
  }
  paint(html, view = null) {
    this.prepareFullscreenPaint?.(view);
    if (html === this._html) return;
    cancelAnimationFrame(this._plannerScrollFrame);
    cancelAnimationFrame(this._scheduleScrollFrame);
    const dialog = this.scheduleDialog;
    const keepScheduleDialog = !!dialog && this._paintedScheduleDialog === dialog && !!this.shadowRoot.querySelector('.schedule-overlay');
    const dialogScrollTop = keepScheduleDialog ? this.shadowRoot.querySelector('.schedule-overlay').scrollTop : null;
    const previous = this.shadowRoot.querySelector('.planner-content');
    const keepPlanner = view === 'planner' && this._paintedView === 'planner' && previous;
    const keepSchedules = view === 'schedules' && this._paintedView === 'schedules' && previous;
    const keepPlanningFrame = previous && ['planner','schedules','zone','session'].includes(view)
      && ['planner','schedules','zone','session'].includes(this._paintedView)
      && (this._zoneFullscreen || this.matchesWidePlanningLayout?.() || this.matchesManualHeightLayout?.());
    const keptZone = view === 'zone' && this._paintedView === 'zone' && (this._zoneFullscreen?.zone ?? previous?.querySelector('#planning-panel-zones'));
    const keptMap = view === 'session' && this._paintedView === 'session'
      && this.showSessionMap && previous?.querySelector('.map-section');
    const keptView = keptZone || keptMap;
    const keptAnchor = keptZone && this._zoneFullscreen ? this._zoneFullscreen.placeholder : keptView;
    const manualPlanner = this.matchesManualHeightLayout?.();
    const roomScroll = keepPlanner || (manualPlanner && this._paintedView==='planner')
      ? this.captureRoomPlannerScroll?.() : manualPlanner ? this._roomPlannerScroll ?? null : null;
    this._roomPlannerScroll = roomScroll;
    const scrollTop = keepPlanner || keptZone ? previous.scrollTop : 0;
    const active = this.shadowRoot.activeElement;
    const focused = active?.dataset.focus;
    const selection = active?.tagName === 'INPUT' && active.type === 'text' ? [active.selectionStart, active.selectionEnd, active.selectionDirection] : null;
    this._html = html;
    this._paintedView = view;
    this._paintedScheduleDialog = dialog;
    if (keepPlanner || keepSchedules || keepPlanningFrame || keptView || keepScheduleDialog) {
      // Retain HA's mounted card/slot for local planning updates.
      // Recreating its asynchronous Lit slot briefly removes all measurable
      // content and makes schedule menu positioning close a just-opened menu.
      const template = document.createElement('template');
      template.innerHTML = html;
      const incoming = template.content.querySelector('.planner-content');
      if (keptView) {
        // Retain frozen zones and live image polling when surrounding controls
        // change. Moving either component would invoke its disconnect cleanup.
        const incomingView = incoming.querySelector(keptZone ? 'dyson-planner-zone' : '.map-section');
        if (keptMap) {
          const map = keptMap.querySelector(':scope > dyson-planner-map');
          const incomingMap = incomingView?.querySelector(':scope > dyson-planner-map');
          if (map && incomingMap) {
            // Reconcile theme/language labels without moving the live map or
            // replacing its wrapper's current manual-height state.
            for (const node of [...keptMap.childNodes]) if (node !== map) node.remove();
            let beforeMap = true;
            for (const node of [...incomingView.childNodes]) {
              if (node === incomingMap) { beforeMap = false; continue; }
              if (beforeMap) keptMap.insertBefore(node,map); else keptMap.append(node);
            }
          }
        }
        for (const node of [...previous.childNodes]) if (node !== keptAnchor) node.remove();
        let beforeView = true;
        for (const node of [...incoming.childNodes]) {
          if (node === incomingView) { beforeView = false; continue; }
          if (beforeView) previous.insertBefore(node,keptAnchor);
          else previous.append(node);
        }
      } else previous.replaceChildren(...incoming.childNodes);
      const overlay = this.shadowRoot.querySelector('.consumables-overlay');
      const incomingOverlay = template.content.querySelector('.consumables-overlay');
      if (overlay && incomingOverlay) overlay.replaceWith(incomingOverlay);
      const scheduleOverlay = this.shadowRoot.querySelector('.schedule-overlay');
      const incomingSchedule = template.content.querySelector('.schedule-overlay');
      const scheduleHtml = incomingSchedule?.outerHTML ?? null;
      if (scheduleOverlay && incomingSchedule && keepScheduleDialog) {
        // Telemetry must not recreate unchanged form controls under the pointer.
        if (scheduleHtml !== this._paintedScheduleHtml) {
          const panel=scheduleOverlay.querySelector('.schedule-dialog'),incomingPanel=incomingSchedule.querySelector('.schedule-dialog');
          const editor=panel.querySelector('[data-schedule-zone]'),incomingEditor=incomingPanel.querySelector('[data-schedule-zone]');
          for (const attr of [...panel.attributes]) if (!incomingPanel.hasAttribute(attr.name)) panel.removeAttribute(attr.name);
          for (const attr of incomingPanel.attributes) panel.setAttribute(attr.name,attr.value);
          if (editor && incomingEditor) {
            // Moving/disconnecting this element clears its frozen image. Keep
            // it mounted while replacing only the form fields around it.
            for (const node of [...panel.childNodes]) if (node!==editor) node.remove();
            let beforeEditor=true;
            for (const node of [...incomingPanel.childNodes]) {
              if (node===incomingEditor) { beforeEditor=false; continue; }
              if (beforeEditor) panel.insertBefore(node,editor); else panel.append(node);
            }
          } else panel.replaceChildren(...incomingPanel.childNodes);
        }
      }
      else if (scheduleOverlay && incomingSchedule) scheduleOverlay.replaceWith(incomingSchedule);
      else if (incomingSchedule) this.shadowRoot.querySelector('ha-card').append(incomingSchedule);
      else scheduleOverlay?.remove();
      this._paintedScheduleHtml = scheduleHtml;
      const menuOverlay = this.shadowRoot.querySelector('.schedule-menu-overlay');
      const incomingMenu = template.content.querySelector('.schedule-menu-overlay');
      if (menuOverlay && incomingMenu) menuOverlay.replaceWith(incomingMenu);
      else if (incomingMenu) this.shadowRoot.querySelector('ha-card').append(incomingMenu);
      else menuOverlay?.remove();
      const savedOverlay=this.shadowRoot.querySelector('.saved-zones-overlay');
      const incomingSaved=template.content.querySelector('.saved-zones-overlay');
      if(savedOverlay && incomingSaved){const top=savedOverlay.scrollTop;savedOverlay.replaceWith(incomingSaved);incomingSaved.scrollTop=top;}
      else if(incomingSaved)this.shadowRoot.querySelector('ha-card').append(incomingSaved);
      else savedOverlay?.remove();
    } else {
      // Keep the original rendering path for the session, editor and view transitions.
      this.shadowRoot.innerHTML = html;
      this._paintedScheduleHtml = this.shadowRoot.querySelector('.schedule-overlay')?.outerHTML ?? null;
    }
    this.syncZoneFullscreen?.();
    const restoreFocus = () => {
      if (!focused) return;
      const next = Array.from(this.shadowRoot.querySelectorAll('[data-focus]')).find(e => e.dataset.focus === focused);
      if (keepScheduleDialog || keepPlanner || keepPlanningFrame || keptZone || view === 'schedules') next?.focus({ preventScroll: true });
      else next?.focus();
      if (selection) next?.setSelectionRange(...selection);
    };
    // Wide rooms and manual-height wrappers move controls during assembly.
    // Restore focus only after those moves have finished.
    if (view === 'planner') this._restorePlannerFocus = restoreFocus;
    else restoreFocus();
    if (keepPlanner || keptZone) {
      if (!(keepPlanner && this.matchesManualHeightLayout?.())) previous.scrollTop = scrollTop;
      this._plannerScrollFrame = requestAnimationFrame(() => {
        if (previous.isConnected && this._paintedView === view && !(keepPlanner && this.matchesManualHeightLayout?.())) previous.scrollTop = scrollTop;
        if (previous.isConnected && this._paintedView === 'planner') {
          this.restoreRoomPlannerScroll?.(roomScroll); this.positionModernPointer?.();
        }
      });
    }
    this.updateScheduleDialog?.();
    if (dialogScrollTop != null) {
      const overlay = this.shadowRoot.querySelector('.schedule-overlay');
      const restore = () => {
        if (overlay?.isConnected && this.scheduleDialog === dialog) overlay.scrollTop = dialogScrollTop;
      };
      restore();
      this._scheduleScrollFrame = requestAnimationFrame(restore);
    }
  }
}

class DysonCleaningPlannerCard extends DysonRegistryElement {
  constructor() {
    super(); this.selected = []; this.settingDraft = {}; this.planningDraft = {}; this.dirty = false; this.busy = false; this.expanded = new Set(); this.message = '';
    this._headerFaultKey = ''; this._headerFaultDismissed = false; this._draftSubmitted = false;
    this.controlBusy = false; this.pendingStart = false; this.requestedPlan = null; this.zoneView = false;
    this._mapOutside = event => {
      if (this.mapMenuOpen && !event.composedPath().includes(this)) this.closeMapMenu();
    };

    this.shadowRoot.addEventListener('planner-notice', () => this.updateHeaderNotice());
    this.shadowRoot.addEventListener('planner-layout', () => this.queueManualHeightLayout());
    this.shadowRoot.addEventListener('zone-started', event => this.zoneStarted(event.detail,event.detail.fullscreenStart ?? null));
    this.shadowRoot.addEventListener('zone-starting', event => {
      if (event.target!==this.zonePlanner()) return;
      const attempt=this.armFullscreenStart();
      event.detail.fullscreenStart=attempt ?? null;
      // The command outlives its editor if robot activity replaces that view.
      event.detail.complete=dimensions=>attempt ? this.zoneStarted(dimensions,attempt) : false;
      event.detail.reject=error=>attempt ? this.zoneStartFailed(error,attempt) : false;
    });
    this.shadowRoot.addEventListener('zone-start-failed', event => {
      if (event.target===this.zonePlanner()) this.failFullscreenStart(event.detail?.fullscreenStart ?? null);
    });
    this.shadowRoot.addEventListener('session-fullscreen', event => {
      if (event.target===this.shadowRoot.querySelector('dyson-planner-map')) this.openSessionFullscreen();
    });
    this.shadowRoot.addEventListener('zone-fullscreen', event => {
      if (event.target !== this.zonePlanner()) return;
      if (event.detail?.open) this.openZoneFullscreen(); else this.closeZoneFullscreen();
    });
    this.shadowRoot.addEventListener('zone-schedule-create', event => this.openHaZoneSchedule(undefined,event.detail));
    this.shadowRoot.addEventListener('zone-library-open',()=>this.openSavedZones());
    this.shadowRoot.addEventListener('zone-editor-change', event => {
      if (!event.target.matches('[data-schedule-zone]') || this.scheduleDialog?.source !== 'ha') return;
      this.scheduleDialog.zoneReady=!!event.detail;
      if (event.detail) this.scheduleDialog.zonePlan=structuredClone(event.detail);
      this.updateScheduleDialog();
    });
    this.shadowRoot.addEventListener('change', event => this.onChange(event));
    this.shadowRoot.addEventListener('input', event => this.scheduleInput(event));
    this.shadowRoot.addEventListener('click', event => this.onClick(event));
    this.shadowRoot.addEventListener('keydown', event => {
      if (this.mapKeydown(event)) return;
      if (this.savedZonesKeydown(event)) return;
      if (this.scheduleKeydown(event)) return;
      if (!this.consumablesOpen && event.target.matches('.planning-tabs [role="tab"]')
          && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
        event.preventDefault();
        const tabs = [...this.shadowRoot.querySelectorAll('.planning-tabs [role="tab"]')].map(tab => tab.dataset.action);
        const index = tabs.indexOf(event.target.dataset.action);
        const action = event.key === 'Home' ? tabs[0] : event.key === 'End' ? tabs.at(-1)
          : tabs[(index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
        this.shadowRoot.querySelector(`.planning-tabs [data-action="${action}"]`)?.click();
        this.shadowRoot.querySelector('.planning-tabs [aria-selected="true"]')?.focus({ preventScroll: true });
        return;
      }
      if (!this.consumablesOpen) return;
      if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); this.toggleConsumables(false); }
      if (event.key === 'Tab') {
        const panel = this.shadowRoot.querySelector('.consumables-panel');
        const items = [...panel.querySelectorAll('button:not(:disabled), input:not(:disabled), select:not(:disabled), ha-switch:not([disabled]), ha-button:not([disabled])')].filter(el => (['ha-switch', 'ha-button'].includes(el.localName) || el.tabIndex >= 0) && el.getClientRects().length);
        const first = items[0], last = items.at(-1), active = this.shadowRoot.activeElement;
        if (event.shiftKey && active === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && active === last) { event.preventDefault(); first?.focus(); }
      }
      if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key) && event.target.dataset.infoTab) {
        event.preventDefault();
        const tabs = this.adapter.infoTabs ?? ['station', 'robot', 'consumables'];
        const index = tabs.indexOf(event.target.dataset.infoTab);
        this.infoTab = event.key === 'Home' ? tabs[0] : event.key === 'End' ? tabs.at(-1)
          : tabs[(index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
        this.updateConsumables(); this.shadowRoot.querySelector(`[data-info-tab="${this.infoTab}"]`).focus();
      }
    });
  }
  static getConfigElement() { return document.createElement('dyson-cleaning-planner-card-editor'); }
  static getStubConfig(hass) {
    return { type: 'custom:dyson-cleaning-planner-card', entity: defaultIntegrationEntity(hass) };
  }
  setConfig(config) {
    let normalized;
    try { normalized = normalizeConfig(config); }
    catch (error) { throw new Error(translate(resolveLanguage(config, this._hass), error)); }
    const withoutLanguage = value => JSON.stringify({ ...value, language: undefined });
    if (this.config && withoutLanguage(this.config) === withoutLanguage(normalized)) {
      // Keep the configuration identity used by in-flight save/start requests.
      this.config.language = normalized.language; this.update(); return;
    }
    const layoutKeys = ['language','grid_options','layout_options','map_selector_style','excluded_maps','map_order'];
    const withoutLayout = value => JSON.stringify({...value,...Object.fromEntries(layoutKeys.map(key=>[key,undefined]))});
    if (this.config?.theme==='modern' && withoutLayout(this.config)===withoutLayout(normalized)) {
      // HA sizing and map navigation are presentation only. Keep draft/operation identity.
      for (const key of layoutKeys) {
        if (normalized[key]===undefined) delete this.config[key]; else this.config[key]=normalized[key];
      }
      const rows = normalized.grid_options?.rows ?? normalized.layout_options?.grid_rows;
      this.toggleAttribute('fixed-height',typeof rows==='number' && Number.isFinite(rows) && rows>0);
      this.update(); return;
    }
    this.closeZoneFullscreen({focus:false});
    this.failFullscreenStart(this._zoneStart);
    this.retireRoomPlan();
    this._fullscreenStartWarning=null;
    this.clearMobileScheduleViewport?.({discardReturn:true});
    if (this.config?.entity !== config.entity || (this.config?.integration ?? 'auto') !== (config.integration ?? 'auto')) {
      this.clearSessionEnd(); this.clearCleaningEstimate();
      this.clearPendingStart(); this.requestedPlan = null; this.sessionObserved = false;
    }
    this.consumablesOpen = false; this.stationMessage = ''; this.stationError = false;
    this.cancelSettingSwitch();
    this.cancelMapSwitch();
    this.robotMessage = ''; this._robotMessageContext = {};
    this.zoneView = false; this.zoneDraft = null;
    this.cancelScheduleFeedback();
    this.resetHaZoneSchedules();
    this._scheduleCountdown = null;
    this.schedulesView = false; this.scheduleDialog = null; this.scheduleMenu = null; this.scheduleSending = null;
    this.scheduleScrollTop = 0;
    this.config = normalized;
    this.setAttribute('data-theme', this.config.theme);
    const rows = config.grid_options?.rows ?? config.layout_options?.grid_rows;
    this.toggleAttribute('fixed-height', typeof rows === 'number' && Number.isFinite(rows) && rows > 0);
    this.initialized = false; this.dirty = false; this.selected = []; this.settingDraft = {}; this.planningDraft = {}; this.expanded.clear(); this.message = ''; this.lastRooms = [];
    this.update();
  }
  connectedCallback() {
    this._previewDialog = cardEditorDialog(this, true);
    document.addEventListener('pointerdown',this._mapOutside);
    this._previewChanged ??= () => this.update();
    this._previewDialog?.addEventListener(previewViewChanged, this._previewChanged);
    super.connectedCallback();
    this._modernObserver ??= new ResizeObserver(() => { this.updateRoomPlannerLayout(); this.positionModernPointer(); this.refreshPlanningHeightLayout(); });
    this._modernObserver.observe(this);
    this.update();
    clearInterval(this._dockTimer);
    this._dockTimer = setInterval(() => {
      if (!this.isConnected || document.hidden) return;
      if (this.adapter.usesDockTimer && this.model
          && this.shadowRoot.querySelector('.activity-remaining:not([hidden])')) this.updateStatus();
      if (this.schedulesView) this.updateScheduleCountdown();
      if (Date.now()-(this._haZoneRefreshAt ?? 0)>30000) {
        this._haZoneRefreshAt=Date.now();this.refreshHaZoneSchedules(true);this.refreshSavedZones(true);
      }
      this.updateCleaningEstimate();
    }, 1000);
  }
  disconnectedCallback() {
    this.clearMobileScheduleViewport?.({discardReturn:true});
    this.closeZoneFullscreen({focus:false});
    this.failFullscreenStart(this._zoneStart);
    this.clearRoomStart();
    this._detachRevision = (this._detachRevision ?? 0) + 1;
    document.removeEventListener('pointerdown',this._mapOutside);
    this.cancelMapSwitch();
    this.cancelSettingSwitch();
    this.cancelScheduleFeedback();
    this.resetHaZoneSchedules();
    this.scheduleDialog = null;
    this._previewDialog?.removeEventListener(previewViewChanged, this._previewChanged);
    this._previewDialog = null;
    this._modernObserver?.disconnect();
    this._roomLayoutObserver?.disconnect();
    this.clearManualHeightLayout();
    this.clearPlanningHeightLayout();
    clearInterval(this._dockTimer);
    super.disconnectedCallback(); this.clearPendingStart(); this.clearSessionEnd();
  }
  clearPendingStart() { clearTimeout(this._startTimer); this.pendingStart = false; }
  clearSessionEnd() { clearTimeout(this._sessionEndTimer); this._sessionEndTimer = null; }
  deferSessionEnd() {
    if (this._sessionEndTimer) return;
    const entity = this.config.entity;
    // Keep the request briefly across idle/docked telemetry between active states.
    // The planner still returns immediately; badges are only shown in session view.
    this._sessionEndTimer = setTimeout(() => {
      this._sessionEndTimer = null;
      if (!this.isConnected || this.config.entity !== entity || this.busy || this.pendingStart || this.view.active) return;
      if (this._zoneStart) this.failFullscreenStart(this._zoneStart);
      this.clearRoomStart();
      this.requestedPlan = null; this.sessionObserved = false;
      this.clearCleaningEstimate();
      this.render();
    }, 5000);
  }
  get view() {
    const view = this.adapter.cleaningView(this._hass, this.config?.entity, (this.busy && !this.saving) || this.pendingStart, this.registry);
    if (!view.active && this._previewDialog && sessionPreviewOwners.has(this._previewDialog)) {
      return { active: true, live: true, simulated: true };
    }
    return view;
  }
  isReportedCleaning(view, entity = this.config.entity) {
    if (this._hass?.connected===false) return false;
    if (this.adapter.confirmsCleaning) return this.adapter.confirmsCleaning(this._hass,entity,this.registry);
    return this._hass?.connected!==false && view?.live===true
      && ['cleaning','paused'].includes(this._hass?.states?.[entity]?.state);
  }
  observeLocalPlanCompletion(start, view) {
    const cleaning = this.isReportedCleaning(view);
    const observed = start.confirmed || start.activityObserved;
    const returning = view.returning===true || this._hass?.states?.[this.config.entity]?.state==='returning';
    // A resumed clean ends the preceding return/station phase. Unexplained
    // brief idle gaps still use the ordinary five-second grace.
    if (cleaning && this._hass?.states?.[this.config.entity]?.state==='cleaning') start.returnObserved=false;
    else if (observed && returning) start.returnObserved=true;
    if (cleaning) start.activityObserved=true;
    return !!(start.accepted && observed && start.returnObserved && this.requestedPlan===start.plan
      && this.adapter.completedCleaning?.(this._hass,this.config.entity,this.registry));
  }
  clearRoomStart(start = this._roomStart) {
    if (!start) return;
    start.invalidated=true;
    if (this._roomStart===start) this._roomStart=null;
  }
  retireRoomPlan(start = this._roomStart) {
    if (!start) return;
    const owned = this._roomStart===start && this.requestedPlan===start.plan;
    this.clearRoomStart(start);
    if (!owned) return;
    this.requestedPlan=null; this.clearPendingStart(); this.clearSessionEnd();
    this.clearCleaningEstimate(); this.sessionObserved=false;
    if (this.message===start.progress) this.message='';
  }
  reconcileRoomStart(view) {
    const start = this._roomStart;
    if (!start) return;
    if (this.requestedPlan!==start.plan || !this.fullscreenStartContextMatches(start)
        || this.observeLocalPlanCompletion(start,view)) this.retireRoomPlan(start);
  }
  get showSessionMap() { return this.config?.show_camera && this.adapter.supportsSessionMap !== false; }
  getCardSize() { return this.view.active ? (this.showSessionMap ? 9 : 5) : 3 + (this.model?.rooms.length ?? 3); }
  getGridOptions() { return { columns: 12, min_columns: 9, rows: 'auto', min_rows: 1 }; }
  getModel() { return this.adapter.discover(this._hass, this.registry, this.config, this.lastRooms); }
  getRoomPlanningState(model = this.model) {
    return this.adapter.roomPlanningState(this._hass, this.registry, this.config, model, this.settingDraft, this.planningDraft, this.devices);
  }
  planningSettings() { return this.adapter.planningSettings?.(this._hass, this.registry, this.config) ?? []; }
  resetDraft(clearMessage = true) {
    this.draftContext = this.adapter.roomContext(this._hass, this.config.entity, this.registry);
    this.selected = this.model.rooms.filter(r => !r.excluded && r.available && roomKey(r) && this.adapter.roomSelectionState(this._hass, r.entity, r) === 'on').map(roomKey);
    this.settingDraft = {}; this.planningDraft = {};
    this.baseline = this.liveSignature(); this.dirty = false; this._draftSubmitted = false; this._submittedReadback = null;
    if (clearMessage) { this.message = ''; this.error = false; }
  }
  liveSignature() {
    return JSON.stringify([...this.model.rooms.map(r => [r.roomId, roomKey(r), this.adapter.roomSelectionState(this._hass, r.entity, r), Object.entries(r.settings ?? {}).map(([key, field]) => [key, field.entity, field.value])]),
      ...this.planningSettings().map(field => ['planning',field.key,field.value,field.options])]);
  }
  captureSubmittedReadback(model, submitted) {
    const context = this.adapter.roomContext(this._hass, this.config.entity, this.registry);
    const previous = this._submittedReadback;
    const same = previous?.entity === this.config.entity && previous.connection === this._hass.connection && previous.context === context;
    const values = new Map(same ? previous.values : []);
    const add = (entry, current) => {
      const key = JSON.stringify([entry.kind, entry.id, entry.key, entry.field, entry.entity]);
      if (current === entry.expected) values.delete(key);
      else values.set(key, entry);
    };
    for (const room of model.rooms) {
      const key = roomKey(room), id = String(room.roomId ?? '');
      if (!key) continue;
      add({kind:'selection', id, key, expected:submitted.selected.includes(key) ? 'on' : 'off'},
        this.adapter.roomSelectionState(this._hass, room.entity, room));
      for (const [field, expected] of Object.entries(submitted.settings[room.roomId] ?? {})) {
        const setting = room.settings?.[field];
        if (setting) add({kind:'field', id, key, field, entity:setting.entity, expected}, setting.value);
      }
    }
    for (const field of this.planningSettings()) {
      if (Object.hasOwn(submitted.planning, field.key)) {
        add({kind:'planning', key:field.key, expected:submitted.planning[field.key]}, field.value);
      }
    }
    return {entity:this.config.entity, connection:this._hass.connection, context, values};
  }
  reconcileSubmittedReadback() {
    const pending = this._submittedReadback;
    if (!pending) return;
    if (pending.entity !== this.config.entity || pending.connection !== this._hass.connection
      || pending.context !== this.adapter.roomContext(this._hass, this.config.entity, this.registry)) {
      this._submittedReadback = null; return;
    }
    const current = JSON.parse(this.liveSignature());
    let baseline;
    try { baseline = JSON.parse(this.baseline); } catch { /* Preserve unknown comparison baselines. */ }
    const locate = (records, entry) => {
      if (!Array.isArray(records)) return;
      const row = records.find(row => Array.isArray(row) && (entry.kind === 'planning'
        ? row[0] === 'planning' && row[1] === entry.key
        : String(row[0] ?? '') === entry.id && row[1] === entry.key));
      return entry.kind === 'field' ? row?.[3]?.find(field => field[0] === entry.field && field[1] === entry.entity) : row;
    };
    let changed = false;
    for (const [key, entry] of pending.values) {
      const reported = locate(current, entry);
      if (!reported) { pending.values.delete(key); continue; }
      if (reported[2] !== entry.expected) continue;
      // Advance only values from our own submission, never the new local draft.
      const before = locate(baseline, entry);
      if (before && before[2] !== entry.expected) { before[2] = entry.expected; changed = true; }
      pending.values.delete(key);
    }
    if (changed) this.baseline = JSON.stringify(baseline);
    if (!pending.values.size) this._submittedReadback = null;
  }
  updateDirty() {
    // A new edit starts from the latest readback of the previously submitted job.
    if (this._draftSubmitted) this.baseline = this.liveSignature();
    this._draftSubmitted = false;
    const live = this.model.rooms.filter(r => !r.excluded && r.available && roomKey(r) && this.adapter.roomSelectionState(this._hass, r.entity, r) === 'on').map(roomKey);
    this.dirty = Object.keys(this.settingDraft).length > 0 || Object.keys(this.planningDraft ?? {}).length > 0 || JSON.stringify(this.selected) !== JSON.stringify(live);
  }
  update() {
    if (!this.config || !this._hass) return;
    const previous = this.model;
    this.model = this.getModel();
    if (this.adapter.resetDraftOnContextChange && this.initialized
      && this.draftContext !== this.adapter.roomContext(this._hass,this.config.entity,this.registry)) {
      this.retireRoomPlan();
      this.resetDraft(false); this.expanded.clear();
      const start = this._zoneStart;
      // Missing map telemetry may change room discovery during reconnect, but
      // must not discard the accepted zone plan while its context is inconclusive.
      if (!start || this.requestedPlan!==start.plan || !this.fullscreenStartContextMatches(start)) this.requestedPlan = null;
    }
    if (this.zoneDraft?.calibration && String(this.adapter.mapId(this._hass,this.config.entity,this.registry)) !== String(this.zoneDraft.calibration.map_id)) {
      this.zoneDraft = null;
    }
    // Preserve a local selection across entity renames using the robot's room ID.
    if (this.dirty && previous && this.draftContext === this.adapter.roomContext(this._hass, this.config.entity, this.registry)) this.selected = this.selected.map(entity => {
      const id = previous.rooms.find(r => roomKey(r) === entity)?.roomId;
      const matches = this.model.rooms.filter(r => id && r.roomId === id);
      return matches.length === 1 ? roomKey(matches[0]) : entity;
    });
    const reported = this.adapter.cleaningView(this._hass, this.config.entity, false, this.registry);
    this.reconcileFullscreenStartConfirmation(reported);
    this.reconcileRoomStart(reported);
    this.retireFullscreenStartWarning(reported);
    if (reported.active || this.busy || this.pendingStart
        || (this._cleaningEstimate && this.adapter.estimateTelemetry?.(this._hass,this.config.entity)?.holdForDock)) this.clearSessionEnd();
    if (this.isReportedCleaning(reported)) {
      this.clearPendingStart(); this.sessionObserved = true;
    } else if (!reported.active && !this.busy && !this.pendingStart && (this.sessionObserved || this._cleaningEstimate)
        && !(this._cleaningEstimate && this.adapter.estimateTelemetry?.(this._hass,this.config.entity)?.holdForDock)) {
      this.deferSessionEnd();
      this.message = ''; this.error = false;
    }
    if (this.model.rooms.length) this.lastRooms = this.model.rooms;
    else if (!this.adapter.hasRoomList(this._hass, this.config.entity)) this.model.rooms = (this.lastRooms ?? []).map(r => ({ ...r, available: false }));
    this.reconcileSubmittedReadback();
    if ((!this.initialized || !this.dirty) && !this.view.active && !this.busy && this.model.rooms.length) {
      this.resetDraft(false); this.initialized = true;
    }
    this.refreshHaZoneSchedules();
    this.refreshSavedZones();
    this.reconcileSavedZones();
    this.reconcileScheduleConfirmation();
    this.reconcileSettingSwitch();
    this.reconcileMapSwitch();
    this.updateCleaningEstimate();
    this.render();
  }
  onChange(event) {
    if (this._mapRequest) return;
    if (event.target.dataset.scheduleToggle !== undefined) {
      this.submitSchedule(this.scheduleByToken(event.target.dataset.scheduleToggle)?.id, event.target.checked); return;
    }
    if (this.scheduleDialog) { this.scheduleInput(event); return; }
    if (event.target.dataset.robotSetting) {
      const el = event.target;
      const value = el.localName === 'ha-switch' ? el.checked : el.type === 'range' ? Number(el.value) : el.value;
      el.blur(); this.setRobotSetting(el.dataset.robotSetting, value); return;
    }
    if (event.target.dataset.station) {
      const el = event.target;
      const value = el.localName === 'ha-switch' || el.type === 'checkbox' ? el.checked : el.value;
      el.blur(); this.setStationSetting(el.dataset.station, value); return;
    }
    if (this.busy || this.view.active) return;
    const el = event.target;
    if (el.dataset.planningSetting) {
      const field = this.planningSettings().find(field => field.key === el.dataset.planningSetting);
      const index = Number(el.value);
      const value = el.type === 'range' ? Number.isInteger(index) ? field?.options[index] : undefined : el.value;
      if (!field?.available || !field.options.includes(value)) return;
      this.planningDraft ??= {};
      if (value === field.value) delete this.planningDraft[field.key];
      else this.planningDraft[field.key] = value;
      if (el.type !== 'range') el.blur();
    } else if (el.dataset.room) {
      this.selected = this.selected.filter(id => id !== el.dataset.room);
      if (el.checked) this.selected.push(el.dataset.room);
    } else if (el.dataset.setting && el.dataset.roomId) {
      const room = this.model.rooms.find(r => r.roomId === el.dataset.roomId);
      const field = room?.settings?.[el.dataset.setting];
      const value = el.type === 'range' ? field?.options[Number(el.value)] : el.value;
      if (!field?.available || (!field.options.includes(value) && !(field.alwaysWrite && value === ''))) return;
      const values = this.settingDraft[room.roomId] ??= {};
      if ((value === field.value && !field.alwaysWrite) || value === '') delete values[el.dataset.setting];
      else values[el.dataset.setting] = value;
      if (!Object.keys(values).length) delete this.settingDraft[room.roomId];
      // Release the native select before rendering to avoid restoring its picker focus.
      el.blur();
    }
    else return;
    this.updateDirty(); this.message = ''; this.error = false; this.render();
  }
  onClick(event) {
    if (this.mapClick(event) || this._mapRequest) return;
    if (this.savedZonesClick(event)) return;
    if (this.scheduleClick(event)) return;
    if (event.target.matches?.('input[type=range][data-setting]')
      && this.model.rooms.find(room => room.roomId === event.target.dataset.roomId)?.settings?.[event.target.dataset.setting]?.alwaysWrite) {
      this.onChange(event); return;
    }
    if (event.target.classList?.contains("consumables-overlay")) { this.toggleConsumables(false); return; }
    const el = event.target.closest('button, ha-button');
    if (el?.dataset.action === 'dismiss-notice') {
      this._dismissedNotice = this._noticeText;
      this.updateHeaderNotice();
      const target = ['.robot-warning', '.consumables-info'].map(selector => this.shadowRoot.querySelector(selector))
        .find(control => control && !control.disabled && !control.closest('[hidden], [inert]')
          && control.getClientRects().length && getComputedStyle(control).visibility === 'visible');
      target?.focus({ preventScroll: true });
      return;
    }
    if (['dismiss-fault', 'open-fault'].includes(el?.dataset.action)) {
      this._headerFaultDismissed = el.dataset.action === 'dismiss-fault';
      this.updateStatus();
      const focusTarget = !this._headerFaultDismissed ? '.header-fault .header-fault-close'
        : this.shadowRoot.querySelector('.header-notice')?.hidden === false
          ? '[data-action="dismiss-notice"]' : '.robot-warning';
      this.shadowRoot.querySelector(focusTarget)?.focus({ preventScroll: true });
      return;
    }
    if (el?.dataset.stationAction) {
      if (!el.disabled && !el.hasAttribute('disabled')) this.setStationSetting(el.dataset.stationAction, undefined, true);
      return;
    }
    if (el?.dataset.action === 'consumables') { this.toggleConsumables(true); return; }
    if (el?.dataset.action === 'close-consumables') { this.toggleConsumables(false); return; }
    if (el?.dataset.infoTab) { this.infoTab = el.dataset.infoTab; this.updateConsumables(); return; }
    if (this.consumablesOpen) return;
    if (!el || el.disabled || this.busy || this.controlBusy) return;
    if (this.scheduleSending && !(this.view.active && ['pause','start','return_to_base'].includes(el.dataset.control))) return;
    if (el.dataset.option !== undefined) {
      this.onChange({ target: { dataset: el.dataset, value: el.dataset.option, blur() {} } });
      return;
    }
    if (['zones','rooms','schedules'].includes(el.dataset.action) && !this.view.active) {
      if (el.dataset.action === 'zones' && !this.supportsZone) return;
      if (el.dataset.action === 'schedules' && !this.getScheduleState().supported) return;
      const zone = this.zonePlanner();
      if (zone?.sending) return;
      if (zone) this.zoneDraft = zone.snapshot();
      this.zoneView = el.dataset.action === 'zones'; this.schedulesView = el.dataset.action === 'schedules'; this.retireRoomPlan(); this.requestedPlan = null; this.render(); return;
    }
    if (el.dataset.control) { this.control(el.dataset.control); return; }
    if (this.view.active) return;
    if (el.dataset.expand !== undefined) {
      const id = el.dataset.expand;
      if (this.expanded.has(id)) this.expanded.delete(id);
      else {
        if (this.config.theme === 'modern') this.expanded.clear();
        this.expanded.add(id);
      }
    } else if (el.dataset.action === 'reset') this.resetDraft();
    else if (el.dataset.action === 'start') { this.start(); return; }
    else if (el.dataset.action === 'save') { this.save(); return; }
    this.render();
  }
  async start() {
    if (this._mapRequest) return;
    if (this._previewDialog || this.busy || this.view.active || !this.isConnected) return;
    if (this._zoneStart) this.failFullscreenStart(this._zoneStart);
    this.retireRoomPlan();
    this.clearSessionEnd();
    this.clearCleaningEstimate();
    this.sessionObserved = false;
    this.busy = true; this.error = false;
    const config = this.config, context = this.draftContext;
    const detachRevision = this._detachRevision ?? 0;
    let request;
    try {
      if (this.registryError) throw new UiError(this.registryError);
      const model = this.getModel();
      const planning = this.getRoomPlanningState(model);
      if (!planning.supportsStart || !planning.canStart) throw new UiError(planning.notice || model.startBlockReason || this.adapter.startBlockReason(this._hass, config.entity, this.registry) || 'This action is not available for the current robot state.');
      const submitted = {selected:[...this.selected], settings:structuredClone(this.settingDraft), planning:structuredClone(this.planningDraft ?? {})};
      const estimateMinutes = this.adapter.planningEstimate?.({hass:this._hass,registry:this.registry,config,model,selected:submitted.selected,draft:submitted.settings});
      // Keep this request visible while the integration call is pending; the
      // robot can report an active session before callService resolves.
      this.requestedPlan = { rooms: this.selected.map(entity => {
        const room = model.rooms.find(candidate => roomKey(candidate) === entity);
        return { entity_id: room?.entity, room_id: room?.roomId, name: room?.name ?? entity };
      }) };
      request=this._roomStart={config,entity:config.entity,adapter:this.adapter.id,mapId:this.fullscreenStartMapId(),
        detach:detachRevision,plan:this.requestedPlan,accepted:false,progress:this.adapter.roomStartMessage ?? 'Start clean'};
      this.message = request.progress; this.render();
      const plan = await this.adapter.sendRoomDraft({ hass: this._hass, model, config, selected: submitted.selected, draft: submitted.settings,
        planningDraft:submitted.planning, start: true, context, registry:this.registry,
        getCurrent:() => ({ hass:this._hass, registry:this.registry, config:this.config,
          active:this.isConnected && !this._previewDialog && (this._detachRevision ?? 0) === detachRevision
            && this._roomStart===request && !request.invalidated }) });
      if (this.config !== config || !this.isConnected || this._roomStart!==request || request.invalidated
          || this.requestedPlan!==request.plan) return;
      if (context !== this.adapter.roomContext(this._hass, config.entity, this.registry)) {
        // The command may already be accepted; clear only its stale presentation.
        this.retireRoomPlan(request);
        return;
      }
      this._submittedReadback = this.captureSubmittedReadback(model, submitted);
      this.settingDraft = {}; this.planningDraft = {};
      this.requestedPlan = request.plan = plan; request.accepted=true;
      const reported = this.adapter.cleaningView(this._hass,config.entity,false,this.registry);
      this.reconcileRoomStart(reported);
      if (this._roomStart===request) this.beginCleaningEstimate(estimateMinutes);
      if (this._roomStart===request) this.sessionObserved ||= this.isReportedCleaning(reported,config.entity);
      if (this._roomStart===request && !this.sessionObserved) {
        this.pendingStart = true;
        this._startTimer = setTimeout(() => {
          if (this._roomStart!==request || this.requestedPlan!==request.plan) return;
          this.pendingStart = false;
          if (!this.sessionObserved && !this.isReportedCleaning(this.adapter.cleaningView(this._hass, config.entity, false, this.registry),config.entity)) {
            this.retireRoomPlan(request); this.error = true;
            this.message = 'The start was sent, but the robot has not reported an active session. Check its status before trying again.';
          }
          this.update();
        }, 30000);
      }
      if (this.message===request.progress) this.message = '';
      this.dirty = true;
      // Retain the submitted room order without warning about its own readback.
      this._draftSubmitted = true;
      this.baseline = this.liveSignature();
      this.reconcileSubmittedReadback();
    } catch (error) {
      if (request && (this._roomStart!==request || request.invalidated)) return;
      if (!this.adapter.cleaningView(this._hass, config.entity, false, this.registry).active) {
        if (request) this.retireRoomPlan(request); else this.requestedPlan = null;
      } else this.clearRoomStart(request);
      this.error = true;
      if (this.config === config) this.message = uiMessage('{error} No automatic retry will be made.', { error });
    } finally { this.busy = false; this.render(); }
  }
  async save() {
    if (this._mapRequest) return;
    if (this._previewDialog || this.busy || this.view.active || !this.isConnected) return;
    const config = this.config, context = this.draftContext, draft = structuredClone(this.settingDraft);
    const detachRevision = this._detachRevision ?? 0;
    this.busy = true; this.saving = true; this.error = false;
    const progress = 'Saving room settings …';
    this.message = progress; this.render();
    try {
      const model = this.getModel(), planning = this.getRoomPlanningState(model);
      if (!planning.supportsSave || !planning.canSave) throw new UiError(planning.notice || 'This action is not available for the current robot state.');
      const plan = await this.adapter.sendRoomDraft({ hass: this._hass, model, config, draft, context, registry:this.registry,
        getCurrent:() => ({hass:this._hass,registry:this.registry,config:this.config,
          active:this.isConnected && !this._previewDialog && (this._detachRevision ?? 0) === detachRevision}) });
      const deadline = Date.now() + 6000;
      while (true) {
        if (this.config !== config || !this.isConnected || (this._detachRevision ?? 0) !== detachRevision) return;
        if (context !== this.adapter.roomContext(this._hass, config.entity, this.registry)) {
          if (this.message === progress) this.message = '';
          return;
        }
        const model = this.getModel();
        if (plan.settingsConfirmed) break;
        if (Object.entries(draft).every(([id, fields]) => Object.entries(fields).every(([key, value]) => model.rooms.find(r => r.roomId === id)?.settings?.[key]?.value === value))) break;
        if (Date.now() >= deadline) throw new UiError('Save was sent, but Home Assistant has not reflected all values yet. The draft was kept; check the robot before retrying.');
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      this.settingDraft = {}; this.model = this.getModel(); this.updateDirty();
      this.baseline = this.liveSignature();
      this.message = plan.settingsConfirmed ? 'Settings saved. Room selection remains local.'
        : 'Settings sent. Home Assistant values updated. Room selection remains local.';
    } catch (error) {
      if (this.config === config && this.isConnected && (this._detachRevision ?? 0) === detachRevision
        && context === this.adapter.roomContext(this._hass,config.entity,this.registry)) { this.error = true; this.message = error; }
    } finally {
      if (this.message === progress) this.message = '';
      this.busy = false; this.saving = false; this.render();
    }
  }
  canControl(action) {
    return this.adapter.vacuumEntries(this.registry ?? [], this._hass).some(entry => entry.entity_id === this.config.entity)
      && this.adapter.canControl(this._hass, this.config.entity, action, this.registry);
  }
  async control(action) {
    if (this._previewDialog || this.busy || this.controlBusy || !this.isConnected || !this.canControl(action)) return;
    const entity = this.config.entity;
    this.controlBusy = true; this.message = ''; this.error = false; this.render();
    try {
      await this.adapter.controlCleaning(this._hass, entity, action, this.registry);
      if (this.config.entity !== entity) return;
      this.message = '';
    } catch (error) {
      if (this.config.entity === entity) { this.error = true; this.message = error; }
    } finally { this.controlBusy = false; this.render(); }
  }
  consumablesHtml() {
    return `<div class="consumables-overlay" hidden><section class="consumables-panel" role="dialog" aria-modal="true" aria-label="${this.ht("Robot information")}"><div class="info-toolbar"><div class="info-tabs" role="tablist" aria-label="${this.ht("Robot information")}"><button id="tab-station" role="tab" data-info-tab="station" aria-controls="panel-station">${this.ht("Station")}</button><button id="tab-robot" role="tab" data-info-tab="robot" aria-controls="panel-robot">${this.ht("Robot")}</button><button id="tab-consumables" role="tab" data-info-tab="consumables" aria-controls="panel-consumables" title="${this.ht("Consumables")}">${this.ht("Supplies")}</button></div><button class="consumables-close" data-action="close-consumables" data-focus="consumables-close" aria-label="${this.ht("Close information")}"><ha-icon icon="mdi:close" aria-hidden="true"></ha-icon></button></div><div id="panel-station" role="tabpanel" aria-labelledby="tab-station"><div class="station-rows"></div><p class="station-message notice" role="status" aria-live="polite"></p></div><div id="panel-robot" role="tabpanel" aria-labelledby="tab-robot" hidden><div class="robot-settings"></div><p class="robot-message notice error" role="status" hidden></p></div><div id="panel-consumables" role="tabpanel" aria-labelledby="tab-consumables" hidden><div class="consumables-rows"></div></div></section></div>`;
  }
  toggleConsumables(open) {
    this.consumablesOpen = open;
    if (open) { this.infoTab = this.adapter.infoTabs?.[0] ?? 'station'; this.robotMessage = ''; this._robotMessageContext = {}; }
    this.updateConsumables();
    this.shadowRoot.querySelector(open ? '.consumables-close' : '.consumables-info')?.focus();
  }
  updateConsumables() {
    const root = this.shadowRoot;

    const rows = this.adapter.consumableStatus(this._hass, this.registry, this.config.entity).filter(row => row.supported);
    const settings = this.adapter.stationSettings(this._hass, this.registry, this.config.entity).filter(field => field.supported);
    const solution = rows.find(row => row.type === 'cleaningSolution');
    this.updateStationSettings(settings, solution?.refillStatus);
    this.updateRobotSettings();
    const warning = rows.some(row => row.level === 'low');
    const button = root.querySelector('.consumables-info');
    button.hidden = this.adapter.infoTabs?.length === 0;
    button.classList.toggle('attention', warning);
    root.querySelector('#tab-consumables').classList.toggle('attention', warning);
    button.setAttribute('aria-label', this.t(warning ? 'Consumables: replacement needed soon' : 'Robot information'));
    button.title = this.t(warning ? 'Consumables: replacement needed soon' : 'Robot information');
    button.setAttribute('aria-expanded', String(!!this.consumablesOpen));
    root.querySelector('.consumables-overlay').hidden = !this.consumablesOpen;
    root.querySelector('.planner-content').inert = !!this.consumablesOpen || !!this.scheduleDialog || !!this.savedZonesOpen;
    const content = rows.map(row => {
      if (row.type === 'cleaningSolution') {
        const ready = row.text === 'Ready to use', refill = row.text === 'Refill required';
        const setting = settings.find(field => field.key === 'cleaning_solution');
        const usage = setting?.available ? (setting.value === 'on' ? 'Enabled' : 'Disabled') : 'Status unavailable';
        const icon = ready ? 'mdi:check' : refill ? 'mdi:water-alert-outline' : 'mdi:help-circle-outline';
        return `<div class="consumable-row consumable-solution"><div class="consumable-label"><span>${this.ht(row.name)}</span><span class="consumable-value">${this.ht(usage)}</span></div><span class="consumable-chip ${ready ? 'ready' : refill ? 'refill' : 'unknown'}"><ha-icon icon="${icon}" aria-hidden="true"></ha-icon><span>${row.remaining === null ? this.ht(row.text) : this.ht('{percent}% remaining', { percent: row.remaining })}</span></span></div>`;
      }
      return `<div class="consumable-row"><div class="consumable-label"><span>${this.ht(row.name)}</span><span class="consumable-value">${row.remaining === null ? this.ht(row.text) : this.ht('{percent}% remaining', { percent: row.remaining })}</span></div>${row.remaining === null ? '' : `<div class="consumable-track" role="meter" aria-label="${this.ht('{name} remaining life', { name: this.t(row.name) })}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${row.remaining}"><span class="consumable-fill ${row.level}" style="width:${row.remaining}%"></span></div>`}</div>`;
    }).join('');
    const host = root.querySelector('.consumables-rows');
    if (host.innerHTML !== content) host.innerHTML = content;
    if (this.consumablesOpen && !root.querySelector('.consumables-panel').contains(root.activeElement)) root.querySelector('.consumables-close').focus();
  }
  settingSwitchHtml(group, field, attrs) {
    const request = this._settingSwitchRequest;
    const pending = request?.group === group && request.key === field.key;
    return `<span class="setting-switch ${pending ? 'pending' : ''}" aria-busy="${pending}"><ha-switch ${attrs} ${field.value === 'on' ? 'checked' : ''}></ha-switch>${pending ? `<span class="setting-switch-spinner" role="status" aria-label="${this.ht('Updating setting …')}"></span>` : ''}</span>`;
  }
  settingSwitchCurrent(request) {
    return this.isConnected && !request.cancelled && this.config === request.config && this._detachRevision === request.detach;
  }
  settingSwitchConfirmed(request) {
    const fields = request.group === 'robot' ? this.adapter.robotSettings(this._hass,this.registry,this.config.entity)
      : this.adapter.stationSettings(this._hass,this.registry,this.config.entity);
    return switchSettingConfirmed(this._hass,this.registry,fields.find(field => field.key === request.key),request);
  }
  settingSwitchMessage(request, message, error = false) {
    if (request.group === 'robot') {
      if (request.messageContext !== this._robotMessageContext) return false;
      this.robotMessage = message;
    } else { this.stationMessage = message; this.stationError = error; }
    return true;
  }
  cancelSettingSwitch() {
    const request = this._settingSwitchRequest;
    if (request) {
      request.cancelled = true; request.confirm?.('cancelled'); clearTimeout(request.timer);
      this._settingSwitchRequest = null; this.stationBusy = false;
    }
    this._settingSwitchUnconfirmed = {};
  }
  reconcileSettingSwitch() {
    const request = this._settingSwitchRequest;
    if (request?.confirm && this.settingSwitchCurrent(request) && this.settingSwitchConfirmed(request)) request.confirm('confirmed');
    for (const [group,late] of Object.entries(this._settingSwitchUnconfirmed ?? {})) {
      const message = group === 'robot' ? this.robotMessage : this.stationMessage;
      if (!this.settingSwitchCurrent(late.request) || message !== late.notice) { delete this._settingSwitchUnconfirmed[group]; continue; }
      if (this.settingSwitchConfirmed(late.request)) {
        this.settingSwitchMessage(late.request,''); delete this._settingSwitchUnconfirmed[group];
      }
    }
  }
  waitForSettingSwitch(request) {
    if (this.settingSwitchConfirmed(request)) return Promise.resolve('confirmed');
    return new Promise(resolve => {
      request.confirm = result => { clearTimeout(request.timer); request.confirm = null; resolve(result); };
      request.timer = setTimeout(() => request.confirm?.('timeout'),10000);
    });
  }
  async sendSettingSwitch(group, field, value, send) {
    const entry = this.registry.find(row => row.entity_id === field.entity);
    const request = {group,key:field.key,entity:field.entity,value:value ? 'on' : 'off',
      uniqueId:entry?.unique_id,deviceId:entry?.device_id,platform:entry?.platform,
      config:this.config,detach:this._detachRevision,messageContext:this._robotMessageContext};
    this._settingSwitchRequest = request; this.stationBusy = true;
    this._settingSwitchUnconfirmed ??= {}; delete this._settingSwitchUnconfirmed[group];
    this.settingSwitchMessage(request,''); this.updateConsumables();
    try {
      await send();
      if (!this.settingSwitchCurrent(request)) return;
      const result = await this.waitForSettingSwitch(request);
      if (!this.settingSwitchCurrent(request) || result === 'cancelled') return;
      if (result === 'timeout' && !this.settingSwitchConfirmed(request)) {
        const notice = uiMessage('The setting change has not been confirmed by Home Assistant. Check the robot before trying again.');
        if (this.settingSwitchMessage(request,notice,true)) this._settingSwitchUnconfirmed[group] = {request,notice};
      }
    } catch (error) {
      if (this.settingSwitchCurrent(request)) this.settingSwitchMessage(request,error,true);
    } finally {
      if (this._settingSwitchRequest === request) {
        this._settingSwitchRequest = null; this.stationBusy = false;
        if (this.settingSwitchCurrent(request)) {
          this.updateConsumables();
          if (this.consumablesOpen && this.infoTab === group && this.shadowRoot.activeElement?.classList.contains('consumables-close')) {
            const attr = group === 'robot' ? 'data-robot-setting' : 'data-station';
            this.shadowRoot.querySelector(`ha-switch[${attr}="${request.key}"]:not([disabled])`)?.focus({preventScroll:true});
          }
        }
      }
    }
  }
  async setRobotSetting(key, value) {
    if (this._mapRequest) return;
    if (this._previewDialog || this.stationBusy || this.busy || this.controlBusy || !this.consumablesOpen) return;
    const field = this.adapter.robotSettings(this._hass, this.registry, this.config.entity).find(field => field.key === key);
    if (field?.domain === 'switch' && field.available && field.enabled !== false && typeof value === 'boolean') {
      return this.sendSettingSwitch('robot',field,value,() => this.adapter.changeRobotSetting(this._hass,this.registry,this.config.entity,key,value));
    }
    this.stationBusy = true; this.robotMessage = ''; this.updateConsumables();
    const context = this._robotMessageContext;
    try { await this.adapter.changeRobotSetting(this._hass, this.registry, this.config.entity, key, value); }
    catch (error) { if (context === this._robotMessageContext) this.robotMessage = error; }
    finally { this.stationBusy = false; this.updateConsumables(); }
  }
  updateRobotSettings() {
    const fields = this.adapter.robotSettings(this._hass, this.registry, this.config.entity);
    const html = [['voice_prompts','volume'], ['child_lock'], ['do_not_disturb','do_not_disturb_start','do_not_disturb_end']].map(keys => {
      const rows = fields.filter(f => keys.includes(f.key) && f.supported).map(f => {
        const disabled = this._previewDialog || this.stationBusy || this.busy || this.controlBusy || !f.available || !f.enabled;
        const attrs = `data-robot-setting="${f.key}" aria-label="${this.ht(f.label)}" ${disabled ? 'disabled' : ''}`;
        const control = f.domain === 'switch' ? this.settingSwitchHtml('robot',f,attrs)
          : f.domain === 'number' ? `<div class="robot-volume"><input type="range" min="0" max="100" step="10" value="${f.available ? Number(f.value) : 0}" ${attrs}><output>${f.available ? `${Number(f.value)}%` : '?'}</output></div>`
          : `<input type="time" step="60" value="${f.available ? escapeHtml(f.value.slice(0,5)) : ''}" ${attrs}>`;
        return `<label class="station-row robot-row ${disabled ? 'robot-disabled' : ''}"><span>${this.ht(f.label)}</span>${control}</label>`;
      }).join('');
      return rows ? `<div class="robot-group">${rows}</div>` : '';
    }).join('');
    const host = this.shadowRoot.querySelector('.robot-settings');
    if (host._html !== html) { host.innerHTML = html; host._html = html; }
    const message = this.shadowRoot.querySelector('.robot-message');
    message.textContent = this.t(this.robotMessage || ''); message.hidden = !this.robotMessage;
  }
  async setStationSetting(key, value, action = false) {
    if (this._mapRequest) return;
    if (this._previewDialog || this.stationBusy || this.busy || this.controlBusy || !this.consumablesOpen) return;
    const field = !action && this.adapter.stationSettings(this._hass, this.registry, this.config.entity).find(field => field.key === key);
    if (field?.domain === 'switch' && field.available && typeof value === 'boolean') {
      return this.sendSettingSwitch('station',field,value,() => this.adapter.changeStationSetting(this._hass,this.registry,this.config.entity,key,value));
    }
    const entity = this.config.entity;
    this.stationBusy = true; this.stationMessage = ''; this.stationError = false;
    this.updateConsumables();
    try {
      if (action) await this.adapter.pressStationAction(this._hass, this.registry, entity, key);
      else await this.adapter.changeStationSetting(this._hass, this.registry, entity, key, value);
    } catch (error) {
      if (this.config.entity === entity) { this.stationMessage = error; this.stationError = true; }
    } finally { this.stationBusy = false; this.updateConsumables(); }
  }
  updateStationSettings(settings, refillStatus) {
    const root = this.shadowRoot;
    const allowedTabs = this.adapter.infoTabs ?? ['station', 'robot', 'consumables'];
    const tab = allowedTabs.includes(this.infoTab) ? this.infoTab : allowedTabs[0];
    this.infoTab = tab;
    for (const name of ['station', 'robot', 'consumables']) {
      const button = root.querySelector(`[data-info-tab="${name}"]`);
      button.hidden = !allowedTabs.includes(name);
      button.setAttribute('aria-selected', String(tab === name));
      button.tabIndex = tab === name ? 0 : -1;
      root.querySelector(`#panel-${name}`).hidden = tab !== name;
    }
    const indicators = Object.fromEntries(settings.map(field => [field.key, stationIndicator(field, refillStatus, this.language)]));
    const bar = root.querySelector('.station-indicators');
    const hidden = this.config.hidden_status_items;
    const barHtml = STATUS_BAR_ITEMS.filter(([key]) => !hidden.includes(key)).map(([key]) => indicators[key] || '').join('');
    const batteryVisible = !hidden.includes('battery');
    root.querySelector('.battery').hidden = !batteryVisible;
    root.querySelector('.station-status-bar').hidden = !this.config.show_status_bar || (!barHtml && !batteryVisible);
    if (bar._html !== barHtml) { bar.innerHTML = barHtml; bar._html = barHtml; }
    const html = settings.map(field => {
      const disabled = !!this._previewDialog || !field.available || this.stationBusy || this.busy || this.controlBusy;
      const attrs = `data-station="${field.key}" aria-label="${this.ht(field.label)}" ${disabled ? 'disabled' : ''}`;
      const control = field.domain === 'switch'
        ? this.settingSwitchHtml('station',field,attrs)
        : `<select ${attrs}>${!field.options.includes(field.value) ? `<option value="">${this.ht("Unavailable")}</option>` : ''}${field.options.map(v => `<option value="${escapeHtml(v)}" ${v === field.value ? 'selected' : ''}>${this.ht(v)}</option>`).join('')}</select>`;
      return `<label class="station-row ${field.domain}"><span class="station-label">${indicators[field.key]}<span>${this.ht(field.label)}${!field.available ? `<small>${this.ht("Unavailable")}</small>` : ''}</span></span>${control}</label>`;
    }).join('');
    const actions = this.adapter.stationActions(this._hass, this.registry, this.config.entity).filter(action => action.supported).map(action => {
      const disabled = !!this._previewDialog || !action.available || this.stationBusy || this.busy || this.controlBusy;
      return `<div class="station-row station-action"><span>${this.ht(action.label)}${!action.available ? `<small>${this.ht("Unavailable")}</small>` : ''}</span><ha-button appearance="plain" size="s" data-station-action="${action.key}" aria-label="${this.ht(action.label)}" ${disabled ? 'disabled' : ''}>${this.ht("Press")}</ha-button></div>`;
    }).join('');
    const content = html + actions;
    const host = root.querySelector('.station-rows');
    if (host._stationHtml !== content) { host.innerHTML = content; host._stationHtml = content; }
    const message = root.querySelector('.station-message');
    message.textContent = this.t(this.stationMessage);
    message.hidden = !this.stationMessage;
    message.classList.toggle('error', !!this.stationError);
  }
  headerHtml() {
    const name = this.adapter.robotTelemetry(this._hass, this.config.entity, undefined, this.registry).name;
    const subtitle = typeof name === 'string' && name.trim() ? name : this.config.entity;
    const illustrated = this.config.header_icon_style === 'integration' && this.adapter.supportsIntegrationIcon !== false;
    return `<header><div class="station-status-bar"><div class="station-indicators"></div><div class="battery" role="img"><svg viewBox="0 0 32 20" aria-hidden="true"><rect x="1" y="3" width="26" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><rect x="29" y="7" width="3" height="6" rx="1" fill="currentColor"/><rect class="battery-fill" x="4" y="6" width="0" height="8" rx="1" fill="currentColor"/><path class="battery-bolt" d="M17 1 9 11h6l-2 8L23 8h-7Z" fill="var(--dp-bg)" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" hidden/></svg><span class="battery-value" aria-hidden="true" hidden></span></div></div><div class="header-main"><div class="robot ${illustrated ? 'robot-integration' : ''}">${illustrated ? `<svg class="robot-illustration" viewBox="0 0 50 50" aria-hidden="true"><defs><radialGradient id="robot-beam-gradient" gradientUnits="userSpaceOnUse" cx="25" cy="25" r="46"><stop offset=".40" stop-color="#39ff14" stop-opacity=".75"/><stop offset=".62" stop-color="#65ff39" stop-opacity=".42"/><stop offset=".85" stop-color="#65ff39" stop-opacity=".12"/><stop offset="1" stop-color="#65ff39" stop-opacity="0"/></radialGradient><filter id="robot-beam-soft" x="-35%" y="-20%" width="170%" height="150%"><feGaussianBlur stdDeviation="1.2"/></filter></defs><path class="robot-beam" d="M25 25 L2 -15 Q25 -27 48 -15 Z" fill="url(#robot-beam-gradient)" filter="url(#robot-beam-soft)" hidden/><circle cx="25" cy="26" r="22" fill="#000" opacity=".18"/><circle cx="25" cy="25" r="21" fill="#3a3a40" stroke="#e7e9ed" stroke-width="1.5"/><circle cx="25" cy="25" r="18" fill="#45454e"/><path class="robot-bumper" d="M6.8 14.5 A21 21 0 0 1 43.2 14.5" fill="none" stroke="#64646d" stroke-width="4"/><circle cx="25" cy="17" r="6" fill="#c8c8cd"/><circle cx="25" cy="17" r="2.6" fill="#39ff14"/><rect class="robot-dock" x="9" y="44" width="32" height="7" rx="2.5" fill="#3a3a40" stroke="#c8c8cd" stroke-width="1.2" hidden/></svg>` : '<ha-icon icon="mdi:robot-vacuum"></ha-icon>'}${this.config.theme === 'modern' ? `<button class="robot-warning" data-action="open-fault" aria-label="${this.ht('Show robot error')}" hidden><ha-icon icon="mdi:alert" aria-hidden="true"></ha-icon></button>` : ''}</div><div class="header-title"><h2>${escapeHtml(this.config.title || this.t('Plan a clean'))}</h2><p>${escapeHtml(subtitle)}</p></div><div class="header-buttons">${this.mapPickerHtml()}<button class="consumables-info" data-action="consumables" data-focus="consumables-info" aria-label="${this.ht("Consumables")}" aria-haspopup="dialog" aria-expanded="false" title="${this.ht("Consumables")}">${this.ht("Info")}</button></div>${this.config.theme === 'modern' ? `<section class="header-fault" aria-label="${this.ht('Robot needs attention')}" hidden><div class="header-fault-copy" tabindex="0" role="status"><strong>${this.ht('Robot needs attention')}</strong><p class="header-fault-detail"></p></div><button class="header-fault-close" data-action="dismiss-fault" aria-label="${this.ht('Dismiss error message')}"><ha-icon icon="mdi:close" aria-hidden="true"></ha-icon></button></section>` : ''}<section class="header-notice" hidden><div class="header-notice-copy" role="status" aria-live="polite"></div><button class="header-fault-close" data-action="dismiss-notice" aria-label="${this.ht('Close')}"><ha-icon icon="mdi:close" aria-hidden="true"></ha-icon></button></section></div></header>`;
  }
  updateBattery() {
    const vacuum = this.adapter.robotTelemetry(this._hass, this.config.entity, this.model.cameraEntity, this.registry);
    const cleaning = vacuum.cleaning;
    const bumper = this.shadowRoot.querySelector('.robot-bumper');
    if (bumper) {
      const connected = this._hass?.connected !== false && vacuum.available;
      const color = vacuum.bumperColor;
      const validColor = typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color);
      // HA's error state already excludes informational robot fault codes.
      const phase = !connected ? 'unavailable' : vacuum.state === 'error' ? 'fault'
        : vacuum.state === 'paused' ? 'paused' : cleaning ? 'cleaning' : 'idle';
      bumper.dataset.state = phase;
      bumper.classList.toggle('pulsing', phase === 'fault' || phase === 'paused');
      bumper.setAttribute('stroke', phase === 'cleaning' && validColor ? color
        : phase === 'unavailable' || phase === 'cleaning' ? '#cdcdd4' : '#64646d');
    }
    this.shadowRoot.querySelector('.robot-beam')?.toggleAttribute('hidden', !cleaning);
    this.shadowRoot.querySelector('.robot-dock')?.toggleAttribute('hidden', this._hass?.states?.[this.config.entity]?.state !== 'docked');
    const state = this.adapter.batteryStatus(this._hass, this.model);
    const element = this.shadowRoot.querySelector('.battery');
    element.dataset.level = state.level;
    const battery = state.percent === null ? this.t('Battery level unavailable') : this.t('Battery: {percent}%', { percent: state.percent });
    const charge = this._hass?.states?.[this.model.chargingEntity];
    const charging = this._hass?.connected !== false && available(charge) && ['on', 'off'].includes(charge.state) ? this.t(charge.state === 'on' ? 'Charging' : 'Not charging') : this.t('Charging status unavailable');
    const label = this.t('{battery}. {charging}.', { battery, charging });
    element.title = label; element.setAttribute('aria-label', label);
    const percentage = element.querySelector('.battery-value');
    percentage.hidden = !this.config.show_battery_percentage || state.percent === null;
    percentage.textContent = percentage.hidden ? '' : `${state.percent}%`;
    element.querySelector('.battery-fill').setAttribute('width', String((state.percent ?? 0) / 5));
    element.querySelector('.battery-bolt').toggleAttribute('hidden', !state.charging);
  }
  statusHtml() {
    return `<div class="activity-status" role="status" aria-live="polite" hidden><ha-icon class="activity-icon" aria-hidden="true"></ha-icon><div class="activity-copy"><span class="activity-heading"><span class="activity-text"></span><span class="activity-remaining" hidden></span></span><span class="activity-fault" hidden></span><span class="activity-start-block" hidden></span><div class="drying-progress" role="progressbar" aria-label="${this.ht("Drying time remaining")}" aria-valuemin="0" aria-valuemax="100" hidden><span class="drying-progress-fill"></span></div></div><span class="drying-control" hidden><button class="cancel-drying" data-control="cancel_drying" data-focus="cancel-drying" disabled aria-label="${this.ht("Cancel drying")}"><ha-icon icon="mdi:close" aria-hidden="true"></ha-icon></button></span></div>`;
  }
  updateHeaderNotice() {
    const root = this.shadowRoot;
    const overlay = root.querySelector('.header-notice');
    if (!overlay) return;
    const child = this.zonePlanner() ?? root.querySelector('dyson-planner-map');
    const text = this.t(this.message) || child?.headerMessage || this._activityNotice || this._plannerNotice || '';
    if (text !== this._noticeText) { this._noticeText = text; this._dismissedNotice = ''; }
    const faultOpen = root.querySelector('.header-fault')?.hidden === false;
    this.updateFullscreenNotice(this.t(this.message)
      || (faultOpen ? root.querySelector('.header-fault-copy')?.textContent : '')
      || (this._zoneFullscreen?.mode==='session' ? child?.headerMessage : '') || this._activityNotice || '', !!this.error || faultOpen);
    const open = !!text && text !== this._dismissedNotice && !faultOpen;
    overlay.hidden = !open;
    overlay.classList.toggle('error', !!this.message && !!this.error);
    overlay.querySelector('.header-notice-copy').textContent = text;
    for (const selector of ['.robot', '.header-title h2', '.header-title p', '.header-buttons']) {
      const item = root.querySelector(selector);
      if (item) { item.inert = open || faultOpen; item.style.visibility = open || faultOpen ? 'hidden' : ''; }
    }
  }
  updateStatus(plannerNotice = this._plannerNotice ?? '') {
    this.applyMapLock();
    this._plannerNotice = plannerNotice;
    let status = this.adapter.activityStatus(this._hass, this.config.entity, (this.busy && !this.saving) || this.pendingStart, this.registry);
    const modern = this.config.theme === 'modern';
    const state = this._hass?.states?.[this.config.entity]?.state;
    if (modern && !status?.text) {
      if (state === 'docked') status = { ...status, text: 'Docked', icon: 'mdi:home-import-outline' };
      else if (state === 'idle') status = { ...status, text: 'Idle', icon: 'mdi:robot-vacuum' };
    }
    if (modern) {
      const vacuum = this.adapter.robotTelemetry(this._hass, this.config.entity, this.model.cameraEntity, this.registry);
      const activeFault = state === 'error' && this._hass?.connected !== false;
      const description = typeof vacuum.fault === 'string' ? vacuum.fault.trim() : '';
      const key = activeFault ? JSON.stringify([this.config.entity, vacuum.faultCode ?? null, description]) : '';
      if (key !== this._headerFaultKey) { this._headerFaultKey = key; this._headerFaultDismissed = false; }
      const overlay = this.shadowRoot.querySelector('.header-fault');
      const open = !!key && !this._headerFaultDismissed;
      overlay.hidden = !open;
      overlay.querySelector('.header-fault-detail').textContent = description || this.t('Check the robot or the Dyson app for details.');
      const warning = this.shadowRoot.querySelector('.robot-warning');
      warning.hidden = !key;
      warning.setAttribute('aria-expanded', String(open));
      // Leave the measured header layout intact, but prevent keyboard access behind the overlay.
      for (const selector of ['.robot', '.header-title h2', '.header-title p', '.header-buttons']) {
        const item = this.shadowRoot.querySelector(selector);
        item.inert = open;
        item.style.visibility = open ? 'hidden' : '';
      }
      if (activeFault) {
        // The generic error state does not prove docking or a live cleaning phase.
        status = this.adapter.dockActivity(this._hass, this.config.entity, this.registry)
          ?? { text: 'Status unavailable', icon: 'mdi:help-circle-outline' };
      }
    }
    const row = this.shadowRoot.querySelector('.activity-status');
    this._activityNotice = this.t(status?.notice);
    row.hidden = !status?.text;
    const compact = modern;
    row.classList.toggle('compact-status', compact);
    row.classList.toggle('has-drying', !!status?.drying);
    row.querySelector('.activity-text').textContent = this.t(status?.text);
    // Display the integration's current explanation without retaining or inferring faults.
    const fault = this.adapter.robotTelemetry(this._hass, this.config.entity, undefined, this.registry).fault;
    const detail = status?.text === 'Robot needs attention' && typeof fault === 'string' ? fault.trim() : '';
    const faultText = row.querySelector('.activity-fault');
    faultText.textContent = detail;
    faultText.hidden = modern || !detail;

    const blockNote = row.querySelector('.activity-start-block');
    const block = this.adapter.startBlockReason(this._hass, this.config.entity, this.registry);
    blockNote.hidden = this.view.active || !block || block === status?.text || block === status?.notice
      || this.adapter.dockBlocksStart(this._hass, this.config.entity, this.registry);
    blockNote.textContent = this.t(block);
    row.querySelector('.activity-icon').setAttribute('icon', status?.icon ?? 'mdi:robot-vacuum');
    row.querySelector('.drying-control').hidden = !status?.drying || this.adapter.supportsDryingCancellation === false;
    const remaining = row.querySelector('.activity-remaining');
    const wantsRemaining = status?.remaining ?? status?.drying;
    const time = wantsRemaining ? this.adapter.dryingRemainingTime(this._hass, this.config.entity, this.registry) : null;
    const showRemaining = wantsRemaining && (status?.drying || time !== null);
    remaining.hidden = !showRemaining;
    remaining.textContent = compact ? ` · ${time ?? this.t('Unavailable')}` : time === null ? this.t('Remaining time: unavailable') : this.t('Remaining time: {time} (hh:mm)', { time });
    row.querySelector('.activity-copy').title = [this.t(status?.text), showRemaining ? remaining.textContent : '', blockNote.hidden ? '' : blockNote.textContent].filter(Boolean).join(' ');
    const progress = row.querySelector('.drying-progress');
    const percent = status?.drying ? this.adapter.dryingRemainingPercent(this._hass, this.config.entity, this.registry) : null;
    progress.hidden = percent === null;
    if (percent !== null) {
      progress.setAttribute('aria-valuenow', String(Math.round(percent)));
      progress.setAttribute('aria-valuetext', this.t('Remaining time: {time} (hh:mm)', { time }));
      progress.querySelector('.drying-progress-fill').style.width = `${percent}%`;
    } else {
      progress.removeAttribute('aria-valuenow');
      progress.removeAttribute('aria-valuetext');
    }
    const cancel = row.querySelector('.cancel-drying');
    const supported = this.canControl('cancel_drying');
    cancel.disabled = !!this._previewDialog || this.busy || this.controlBusy || !supported;
    this.updateHeaderNotice();
    cancel.title = this.t(supported ? 'Cancel drying' : 'Drying cancellation requires a connected robot and the integration cancel_drying action.');
  }
  renderSession(view) {
    // The session replaces the zone planner and its library overlay. Clear the
    // matching modal state so hidden library controls cannot lock Pause/Home.
    this.savedZonesOpen=false;this.savedZoneMenu=null;this.savedZoneError='';this.savedZoneLoading=null;
    const h = escapeHtml;
    const skipSupported = !!this.adapter.supportsRoomSkip?.(this._hass, this.config.entity, this.registry);
    const toggleHtml = '<button class="session-toggle" data-control="pause" data-focus="session-toggle"><ha-icon></ha-icon><span></span></button>';
    const secondaryControls = skipSupported
      ? `<div class="session-secondary-actions"><button class="skip" data-control="skip_current_room" data-focus="skip-current-room" title="${this.ht('Skip current room')}" aria-label="${this.ht('Skip current room')}"><ha-icon icon="mdi:skip-next" aria-hidden="true"></ha-icon></button>${toggleHtml}</div>`
      : toggleHtml;
    // Keep the map element mounted across status and message updates so polling,
    // the last good image and in-flight requests are independent of card renders.
    this.paint(`<style>${styles}</style><ha-card><div class="planner-content">${this.headerHtml()}${this.statusHtml()}<section class="session"><ul class="requested"></ul>${this.cleaningEstimateHtml()}</section>${this.showSessionMap ? `<div class="map-section">${this.config.theme !== 'modern' ? `<div class="map-title">${this.ht("Cleaning map")}</div><p class="map-caption">${this.ht("Refreshes about every 5 seconds")}</p>` : ''}<dyson-planner-map></dyson-planner-map></div>` : ''}<footer class="session-footer"><div class="actions session-actions ${skipSupported ? 'with-skip' : ''}">${secondaryControls}<button class="home" data-control="return_to_base" data-focus="home"><ha-icon icon="mdi:home-import-outline"></ha-icon>${this.ht("Home")}</button></div></footer></div>${this.consumablesHtml()}${this.scheduleOverlayHtml()}</ha-card>`, 'session');
    const root = this.shadowRoot;
    this.updateBattery();
    this.updateConsumables();
    this.updateStatus('');
    if (view.simulated && this.config.theme !== 'modern') root.querySelector('.activity-status').hidden = true;
    const title = root.querySelector('.header-title h2');
    title.classList.add('session-title');
    title.textContent = this.t(view.simulated ? 'Cleaning session preview' : 'Cleaning session');
    const zone = this.requestedPlan?.zone;
    const unit = this.config.zone_dimension_unit === 'inch' ? 'in' : this.config.zone_dimension_unit === 'cm' ? 'cm' : this._hass?.config?.unit_system?.length;
    const chips = zone?.count ? `<li>${this.ht('Zones')} · ${zone.count}</li>`
      : zone ? `<li>${this.ht('Zone')}: ${h(zoneDimensionText(zone.widthCm,zone.heightCm,unit))}</li>`
      : (this.requestedPlan?.rooms ?? []).map(r => `<li>${h(r.name)}</li>`).join('');
    const list = root.querySelector('.requested');
    if (list.innerHTML !== chips) list.innerHTML = chips;
    root.querySelector('.session').hidden = this.config.theme !== 'modern' && !chips;
    this.paintCleaningEstimate();
    const paused = this._hass.states[this.config.entity]?.state === 'paused';
    const toggle = root.querySelector('.session-toggle');
    toggle.dataset.control = paused ? 'start' : 'pause';
    toggle.classList.toggle('resume', paused); toggle.classList.toggle('pause', !paused);
    toggle.querySelector('span').textContent = this.t(paused ? 'Resume' : 'Pause');
    toggle.querySelector('ha-icon').setAttribute('icon', paused ? 'mdi:play' : 'mdi:pause');
    for (const button of root.querySelectorAll('[data-control]')) {
      const supported = this.canControl(button.dataset.control);
      button.disabled = !!this._previewDialog || this.busy || this.controlBusy || !supported;
      button.title = supported ? button.dataset.control === 'skip_current_room' ? this.t('Skip current room') : ''
        : this.t('This action is not available in the current robot state.');
    }
    root.querySelector('dyson-planner-map')?.setOptions(this._hass, this.model.cameraEntity, this.mapRotation, view.live || view.returning === true, this.language, this.adapter);
    root.querySelector('dyson-planner-map')?.setFullscreenAvailable(this.config.theme==='modern' && !this._previewDialog && !!this.model.cameraEntity);
    this.syncZoneFullscreen();
    this.updatePlanningHeightLayout(styles);
  }
  positionModernPointer() {
    if (this.config?.theme !== 'modern') return;
    const scope = this.scheduleDialog ? this.shadowRoot.querySelector('.schedule-room-list') : this.shadowRoot.querySelector('.modern-rooms');
    const panel = scope?.querySelector(scope.classList.contains('wide-room-layout') ? '.room-panels>.fields:not([hidden])' : '.fields:not([hidden])');
    const head = scope?.querySelector('.room.open .room-head');
    if (!panel || !head) return;
    const target = head.getBoundingClientRect(), bounds = panel.getBoundingClientRect();
    const list = (scope.classList.contains('manual-room-layout') ? this.manualHeightScroller() : scope.querySelector('.room-list'))?.getBoundingClientRect();
    panel.toggleAttribute('data-pointer-hidden', !!list && (target.bottom <= list.top + 2 || target.top >= list.bottom - 2));
    panel.style.setProperty('--pointer-y', `${Math.max(10,Math.min(bounds.height - 10,target.top + target.height / 2 - bounds.top))}px`);
    const fields = [...panel.children].filter(el => !el.classList.contains('mode-spacer'));
    fields.forEach(el => el.style.removeProperty('--field-shift'));
    const spacer = panel.querySelector('.mode-spacer');
    if (!spacer || fields.length !== 3 || getComputedStyle(spacer).display === 'none') return;
    // Keep half the spare space below three controls; distribute the rest between them.
    const css = getComputedStyle(panel);
    const gap = parseFloat(css.rowGap) || 0;
    const available = panel.clientHeight - parseFloat(css.paddingTop) - parseFloat(css.paddingBottom);
    const used = fields.reduce((sum, el) => sum + el.getBoundingClientRect().height, 0);
    const extra = Math.max(0, available - used - gap * 2);
    fields.forEach((el, i) => el.style.setProperty('--field-shift', `${extra * i / 4}px`));
  }
  planningSettingsHtml() {
    return this.planningSettings().map(field => {
      const value = this.planningDraft?.[field.key] ?? field.value;
      return `<section class="planning-setting" aria-label="${this.ht(field.label)}"><div class="planning-setting-head"><span>${this.ht(field.label)}</span><output>${this.ht(field.options.includes(value) ? value : 'Unavailable')}</output></div>${this.modernControl(field.key, this.t(field.label), {}, field, value, this.busy || !field.available, 'global', 'planning')}<p class="planning-setting-hint">${this.ht(field.hint)}</p></section>`;
    }).join('');
  }
  modernControl(key, label, room, field, value, disabled, n, scope = 'planner') {
    const h = escapeHtml, options = field.options;
    const attrs = scope === 'schedule' ? `data-schedule-room-setting="${key}" data-schedule-room="${h(room.roomId)}"`
      : scope === 'planning' ? `data-planning-setting="${h(key)}"` : `data-setting="${key}" data-room-id="${h(room.roomId)}"`;
    const focus = scope === 'schedule' ? `schedule-room-${room.roomId}-${key}` : `${key}-${n}`;
    const slider = scope === 'schedule' ? `schedule-slider-${key}-${room.roomId}` : `slider-${key}-${n}`;
    const unknown = scope === 'schedule' ? value || 'Stored settings not reported' : field.alwaysWrite ? 'Keep saved setting' : 'Unavailable';
    const name = scope === 'planning' ? label : `${label} ${room.name}`;
    const valid = options.includes(value);
    const blocked = disabled || (!valid && !field.alwaysWrite);
    const presentation = scope === 'planning' ? null : this.adapter.roomPresentation(room, {}, this.config).fields.find(field => field.key === key);
    if (presentation?.control === 'segments') {
      return `<div class="modern-control"><span class="field-label">${label}</span><div class="segments" role="group" aria-label="${h(name)}">${options.map((option, i) => `<button ${attrs} data-option="${h(option)}" style="--stop:${options.length > 1 ? i / (options.length - 1) : 0}" data-focus="${focus}-${i}" aria-pressed="${value === option}" ${disabled ? 'disabled' : ''}>${h(presentation.optionLabels?.[option] ?? this.t(option))}</button>`).join('')}</div></div>`;
    }
    const index = options.indexOf(value);
    return `<div class="modern-control">${scope === 'planning' ? '' : `<label class="field-label" for="${slider}">${label}</label>`}<div class="stepped-slider ${blocked ? 'disabled' : ''} ${field.alwaysWrite && !valid ? 'unset' : ''}"><div class="slider-ticks" aria-hidden="true">${options.map((_, i) => `<span class="slider-tick" style="--stop:${options.length > 1 ? i / (options.length - 1) : 0}"></span>`).join('')}</div><input id="${slider}" type="range" min="0" max="${options.length - 1}" step="1" value="${Math.max(0, index)}" aria-label="${h(name)}" aria-valuetext="${this.ht(valid ? value : unknown)}" ${attrs} data-focus="${focus}" ${blocked || options.length < 2 ? 'disabled' : ''}></div><div class="slider-options" style="--options:${options.length}">${options.map((option, i) => `<button ${attrs} data-option="${h(option)}" style="--stop:${options.length > 1 ? i / (options.length - 1) : 0}" data-focus="${focus}-${i}" aria-pressed="${value === option}" ${disabled ? 'disabled' : ''}>${this.ht(option)}</button>`).join('')}</div>${!valid ? `<span class="badge">${this.ht(unknown)}</span>` : ''}</div>`;
  }
  zoneStarted(dimensions, attempt = null) {
    attempt ??=this.armFullscreenStart(false);
    if (!attempt) return false;
    if (attempt?.settled) return false;
    if (attempt.invalidated || this._zoneStart!==attempt || !this.isConnected || !this.fullscreenStartContextMatches(attempt)) {
      this.failFullscreenStart(attempt); return false;
    }
    if (attempt) attempt.settled=true;
    if (this._pendingFullscreenStart && this._pendingFullscreenStart!==attempt) this.failFullscreenStart(this._pendingFullscreenStart);
    this.clearCleaningEstimate();
    const valid = dimensions && ['widthCm','heightCm'].every(key => Number.isFinite(dimensions[key]) && dimensions[key] > 0);
    const fullscreenWaiting = this.acceptFullscreenStart(attempt);
    this.zoneView = fullscreenWaiting; this.zoneDraft = fullscreenWaiting ? this.zonePlanner().snapshot() : null;
    this.requestedPlan = Number.isInteger(dimensions?.count) && dimensions.count>1 ? {zone:{count:dimensions.count}}
      : valid ? {zone:{widthCm:dimensions.widthCm,heightCm:dimensions.heightCm}} : null;
    this.message = ''; this.error = false;
    attempt.accepted=true; attempt.plan=this.requestedPlan;
    this.clearPendingStart();
    this.beginFullscreenStartConfirmation(attempt);
    if (!this.isReportedCleaning(this.adapter.cleaningView(this._hass,this.config.entity,false,this.registry))) this.pendingStart=true;
    this.update();
    return true;
  }
  zoneStartFailed(error, attempt) {
    if (!attempt) return false;
    const current = attempt && this._zoneStart===attempt && !attempt.invalidated
      && this.isConnected && this.fullscreenStartContextMatches(attempt);
    this.failFullscreenStart(attempt);
    if (!current) return false;
    this.error=true;
    this.message=uiMessage('{error} No automatic retry will be made.',{error});
    this.update();
    return true;
  }
  get supportsZone() { return this.adapter.supportsZoneDevice(this.registry, this.devices, this.config.entity, this._hass); }
  get zoneCamera() { return this.adapter.zoneCameraEntity ? this.adapter.zoneCameraEntity(this.registry,this.config.entity) : this.model.cameraEntity; }
  get mapRotation() { return mapRotation(this.config, this.adapter.mapId(this._hass, this.config.entity,this.registry)); }
  planningTabsHtml() {
    const schedules = this.getScheduleState();
    const tabs = [['rooms','Rooms'], ...(this.supportsZone ? [['zones','Zone']] : []), ...(schedules.supported ? [['schedules','Schedules']] : [])];
    const mapSelector = this.mapSelectorHtml();
    if (tabs.length === 1) return mapSelector;
    const current = this.schedulesView ? 'schedules' : this.zoneView ? 'zones' : 'rooms';
    return `${mapSelector}<nav class="planning-tabs" role="tablist" aria-label="${this.ht('Cleaning selection')}">${tabs.map(([key,label]) => {
      const count = key === 'schedules' ? schedules.enabledCount : null;
      const counted = Number.isSafeInteger(count) && count >= 0;
      const minimum=schedules.enabledCountIsMinimum===true,capped=count>99 || (minimum && count>=10);
      return `<button id="planning-tab-${key}" role="tab" data-action="${key}" aria-selected="${current === key}" aria-controls="planning-panel-${key}" tabindex="${current === key ? 0 : -1}" ${counted ? `aria-label="${this.ht(minimum?'Schedules, at least {count} active':'Schedules, active: {count}',{count})}" title="${this.ht(minimum?'At least {count} active schedules. The schedule list is incomplete.':'Active schedules: {count}',{count})}"` : ''}><span class="planning-tab-label">${this.ht(label)}${counted ? `<span class="schedule-count ${count === 0 && !minimum ? 'is-zero' : ''} ${minimum?'is-minimum':''} ${capped ? 'capped' : ''}" aria-hidden="true">${count > 99 ? '99+' : minimum?`≥${count}`:count}</span>` : ''}</span></button>`;
    }).join('')}</nav>`;
  }
  renderZone() {
    this.paint(`<style>${styles}</style><ha-card><div class="planner-content">${this.headerHtml()}${this.statusHtml()}${this.planningTabsHtml()}${this.getScheduleState().supported ? '<div id="planning-panel-schedules" role="tabpanel" aria-labelledby="planning-tab-schedules" hidden></div>' : ''}<div id="planning-panel-rooms" role="tabpanel" aria-labelledby="planning-tab-rooms" hidden></div><dyson-planner-zone id="planning-panel-zones" role="tabpanel" aria-labelledby="planning-tab-zones"></dyson-planner-zone></div>${this.consumablesHtml()}${this.savedZonesOverlayHtml()}${this.scheduleOverlayHtml()}</ha-card>`, 'zone');
    const title = this.shadowRoot.querySelector('.header-title h2');
    if (title.textContent !== this.t('Zone cleaning')) title.textContent = this.t('Zone cleaning');
    this.updateBattery(); this.updateConsumables(); this.updateStatus('');
    const camera = this.zoneCamera;
    const trusted = this.adapter.trustedCamera(this.registry, this.config.entity, camera);
    this.zonePlanner().setOptions({ hass:this._hass, vacuum:this.config.entity, registry:this.registry, devices:this.devices,
      adapter:this.adapter, camera, trusted, dimensionUnit:this.config.zone_dimension_unit, supported:this.supportsZone, capabilities:this.adapter.zoneDeviceOptions(this.model.rooms), draft:this.zoneDraft, theme:this.config.theme, rotation:this.mapRotation, language:this.language, preview:!!this._previewDialog,
      haSchedules:this.haZoneScheduleSupport(),haScheduleWritable:this.haZoneScheduleWritable(),savedZonesReadable:this.savedZonesReadable() });
    this.syncZoneFullscreen();
    this.updatePlanningHeightLayout(styles);
  }
  planningSummaryHtml(total) {
    const context = this.adapter.roomContext(this._hass, this.config.entity, this.registry);
    const minutes = this.dirty && this.draftContext !== context ? null : this.adapter.planningEstimate?.({
      hass:this._hass, registry:this.registry, config:this.config, model:this.model,
      selected:this.selected, draft:this.settingDraft,
    });
    const count = this.ht('{selected} of {total} rooms selected', {selected:this.selected.length, total});
    if (minutes == null) return `<span class="planning-count" title="${count}">${count}</span>`;
    const compact = this.ht('{selected}/{total} rooms', {selected:this.selected.length, total});
    return `<span class="planning-count with-estimate"><span class="count-full" title="${count}">${count}</span><span class="count-compact" title="${count}">${compact}</span><span class="planning-estimate" title="${this.ht('Estimated duration')}"> \u00b7 ${this.ht('approx. {minutes} min', {minutes})}</span></span>`;
  }

  roomPlannerContent(reference = false) {
    const h = escapeHtml, model = this.model;
    const rooms = model.rooms.filter(r => !r.excluded);
    const external = this.dirty && !this._draftSubmitted && !this.busy && this.baseline !== this.liveSignature();
    const planning = this.getRoomPlanningState();
    const hasChanges = Object.keys(this.settingDraft).length > 0;
    const modern = this.config.theme === 'modern';
    const roomHtml = rooms.map((room, n) => {
      const key = roomKey(room);
      const selected = this.selected.includes(key), order = this.selected.indexOf(key) + 1;
      const open = !reference && this.expanded.has(key || room.name);
      const disabled = this.busy || !room.available || !key;
      const valueOf = key => this.settingDraft[room.roomId]?.[key] ?? room.settings?.[key]?.value;
      const presentation = this.adapter.roomPresentation(room, this.settingDraft[room.roomId] ?? {}, this.config);
      const fields = presentation.fields.map(({ key, label:originalLabel, wide, control, omitted }) => {
        const label = this.t(originalLabel);
        if (omitted && !modern) return '';
        const reserve = html => omitted ? `<div class="mode-spacer" inert aria-hidden="true">${html}</div>` : html;
        const field = room.settings?.[key];
        if (!field) return '';
        const fieldDisabled = disabled || !field.available;
        const value = valueOf(key), options = field?.options ?? [];
        if (modern && control !== 'select' && options.length) return reserve(this.modernControl(key, label, room, field, value, fieldDisabled, n));
        return reserve(`<label class="field ${wide ? 'mode' : ''}">${label}<select data-setting="${h(key)}" data-room-id="${h(room.roomId)}" data-focus="${h(key)}-${n}" aria-label="${label} ${h(room.name)}" ${fieldDisabled ? 'disabled' : ''}>${field.alwaysWrite || !options.includes(value) ? `<option value="" ${!options.includes(value) ? 'selected' : ''}>${this.ht(field.alwaysWrite ? 'Keep saved setting' : 'Unavailable')}</option>` : ''}${options.map(option => `<option value="${h(option)}" ${value === option ? 'selected' : ''}>${this.ht(option)}</option>`).join('')}</select></label>`);
      }).join('');
      const summary = !room.available ? this.ht(room.error || 'Unavailable') : presentation.summary ? this.ht(presentation.summary) : '';
      const issue = presentation.issue ? `<p class="badge mode">${this.ht(presentation.issue)}</p>` : '';
      const marker = selected ? planning.ordered ? order : '✓' : '';
      const appearance = this.colorsForRoom(room, n, this.roomColorMapId, valueOf('cleaning_mode') ?? null);
      const colorStyle = this.roomColorStyle(appearance), split = appearance.colors.length === 2 ? 'data-room-split' : '';
      if (!fields && !issue) return `<section class="room room-plain ${selected ? 'selected' : ''}" ${split} style="${colorStyle}"><div class="room-head"><label class="pick"><input type="checkbox" data-focus="room-${n}" data-room="${h(key)}" aria-label="${this.ht('Select {name}', {name:room.name})}" ${selected ? 'checked' : ''} ${disabled ? 'disabled' : ''}>${modern ? `<span class="selection-circle" aria-hidden="true">${marker}</span>` : this.phaseDotsHtml(appearance.colors)}<span class="room-settings-copy"><span class="name">${h(room.name)} ${!modern && selected && planning.ordered ? `<span class="status">(${order})</span>` : ''}</span>${summary ? `<span class="summary">${summary}</span>` : ''}</span></label></div></section>`;
      if (modern) {
        return `<section class="room ${selected ? 'selected' : ''} ${open ? 'open' : ''}" ${split} style="${colorStyle};--room-row:${n + 1}"><div class="room-head"><label class="pick"><input type="checkbox" data-focus="room-${n}" data-room="${h(key)}" aria-label="${this.ht('Select {name}', { name: room.name })}" ${selected ? 'checked' : ''} ${disabled ? 'disabled' : ''}><span class="selection-circle" aria-hidden="true">${marker}</span></label><button class="expand room-settings-toggle" data-focus="expand-${n}" data-expand="${h(key || room.name)}" aria-expanded="${open}" aria-controls="fields-${n}" aria-label="${this.ht('Settings for {name}', { name: room.name })}"><span class="room-settings-copy"><span class="name">${h(room.name)}</span><span class="summary">${summary}</span></span><span aria-hidden="true">${open ? '⌃' : '›'}</span></button></div><div class="fields" id="fields-${n}" ${open ? '' : 'hidden'}>${fields}${issue}</div></section>`;
      }
      return `<section class="room ${selected ? 'selected' : ''}" ${split} style="${colorStyle}"><div class="room-head"><label class="pick"><input type="checkbox" data-focus="room-${n}" data-room="${h(key)}" ${selected ? 'checked' : ''} ${disabled ? 'disabled' : ''}>${this.phaseDotsHtml(appearance.colors)}<span><span class="name">${h(room.name)} ${selected && planning.ordered ? `<span class="status">(${order})</span>` : ''}</span><span class="summary">${summary}</span></span></label><button class="expand" data-focus="expand-${n}" data-expand="${h(key || room.name)}" aria-expanded="${open}" aria-controls="fields-${n}" aria-label="${this.ht('Settings for {name}', { name: room.name })}"><span>${this.ht("Settings")}</span> ${open ? '⌃' : '⌄'}</button></div><div class="fields" id="fields-${n}" ${open ? '' : 'hidden'}>${fields}${issue}</div></section>`;
    }).join('');
    return {html:`<div ${this.supportsZone || this.getScheduleState().supported ? 'id="planning-panel-rooms" role="tabpanel" aria-labelledby="planning-tab-rooms"' : ''} class="rooms ${modern ? 'modern-rooms planner-rooms' : ''}" style="--room-count:${rooms.length}">${roomHtml}</div><div class="planning-settings">${this.planningSettingsHtml()}</div>${!rooms.length ? `<p class="empty">${this.ht("No enabled rooms found. Check the card configuration and room discovery.")}</p>` : ''}<footer>${(planning.hint ?? this.adapter.planningHint) ? `<p class="integration-hint notice">${this.ht(planning.hint ?? this.adapter.planningHint)}</p>` : ''}<div class="summary-line">${this.planningSummaryHtml(rooms.length)}<span class="status ${this.dirty ? 'draft-status' : ''}">${this.dirty ? `<button class="discard-draft" data-focus="reset" data-action="reset" ${this.busy ? 'disabled' : ''} title="${this.ht("Discard draft")}" aria-label="${this.ht("Discard draft")}"><ha-icon icon="mdi:trash-can-outline" aria-hidden="true"></ha-icon></button>${this.ht('Local draft')}` : this.ht('From Home Assistant')}</span></div><div class="actions ${this.canOfferScheduleCreation() ? 'with-schedules' : ''}">${this.canOfferScheduleCreation() ? `<div class="room-secondary-actions"><button class="schedule-create" data-action="schedule-create" data-focus="schedule-create" aria-label="${this.ht('Create schedule')}" title="${this.ht('Create schedule')}" ${this._previewDialog || this.busy || !this.scheduleCreationReady() ? 'disabled' : ''}><ha-icon icon="mdi:calendar-plus" aria-hidden="true"></ha-icon></button>` : ''}${planning.supportsSave ? `<button data-action="save" data-focus="save" ${this._previewDialog || !hasChanges || this.busy || !planning.canSave ? 'disabled' : ''}>${this.ht(this.saving ? 'Saving …' : 'Save settings')}</button>` : ''}${this.canOfferScheduleCreation() ? '</div>' : ''}${planning.supportsStart ? `<button class="start" data-focus="start" data-action="start" ${this._previewDialog || this.selected.length === 0 || this.busy || !planning.canStart ? 'disabled' : ''}>${this.ht("Start clean")}</button>` : ''}</div></footer>`, notice:planning.notice ? this.t(planning.notice)
      : external ? this.t('Settings changed outside this card. Your edited values remain in the local draft.') : ''};
  }

  render() {
    if (!this.model) return;
    const view = this.view;
    if (this.fullscreenRenderView(view)==='zone') { this.renderZone(); return; }
    if (this._previewDialog && zonePreviewOwners.has(this._previewDialog) && this.supportsZone) { this.renderZone(); return; }
    if (view.active && ((!this.zoneView && !this.schedulesView) || view.live || view.returning)) {
      // Session status temporarily overrides the selected tab, as for Schedules.
      // A local zone start explicitly leaves the editor in zoneStarted().
      if (view.live) this.zoneDraft = null;
      this.renderSession(view); return;
    }
    if (this.zoneView) { this.renderZone(); return; }
    if (this.schedulesView && this.getScheduleState().supported) { this.renderSchedules(styles); return; }
    this.schedulesView = false;
    const planner = this.roomPlannerContent();
    this.paint(`<style>${styles}</style><ha-card><div class="planner-content">${this.headerHtml()}${this.statusHtml()}${this.planningTabsHtml()}${this.supportsZone ? '<div id="planning-panel-zones" role="tabpanel" aria-labelledby="planning-tab-zones" hidden></div>' : ''}${this.getScheduleState().supported ? '<div id="planning-panel-schedules" role="tabpanel" aria-labelledby="planning-tab-schedules" hidden></div>' : ''}${planner.html}</div>${this.consumablesHtml()}${this.scheduleOverlayHtml()}</ha-card>`, 'planner');
    this.updateBattery();
    this.updateConsumables();
    this.updateStatus(planner.notice);
    this.clearPlanningHeightLayout();
    if (!this.updateManualHeightLayout()) this.updateRoomPlannerLayout();
    this.positionModernPointer();
    this._restorePlannerFocus?.(); this._restorePlannerFocus = null;
  }
}

Object.assign(DysonCleaningPlannerCard.prototype, scheduleCardMethods, haScheduleCardMethods, savedZoneCardMethods, mapSelectionCardMethods, sessionEstimateCardMethods, roomLayoutCardMethods, planningHeightCardMethods, manualHeightCardMethods, zoneFullscreenCardMethods);

if (!customElements.get('dyson-cleaning-planner-card')) customElements.define('dyson-cleaning-planner-card', DysonCleaningPlannerCard);
window.customCards = window.customCards || [];
if (!window.customCards.some(card => card.type === 'dyson-cleaning-planner-card')) window.customCards.push({ type: 'dyson-cleaning-planner-card', name: 'Dyson Cleaning Planner', description: 'Room selection and per-room cleaning settings for Dyson Spot+Scrub.', preview: true });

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

