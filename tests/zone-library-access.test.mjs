import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.HTMLElement=class {};
const elements=new Map();
globalThis.customElements={get:name=>elements.get(name),define:(name,value)=>elements.set(name,value)};
await import('../src/zone.js');
const Zone=elements.get('dyson-planner-zone');

function fixture(patch={}) {
  return Object.assign(Object.create(Zone.prototype),{
    haSchedules:true,haScheduleWritable:false,savedZonesReadable:true,
    rects:[[.2,.2,.6,.6]],activeIndex:0,draw(){},
    hass:{connected:true,connection:{}},editorOnly:false,preview:false,sending:false,fullscreenPending:false,
  },patch);
}

test('a non-admin can open the saved-zone library independently of admin editing permission',()=>{
  const zone=fixture();
  assert.equal(zone.canOpenSavedZones,true);
  assert.equal(zone.haScheduleWritable,false,'library access does not grant saved-zone creation or editing');
});

for(const admin of [false,true]) test(`${admin?'admin':'non-admin'} library access returns after removing an extra rectangle`,()=>{
  const zone=fixture({haScheduleWritable:admin});
  const first=zone.rects[0],second=[.5,.5,.9,.9];
  assert.equal(zone.canOpenSavedZones,true);
  zone.rects.push(second);zone.activeIndex=1;
  assert.equal(zone.canOpenSavedZones,false,'single-zone templates cannot replace a multi-zone draft');
  zone.deleteZone();
  assert.deepEqual(zone.rects,[first]);assert.equal(zone.activeIndex,0);
  assert.equal(zone.canOpenSavedZones,true);
  assert.equal(zone.haScheduleWritable,admin,'changing selection count never grants admin editing permission');
});

for(const [reason,patch] of [
  ['explicit read denial',{savedZonesReadable:false}],['missing read permission',{savedZonesReadable:undefined}],
  ['a non-boolean read flag',{savedZonesReadable:'true'}],['unsupported HA zones',{haSchedules:false}],
  ['an embedded editor',{editorOnly:true}],['a preview',{preview:true}],['missing HA state',{hass:undefined}],
  ['a disconnected session',{hass:{connected:false}}],['a sending zone request',{sending:true}],
  ['a pending fullscreen start',{fullscreenPending:true}],
]) test(`saved-zone launcher rejects ${reason}`,()=>{
  assert.equal(fixture(patch).canOpenSavedZones,false);
});

test('legacy admin options keep library access while an explicit read revocation remains authoritative',()=>{
  const zone=fixture({savedZonesReadable:undefined,haScheduleWritable:true});
  assert.equal(zone.canOpenSavedZones,true);
  zone.savedZonesReadable=false;
  assert.equal(zone.canOpenSavedZones,false);
});

test('setOptions applies and revokes library access without enabling the admin write path',()=>{
  const zone=fixture(),hass=zone.hass;
  Object.assign(zone,{
    vacuum:'vacuum.robot',camera:'camera.map',rotation:0,_activeMapId:'123',attempted:true,
    dialog:{hidden:true},toggleAttribute(){},labels(){},draw(){this.libraryAvailableDuringDraw=this.canOpenSavedZones;},
  });
  const options={hass,vacuum:zone.vacuum,camera:zone.camera,rotation:0,
    adapter:{mapId:()=> '123',mapCalibration:()=>null},haSchedules:true,haScheduleWritable:false,
    savedZonesReadable:true,editorOnly:false,preview:false};
  zone.setOptions(options);
  assert.equal(zone.savedZonesReadable,true);assert.equal(zone.libraryAvailableDuringDraw,true);
  assert.equal(zone.haScheduleWritable,false);
  zone.setOptions({...options,savedZonesReadable:false});
  assert.equal(zone.savedZonesReadable,false);assert.equal(zone.libraryAvailableDuringDraw,false);
  assert.equal(zone.haScheduleWritable,false);
});
