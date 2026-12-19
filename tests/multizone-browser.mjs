// Only the loopback preview and its simulated Home Assistant are used.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { previewServer } from '../scripts/preview.mjs';
import { zoneRobotRectangle } from '../src/zone-geometry.js';

const { chromium, webkit } = createRequire(import.meta.url)('playwright');
const server = previewServer();
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
  browser = process.env.ZONE_BROWSER === 'webkit' ? await webkit.launch() :
    await chromium.launch({ channel:process.env.BROWSER_CHANNEL });
  const page = await browser.newPage({ viewport:{width:390,height:844}, hasTouch:true, reducedMotion:'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.setDefaultTimeout(10000);
  await page.route('**/*', route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  await page.goto(origin);
  const card = page.locator('#card'), zone = card.locator('#planning-panel-zones');
  const button = action => zone.locator(`[data-do="${action}"]`);
  const draft = () => zone.evaluate(z => ({rects:z.rects, active:z.activeIndex}));
  const supports = enabled => page.evaluate(enabled => {
    const services = demo.hass.services.dyson_spot_scrub;
    if (enabled) services.clean_zones = {};
    else delete services.clean_zones;
    demo.card.hass = {...demo.hass};
  }, enabled);
  await card.locator('.room').first().waitFor();
  await page.evaluate(() => {
    demo.hass.callService = async (domain, service, data) => {
      demo.calls.push({domain,service,data:structuredClone(data)});
      if (service === 'clean_zones') demo.setScenario('vacuuming','zone');
    };
  });
  await supports(true);
  await card.locator('#planning-tab-zones').click();
  await zone.locator('.area').waitFor();
  assert.ok(await zone.locator('.zone-tools').isVisible());
  assert.ok(await button('delete-zone').isDisabled());
  assert.equal((await draft()).rects.length, 1);
  assert.equal(await zone.locator('.zone-number:visible').count(), 0);

  // The merged account-access and multi-zone guards are independent: normal
  // users may browse single-zone templates, but never replace a multi-zone draft.
  await page.evaluate(() => {
    window.multizoneAdminUser=demo.hass.user;
    demo.hass.user={...demo.hass.user,id:'multizone-user',is_admin:false};
    demo.card.hass={...demo.hass};
  });
  assert.ok(await button('saved-zones').isEnabled());
  assert.ok(await button('create-ha-schedule').isDisabled());
  await button('saved-zones').tap();
  const library=card.locator('.saved-zones-overlay');
  await library.waitFor();
  await library.locator('[data-saved-zone-close]').tap();
  await library.waitFor({state:'detached'});
  await button('add-zone').tap();
  assert.equal((await draft()).rects.length,2);
  assert.ok(await button('saved-zones').isDisabled());
  assert.ok(await button('create-ha-schedule').isDisabled());
  await button('delete-zone').tap();
  assert.equal((await draft()).rects.length,1);
  assert.ok(await button('saved-zones').isEnabled());
  assert.ok(await button('create-ha-schedule').isDisabled());
  await page.evaluate(() => {
    demo.hass.user=window.multizoneAdminUser;
    delete window.multizoneAdminUser;
    demo.card.hass={...demo.hass};
  });
  assert.ok(await button('create-ha-schedule').isEnabled());

  // Keep the rectangles apart so a real tap can always reach the inactive one.
  const move = async key => {
    await zone.locator('.area').focus();
    for (let i=0; i<10; i++) await page.keyboard.press(`Shift+${key}`);
  };
  await move('ArrowLeft');
  await button('add-zone').tap();
  assert.equal((await draft()).active, 1);
  await move('ArrowRight');
  const pair = await draft();
  assert.equal(pair.rects.length, 2);
  assert.notDeepEqual(pair.rects[0],pair.rects[1]);
  assert.equal(await zone.locator('.zone-number:visible').count(), 2);
  await zone.locator('.zone-inactive:visible').tap();
  assert.deepEqual(await draft(), {...pair,active:0});
  await button('delete-zone').tap();
  assert.deepEqual(await draft(), {rects:[pair.rects[1]],active:0});
  assert.ok(await button('delete-zone').isDisabled());

  await button('fullscreen').tap();
  await zone.locator('.zone-fullscreen-exit').waitFor();
  await button('add-zone').tap();
  await move('ArrowLeft');
  const plan = await draft();
  assert.equal(plan.rects.length, 2);
  await button('exit-fullscreen').tap();
  assert.deepEqual(await draft(), plan);
  await card.locator('#planning-tab-rooms').click();
  await card.locator('#planning-tab-zones').click();
  await zone.locator('.area').waitFor();
  assert.deepEqual(await draft(), plan, 'changing tabs keeps order and active zone');

  const {calibration,rotation} = await zone.evaluate(z => ({calibration:z.calibration,rotation:z.rotation}));
  const expected = plan.rects.map(rect => zoneRobotRectangle(rect,calibration,rotation));
  await button('settings').tap();
  assert.ok(await button('create-ha-schedule').isDisabled());
  await button('export-yaml').tap();
  const yaml = await zone.locator('.yaml-code').inputValue();
  assert.match(yaml,/^action: dyson_spot_scrub\.clean_zones$/m);
  assert.deepEqual(JSON.parse(yaml.match(/^\s*rectangles: (.+)$/m)[1]), expected);
  await button('close-settings').tap();

  await supports(false);
  assert.ok(await button('start').isDisabled());
  await zone.evaluate(z => z.start());
  assert.deepEqual(await page.evaluate(() => demo.calls), [], 'never fall back to a single rectangle');
  await supports(true);
  assert.deepEqual(await draft(), plan);
  await button('start').tap();
  await page.waitForFunction(() => demo.scenario === 'vacuuming');
  const calls = await page.evaluate(() => demo.calls);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].domain, 'dyson_spot_scrub');
  assert.equal(calls[0].service, 'clean_zones');
  assert.equal('rectangle' in calls[0].data, false);
  assert.deepEqual(calls[0].data.rectangles, expected);
  assert.deepEqual(errors, []);
  console.log('Multi-zone browser checks passed.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
