// Offline acceptance: asymmetric floor plan, original PNG/calibration and real
// pointer input. No Home Assistant or robot is connected.
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
import {mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {previewServer} from '../scripts/preview.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const server=previewServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
// SVG layout/CTMs use browser subpixel rounding; metric tolerance is 0.1 mm.
const near=(a,b,message)=>a.forEach((v,i)=>assert.ok(Math.abs(v-b[i])<1e-4,`${message}: ${a} != ${b}`));
// Independent inverse of our fixture's base transform, after undoing both
// quarter turns. Never use the production geometry or pointer helpers here.
function metric(rect,orientation,rotation) {
  const undo=([u,v],r)=>r===90?[v,1-u]:r===180?[1-u,1-v]:r===270?[1-v,u]:[u,v];
  const points=[[rect[0],rect[1]],[rect[2],rect[1]],[rect[2],rect[3]],[rect[0],rect[3]]]
    .map(p=>undo(undo(p,rotation),orientation)).map(([u,v])=>[(u*800-160)/80,(720-v*1000)/80]);
  return [Math.min(...points.map(p=>p[0])),Math.min(...points.map(p=>p[1])),Math.max(...points.map(p=>p[0])),Math.max(...points.map(p=>p[1]))];
}
let browser;
try {
  browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
  await mkdir('artifacts/zone-viewport',{recursive:true});
  for(const theme of ['modern','classic'])for(const width of [375,900]) {
    const page=await browser.newPage({viewport:{width,height:1100},reducedMotion:'reduce'}),errors=[];
    page.on('pageerror',e=>errors.push(e.stack));page.setDefaultTimeout(15000);
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    await page.locator('#card .room').first().waitFor();
    const images=await page.evaluate(()=>{
      const base=document.createElement('canvas');base.width=800;base.height=1000;
      const ctx=base.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,800,1000);
      ctx.strokeStyle='#303030';ctx.lineWidth=7;ctx.beginPath();
      ctx.moveTo(430,90);ctx.lineTo(660,90);ctx.lineTo(660,640);ctx.lineTo(435,640);
      ctx.lineTo(435,720);ctx.lineTo(285,720);ctx.lineTo(285,440);ctx.lineTo(350,440);
      ctx.lineTo(350,355);ctx.lineTo(285,355);ctx.lineTo(285,290);ctx.lineTo(430,290);ctx.closePath();ctx.stroke();
      ctx.strokeStyle='#999';ctx.lineWidth=3;ctx.strokeRect(350,355,85,155);
      ctx.fillStyle='#00bf43';ctx.beginPath();ctx.arc(375,670,16,0,2*Math.PI);ctx.fill();
      // Separate content outside the main outline must be retained too.
      ctx.fillRect(220,600,10,10);
      return Object.fromEntries([0,90,180,270].map(rotation=>{
        const canvas=document.createElement('canvas');canvas.width=rotation%180?1000:800;canvas.height=rotation%180?800:1000;
        const c=canvas.getContext('2d');
        if(rotation===90)c.translate(1000,0);else if(rotation===180)c.translate(800,1000);else if(rotation===270)c.translate(0,800);
        c.rotate(rotation*Math.PI/180);c.drawImage(base,0,0);
        return [rotation,canvas.toDataURL('image/png').split(',')[1]];
      }));
    });
    const pngs=Object.fromEntries(Object.entries(images).map(([angle,data])=>[angle,Buffer.from(data,'base64')]));
    const hashes=Object.fromEntries(Object.entries(pngs).map(([angle,data])=>[angle,createHash('sha256').update(data).digest('hex')]));
    let activeOrientation=0;
    await page.route('**/api/image_proxy/**',route=>route.fulfill({contentType:'image/png',body:pngs[activeOrientation]}));
    await page.evaluate(async({theme,width})=>{
      const {hassZonesFixture}=await import('/tests/hass-zones-fixture.mjs');window.hd=hassZonesFixture();
      hd.hass.hassUrl=path=>location.origin+path;hd.onChange=()=>{demo.card.hass={...hd.hass};};
      delete hd.hass.states[hd.floor].attributes.map_calibration;
      document.querySelector('.preview-stage').style.setProperty('--preview-width',`${width}px`);
      demo.card.setConfig({...hd.config,theme,language:'en'});demo.card.hass={...hd.hass};await demo.card.loadRegistry();
    },{theme,width});
    const zone=page.locator('#planning-panel-zones');
    for(const orientation of [0,90,180,270])for(const rotation of [0,90,180,270]) {
      activeOrientation=orientation;
      await page.evaluate(({orientation,rotation,hash})=>{
        const transforms={0:[80,0,160,0,-80,720],90:[0,80,280,80,0,160],180:[-80,0,640,0,80,280],270:[0,-80,720,-80,0,640]};
        hd.hass.states[hd.floor].attributes.map_transform={version:1,units:'m',map_id:'123',image_width:orientation%180?1000:800,
          image_height:orientation%180?800:1000,world_to_image:transforms[orientation],image_sha256:hash,orientation};
        demo.card.zoneDraft=null;demo.card.config.map_rotations={'123':rotation};demo.card.zoneView=true;demo.card.render();
        const el=demo.card.shadowRoot.querySelector('#planning-panel-zones');
        el.restoreDraft=null;el.rect=null;el.load();
      },{orientation,rotation,hash:hashes[orientation]});
      await page.waitForFunction(()=>demo.card.shadowRoot.querySelector('#planning-panel-zones')?.exportReady());
      const state=await zone.evaluate(async el=>({view:[...el.viewport],content:[...el.contentBounds],rect:[...el.rect],width:el.width,height:el.height,
        c:structuredClone(el.calibration),bytes:[...new Uint8Array(await (await fetch(el.objectUrl)).arrayBuffer())]}));
      assert.ok(state.view[2]-state.view[0]<.8&&state.view[3]-state.view[1]<.8,'large blank margins removed at every rotation');
      assert.equal(createHash('sha256').update(Buffer.from(state.bytes)).digest('hex'),hashes[orientation],'original PNG is retained');
      assert.equal(state.c.image_sha256,hashes[orientation]);
      near(await zone.evaluate(el=>el.scheduleZonePlan().rectangle),metric(state.rect,orientation,rotation),'initial crop target');
      // A known metric saved target reloads through the normal projection path.
      await zone.evaluate(async el=>{
        await el.loadSavedPlan({mapId:'123',rectangle:[2.375,3,3.625,4.25],settings:el.adapter.zoneSettingsPayload('vacuum','auto','low',1)});
      });
      near(await zone.evaluate(el=>el.scheduleZonePlan().rectangle),[2.375,3,3.625,4.25],'saved target');
      if(orientation===0&&rotation===0) {
        // Legacy stored plans accept 50 cm, below the current 55 cm UI minimum.
        // An outlying target must expand before its stable viewport is computed.
        await zone.evaluate(async el=>{await el.loadSavedPlan({mapId:'123',rectangle:[6.5,8,7,8.5],settings:el.adapter.zoneSettingsPayload('vacuum','auto','low',1)});});
        const small=await zone.evaluate(el=>({view:[...el.viewport],rect:[...el.rect],target:el.scheduleZonePlan().rectangle}));
        assert.ok(small.view[0]<=small.rect[0]&&small.view[1]<=small.rect[1]&&small.view[2]>=small.rect[2]&&small.view[3]>=small.rect[3], 'restored minimum target fits its viewport');
        assert.ok(Math.abs(small.target[2]-small.target[0]-.55)<1e-10&&Math.abs(small.target[3]-small.target[1]-.55)<1e-10);
        await zone.evaluate(async el=>{await el.loadSavedPlan({mapId:'123',rectangle:[2.375,3,3.625,4.25],settings:el.adapter.zoneSettingsPayload('vacuum','auto','low',1)});});
      }
      await zone.locator('.area').scrollIntoViewIfNeeded();
      const before=await zone.evaluate(el=>({rect:[...el.rect],view:[...el.viewport],width:el.width,height:el.height,
        svgWidth:el.svg.getBoundingClientRect().width,svgHeight:el.svg.getBoundingClientRect().height}));
      const box=await zone.locator('.area').boundingBox();
      const scale=Math.min(before.svgWidth/((before.view[2]-before.view[0])*before.width),before.svgHeight/((before.view[3]-before.view[1])*before.height));
      await page.mouse.move(box.x+box.width/2,box.y+box.height/2);await page.mouse.down();
      await page.mouse.move(box.x+box.width/2+12,box.y+box.height/2+8);await page.mouse.up();
      const expected=before.rect.map((v,i)=>v+(i%2?8/scale/before.height:12/scale/before.width));
      near(await zone.evaluate(el=>el.rect),expected,'pointer drag in original image coordinates');
      near(await zone.evaluate(el=>el.scheduleZonePlan().rectangle),metric(expected,orientation,rotation),'dragged metric target');
      assert.deepEqual(await zone.evaluate(el=>el.viewport),before.view,'drag must not zoom or recenter');
      await zone.locator('.handle-hit').scrollIntoViewIfNeeded();
      const handle=await zone.locator('.handle-hit').boundingBox();
      await page.mouse.move(handle.x+handle.width/2,handle.y+handle.height/2);await page.mouse.down();
      await page.mouse.move(handle.x+handle.width/2+10,handle.y+handle.height/2+10);await page.mouse.up();
      expected[2]+=10/scale/before.width;expected[3]+=10/scale/before.height;
      near(await zone.evaluate(el=>el.rect),expected,'pointer resize in original image coordinates');
      const gripWidth=await zone.locator('.handle').evaluate(el=>el.getBoundingClientRect().width);
      assert.ok(Math.abs(gripWidth-26)<.1,`grip retains its screen size (${gripWidth})`);
      near(await zone.evaluate(el=>el.scheduleZonePlan().rectangle),metric(expected,orientation,rotation),'resized metric target');
      if(orientation===0&&rotation===0) {
        await zone.locator('.handle-hit').focus();await page.keyboard.press('ArrowRight');
        const stable=await zone.evaluate(async el=>{
          let changes=0;const observer=new MutationObserver(rows=>{changes+=rows.length;});
          observer.observe(el.svg,{attributes:true,childList:true,subtree:true,characterData:true});
          await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));changes=0;
          for(let i=0;i<3;i++){hd.onChange();await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));}
          observer.disconnect();return changes;
        });
        assert.equal(stable,0,'telemetry preserves frozen SVG');
        await page.evaluate(()=>window.scrollTo(0,0));
        await page.locator('#card').screenshot({path:`artifacts/zone-viewport/cropped-${theme}-${width}.png`});
        // Compare original and cropped presentation of the same verified PNG.
        await zone.evaluate(async el=>{el.integrationAdapter={...el.adapter,zoneCropContent:false};await el.load();});
        await page.locator('#card').screenshot({path:`artifacts/zone-viewport/original-${theme}-${width}.png`});
        await zone.evaluate(async el=>{el.integrationAdapter={...el.adapter,zoneCropContent:true};await el.load();});
        // Restoring an outlying target expands the crop instead of hiding it.
        await zone.evaluate(async el=>{await el.loadSavedPlan({mapId:'123',rectangle:[-1.5,7.8,0,8.5],settings:el.adapter.zoneSettingsPayload('vacuum','auto','low',1)});});
        const outlying=await zone.evaluate(el=>({view:el.viewport,rect:el.rect}));
        assert.ok(outlying.view[0]<=outlying.rect[0]&&outlying.view[1]<=outlying.rect[1]&&outlying.view[2]>=outlying.rect[2]&&outlying.view[3]>=outlying.rect[3]);
        near(await zone.evaluate(el=>el.scheduleZonePlan().rectangle),[-1.5,7.8,0,8.5],'outlying saved target');
      }
    }
    // Pixel-read failures must retain normal verified-map operation.
    await zone.evaluate(async el=>{
      const getContext=HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext=()=>{throw new Error('Simulated canvas read failure');};
      try {await el.load();} finally {HTMLCanvasElement.prototype.getContext=getContext;}
    });
    assert.deepEqual(await zone.evaluate(el=>el.viewport),[0,0,1,1]);
    assert.equal(await zone.evaluate(el=>el.exportReady()),true);
    // Send one simulated action and compare it with an independent inverse.
    const finalRect=await zone.evaluate(el=>el.rect);
    await zone.locator('[data-do="start"]').click();
    const call=await page.evaluate(()=>hd.calls.at(-1));
    assert.equal(call.service,'start_target_clean');near(call.data.rectangle,metric(finalRect,270,270),'target action');
    assert.deepEqual(errors,[]);await page.close();
    console.log(`Cropped viewport passed: ${theme} ${width}px, all sixteen upstream/card orientations.`);
  }
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
