import test from 'node:test';
import assert from 'node:assert/strict';
import {MAX_ZONE_COUNT,zoneSha256} from '../src/zone-geometry.js';
import {spotScrubAdapter} from '../src/adapters/spot-scrub.js';

let Zone;
globalThis.HTMLElement=class {};
globalThis.customElements={get(){},define(name,element){if(name==='dyson-planner-zone') Zone=element;}};
await import('../src/zone.js');
delete globalThis.HTMLElement;
delete globalThis.customElements;

const bytes=Uint8Array.of(137,80,78,71,13,10,26,10);
function planner() {
  const c={version:1,units:'m',map_id:'123',image_width:800,image_height:400,
    pixels_per_metre:80,padding:40,min_x:-1,max_y:2,image_sha256:zoneSha256(bytes)};
  return Object.assign(Object.create(Zone.prototype),{
    integrationAdapter:spotScrubAdapter,hass:{services:{dyson_spot_scrub:{clean_zone:{},clean_zones:{}}}},
    calibration:c,rotation:0,rects:[[.3,.3,.7,.7]],activeIndex:0,viewport:[0,0,1,1],
    draw(){},image:{removeAttribute(){},setAttribute(){}},isConnected:true,trusted:true,
    vacuum:'vacuum.demo',camera:'camera.demo',mode:'vacuum',strategy:'auto',passes:1,water:'low',
  });
}

test('adding and selecting zones keeps insertion order and never removes the last rectangle',()=>{
  const z=planner(), first=z.rect;
  z.deleteZone();
  assert.equal(z.rect,first);
  z.addZone();
  assert.equal(z.activeIndex,1);
  assert.notDeepEqual(first,z.rect);
  const second=z.rect;
  z.addZone();
  const third=z.rect;
  z.pointerDown({target:{closest:()=>({dataset:{index:'0'}})},preventDefault(){},stopPropagation(){}});
  assert.equal(z.activeIndex,0);
  assert.deepEqual(z.zoneRequest().rects,[first,second,third]);
  z.selectZone(1);
  z.deleteZone();
  assert.equal(z.rect,third);
  assert.deepEqual(z.zoneRequest().rects,[first,third]);
  z.deleteZone();
  assert.equal(z.rect,first);
  assert.equal(z.activeIndex,0);
  assert.equal('rects' in z.zoneRequest(),false);
});

test('overlapping zones can be selected and resized separately without mutating the snapshot',()=>{
  const z=planner();
  z.addZone();
  z.rect=[...z.rects[0]];
  const saved=z.snapshot();
  assert.deepEqual(saved.rects[0],saved.rects[1]);
  z.selectZone(0);
  z.adjust(z.rect,-.1,-.1,true);
  assert.notDeepEqual(z.rect,saved.rects[0]);
  assert.deepEqual(z.rects[1],saved.rects[1]);
  assert.equal(saved.activeIndex,1);
  z.clear();
  assert.equal(z.rect,null);
  assert.deepEqual(z.rects,[]);
});

test('service loss blocks multi-zone start and keeps deletion available', async()=>{
  const z=planner();
  z.addZone();
  z.settingsReady=()=>true;
  delete z.hass.services.dyson_spot_scrub.clean_zones;
  z.addZone();
  assert.equal(z.zonesValid,false);
  await z.start();
  assert.equal(z.rects.length,2);
  z.deleteZone();
  assert.equal(z.zonesValid,true);
  z.editorOnly=true;
  z.hass.services.dyson_spot_scrub.clean_zones={};
  z.addZone();
  assert.equal(z.rects.length,1);
});

test('planner limits the count and fits new targets into a rotated crop',()=>{
  const z=planner();
  z.rotation=90;
  z.viewport=[.1,.2,.9,.8];
  for(let i=0;i<MAX_ZONE_COUNT+2;i++) z.addZone();
  assert.equal(z.rects.length,MAX_ZONE_COUNT);
  assert.equal(z.activeIndex,MAX_ZONE_COUNT-1);
  assert.ok(z.zonesValid);
  for(const [x,y,x2,y2] of z.rects) assert.ok(x>=.1 && y>=.2 && x2<=.9+1e-10 && y2<=.8+1e-10);
  z.sending=true;
  z.deleteZone();
  z.selectZone(0);
  assert.equal(z.activeIndex,MAX_ZONE_COUNT-1);
});

test('loading a fresh image restores the whole multi-zone draft only for the same transform',async t=>{
  const z=planner(), c={...z.calibration};
  z.integrationAdapter={...spotScrubAdapter,mapPicture:()=>'/demo.png',mapPictureAllowed:()=>true,
    mapCalibration:()=>c,mapId:()=>c.map_id};
  const restore={fetch:globalThis.fetch,Image:globalThis.Image,location:globalThis.location};
  t.after(()=>{z.clear();Object.assign(globalThis,restore);});
  globalThis.fetch=async()=>new Response(bytes);
  globalThis.location={href:'http://localhost/'};
  globalThis.Image=class {naturalWidth=800;naturalHeight=400;async decode(){}};
  z.addZone();
  z.addZone();
  z.selectZone(1);
  const draft=z.snapshot();
  z.clear();
  z.restoreDraft=draft;
  await z.load();
  assert.equal(z.note,'');
  assert.equal(z.activeIndex,1);
  assert.deepEqual(z.rects,draft.rects);
  c.padding++;
  await z.load();
  assert.equal(z.rects.length,1);
  assert.equal(z.activeIndex,0);
});
