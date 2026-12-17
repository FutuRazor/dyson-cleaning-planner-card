// Theme changes must update the surrounding labels without remounting the live map.
import {createRequire} from 'node:module';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {previewServer} from '../scripts/preview.mjs';

const {chromium}=createRequire(import.meta.url)('playwright');
const server=previewServer();
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const png=await readFile(new URL('../preview/map-ground.png',import.meta.url));
const labels={
  en:['Cleaning map','Refreshes about every 5 seconds'],
  de:['Reinigungskarte','Aktualisierung etwa alle 5 Sekunden'],
};
let browser,releaseImage;
try {
  browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
  const page=await browser.newPage({viewport:{width:1250,height:1500}}),errors=[];
  page.on('pageerror',error=>errors.push(error.stack));
  await page.addInitScript(()=>{
    customElements.define('ha-card',class extends HTMLElement {
      constructor(){super();this.attachShadow({mode:'open'});}
      connectedCallback(){queueMicrotask(()=>{if(this.isConnected)this.shadowRoot.innerHTML='<slot></slot>';});}
    });
  });
  let requests=0,imageGate=null,imageRequested=null;
  await page.route('**/test/session-theme.png*',async route=>{
    requests++;
    imageRequested?.();imageRequested=null;
    const gate=imageGate;
    if(gate)await gate;
    await route.fulfill({contentType:'image/png',body:png});
  });
  await page.goto(`http://127.0.0.1:${server.address().port}/preview/index.html`);
  const card=page.locator('#card'),map=card.locator('dyson-planner-map');
  const frames=()=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  const ready=()=>page.waitForFunction(()=>{
    const m=demo.card.shadowRoot.querySelector('dyson-planner-map');
    return !!m?.objectUrl&&!m.abortController;
  });
  const assertLabels=async(theme,language,context)=>{
    assert.equal(await card.getAttribute('data-theme'),theme,`${context}: current theme`);
    assert.equal(await card.evaluate(c=>c.language),language,`${context}: current language`);
    assert.equal(await card.locator('.map-section').count(),1,`${context}: one map wrapper`);
    assert.equal(await map.count(),1,`${context}: one live map`);
    for(const [index,selector] of ['.map-title','.map-caption'].entries()) {
      const actual=await card.locator(selector).allTextContents();
      assert.deepEqual(actual,theme==='classic'?[labels[language][index]]:[],`${context}: ${selector} follows current theme and language`);
    }
  };
  const assertRetained=async(context,pending=false)=>{
    const identity=await map.evaluate(m=>({
      map:m===window.themeMap,image:m.img===window.themeImage,
      url:m.objectUrl===window.themeUrl,
      controller:m.abortController===window.themeController,
      live:m.live,aborted:window.themeController?.signal.aborted,
    }));
    assert.ok(identity.map&&identity.image,`${context}: map and image elements are retained`);
    assert.ok(identity.live,`${context}: map remains live`);
    if(pending)assert.ok(identity.url&&identity.controller&&!identity.aborted,`${context}: decoded image and in-flight refresh remain owned by the same map`);
  };
  for(const adapter of ['dyson_spot_scrub','hass_dyson']) {
    await page.selectOption('#adapter',adapter);
    await page.waitForFunction(adapter=>demo?.adapter===adapter&&demo.card.model?.rooms.length>0,adapter);
    await page.evaluate(()=>{
      document.querySelector('.preview-stage').style.cssText='width:510px;transition:none';
      demo.card.setConfig({...demo.card.config,theme:'classic',language:'en'});
      demo.hass.hassUrl=path=>path.startsWith('/api/')?`${location.origin}/test/session-theme.png`:path;
      demo.setScenario('vacuuming');
    });
    await ready();await frames();
    await assertLabels('classic','en',`${adapter}: initial Classic`);
    assert.equal(await card.evaluate(c=>c._paintedView),'session','the actual cleaning view is active');
    const beforeRefresh=requests;
    imageGate=new Promise(resolve=>{releaseImage=resolve;});
    const requested=new Promise(resolve=>{imageRequested=resolve;});
    await map.evaluate(m=>{
      clearTimeout(m.timer);
      window.themeMap=m;window.themeImage=m.img;window.themeUrl=m.objectUrl;
      window.themeRefresh=m.refresh();window.themeController=m.abortController;
    });
    await requested;
    assert.equal(requests,beforeRefresh+1,'one explicitly held refresh starts');
    for(const [theme,language] of [['modern','de'],['classic','de'],['classic','en'],['modern','en'],['classic','de']]) {
      const context=`${adapter}: ${theme}/${language}`;
      await card.evaluate((c,{theme,language})=>c.setConfig({...c.config,theme,language}),{theme,language});
      await frames();
      await assertLabels(theme,language,context);
      await assertRetained(context,true);
      assert.equal(requests,beforeRefresh+1,`${context}: presentation changes do not start a second request`);
    }
    releaseImage();releaseImage=null;imageGate=null;
    await page.evaluate(()=>window.themeRefresh);await ready();
    await assertRetained(`${adapter}: completed held refresh`);
    assert.notEqual(await map.evaluate(m=>m.objectUrl),await page.evaluate(()=>window.themeUrl),'the retained map receives the refreshed image');
    await assertLabels('classic','de',`${adapter}: after refresh`);
    // Measure the real five-second timer; no fake clock or extra map owns polling.
    const beforePoll=requests;
    const lastAttempt=await map.evaluate(m=>m.lastAttempt);
    const poll=page.waitForRequest('**/test/session-theme.png*',{timeout:6500});
    await poll;await ready();await page.waitForTimeout(200);
    assert.equal(requests,beforePoll+1,`${adapter}: one scheduled refresh runs after five seconds`);
    const interval=await map.evaluate(m=>m.lastAttempt)-lastAttempt;
    assert.ok(interval>=4900&&interval<6500,`${adapter}: the polling interval remains five seconds (${interval}ms)`);
    await assertRetained(`${adapter}: automatic refresh`);
    await assertLabels('classic','de',`${adapter}: after polling`);
    assert.equal(await page.evaluate(()=>demo.calls.length),0,'theme changes dispatch no robot commands');
  }
  assert.deepEqual(errors,[]);
  console.log('Session theme passed: both Dyson adapters, 510px active cleaning, Classic/Modern and language round trips, retained map/image/object URL/in-flight controller, and one five-second polling owner.');
} finally {
  releaseImage?.();
  await browser?.close();
  await new Promise(resolve=>server.close(resolve));
}
