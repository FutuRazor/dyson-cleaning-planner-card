// Offline touch/mouse regressions for the regular Zone fullscreen launcher.
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {previewServer} from '../scripts/preview.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const server=previewServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const near=(actual,expected,message,tolerance=1e-5)=>assert.ok(Math.abs(actual-expected)<tolerance,`${message}: ${actual} / ${expected}`);
const vectorNear=(actual,expected,message)=>actual.forEach((value,i)=>near(value,expected[i],message));
const overlaps=(a,b,gap=0)=>a.x<b.right+gap&&a.right>b.x-gap&&a.y<b.bottom+gap&&a.bottom>b.y-gap;
let browser;
try {
  browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
  const page=await browser.newPage({viewport:{width:1100,height:1200},hasTouch:true,reducedMotion:'reduce'}),errors=[];
  page.on('pageerror',error=>errors.push(error.stack));
  await page.addInitScript(()=>customElements.define('ha-card',class extends HTMLElement {
    constructor(){super();this.attachShadow({mode:'open'});}
    connectedCallback(){queueMicrotask(()=>{if(this.isConnected)this.shadowRoot.innerHTML='<slot></slot>';});}
  }));
  await page.goto(`http://127.0.0.1:${server.address().port}/preview/index.html`);
  await page.waitForFunction(()=>window.demo?.card.model?.rooms.length);
  const encoded=await page.evaluate(()=>{
    const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=800;
    const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,1200,800);
    ctx.fillStyle='#386978';ctx.fillRect(144,96,912,608);
    return canvas.toDataURL('image/png').split(',')[1];
  });
  const png=Buffer.from(encoded,'base64'),hash=createHash('sha256').update(png).digest('hex');
  let requests=0;
  await page.route('**/api/camera_proxy/**',route=>{requests++;return route.fulfill({contentType:'image/png',body:png});});
  await page.evaluate(async hash=>{
    const {spotSchedulesFixture}=await import('/tests/spot-schedules-fixture.mjs');window.f=spotSchedulesFixture();
    f.hass.services.dyson_spot_scrub.clean_zone={};f.hass.states[f.entity].attributes.ready_to_start=true;
    f.hass.hassUrl=path=>location.origin+path;
    f.hass.states[f.camera].attributes.map_calibration={version:1,units:'m',map_id:'123',image_width:1200,image_height:800,
      pixels_per_metre:80,padding:40,min_x:-1,max_y:2,image_sha256:hash};
    document.querySelector('.preview-stage').style.cssText='width:352px;transition:none';
    demo.card.setConfig({...f.config,theme:'modern',language:'en',zone_dimension_unit:'off'});
    demo.card.hass={...f.hass};await demo.card.loadRegistry();demo.card.zoneView=true;demo.card.render();
  },hash);
  const card=page.locator('#card'),zone=card.locator('dyson-planner-zone#planning-panel-zones'),launcher=zone.locator('.zone-fullscreen-open');
  const frames=()=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  const ready=()=>page.waitForFunction(()=>{const z=demo.card.zonePlanner();return z?.objectUrl&&!z.controller&&z.exportReady();});
  const open=()=>page.evaluate(()=>!!demo.card._zoneFullscreen);
  const state=()=>zone.evaluate(z=>{
    const box=node=>{const r=node.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom};};
    const frame=box(z.shadowRoot.querySelector('.map-frame')),button=box(z.shadowRoot.querySelector('.zone-fullscreen-open'));
    const right={x:frame.right-6-button.w,y:frame.y+6,w:button.w,h:button.h,right:frame.right-6,bottom:frame.y+6+button.h};
    const svg=z.svg.getBoundingClientRect(),v=z.svg.viewBox.baseVal;
    return {frame,button,right,side:button.x+button.w/2<frame.x+frame.w/2?'left':'right',hit:box(z.handle),area:box(z.area),
      caption:box(z.shadowRoot.querySelector('.zone-size')),rect:[...z.rect],metric:z.scheduleZonePlan().rectangle,
      scale:Math.min(svg.width/v.width,svg.height/v.height),width:z.width,height:z.height,
      calibration:JSON.stringify(z.calibration),url:z.objectUrl,viewport:[...z.viewport],drag:!!z.drag};
  });
  const place=async rect=>{await zone.evaluate((z,rect)=>{z.rect=[...rect];z.draw();},rect);await frames();};
  const resetCorner=()=>place([1-80/1200,.02,1,.12]);
  const resize=async(type,dx,dy)=>{
    const before=await state(),x=before.hit.x+before.hit.w/2,y=before.hit.y+before.hit.h/2;
    if(type==='mouse') {
      await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+dx,y+dy);await page.mouse.up();
    }else{
      const session=await page.context().newCDPSession(page);
      await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]});
      await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+dx,y:y+dy,id:1}]});
      await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await session.detach();
    }
    await frames();
    assert.equal(await open(),false,`${type} on the resize handle must not open fullscreen`);
    const after=await state();
    vectorNear(after.rect,[before.rect[0],before.rect[1],before.rect[2]+dx/before.scale/before.width,before.rect[3]+dy/before.scale/before.height],`${type} resize follows the displayed map`);
    assert.equal(after.calibration,before.calibration,`${type} does not alter calibration`);
    assert.equal(after.url,before.url,`${type} retains the verified image`);
    return after;
  };
  await ready();await resetCorner();
  const original=await state(),initialRequests=requests;
  near(original.frame.w,350,'review reproduction uses a 350 px map frame',.1);
  assert.ok(overlaps(original.hit,original.right),'the upper-right touch target occupies the default launcher corner');
  // This real gesture is the original failure: the old launcher received the
  // press and opened fullscreen rather than resizing the one-metre zone.
  await resize('mouse',-6,4);
  let measured=await state();assert.equal(measured.side,'left');
  assert.equal(overlaps(measured.hit,measured.button,6),false,'the full 40 px touch target has clearance');
  await resetCorner();await resize('touch',-7,5);
  near((await state()).hit.w,40,'touch target keeps its screen-space size',.1);
  assert.equal(requests,initialRequests,'launcher placement and resizing never refetch the map');

  // The filled area can cover both upper corners; it is not itself a reason to
  // move the launcher when the handle is safely at the bottom of the map.
  await zone.evaluate(z=>{z.rect=[...z.viewport];z.draw();});await frames();
  measured=await state();assert.ok(overlaps(measured.area,measured.right));
  assert.equal(measured.side,'right','the rectangle fill does not displace the launcher');

  // A seven-pixel gap is clear of the six-pixel entry boundary but not the
  // twelve-pixel return boundary. This prevents oscillation at that edge.
  const setHandleY=async localY=>{
    await zone.evaluate((z,localY)=>{
      const frame=z.shadowRoot.querySelector('.map-frame').getBoundingClientRect();
      const matrix=z.svg.getScreenCTM(),end=new DOMPoint(z.viewport[2]*z.width,z.viewport[3]*z.height).matrixTransform(matrix);
      const [x,y]=z.point({clientX:end.x,clientY:frame.y+localY});
      z.rect=[x-80/z.width,y-80/z.height,x,y];z.draw();
    },localY);await frames();
  };
  await resetCorner();assert.equal((await state()).side,'left');
  await setHandleY(77);assert.equal((await state()).side,'left','near-clearance retains the selected left position');
  await setHandleY(83);assert.equal((await state()).side,'right','larger clearance restores the default right position');
  await setHandleY(77);assert.equal((await state()).side,'right','a safe near-boundary position does not move left');
  await setHandleY(75);assert.equal((await state()).side,'left','entering the safety margin moves left again');

  // Freeze the chosen position during an actual pointer gesture, then recompute
  // after release. SVG pointer capture must continue to own the resize.
  await resetCorner();const dragStart=await state();
  const hx=dragStart.hit.x+dragStart.hit.w/2,hy=dragStart.hit.y+dragStart.hit.h/2;
  await page.mouse.move(hx,hy);await page.mouse.down();await page.mouse.move(hx,dragStart.frame.y+115);
  assert.equal((await state()).drag,true);assert.equal((await state()).side,'left','launcher does not jump during a resize');
  await page.mouse.up();await frames();assert.equal((await state()).side,'right','release restores the safe default corner');
  await place([.5,.15,.8,.25]);
  const moveStart=await state(),ax=moveStart.area.x+moveStart.area.w/2,ay=moveStart.area.y+moveStart.area.h/2;
  const dx=(1-moveStart.rect[2])*moveStart.width*moveStart.scale,dy=(.12-moveStart.rect[3])*moveStart.height*moveStart.scale;
  await page.mouse.move(ax,ay);await page.mouse.down();await page.mouse.move(ax+dx,ay+dy);
  assert.equal((await state()).side,'right','entering a collision during dragging does not move the button mid-gesture');
  await page.mouse.up();await frames();assert.equal((await state()).side,'left','release moves the button clear of the handle');

  // Caption avoidance is secondary. A handle at the left corner must always
  // keep the launcher on the right, with or without a visible size label.
  await zone.evaluate(z=>{z.dimensionUnit='cm';z.rect=[.01,.02,.01+80/z.width,.02+80/z.height];z.draw();});await frames();
  measured=await state();assert.equal(measured.side,'right','left-hand touch target keeps priority over captions');
  assert.equal(overlaps(measured.hit,measured.button,6),false);
  await zone.evaluate(z=>{z.rect=[.78,.12,1,.8];z.draw();});await frames();
  measured=await state();
  assert.ok(overlaps(measured.caption,measured.right),'caption-only case occupies the right corner');
  assert.equal(measured.side,'left','a caption can use the free opposite corner when the handle is clear');
  assert.equal(overlaps(measured.caption,measured.button),false,'the free left corner preserves the size label');

  // The regular launcher, not the existing fullscreen exit, changes position.
  await resetCorner();const beforeFullscreen=await state();await launcher.click();await page.waitForFunction(()=>!!demo.card._zoneFullscreen);
  const exit=zone.locator('.zone-fullscreen-exit'),exitBox=await exit.boundingBox();
  near(exitBox.x+exitBox.width,1100-6,'fullscreen exit remains at the right viewport edge',.1);
  assert.equal(await zone.evaluate(z=>z.objectUrl),beforeFullscreen.url);
  vectorNear(await zone.evaluate(z=>z.scheduleZonePlan().rectangle),beforeFullscreen.metric,'fullscreen keeps robot coordinates');
  await exit.click();await frames();assert.equal((await state()).side,'left','return recalculates the regular launcher');
  assert.equal(requests,initialRequests,'fullscreen still preserves the image fetch owner');

  // The same screen-space rule must work for natural and constrained maps,
  // including quarter-turn rotations and the existing minimum-size selection.
  for(const width of [240,352,510])for(const assigned of [null,620])for(const rotation of [0,90,180,270]) {
    await page.evaluate(({width,assigned,rotation})=>{
      const stage=document.querySelector('.preview-stage');stage.style.width=`${width}px`;stage.style.height=assigned===null?'':`${assigned}px`;
      const config={...f.config,theme:'modern',language:'en',zone_dimension_unit:'off',map_rotations:{'123':rotation}};
      if(assigned!==null)config.grid_options={rows:11,columns:12};
      demo.card.setConfig(config);demo.card.hass={...f.hass};demo.card.zoneView=true;demo.card.render();
    },{width,assigned,rotation});await ready();await frames();
    await place([.3,.3,.6,.6]);assert.equal((await state()).side,'right','clear normal map uses the default corner');
    const expected=await zone.evaluate(z=>{
      const [x,y,x2]=z.viewport,pixels=44.000001;
      z.rect=[x2-pixels/z.width,y,x2,y+pixels/z.height];z.draw();
      return {metric:z.scheduleZonePlan().rectangle,calibration:JSON.stringify(z.calibration),url:z.objectUrl};
    });await frames();measured=await state();
    const collision=overlaps(measured.hit,measured.right,6);
    assert.equal(measured.side,collision?'left':'right',`rotation ${rotation}, width ${width}, assigned ${assigned}: screen-space placement`);
    assert.equal(overlaps(measured.hit,measured.button,6),false,'minimum zone touch target remains clear');
    near(measured.hit.w,40,'rotation keeps a 40 px touch target',.1);
    vectorNear(measured.metric,expected.metric,'launcher does not change robot coordinates');
    assert.equal(measured.calibration,expected.calibration);assert.equal(measured.url,expected.url);
    const imageRequests=requests;await page.evaluate(()=>{demo.card.hass={...f.hass};});await frames();
    assert.equal(requests,imageRequests,'ordinary telemetry does not reload the frozen image');
  }
  await page.evaluate(()=>{
    demo.card.setConfig({...f.config,theme:'classic'});demo.card.zoneView=true;demo.card.render();
  });await ready();assert.equal(await launcher.isVisible(),false,'Classic keeps its existing UI');
  assert.equal(await page.evaluate(()=>f.calls.length),0,'placement and geometry checks send no robot actions');
  assert.deepEqual(errors,[]);
  console.log('Zone launcher passed: mouse/touch resize, full touch clearance, two corners, hysteresis, gesture stability, caption priority, rotations, natural/manual widths, image/coordinate retention and unchanged fullscreen exit.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
