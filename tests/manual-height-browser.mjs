// Offline acceptance for actual HA slots: no HA instance or robot is connected.
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
import {mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {previewServer} from '../scripts/preview.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const server=previewServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const near=(a,b,message,tolerance=1)=>assert.ok(Math.abs(a-b)<tolerance,`${message}: ${a} / ${b}`);
const vectorNear=(a,b,message)=>a.forEach((value,i)=>near(value,b[i],message,1e-4));
let browser;
try {
  browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
  const page=await browser.newPage({viewport:{width:1250,height:1800},reducedMotion:'reduce'}),errors=[];
  page.on('pageerror',error=>errors.push(error.stack));
  await page.addInitScript(()=>{
    customElements.define('ha-card',class extends HTMLElement {
      constructor(){super();this.attachShadow({mode:'open'});}
      connectedCallback(){queueMicrotask(()=>{if(this.isConnected)this.shadowRoot.innerHTML='<slot></slot>';});}
    });
  });
  await page.goto(`http://127.0.0.1:${server.address().port}/preview/index.html`);
  const card=page.locator('#card');await card.locator('.room-list').waitFor();
  await mkdir('artifacts/manual-height',{recursive:true});
  const frames=()=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))));
  const slot=async(height,width=510)=>{
    await page.evaluate(({height,width})=>{
      const stage=document.querySelector('.preview-stage');stage.style.width=`${width}px`;stage.style.transition='none';
      if(height===null)stage.style.removeProperty('height');else stage.style.height=`${height}px`;
    },{height,width});await frames();
  };
  const tab=async name=>{await card.locator(`[data-action="${name}"]`).click();await frames();};
  const outerGutter=async enabled=>{
    await card.evaluate((c,enabled)=>{
      let sheet=c.shadowRoot.querySelector('#manual-test-outer-gutter');
      if(enabled&&!sheet){sheet=document.createElement('style');sheet.id='manual-test-outer-gutter';sheet.textContent='ha-card.manual-height-overflow>.planner-content{scrollbar-gutter:stable}';c.shadowRoot.append(sheet);}
      if(!enabled)sheet?.remove();
    },enabled);await frames();
  };
  const geometry=()=>card.evaluate(c=>{
    const root=c.shadowRoot,frame=root.querySelector('ha-card'),content=root.querySelector('.planner-content');
    const box=n=>{if(!n)return null;const r=n.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom};};
    const panel=root.querySelector('.room-panels>.fields:not([hidden])');
    return {frame:box(frame),manual:frame.classList.contains('manual-height'),fallback:frame.classList.contains('manual-height-overflow'),
      rows:[...root.querySelectorAll('.planner-rooms .room-head')].map(box),panel:box(panel),
      controls:panel?[...panel.querySelectorAll('.modern-control,.field.mode')].filter(n=>getComputedStyle(n).visibility!=='hidden'&&n.getBoundingClientRect().height>0).map(box):[],
      schedules:[...root.querySelectorAll('.schedule-row')].map(box),list:box(root.querySelector('.schedule-list')),
      main:box(root.querySelector('.manual-main')),tabs:box(root.querySelector('.planning-tabs')),footer:box(root.querySelector('footer')),
      outer:{scroll:content.scrollTop,height:content.scrollHeight,client:content.clientHeight}};
  });
  // Audit physical scrollports, including component shadow trees. A configured
  // overflow alone is not a scrollbar, and measurement/overlay trees are out of scope.
  const scrollers=()=>card.evaluate(c=>{
    const excluded='[hidden],[inert],[role="dialog"],.room-height-reference,.room-tile-reference,.planning-height-reference,.consumables-overlay,.settings-overlay,.schedule-overlay,.saved-zones-overlay,.schedule-menu-panel,.header-notice,.header-fault';
    const parent=n=>n.parentElement||n.getRootNode()?.host;
    const visible=n=>{for(let a=n;a;a=parent(a)){const s=getComputedStyle(a);if(a.matches?.(excluded)||s.display==='none'||s.visibility==='hidden')return false;}return n.getBoundingClientRect().height>0;};
    const found=[];
    const visit=root=>{for(const n of root.children??[]){
      if(visible(n)&&/^(auto|scroll)$/.test(getComputedStyle(n).overflowY)&&n.scrollHeight>n.clientHeight+1)
        found.push({name:n.localName,id:n.id,classes:n.className?.baseVal??n.className,height:n.clientHeight,scroll:n.scrollHeight});
      visit(n);if(n.shadowRoot)visit(n.shadowRoot);
    }};visit(c.shadowRoot);return found;
  });
  const audit=async(height,label)=>{
    const g=await geometry(),active=await scrollers();near(g.frame.h,height,`${label}: actual HA slot wins`);assert.ok(g.manual,`${label}: wide manual mode`);
    assert.ok(active.length<=1,`${label}: competing physical scrollers ${JSON.stringify(active)}`);
    if(active.length)assert.ok(String(active[0].classes).split(/\s/).includes(g.fallback?'planner-content':'manual-main'),`${label}: the whole workspace owns scrolling ${JSON.stringify(active)}`);
    if(g.fallback) {
      const natural=await card.evaluate(c=>{
        const n=c.shadowRoot.querySelector('.manual-wrapper,.schedules.manual-main');
        if(!n)return null;
        const area=n.getBoundingClientRect();
        const content=[...n.querySelectorAll('.room-head,.schedule-row,.schedule-note,button,input,select')]
          .filter(item=>!item.closest('[inert],[hidden]')&&getComputedStyle(item).visibility!=='hidden'&&item.getBoundingClientRect().height>0)
          .map(item=>{const r=item.getBoundingClientRect();return {top:r.top-area.top,bottom:r.bottom-area.top};});
        return {height:area.height,top:n.scrollTop,first:Math.min(...content.map(r=>r.top)),last:Math.max(...content.map(r=>r.bottom))};
      });
      // Room-list padding reserves focus rings outside its natural grid box;
      // check actual rows/controls rather than that decorative scroll overflow.
      if(natural){assert.ok(natural.first>=-1&&natural.last<=natural.height+1,`${label}: natural workspace does not clip content ${JSON.stringify(natural)}`);assert.equal(natural.top,0,'only the outer scrollport moves in fallback');}
    }
    return g;
  };
  const reachable=async(locator,label)=>{
    await locator.evaluate(n=>n.scrollIntoView({block:'end',inline:'nearest'}));await frames();
    const target=await locator.boundingBox(),frame=(await geometry()).frame;
    // A natural schedule can be taller than an extremely small HA slot.
    // Both ends must remain reachable through the same scrollport in that case.
    if(target&&target.height>frame.h-2) {
      assert.ok(target.y+target.height>=frame.y&&target.y+target.height<=frame.bottom+1,`${label}: bottom is reachable`);
      await locator.evaluate(n=>n.scrollIntoView({block:'start',inline:'nearest'}));await frames();
      const start=await locator.boundingBox(),current=(await geometry()).frame;
      assert.ok(start.y>=current.y-1&&start.y<current.bottom,`${label}: top is reachable`);
    } else assert.ok(target&&target.y>=frame.y-1&&target.y+target.height<=frame.bottom+1,`${label}: control can be brought completely inside the card: ${JSON.stringify({target,frame,scrollers:await scrollers()})}`);
  };
  const stableMapThreshold=async(label,checkImage)=>{
    // Find the actual transition from rendered behavior, then watch every
    // animation frame around it. A traditional gutter must not cause feedback.
    for(const traditional of [false,true]) {
      await outerGutter(traditional);let low=120,high=900;
      await slot(low);assert.ok((await geometry()).fallback,`${label}: small bound uses fallback`);
      await slot(high);assert.equal((await geometry()).fallback,false,`${label}: large bound has room for the map`);
      while(high-low>1){const mid=Math.floor((high+low)/2);await slot(mid);if((await geometry()).fallback)low=mid;else high=mid;}
      for(const assigned of [low-1,low,high,high+1]) {
        await slot(assigned);
        const samples=await card.evaluate(async(c,assigned)=>{
          const result=[];
          for(let i=0;i<36;i++) {
            await new Promise(resolve=>requestAnimationFrame(resolve));
            const frame=c.shadowRoot.querySelector('ha-card'),content=frame.querySelector('.planner-content'),main=frame.querySelector('.manual-main');
            const active=[content,main].filter(n=>/^(auto|scroll)$/.test(getComputedStyle(n).overflowY)&&n.scrollHeight>n.clientHeight+1).length;
            result.push({fallback:frame.classList.contains('manual-height-overflow'),height:frame.getBoundingClientRect().height,active});
          }
          return result;
        },assigned);
        assert.equal(new Set(samples.map(s=>s.fallback)).size,1,`${label}/${traditional}/${assigned}: fallback settles without alternating frames ${JSON.stringify(samples)}`);
        samples.forEach(s=>{near(s.height,assigned,'threshold checks retain the real HA height');assert.ok(s.active<=1,'threshold checks never have competing main/outer scrollers');});
        await audit(assigned,`${label}/traditional gutter ${traditional}/threshold ${assigned}`);await checkImage();
      }
    }
    await outerGutter(false);
  };

  await page.evaluate(async()=>{
    const {roomLayoutFixture}=await import('/tests/room-layout-fixture.mjs');window.rooms=roomLayoutFixture();
    for(const fields of Object.values(rooms.fields))rooms.hass.states[fields.cleaning_mode].state='Vacuum and Mop';
    demo.card.setConfig({...rooms.config,theme:'modern',language:'en'});demo.card.hass={...rooms.hass};await demo.card.loadRegistry();
  });
  const roomConfig=async(count,manual)=>{
    await card.evaluate((c,{count,manual})=>{
      c.zoneView=false;c.schedulesView=false;c.expanded.clear();
      c.setConfig({...rooms.config,theme:'modern',language:'en',excluded_rooms:rooms.ids.slice(count),...(manual?{grid_options:{columns:12,rows:11}}:{})});
      c.hass={...rooms.hass};
    },{count,manual});await frames();
  };
  for(const count of [1,2,3,4,5,6,10]) {
    await slot(null);await roomConfig(count,false);
    const automatic=await geometry();
    await card.locator('[data-expand]').first().click();await frames();const natural=await geometry();
    near(natural.frame.h,automatic.frame.h,'automatic reference remains stable when settings open');
    await card.locator('[data-expand]').first().click();await roomConfig(count,true);
    for(const assigned of [1400,automatic.frame.h,automatic.frame.h-60,420,120]) {
      await slot(assigned);const closed=await audit(assigned,`rooms ${count}/${assigned}/closed`);
      assert.equal(closed.rows.length,count);closed.rows.forEach((row,i)=>near(row.h,natural.rows[i].h,'manual slots preserve natural room heights'));
      await card.locator('[data-expand]').first().evaluate(n=>n.click());await frames();
      const opened=await audit(assigned,`rooms ${count}/${assigned}/open`);
      near(opened.frame.h,closed.frame.h,'opening settings keeps the assigned height');
      opened.rows.forEach((row,i)=>near(row.h,natural.rows[i].h,'opening settings does not stretch rows'));
      assert.equal(opened.controls.length,natural.controls.length);opened.controls.forEach((control,i)=>near(control.h,natural.controls[i].h,'room controls retain their natural dimensions'));
      if(assigned===1400) {
        assert.deepEqual(await scrollers(),[],'tall room workspace has no unnecessary scrollbar');
        const visible=opened.rows.filter(row=>row.y>=opened.main.y-1&&row.bottom<=opened.main.bottom+1).length;
        assert.equal(visible,count,'tall manual workspace removes the five-room cap');
        if(count<=2)assert.ok(opened.rows.at(-1).bottom<opened.main.bottom-100,'few rooms leave free space below');
        if(count===10)await card.screenshot({path:'artifacts/manual-height/rooms-tall.png'});
      }
      if(assigned===120)assert.ok(opened.fallback,'height below the header uses outer fallback');
      if(assigned<=420) {
        await reachable(card.locator('.room-panels>.fields:not([hidden]) .modern-control:not(.mode-spacer)').last(),'last room setting');
        await reachable(card.locator('footer .actions'),'room actions');
        await audit(assigned,'rooms after scrolling');
      }
      await card.locator('[data-expand]').first().evaluate(n=>n.click());await frames();
    }
  }
  // Real room names wrap at the open-settings column width. Their measurements
  // must not change when the workspace gains a scrollbar or uses outer fallback.
  await page.evaluate(()=>{
    window.shortRoomNames=[...rooms.names];
    const longNames=rooms.names.map((name,i)=>`${name}: ${i%2?'Kitchen, dining and reception area':'Bedrooms and the upstairs landing'} with a long room name over several lines`);
    rooms.hass.states[rooms.entity].attributes.rooms=longNames;
    rooms.config={...rooms.config,room_entities:Object.fromEntries(longNames.map((name,i)=>[name,rooms.ids[i]]))};
  });
  await roomConfig(10,true);await slot(1400);const longNatural=await geometry();
  const activeRoomScroll=()=>card.evaluate(c=>{
    const frame=c.shadowRoot.querySelector('ha-card'),node=frame.querySelector(frame.classList.contains('manual-height-overflow')?'.planner-content':'.manual-main');
    return {top:node.scrollTop,max:node.scrollHeight-node.clientHeight};
  });
  for(const assigned of [1400,620,420,120]) {
    await slot(assigned);
    await card.locator('[data-expand]').last().evaluate(n=>{if(n.getAttribute('aria-expanded')==='true')n.click();});await frames();
    const closed=await audit(assigned,`long names ${assigned}/closed`);
    closed.rows.forEach((row,i)=>near(row.h,longNatural.rows[i].h,`long-name row ${i} at ${assigned} (width ${longNatural.rows[i].w} -> ${row.w}, outer fallback ${closed.fallback})`));
    assert.ok(await card.locator('.room-list .room-head').evaluateAll(heads=>heads.every(head=>head.scrollHeight<=head.clientHeight+1)),'long room names fit the reserved tile heights');
    await reachable(card.locator('.room-list .room-head').last(),`last named room ${assigned}`);
    assert.ok((await activeRoomScroll()).top>0,'the last room is selected from a scrolled workspace');
    await card.locator('[data-expand]').last().click();await frames();
    const firstSetting=card.locator('.room-panels>.fields:not([hidden]) [data-setting="cleaning_mode"]');
    const settingBox=await firstSetting.boundingBox(),opened=await audit(assigned,`long names ${assigned}/open`);
    assert.ok(settingBox.y>=opened.frame.y-1&&settingBox.y+settingBox.height<=opened.frame.bottom+1,'opening settings near the last room reveals the first setting after paint');
    opened.rows.forEach((row,i)=>near(row.h,longNatural.rows[i].h,'opening a long-name room keeps its natural tile size'));
    await firstSetting.selectOption('Mop');await frames();assert.equal(await firstSetting.inputValue(),'Mop');
    await card.evaluate(c=>{
      const frame=c.shadowRoot.querySelector('ha-card'),node=frame.querySelector(frame.classList.contains('manual-height-overflow')?'.planner-content':'.manual-main');
      node.scrollTop=Math.min(211,node.scrollHeight-node.clientHeight);
    });await frames();const before=await activeRoomScroll();assert.ok(before.top>0,'scroll retention is tested away from the top');
    await card.evaluate((c,assigned)=>{rooms.hass.states[rooms.entity].attributes.friendly_name=`Robot telemetry ${assigned}`;c.hass={...rooms.hass};},assigned);await frames();
    near((await activeRoomScroll()).top,before.top,'telemetry repaint retains the active room workspace scroll');
    assert.equal(await card.locator('[data-expand]').last().getAttribute('aria-expanded'),'true','repaint keeps the near-last room settings open');
    assert.equal(await firstSetting.inputValue(),'Mop','repaint retains the local setting selection');
    const repainted=await audit(assigned,'long-name telemetry repaint');repainted.rows.forEach((row,i)=>near(row.h,longNatural.rows[i].h,'repaint preserves long-name tile heights'));
  }
  await outerGutter(true);
  for(const assigned of [1400,620,420,120]) {
    await slot(assigned);
    await card.locator('[data-expand]').last().evaluate(n=>{if(n.getAttribute('aria-expanded')==='true')n.click();});await frames();
    const closed=await audit(assigned,`long names with traditional gutter ${assigned}`);
    closed.rows.forEach((row,i)=>{near(row.h,longNatural.rows[i].h,'outer gutters preserve natural long-name tile heights');near(row.w,longNatural.rows[i].w,'outer gutter is compensated instead of reserving two gutters');});
    if(closed.fallback)assert.ok(await card.locator('.planner-content').evaluate(n=>n.offsetWidth-n.clientWidth>1),'traditional outer gutter is physically present');
    await reachable(card.locator('.room-list .room-head').last(),'last long-name room with a traditional gutter');
  }
  await outerGutter(false);
  await page.evaluate(()=>{rooms.hass.states[rooms.entity].attributes.rooms=shortRoomNames;delete rooms.config.room_entities;});
  await roomConfig(10,true);
  // A real slot can change without setConfig, a render, or any rows conversion.
  await slot(1031);await audit(1031,'live slot resize');await slot(777);await audit(777,'second live slot resize');
  await slot(null);await roomConfig(10,false);const restored=await geometry();
  assert.equal(restored.manual,false);await card.locator('[data-expand]').first().click();await frames();
  const restoredOpen=await geometry();near(restoredOpen.frame.h,restored.frame.h,'manual to auto restores stable natural height');
  assert.ok(await card.locator('.room-list').evaluate(n=>n.scrollHeight>n.clientHeight+1),'automatic long-room list still has its original cap');

  await page.evaluate(async()=>{
    const {spotSchedulesFixture}=await import('/tests/spot-schedules-fixture.mjs');window.plans=spotSchedulesFixture();window.baseOrder=structuredClone(plans.hass.states[plans.sensor].attributes.schedules[0]);
    window.setCount=count=>{
      const state=plans.hass.states[plans.sensor],a=state.attributes;
      a.schedules=Array.from({length:count},(_,i)=>({...structuredClone(baseOrder),schedule_id:201+i,time:`${String(6+i).padStart(2,'0')}:00`,
        days:i%2?['mon']:['mon','tue','wed','thu','fri','sat','sun'],room_ids:Array.from({length:i%5+1},(_,n)=>String(10+n)),rooms:plans.names.slice(0,i%5+1)}));
      a.known=count;a.on=count;a.unknown=0;state.state=String(count);demo.card.hass={...plans.hass};
    };
    demo.card.expanded.clear();demo.card.setConfig({...plans.config,theme:'modern',language:'en'});demo.card.hass={...plans.hass};await demo.card.loadRegistry();
  });
  await slot(null);const scheduleReference=(await geometry()).frame.h;
  await card.evaluate(c=>c.setConfig({...c.config,grid_options:{columns:12,rows:11}}));
  for(const count of [0,1,3,4,5,10]) {
    await page.evaluate(count=>setCount(count),count);await slot(1600);await tab('schedules');
    const natural=await audit(1600,`schedules ${count}/tall`);assert.equal(natural.schedules.length,count);
    assert.deepEqual(await scrollers(),[],'enough space displays all schedule entries');
    if(count)assert.ok(natural.schedules.at(-1).bottom<=natural.main.bottom+1,'all schedules fit without a four-entry cap');
    for(const assigned of [scheduleReference,scheduleReference-60,420,120]) {
      await slot(assigned);const g=await audit(assigned,`schedules ${count}/${assigned}`);
      assert.equal(g.schedules.length,count);g.schedules.forEach((row,i)=>near(row.h,natural.schedules[i].h,'schedule entries keep natural heights'));
      if(count===5&&assigned===scheduleReference)await card.screenshot({path:'artifacts/manual-height/schedules-normal.png'});
      if(count)await reachable(card.locator('.schedule-row').last(),`last schedule ${count}/${assigned}`);
      if(assigned===120)assert.ok(g.fallback,'tiny schedules use the outer fallback');
      await audit(assigned,'schedule reachability retains one scroller');
    }
    await tab('rooms');
  }
  // Insert/remove while active and a translated wrapping diagnostic exercise
  // scrolling of the entire schedules section rather than only its row list.
  await slot(620);await tab('schedules');
  for(const count of [10,0,5,1,10]){await page.evaluate(count=>setCount(count),count);await frames();await audit(620,'active schedule-count change');}
  await card.evaluate(c=>{const note=document.createElement('p');note.className='schedule-note';note.textContent='A diagnostic that must remain readable. '.repeat(60);c.shadowRoot.querySelector('.schedules').prepend(note);c.updateScheduleListLayout();});await frames();
  await audit(620,'wrapping schedule diagnostic');await reachable(card.locator('.schedule-row').last(),'last schedule after diagnostic');

  // Verified PNGs use asymmetric dimensions so rotation and proportional sizing
  // are observable independently of the component's own sizing helpers.
  const shapes=[[800,800],[1200,400],[400,1200],[1600,100],[1600,400]];
  const pngs=(await page.evaluate(shapes=>shapes.map(([w,h])=>{
    const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const ctx=canvas.getContext('2d');
    ctx.fillStyle='#182a36';ctx.fillRect(0,0,w,h);ctx.fillStyle='#8cd8e8';ctx.fillRect(w*.1,h*.15,w*.7,h*.6);
    return canvas.toDataURL('image/png').split(',')[1];
  }),shapes)).map(data=>Buffer.from(data,'base64'));
  const hashes=pngs.map(bytes=>createHash('sha256').update(bytes).digest('hex'));
  let activeImage=0,zoneRequests=0,liveRequests=0;
  await page.route('**/api/camera_proxy/**',async route=>{zoneRequests++;await route.fulfill({contentType:'image/png',body:pngs[activeImage]});});
  await page.route('**/test/manual-live-map.png*',async route=>{liveRequests++;await route.fulfill({contentType:'image/png',body:pngs[activeImage]});});
  await page.evaluate(()=>{
    plans.hass.services.dyson_spot_scrub.clean_zone={};plans.hass.states[plans.entity].attributes.ready_to_start=true;plans.hass.hassUrl=path=>location.origin+path;
    demo.card.zoneView=false;demo.card.schedulesView=false;demo.card.setConfig({...plans.config,theme:'modern',language:'en',grid_options:{columns:12,rows:11}});demo.card.hass={...plans.hass};
  });
  const zone=card.locator('#planning-panel-zones');
  const zoneReady=()=>page.waitForFunction(()=>{const z=demo.card.shadowRoot.querySelector('#planning-panel-zones');return z?.objectUrl&&!z.controller&&z.exportReady();});
  const zoneSnapshot=()=>zone.evaluate(z=>{
    const r=z.svg.getBoundingClientRect(),v=z.svg.viewBox.baseVal,scale=Math.min(r.width/v.width,r.height/v.height);
    return {svg:{x:r.x,y:r.y,w:r.width,h:r.height},image:{x:r.x+(r.width-v.width*scale)/2,y:r.y+(r.height-v.height*scale)/2,w:v.width*scale,h:v.height*scale},
      view:[...z.viewport],metric:z.scheduleZonePlan().rectangle,url:z.objectUrl,calibration:JSON.stringify(z.calibration)};
  });
  const proportional=(image,viewport,ratio,label)=>{
    near(image.w/image.h,ratio,`${label}: aspect ratio`,.01);
    assert.ok(image.x>=viewport.x-1&&image.y>=viewport.y-1&&image.x+image.w<=viewport.x+viewport.w+1&&image.y+image.h<=viewport.y+viewport.h+1,`${label}: whole image remains in viewport`);
    near(image.x+image.w/2,viewport.x+viewport.w/2,`${label}: horizontal center`);near(image.y+image.h/2,viewport.y+viewport.h/2,`${label}: vertical center`);
  };
  for(let i=0;i<shapes.length;i++)for(const rotation of [0,90,180,270]) {
    activeImage=i;const [w,h]=shapes[i];await slot(900);
    await card.evaluate((c,{w,h,hash,rotation})=>{
      plans.hass.states[plans.camera].attributes.map_calibration={version:1,units:'m',map_id:'123',image_width:w,image_height:h,pixels_per_metre:80,padding:40,min_x:-1,max_y:2,image_sha256:hash};
      c.config.map_rotations={'123':rotation};c.zoneDraft=null;c.zoneView=true;c.schedulesView=false;c.render();
      const z=c.shadowRoot.querySelector('#planning-panel-zones');z.restoreDraft=null;z.load();
    },{w,h,hash:hashes[i],rotation});await zoneReady();await frames();
    const target=[-1+(.35*w-40)/80,2-(.75*h-40)/80,-1+(.55*w-40)/80,2-(.25*h-40)/80];
    await zone.evaluate(async(z,rectangle)=>z.loadSavedPlan({mapId:'123',rectangle,settings:z.adapter.zoneSettingsPayload('vacuum','auto','low',1)}),target);await frames();
    const before=await zoneSnapshot(),requests=zoneRequests;
    for(const assigned of [1400,620,340,120]) {
      await slot(assigned);await audit(assigned,`zone ${w}x${h}/${rotation}/${assigned}`);const z=await zoneSnapshot();
      vectorNear(z.metric,target,'slot resizing preserves real zone coordinates');assert.equal(z.url,before.url);assert.equal(z.calibration,before.calibration);
      const ratio=rotation%180?h/w:w/h;proportional(z.image,z.svg,ratio,'zone map');
      const widthBound=z.svg.w/Math.max(ratio,1);
      assert.ok(Math.min(z.image.w,z.image.h)>=Math.min(120,widthBound)-1,'zone map keeps a usable shorter side, bounded by width');
      if(assigned===120){
        assert.ok((await geometry()).fallback);
        if(i===0&&rotation===0)await card.screenshot({path:'artifacts/manual-height/zone-tiny-top.png'});
        await reachable(zone.locator('.actions'),'zone actions');
        if(i===0&&rotation===0)await card.screenshot({path:'artifacts/manual-height/zone-tiny-actions.png'});
      }
    }
    if(i===0&&rotation===0)for(const width of [482,760,510]) {
      await slot(620,width);await audit(620,`zone active width ${width}`);const z=await zoneSnapshot();
      vectorNear(z.metric,target,'changing width preserves real zone coordinates');proportional(z.image,z.svg,1,'resized zone map');
    }
    if(w===1600&&h===400&&rotation===0)await stableMapThreshold('4:1 zone map',async()=>{
      const z=await zoneSnapshot();vectorNear(z.metric,target,'threshold resizing preserves real zone coordinates');proportional(z.image,z.svg,4,'threshold zone image');
    });
    assert.equal(zoneRequests,requests,'slot resizes never reload the verified floor plan');
  }

  // The demo supplies the real live-state transitions, map chips, two map
  // catalogues, and a live image component with its normal polling lifecycle.
  await page.selectOption('#adapter','hass_dyson');await page.waitForFunction(()=>demo.adapter==='hass_dyson'&&demo.card.model?.rooms.length>0);
  await page.selectOption('#adapter','dyson_spot_scrub');await page.waitForFunction(()=>demo.adapter==='dyson_spot_scrub'&&demo.card.model?.rooms.length>0);
  await page.evaluate(()=>{demo.hass.hassUrl=path=>path.startsWith('/api/')?`${location.origin}/test/manual-live-map.png`:path;demo.card.setConfig({...demo.card.config,theme:'modern',language:'en',map_selector_style:'chips',grid_options:{columns:12,rows:11}});});
  const live=card.locator('dyson-planner-map');
  const liveReady=()=>page.waitForFunction(()=>{const m=demo.card.shadowRoot.querySelector('dyson-planner-map');return m?.objectUrl&&!m.abortController;});
  const liveSnapshot=()=>live.evaluate(m=>{const box=n=>{const r=n.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height};};return {viewport:box(m.viewport),image:box(m.img),url:m.objectUrl};});
  await slot(900);await page.evaluate(()=>demo.setScenario('vacuuming'));await liveReady();
  for(let i=0;i<shapes.length;i++)for(const rotation of [0,90,180,270]) {
    activeImage=i;await card.evaluate((c,rotation)=>{c.config.map_rotations={[demo.currentMap]:rotation};c.render();},rotation);
    await live.evaluate(async m=>{clearTimeout(m.timer);await m.refresh();});await liveReady();
    await live.evaluate(m=>{clearTimeout(m.timer);window.savedManualMap=m;window.savedManualImage=m.img;});
    const requests=liveRequests;
    for(const assigned of [1400,620,340,120]) {
      await slot(assigned);await audit(assigned,`live ${shapes[i]}/${rotation}/${assigned}`);const m=await liveSnapshot();
      proportional(m.image,m.viewport,rotation%180?shapes[i][1]/shapes[i][0]:shapes[i][0]/shapes[i][1],'live map');
      const ratio=m.image.w/m.image.h,widthBound=m.viewport.w/Math.max(ratio,1);
      assert.ok(Math.min(m.image.w,m.image.h)>=Math.min(120,widthBound)-1,'live map preserves its usable minimum');
      assert.ok(await live.evaluate(m=>m===savedManualMap&&m.img===savedManualImage),'slot changes retain the image and polling owner');
      if(assigned===120){assert.ok((await geometry()).fallback);await reachable(card.locator('.session-footer .session-actions'),'live actions');}
    }
    if(i===0&&rotation===0)for(const width of [482,760,510]) {
      await slot(620,width);await audit(620,`live active width ${width}`);const m=await liveSnapshot();
      proportional(m.image,m.viewport,1,'resized live map');
    }
    assert.equal(liveRequests,requests,'slot changes do not fetch additional live images');
    if(shapes[i][0]===1600&&shapes[i][1]===400&&rotation===0)await stableMapThreshold('4:1 live map',async()=>{
      const m=await liveSnapshot();proportional(m.image,m.viewport,4,'threshold live image');
    });
  }
  await slot(900);await live.evaluate(async m=>{await m.refresh();window.manualPollOwner=m;window.manualPollImage=m.img;window.manualPollTimer=m.timer;});await liveReady();
  const beforePoll=liveRequests;await slot(650);await slot(910);
  assert.ok(await live.evaluate(m=>m===manualPollOwner&&m.img===manualPollImage&&m.timer===manualPollTimer),'resizing retains the scheduled poll');
  await page.waitForTimeout(5150);assert.equal(liveRequests,beforePoll+1,'normal five-second refresh survives slot resizing');
  await slot(777);
  for(const phase of ['paused','mopping','returning','fault','vacuuming','ready']) {
    await page.evaluate(phase=>demo.setScenario(phase),phase);await frames();await audit(777,`live state ${phase}`);
  }
  for(const style of ['chips','menu']){await card.evaluate((c,style)=>c.setConfig({...c.config,map_selector_style:style}),style);await frames();await audit(777,`map selector ${style}`);}
  await page.evaluate(()=>demo.setMap(demo.maps[1].map_id));await frames();await audit(777,'changed saved map');

  // Scope boundaries preserve their legacy behavior even with explicit HA rows.
  await slot(500,355);assert.equal((await geometry()).manual,false,'narrow Modern stays on its existing layout');
  await slot(500,510);await audit(500,'return from narrow');
  await card.evaluate(c=>c.setConfig({...c.config,theme:'classic'}));await frames();assert.equal((await geometry()).manual,false,'Classic does not opt into manual workspace layout');
  await card.evaluate(c=>{const config={...c.config,theme:'modern'};delete config.grid_options;c.setConfig(config);});await slot(null);
  const auto=(await geometry()).frame.h;await tab('schedules');near((await geometry()).frame.h,auto,'return to auto restores the shared reference');
  await tab('rooms');near((await geometry()).frame.h,auto,'automatic tab round trip stays stable');
  // The room-only adapter has no settings reference. Its existing natural
  // plain tiles still need the same sizes and complete manual-to-auto teardown.
  await page.selectOption('#adapter','ha_rooms');await page.waitForFunction(()=>demo.adapter==='ha_rooms'&&demo.card.model?.rooms.length>0);
  await slot(null);await card.evaluate(c=>c.setConfig({...c.config,theme:'modern',language:'en'}));await frames();
  const plainAuto=await geometry();assert.ok(plainAuto.rows.length>0);assert.equal(plainAuto.manual,false);
  await card.evaluate(c=>c.setConfig({...c.config,grid_options:{columns:12,rows:11}}));
  for(const assigned of [1400,620,340,120]) {
    await slot(assigned);const plain=await audit(assigned,`plain HA room tiles ${assigned}`);
    assert.equal(plain.rows.length,plainAuto.rows.length);plain.rows.forEach((row,i)=>near(row.h,plainAuto.rows[i].h,'plain room tiles retain their natural height'));
    await reachable(card.locator('.planner-rooms .room-head').last(),'last plain room');await reachable(card.locator('footer .actions'),'plain room actions');
  }
  await card.evaluate(c=>{const config={...c.config};delete config.grid_options;c.setConfig(config);});await slot(null);
  const plainRestored=await geometry();assert.equal(plainRestored.manual,false);near(plainRestored.frame.h,plainAuto.frame.h,'plain adapter restores its original automatic card height');
  plainRestored.rows.forEach((row,i)=>near(row.h,plainAuto.rows[i].h,'plain adapter removes manual tile constraints on return to auto'));
  assert.deepEqual(errors,[]);
  assert.equal(await page.evaluate(()=>rooms.calls.length+plans.calls.length+demo.calls.length),0,'layout checks dispatch no integration actions');
  console.log('Manual HA heights passed: room/settings and schedules count matrices, long names and repaint scroll retention, real slot resize, one physical scroller, tiny-height reachability, all map rotations/proportions/minima, metric preservation, retained live polling owner, state/map changes, auto restoration, narrow and Classic.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
