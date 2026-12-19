import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeConfig} from '../src/shared.js';
import {haScheduleDisplayFixture} from './ha-schedule-display-fixture.mjs';

globalThis.HTMLElement=class {};
globalThis.window={};
const elements=new Map();
globalThis.customElements={get:name=>elements.get(name),define:(name,value)=>elements.set(name,value)};
await import('../src/card.js');
const Card=elements.get('dyson-cleaning-planner-card');
const mapNotice='The active map changed. The schedule editor was closed without saving.';

function fixture() {
  const f=haScheduleDisplayFixture(),card=Object.create(Card.prototype);
  Object.assign(card,{_hass:f.admin.hass,config:normalizeConfig(f.base.config),registry:f.base.registry,
    devices:[{id:'demo-device',model:'804'}],isConnected:true,_registryLoaded:true,
    _haZoneConfigs:new Map([['stored-plan',{raw:{description:'Privileged configuration'}}]]),
    _haZoneLoaded:true,message:'',error:true,
    loadRegistry(){},
    update(){
      this.cacheSizeDuringUpdate=this._haZoneConfigs.size;
      this.reconcileScheduleConfirmation();
    }});
  card._haZoneAccess=card.haScheduleAccessKey();card._haZoneConnection=f.admin.hass.connection;
  card.scheduleDialog={source:'ha',targetKind:'rooms',config:card.config,
    context:card.adapter.roomContext(card.hass,card.config.entity,card.registry)};
  return {...f,card};
}

test('a same-account active-map change clears raw data immediately and explains the closed HA editor',()=>{
  const f=fixture(),{card}=f;
  // HA state updates can mutate an object the card already holds. The cached
  // access signature, rather than a second read of that old object, owns identity.
  f.admin.hass.states[f.base.entity].attributes.map_id='456';
  card.hass=f.admin.hass;
  assert.equal(card.scheduleDialog,null);assert.equal(card._haZoneConfigs.size,0);
  assert.equal(card.cacheSizeDuringUpdate,0,'privileged data is retired before reconciliation');
  assert.equal(card.message.key,mapNotice);assert.equal(card.error,false);
});

for(const change of ['account','rights','connection','disconnect','preview','robot','adapter']) {
  test(`${['account','adapter'].includes(change)?'an':'a'} ${change} change retires the HA editor without claiming that the active map changed`,()=>{
    const f=fixture(),{card}=f;
    f.admin.hass.states[f.base.entity].attributes.map_id='456';
    if(change==='account')f.admin.hass.user={...f.admin.hass.user,id:'different-admin'};
    if(change==='rights')f.admin.hass.user={...f.admin.hass.user,is_admin:false};
    if(change==='connection')f.admin.hass.connection={};
    if(change==='disconnect')f.admin.hass.connected=false;
    if(change==='preview')card._previewDialog={};
    if(change==='robot')card.config={...card.config,entity:'vacuum.other'};
    if(change==='adapter')card.config={...card.config,integration:'hass_dyson'};
    card.hass=f.admin.hass;
    assert.equal(card.scheduleDialog,null);assert.equal(card._haZoneConfigs.size,0);
    assert.equal(card.cacheSizeDuringUpdate,0);
    assert.notEqual(card.message?.key,mapNotice);
  });
}

test('temporary unknown map reports do not claim a confirmed switch to another floor',()=>{
  for(const [before,after] of [['123','0'],['0','456'],['123',undefined]]) {
    const f=fixture(),{card}=f;
    f.admin.hass.states[f.base.entity].attributes.map_id=before;
    card._haZoneAccess=card.haScheduleAccessKey();
    card.scheduleDialog.context=card.adapter.roomContext(card.hass,card.config.entity,card.registry);
    f.admin.hass.states[f.base.entity].attributes.map_id=after;
    card.hass=f.admin.hass;
    assert.equal(card.scheduleDialog,null);assert.equal(card._haZoneConfigs.size,0);
    assert.notEqual(card.message?.key,mapNotice);
  }
});

test('saved-zone and unchanged schedule editors do not receive a schedule map-switch notice',()=>{
  const saved=fixture();saved.card.scheduleDialog.zoneKind='saved';
  saved.admin.hass.states[saved.base.entity].attributes.map_id='456';
  saved.card.hass=saved.admin.hass;
  assert.equal(saved.card.scheduleDialog,null);assert.notEqual(saved.card.message?.key,mapNotice);
  const unchanged=fixture(),dialog=unchanged.card.scheduleDialog;
  unchanged.card.hass={...unchanged.admin.hass};
  assert.equal(unchanged.card.scheduleDialog,dialog);assert.notEqual(unchanged.card.message?.key,mapNotice);
});
