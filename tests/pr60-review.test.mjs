import test from 'node:test';
import assert from 'node:assert/strict';
import {hassDysonAdapter as adapter} from '../src/adapters/hass-dyson.js';
import {scheduleCardMethods} from '../src/schedules.js';
import {haScheduleCardMethods} from '../src/ha-schedules-ui.js';
import {savedZoneCardMethods} from '../src/saved-zones-ui.js';
import {writeHaZoneAutomation} from '../src/ha-zone-schedules.js';
import {writeHaZoneScript} from '../src/ha-zone-scripts.js';
import {hassZonesFixture} from './hass-zones-fixture.mjs';
import {addHaZoneSchedules} from './ha-zone-schedules-fixture.mjs';

const id='dyson_planner_zone_'+'6'.repeat(32);
function fixture() {
  const f=addHaZoneSchedules(hassZonesFixture());
  f.plan={vacuum:f.entity,mapId:'123',name:'Review target',rectangle:[0,0,1,1],days:['mon'],time:'10:15',
    backend:adapter.zonePlanContext(f.hass,f.registry,f.entity),
    settings:{clean_type:'vacuum',cleaning_strategy:'auto',water_level:'low',mop_passes:1,dry_passes:1}};
  f.card={...scheduleCardMethods,...haScheduleCardMethods,...savedZoneCardMethods,
    _hass:f.hass,config:f.config,adapter,registry:f.registry,devices:f.devices,supportsZone:true,
    isConnected:true,view:{active:false},_detachRevision:0,shadowRoot:{querySelector:()=>null},
    render(){},update(){},updateHeaderNotice(){},updateScheduleZoneEditor(){this.scheduleDialog.zoneReady=true;},
    waitForScheduleConfirmation:async()=> 'confirmed',showScheduleSuccess(){},showSavedZoneSuccess(){}};
  return f;
}
function renameDock(f) {
  const entry=f.registry.find(row=>row.entity_id===f.dock),renamed='sensor.renamed_during_save';
  f.hass.states[renamed]=f.hass.states[f.dock];delete f.hass.states[f.dock];entry.entity_id=renamed;
}
async function seed(f,saved) {
  await (saved?writeHaZoneScript:writeHaZoneAutomation)(f.hass,{kind:'create',id,plan:f.plan});
  await f.card.refreshHaZoneSchedules();await f.card.refreshSavedZones();
}
const storage=(f,saved)=>saved?f.scripts:f.automations;

for(const saved of [false,true])for(const kind of ['create','edit']) {
  test(`hass-dyson ${saved?'saved zone':'zone automation'} ${kind} rejects a dock identity change during its GET`,async()=>{
    const f=fixture(),{card}=f;
    if(kind==='edit')await seed(f,saved);
    else {await card.refreshHaZoneSchedules();await card.refreshSavedZones();}
    card.openHaZoneSchedule(kind==='edit'?id:undefined,f.plan,'edit',saved?'saved':'schedule');
    Object.assign(card.scheduleDialog,{name:'Updated target',nameMode:'manual',days:['mon'],time:'10:15'});
    const dialog=card.scheduleDialog,baseline=structuredClone([...storage(f,saved)]),context=adapter.roomContext(f.hass,f.entity,f.registry);
    const call=f.hass.callApi,posts=f.apiCalls.filter(row=>row.method==='POST').length;
    let renamed=false;
    f.hass.callApi=async(method,...args)=>{
      if(method==='GET'&&!renamed){renamed=true;renameDock(f);}
      return call(method,...args);
    };
    await (saved?card.submitSavedZone():card.submitHaZoneSchedule());
    assert.equal(renamed,true,'the asynchronous existence/baseline read was reached');
    assert.equal(adapter.roomContext(f.hass,f.entity,f.registry),context,'roomContext alone cannot detect this rename');
    assert.equal(f.apiCalls.filter(row=>row.method==='POST').length,posts,'no stale backend is stored');
    assert.deepEqual([...storage(f,saved)],baseline);
    assert.equal(card.scheduleDialog,dialog);assert.equal(card.scheduleSending,null);assert.deepEqual(f.calls,[]);
    assert.match(dialog.error?.params?.error?.message ?? '',/context changed/i);
    assert.equal(card.message,dialog.error,'the error replaces the progress message');
    assert.equal(card.error,true);
  });
}

test('zone toggle and both deletion paths retain their plan-free guards during a sensor rename',async()=>{
  for(const kind of ['toggle','delete','saved-delete']) {
    const f=fixture(),{card}=f,saved=kind==='saved-delete';await seed(f,saved);
    if(kind!=='toggle')card.openHaZoneSchedule(id,undefined,'delete',saved?'saved':'schedule');
    const call=f.hass.callApi;let renamed=false;
    f.hass.callApi=async(method,...args)=>{
      if(method==='GET'&&!renamed){renamed=true;renameDock(f);}
      return call(method,...args);
    };
    if(kind==='toggle')await card.submitHaZoneSchedule(id,false);
    else await (saved?card.submitSavedZone():card.submitHaZoneSchedule());
    assert.equal(renamed,true);
    if(kind==='toggle')assert.deepEqual(f.calls.map(row=>[row.domain,row.service]),[['automation','turn_off']]);
    else assert.equal(storage(f,saved).has(id),false);
    assert.equal(card.scheduleSending,null);
  }
});

test('the saved-script simulator dispatches hass-dyson targets only for a ready matching device/map',async()=>{
  for(const mutate of [f=>{f.hass.states[f.dock].state='WASHING_MOP';},
    f=>{f.hass.states[f.mapSensor].attributes.map_id='456';},
    f=>{f.hass.states[f.entity].attributes.ready_to_start=false;},
    f=>{f.registry.find(row=>row.entity_id===f.entity).device_id='other';}]) {
    const f=fixture();await writeHaZoneScript(f.hass,{kind:'create',id,plan:f.plan});mutate(f);
    await f.hass.callService('script','turn_on',{entity_id:`script.${id}`});
    assert.deepEqual(f.calls.map(row=>row.domain),['script']);
    assert.equal(f.hass.states[`script.${id}`].state,'off');
  }
});
