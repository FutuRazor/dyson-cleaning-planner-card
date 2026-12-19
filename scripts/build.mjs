import { readFile, mkdir, writeFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const { version } = JSON.parse(await readFile(new URL('package.json', root)));
const parts = await Promise.all(['translations/en', 'translations/de', 'translations/nl', 'translations/fr', 'translations/cs', 'localize', 'shared', 'map-selection', 'zone-geometry', 'adapters/dyson-planning', 'adapters/spot-scrub', 'adapters/hass-dyson', 'adapters/ha-rooms', 'integration', 'core', 'zone-core', 'map-minimum', 'map', 'zone', 'ha-schedule-names', 'ha-zone-schedules', 'ha-room-schedules', 'ha-schedule-display', 'ha-zone-scripts', 'saved-zone-display', 'ha-schedules-ui', 'saved-zones-ui', 'schedules', 'session-estimate', 'room-layout', 'planning-height', 'manual-height', 'zone-fullscreen', 'card', 'editor'].map(async name =>
  (await readFile(new URL(`src/${name}.js`, root), 'utf8'))
    // Normalize before transforming so Windows and Linux produce identical bundles.
    .replace(/\r\n?/g, '\n')
    .replace(/^import .* from '\.[^']+\.js';\r?\n/gm, '')
    .replace(/^export \{[^}]+\};\n/gm, '')
    .replace(/^export /gm, '')));
await mkdir(new URL('dist/', root), { recursive: true });
await writeFile(new URL('dist/dyson-cleaning-planner-card.js', root),
  `/* Dyson Cleaning Planner Card v${version} | MIT */\n${parts.join('\n')}\n`);
console.log(`Built v${version}: dist/dyson-cleaning-planner-card.js (no runtime dependencies)`);
