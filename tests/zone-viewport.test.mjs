import test from 'node:test';
import assert from 'node:assert/strict';
import {zoneContentBounds, zoneViewport, adjustZone, zoneImageRectangle, zoneRobotRectangle, zoneMinimumSize, fitZoneMinimum} from '../src/zone-geometry.js';
import {hassDysonAdapter} from '../src/adapters/hass-dyson.js';
import {spotScrubAdapter} from '../src/adapters/spot-scrub.js';
import {hassZonesFixture, hassFloorCalibration} from './hass-zones-fixture.mjs';

const image=(width=200,height=300)=>({width,height,data:new Uint8ClampedArray(width*height*4).fill(255)});
function paint(img,x,y,w,h,rgba) {
  for(let py=y;py<y+h;py++)for(let px=x;px<x+w;px++)img.data.set(rgba,(py*img.width+px)*4);
}
const near=(a,b)=>a.forEach((v,i)=>assert.ok(Math.abs(v-b[i])<1e-10,`${a} != ${b}`));

test('floor-plan content bounds ignore near-white/transparent margins and retain disconnected content',()=>{
  const img=image();img.data.fill(250);
  paint(img,0,0,25,25,[0,0,0,0]); // Hidden RGB must not enlarge the view.
  paint(img,90,40,40,80,[50,50,50,255]);
  paint(img,140,200,5,5,[0,200,0,255]); // Isolated dock/room must remain visible.
  paint(img,60,25,4,4,[0,0,0,20]); // Visible antialiasing on transparency counts.
  near(zoneContentBounds(img),[44/200,9/300,161/200,221/300]);
});

test('blank, tiny, unreadable and excessive images fall back; edge content stays within the PNG',()=>{
  assert.equal(zoneContentBounds(image()),null);
  const img=image();paint(img,90,120,2,2,[0,0,0,255]);assert.equal(zoneContentBounds(img),null);
  assert.equal(zoneContentBounds({width:200,height:300,data:[]}),null);
  assert.equal(zoneContentBounds({width:5000,height:5000,data:[]}),null);
  paint(img,0,0,200,300,[0,0,0,255]);assert.deepEqual(zoneContentBounds(img),[0,0,1,1]);
  assert.deepEqual(zoneViewport(null,270),[0,0,1,1]);
});

test('crop rotation and saved outlying targets keep their full-image coordinates',()=>{
  const bounds=[.4,.1,.8,.7];
  for(const [rotation,expected] of [[0,bounds],[90,[.3,.4,.9,.8]],[180,[.2,.3,.6,.9]],[270,[.1,.2,.7,.6]]])near(zoneViewport(bounds,rotation),expected);
  const saved=[.05,.05,.95,.95];assert.deepEqual(zoneViewport(bounds,90,saved),saved);
});

test('drag and resize stay in a stable cropped viewport while preserving metric minimums',()=>{
  const view=[.3,.2,.8,.9],rect=[.4,.3,.6,.5],minimum=[.055,.11];
  near(adjustZone(rect,-5,5,false,minimum,view),[.3,.7,.5,.9]);
  near(adjustZone(rect,5,5,true,minimum,view),[.4,.3,.8,.9]);
  near(adjustZone(rect,-5,-5,true,minimum,view),[.4,.3,.455,.41]);
});

test('viewports never change calibration or saved metric targets across upstream/card quarter turns',()=>{
  const f=hassZonesFixture(), target=[-.5,-1,2.5,1.5];
  for(const orientation of [0,90,180,270]) {
    f.hass.states[f.floor].attributes={map_transform:hassFloorCalibration(orientation)};
    const c=hassDysonAdapter.mapCalibration(f.hass,f.floor),before=structuredClone(c);
    for(const rotation of [0,90,180,270]) {
      const rect=zoneImageRectangle(target,c,rotation),view=zoneViewport([.3,.3,.7,.7],rotation,rect);
      near(zoneRobotRectangle(rect,c,rotation),target);
      assert.ok(rect[0]>=view[0]&&rect[1]>=view[1]&&rect[2]<=view[2]&&rect[3]<=view[3]);
      const initial=fitZoneMinimum([.49,.49,.5,.5],c,rotation);
      const expanded=zoneViewport([.49,.49,.5,.5],rotation,initial);
      const moved=adjustZone(initial,5,5,false,zoneMinimumSize(c,rotation),expanded);
      const metric=zoneRobotRectangle(moved,c,rotation);
      near([metric[2]-metric[0],metric[3]-metric[1]],[.55,.55]);
    }
    assert.deepEqual(c,before);
  }
  assert.equal(hassDysonAdapter.zoneCropContent,true);
  assert.equal(!!spotScrubAdapter.zoneCropContent,false);
});
