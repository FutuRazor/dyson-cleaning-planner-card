// Separate authenticated HA sessions and in-memory script execution only.
// No live HA account, script or robot is accessed by these tests.
import test from 'node:test';
import assert from 'node:assert/strict';
import {setImmediate as nextTurn} from 'node:timers/promises';
import {haZoneScript,readHaZoneScript,startSharedHaZoneScript,haSavedZoneStartTarget,writeHaZoneScript} from '../src/ha-zone-scripts.js';
import {haZoneAutomation,haZoneReadinessTemplate} from '../src/ha-zone-schedules.js';
import {savedZoneCardMethods} from '../src/saved-zones-ui.js';
import {haSavedZoneDisplay,readHaSavedZoneDisplay,haSavedZoneDisplayKey,haSavedZoneDisplayCatalogKey} from '../src/saved-zone-display.js';
import {haScheduleDisplayKey,haScheduleDisplayCatalogKey} from '../src/ha-schedule-display.js';
import {escapeHtml} from '../src/shared.js';
import {haScheduleDisplayFixture,haScheduleDisplayCard} from './ha-schedule-display-fixture.mjs';

const id='dyson_planner_zone_'+'9'.repeat(32);
const path=key=>'config/script/config/'+key;
const row=(card,key=id)=>card.savedZoneState().zones.find(zone=>zone.id===key);
async function waitForStart(signal,operation){
  let deadline;
  try{
    await Promise.race([signal,operation.then(()=>assert.fail('The registry preflight never started')),
      new Promise((resolve,reject)=>{deadline=setTimeout(()=>reject(new Error('Registry preflight start timed out')),1000);})]);
  }finally{clearTimeout(deadline);}
}
async function bounded(promise,message){
  let deadline;
  try{return await Promise.race([promise,new Promise((resolve,reject)=>{
    deadline=setTimeout(()=>reject(new Error(message)),1000);
  })]);}finally{clearTimeout(deadline);}
}
async function settle(f){
  await f.flush();await nextTurn();await f.flush();
  for(const session of f.sessions)assert.deepEqual(session.errors,[]);
}

function cardFor(f,session){
  const card=haScheduleDisplayCard(f,session);
  Object.assign(card,savedZoneCardMethods,{
    zoneView:true,ht:(value)=>escapeHtml(typeof value==='string'?value:value?.key ?? ''),
    scheduleRoomChipsHtml:zone=>`<span>${escapeHtml(zone.name)}</span>`,
    armFullscreenStart(allowFullscreen,{dispatched=true}={}){
      const attempt={config:this.config,dispatched,accepted:false};this._zoneStart=attempt;return attempt;
    },
    fullscreenStartContextMatches:attempt=>!attempt.invalidated && attempt.config===card.config,
    failFullscreenStart(attempt){if(attempt){attempt.invalidated=true;if(this._zoneStart===attempt)this._zoneStart=null;}},
    zoneStarted(dimensions,attempt){
      assert.equal(attempt.dispatched,true,'a service handoff must precede local acceptance');
      attempt.accepted=true;this.acceptedStart={dimensions,attempt};return true;
    },
    zoneStartFailed(error,attempt){this.failedStart={error,attempt};this.error=true;this.failFullscreenStart(attempt);},
  });
  session.onChange=()=>{
    session.pending.push(card.refreshHaZoneSchedules().catch(error=>session.errors.push(error)),
      card.refreshSavedZones().catch(error=>session.errors.push(error)));
    card.reconcileScheduleConfirmation();
  };
  return card;
}
async function refresh(card){await card.refreshHaZoneSchedules();await card.refreshSavedZones(true);}

async function setup(adapter='dyson_spot_scrub',{publish=true}={}){
  const f=haScheduleDisplayFixture(adapter);
  f.base.hass.states[f.base.entity].attributes.ready_to_start=true;
  if(adapter==='dyson_spot_scrub')f.base.hass.services.dyson_spot_scrub.clean_zone={};
  f.sync();
  f.reader=cardFor(f,f.wall);await refresh(f.reader);
  f.savedPlan={...f.plan('zone'),name:'Under the table'};
  await f.base.hass.callApi('POST',path(id),haZoneScript(id,f.savedPlan));await settle(f);
  if(publish){f.editor=cardFor(f,f.admin);await refresh(f.editor);await settle(f);}
  return f;
}

for(const adapter of ['dyson_spot_scrub','hass_dyson']){
  test(`${adapter}: existing templates backfill to an open non-admin session and update without protected reads`,{timeout:15000},async()=>{
    const f=await setup(adapter,{publish:false});
    assert.equal(row(f.reader),undefined);assert.equal(f.wall.apiCalls.length,0);
    f.reader.openSavedZones();assert.equal(f.reader.savedZonesOpen,true,'library access itself does not require admin');
    f.editor=cardFor(f,f.admin);await refresh(f.editor);await settle(f);
    const displayed=row(f.reader);assert.ok(displayed);assert.equal(displayed.name,'Under the table');
    assert.equal(displayed.canStart,true);assert.equal(displayed.editable,false);
    assert.equal(displayed.writable,false);assert.equal(displayed.deleteSupported,false);
    assert.equal(displayed.raw,undefined);assert.equal(displayed.rectangle,undefined);
    assert.deepEqual(displayed.settings,{clean_type:'vacuumThenMop'});
    assert.equal(displayed.widthCm,180);assert.equal(displayed.heightCm,120);
    const value=f.values.get(haSavedZoneDisplayKey(id));
    for(const field of ['raw','rectangle','sequence','actions','description','water_level','mop_passes','cleaning_strategy']){
      assert.equal(JSON.stringify(value).includes('"'+field+'"'),false,field);
    }
    const before=f.admin.wsCalls.filter(call=>call.type==='frontend/set_system_data').length;
    await f.editor.refreshSavedZones(true);await settle(f);
    assert.equal(f.admin.wsCalls.filter(call=>call.type==='frontend/set_system_data').length,before,'unchanged reads do not publish again');
    await f.admin.hass.callApi('POST',path(id),haZoneScript(id,{...f.savedPlan,name:'Table <North>',settings:{...f.savedPlan.settings,clean_type:'mop'}}));
    await settle(f);
    assert.equal(row(f.reader).name,'Table <North>');assert.equal(row(f.reader).settings.clean_type,'mop');
    assert.equal(f.wall.apiCalls.length,0);
    assert.equal(f.wall.wsCalls.some(call=>call.type==='frontend/set_system_data'),false);
    assert.equal(f.wall.wsCalls.some(call=>call.key===haSavedZoneDisplayCatalogKey),false,'non-admin does not discover rows from the catalog');
  });

  test(`${adapter}: published templates remain executable after the admin card closes`,{timeout:15000},async()=>{
    const f=await setup(adapter);
    f.editor.isConnected=false;f.editor.resetSavedZones();f.admin.onChange=null;
    const session=f.session(false),card=cardFor(f,session);await refresh(card);await settle(f);
    assert.ok(row(card)?.canStart);
    await card.startSavedZone(id);await settle(f);
    assert.deepEqual(session.serviceCalls,[['script','turn_on',{entity_id:row(card).entity,
      variables:{dyson_planner_target:haSavedZoneStartTarget(id,f.savedPlan)}}]]);
    assert.ok(card.acceptedStart);assert.equal(card.acceptedStart.dimensions.widthCm,180);
    assert.equal(card.acceptedStart.dimensions.heightCm,120);
    assert.equal(session.apiCalls.length,0);assert.equal(card.savedZonesOpen,false);
    assert.ok(!card.savedZoneStarting);
    assert.equal(session.wsCalls.some(call=>call.type==='frontend/set_system_data'),false);
  });
}

test('non-admin template content stays readable and exposes no editor, loader or mutation actions',async()=>{
  const f=await setup();f.reader.openSavedZones();await settle(f);
  const html=f.reader.savedZonesOverlayHtml();
  assert.match(html,/Under the table/);assert.match(html,/data-saved-zone-start=/);
  assert.doesNotMatch(html,/data-saved-zone-(?:menu|edit|delete|load)=/);
  await f.reader.loadSavedZone(id);
  f.reader.openHaZoneSchedule(id,undefined,'edit','saved');
  assert.ok(!f.reader.scheduleDialog);
  f.reader.scheduleDialog={source:'ha',zoneKind:'saved',config:f.reader.config};
  await f.reader.submitSavedZone();
  assert.equal(f.wall.apiCalls.length,0);assert.equal(f.base.scripts.size,1);
  assert.equal(f.wall.serviceCalls.length,0);
});

test('shared template decoding rejects unknown fields, geometry, executable data and malformed identities',()=>{
  const f=haScheduleDisplayFixture(),plan=readHaZoneScript(id,haZoneScript(id,{...f.plan('zone'),name:'Template'}));
  const value=haSavedZoneDisplay(plan);
  assert.ok(readHaSavedZoneDisplay(value,id));
  for(const patch of [{version:1},{version:3},{startVersion:undefined},{startVersion:2},{id:id.replace(/9/g,'8')},{vacuum:'light.other'},{mapId:null},{mapId:0},
    {raw:{}},{rectangle:[0,0,1,1]},{sequence:[]},{actions:[]},{widthCm:0},{heightCm:Infinity},{adapter:'other'},
    {backend:{integration:'hass_dyson',deviceId:'unknown'}}]){
    assert.equal(readHaSavedZoneDisplay({...value,...patch},id),null,JSON.stringify(patch));
  }
});

test('legacy templates remain readable until an explicit admin save enables their bound non-admin starts',async()=>{
  for(const adapter of ['dyson_spot_scrub','hass_dyson']){
    const f=await setup(adapter,{publish:false}),legacy=haZoneScript(id,f.savedPlan);
    legacy.description=legacy.description.replace('saved zone v2\n','saved zone v1\n');
    legacy.sequence[0].value_template=haZoneReadinessTemplate(f.savedPlan);
    await f.base.hass.callApi('POST',path(id),legacy);await settle(f);
    const posts=f.admin.apiCalls.filter(([method])=>method==='POST').length;
    f.editor=cardFor(f,f.admin);await refresh(f.editor);await settle(f);
    assert.equal(f.admin.apiCalls.filter(([method])=>method==='POST').length,posts,'admin reconciliation never silently rewrites legacy scripts');
    const value=f.values.get(haSavedZoneDisplayKey(id));
    assert.equal(value.version,2);assert.equal(value.startVersion,0);
    assert.equal(row(f.reader).name,'Under the table');assert.equal(row(f.reader).canStart,false);
    f.reader.openSavedZones();await settle(f);
    assert.match(f.reader.savedZonesOverlayHtml(),/An administrator must save older templates once in this card to enable their play buttons for non-admin accounts\./);
    await f.reader.startSavedZone(id);assert.equal(f.wall.serviceCalls.length,0);
    await writeHaZoneScript(f.admin.hass,{kind:'edit',id,plan:f.savedPlan,baseline:legacy});
    await refresh(f.editor);await settle(f);
    assert.equal(readHaZoneScript(id,f.base.scripts.get(id)).startVersion,1);
    assert.equal(f.values.get(haSavedZoneDisplayKey(id)).startVersion,1);assert.equal(row(f.reader).canStart,true);
    await f.reader.startSavedZone(id);await settle(f);
    assert.deepEqual(f.wall.serviceCalls,[['script','turn_on',{entity_id:row(f.reader).entity,
      variables:{dyson_planner_target:haSavedZoneStartTarget(id,f.savedPlan)}}]]);
  }
});

test('corrupt or wrong-scope shared data never creates a runnable template or falls back to names',async()=>{
  const f=await setup(),key=haSavedZoneDisplayKey(id),value=structuredClone(f.values.get(key));
  for(const patch of [{vacuum:'vacuum.other'},{mapId:'456'},{version:9},{rectangle:[0,0,1,1]}]){
    for(const callback of f.listeners.get(key) ?? [])callback({value:{...value,...patch}});
    assert.equal(row(f.reader),undefined);await f.reader.startSavedZone(id);
  }
  for(const callback of f.listeners.get(key) ?? [])callback({value:null});
  assert.equal(row(f.reader),undefined);assert.equal(f.wall.serviceCalls.length,0);
  assert.equal(f.wall.apiCalls.length,0);
});

test('live entity renaming is followed while duplicate registry identities block execution',async()=>{
  const f=await setup(),original=row(f.reader).entity,renamed='script.renamed_template';
  f.base.hass.states[renamed]=f.base.hass.states[original];delete f.base.hass.states[original];
  f.base.hass.states[renamed].attributes.friendly_name='Template <Renamed>';
  const entry=f.base.registry.find(item=>item.platform==='script' && item.unique_id===id);entry.entity_id=renamed;
  f.sync();await settle(f);
  assert.equal(row(f.reader).entity,renamed);assert.equal(row(f.reader).name,'Template <Renamed>');
  await f.reader.startSavedZone(id);await settle(f);
  assert.deepEqual(f.wall.serviceCalls.at(-1),['script','turn_on',{entity_id:renamed,
    variables:{dyson_planner_target:haSavedZoneStartTarget(id,f.savedPlan)}}]);
  f.base.registry.push({...entry,entity_id:'script.duplicate_template'});
  f.base.hass.states['script.duplicate_template']=structuredClone(f.base.hass.states[renamed]);f.sync();await settle(f);
  assert.ok(!row(f.reader)?.canStart);const calls=f.wall.serviceCalls.length;
  await f.reader.startSavedZone(id);assert.equal(f.wall.serviceCalls.length,calls);
});

test('read-only accounts can read templates, and a rejected run is sent once without false acceptance',async()=>{
  const f=await setup();f.wall.hass.user={...f.wall.hass.user,is_read_only:true};await refresh(f.reader);await settle(f);
  assert.ok(row(f.reader));assert.equal(row(f.reader).canStart,false);
  await f.reader.startSavedZone(id);assert.equal(f.wall.serviceCalls.length,0);
  f.wall.hass.user={...f.wall.hass.user,is_read_only:false};await refresh(f.reader);await settle(f);
  f.wall.flags.denyControl=true;await f.reader.startSavedZone(id);await settle(f);
  assert.equal(f.wall.serviceCalls.length,1);assert.equal(f.reader.acceptedStart,undefined);
  assert.equal(f.reader.error,true);assert.ok(f.reader.failedStart);
  assert.equal(f.wall.apiCalls.length,0);
});

test('the non-admin dispatch callback runs before synchronous script activity, with the live entity and expected target identity only',async()=>{
  const f=await setup(),plan=row(f.reader),events=[];let dispatched=false;
  const service=f.wall.hass.callService;
  f.wall.hass.callService=(...args)=>{events.push('service');assert.equal(dispatched,true);return service(...args);};
  await startSharedHaZoneScript(f.wall.hass,{id,plan},()=>true,()=>f.wall.hass,()=>row(f.reader),()=>{events.push('dispatch');dispatched=true;});
  assert.deepEqual(events,['dispatch','service']);
  assert.deepEqual(f.wall.serviceCalls,[['script','turn_on',{entity_id:plan.entity,
    variables:{dyson_planner_target:{version:1,id,adapter:'dyson_spot_scrub',vacuum:f.base.entity,mapId:plan.mapId}}}]]);
  assert.equal(f.wall.apiCalls.length,0);
});

for(const change of ['map','registry','account','rights','preview']){
  test(`${change==='account'?'an':'a'} ${change} change during non-admin registry preflight prevents a script start`,{timeout:15000},async()=>{
    const f=await setup(),entered=Promise.withResolvers(),gate=Promise.withResolvers(),call=f.wall.hass.callWS;
    f.wall.hass.callWS=async message=>{
      if(message.type==='config/entity_registry/list'){entered.resolve();await gate.promise;}
      return call(message);
    };
    const running=f.reader.startSavedZone(id);
    try{
      await waitForStart(entered.promise,running);
      if(change==='map'){f.base.hass.states[f.base.entity].attributes.map_id='456';f.sync();}
      if(change==='registry'){f.base.registry.find(entry=>entry.platform==='script' && entry.unique_id===id).disabled_by='user';f.sync();}
      if(change==='account'){f.wall.hass.user={id:'different',is_admin:false};await refresh(f.reader);}
      if(change==='rights'){f.wall.hass.user={...f.wall.hass.user,is_read_only:true};await refresh(f.reader);}
      if(change==='preview'){f.reader._previewDialog={};await refresh(f.reader);}
    }finally{gate.resolve();await running;await settle(f);}
    assert.equal(f.wall.serviceCalls.length,0);assert.equal(f.reader.acceptedStart,undefined);
  });
}

test('automation and saved-template metadata with the same managed ID remain isolated',async()=>{
  const f=await setup(),savedKey=haSavedZoneDisplayKey(id),scheduleKey=haScheduleDisplayKey(id);
  assert.notEqual(savedKey,scheduleKey);assert.notEqual(haSavedZoneDisplayCatalogKey,haScheduleDisplayCatalogKey);
  await f.admin.hass.callApi('POST','config/automation/config/'+id,haZoneAutomation(id,{...f.savedPlan,days:['mon'],time:'13:45'}));
  await settle(f);
  assert.ok(f.values.get(savedKey));assert.ok(f.values.get(scheduleKey));
  assert.equal(f.reader.savedZoneState().zones.length,1);
  assert.equal(f.reader.haZoneScheduleState().schedules.filter(plan=>plan.id===id).length,1);
  for(const callback of f.listeners.get(savedKey) ?? [])callback({value:f.values.get(scheduleKey)});
  assert.equal(row(f.reader),undefined,'schedule metadata cannot authorize script execution');
  assert.equal(f.wall.apiCalls.length,0);
});

test('transient and malformed config reads preserve shared templates; a confirmed unsupported script withdraws them',async()=>{
  const f=await setup(),key=haSavedZoneDisplayKey(id),original=structuredClone(f.values.get(key));
  for(const error of [new Error('Network failed'),{status_code:403},{status_code:404},{status_code:500}]){
    f.admin.flags.apiReadError=error;await f.editor.refreshSavedZones(true);await settle(f);
    assert.deepEqual(f.values.get(key),original);assert.ok(row(f.reader));
  }
  delete f.admin.flags.apiReadError;
  const api=f.admin.hass.callApi;
  for(const response of [null,undefined,{}]){
    f.admin.hass.callApi=async(method,...args)=>method==='GET'?response:api(method,...args);
    await f.editor.refreshSavedZones(true);await settle(f);assert.deepEqual(f.values.get(key),original);
  }
  f.admin.hass.callApi=api;
  f.base.scripts.get(id).sequence.push({action:'light.turn_on',target:{entity_id:'light.other'}});
  await f.editor.refreshSavedZones(true);await settle(f);
  assert.equal(f.values.get(key),null);assert.equal(row(f.reader),undefined);
  await f.reader.startSavedZone(id);assert.equal(f.wall.serviceCalls.length,0);
});

test('hass-dyson registry gaps preserve templates while a confirmed backend change withdraws the old target',async()=>{
  const f=await setup('hass_dyson'),key=haSavedZoneDisplayKey(id),original=structuredClone(f.values.get(key));
  f.editor.registry=f.base.registry.filter(entry=>entry.entity_id!==f.savedPlan.backend.mapEntity);
  await refresh(f.editor);await settle(f);
  assert.deepEqual(f.values.get(key),original);assert.ok(row(f.reader)?.canStart);
  f.editor.registry=f.base.registry;await refresh(f.editor);await settle(f);
  await f.admin.hass.callApi('POST',path(id),haZoneScript(id,{...f.savedPlan,backend:{...f.savedPlan.backend,deviceId:'different-device'}}));
  await settle(f);await f.editor.refreshSavedZones(true);await settle(f);
  assert.equal(f.values.get(key),null);assert.equal(row(f.reader),undefined);
  assert.equal(f.wall.apiCalls.length,0);
});

test('saved-template subscriptions deduplicate, renew after reconnect and retain no admin raw config',async()=>{
  const f=await setup(),key=haSavedZoneDisplayKey(id),count=f.wall.subscriptions.length;
  await f.reader.refreshSavedZones(true);await f.reader.refreshSavedZones();await settle(f);
  assert.equal(f.wall.subscriptions.length,count);assert.equal(f.listeners.get(key).size,1);
  f.wall.hass.connected=false;await refresh(f.reader);await settle(f);
  assert.equal(row(f.reader),undefined);assert.equal(f.listeners.get(key).size,0);
  f.wall.hass.connected=true;f.wall.hass.connection={...f.wall.hass.connection};await refresh(f.reader);await settle(f);
  assert.ok(row(f.reader));assert.equal(f.listeners.get(key).size,1);
  f.admin.hass.user={id:'former-admin',is_admin:false};await refresh(f.editor);await settle(f);
  assert.equal(f.editor._savedConfigs.size,0);assert.equal(row(f.editor).raw,undefined);
  assert.equal(f.wall.apiCalls.length,0);
});

test('a missing live script cannot be reconstructed solely from persisted template details',async()=>{
  const f=await setup(),entity=row(f.reader).entity,key=haSavedZoneDisplayKey(id);
  delete f.base.hass.states[entity];f.sync();await settle(f);
  assert.equal(row(f.reader),undefined);assert.ok(f.values.get(key),'a missing state alone does not delete a stored record');
  assert.ok(f.base.scripts.has(id));assert.equal(f.wall.apiCalls.length,0);
  await f.reader.startSavedZone(id);assert.equal(f.wall.serviceCalls.length,0);
});

test('double clicks send one script request while its response remains pending', {timeout:15000},async()=>{
  const f=await setup(),started=Promise.withResolvers(),reply=Promise.withResolvers(),service=f.wall.hass.callService;
  let requests=0;
  f.wall.hass.callService=async(...args)=>{requests++;started.resolve();await reply.promise;return service(...args);};
  const first=f.reader.startSavedZone(id);
  try{
    await waitForStart(started.promise,first);
    await f.reader.startSavedZone(id);
    assert.equal(requests,1);assert.equal(f.reader.savedZoneStarting,id);
  }finally{reply.resolve();await first;await settle(f);}
  assert.equal(f.wall.serviceCalls.length,1);assert.ok(!f.reader.savedZoneStarting);
  assert.ok(f.reader.acceptedStart);
});

test('revoked and reinstated shared metadata cannot revive an earlier registry preflight',{timeout:15000},async()=>{
  const f=await setup(),key=haSavedZoneDisplayKey(id),original=structuredClone(f.values.get(key));
  const entered=Promise.withResolvers(),gate=Promise.withResolvers(),call=f.wall.hass.callWS;
  f.wall.hass.callWS=async message=>{
    if(message.type==='config/entity_registry/list'){entered.resolve();await gate.promise;}
    return call(message);
  };
  const running=f.reader.startSavedZone(id);
  try{
    await waitForStart(entered.promise,running);
    for(const callback of f.listeners.get(key) ?? [])callback({value:null});
    assert.equal(row(f.reader),undefined);
    for(const callback of f.listeners.get(key) ?? [])callback({value:original});
    assert.ok(row(f.reader)?.canStart,'the replacement itself is valid for a new click');
  }finally{gate.resolve();await running;await settle(f);}
  assert.equal(f.wall.serviceCalls.length,0);assert.equal(f.reader.acceptedStart,undefined);
});

test('a recreated template entry with the same revision cannot revive an earlier registry preflight',{timeout:15000},async()=>{
  const f=await setup(),original=f.reader._savedDisplayEntries.get(id),raw=structuredClone(f.base.scripts.get(id));
  f.editor.isConnected=false;f.admin.onChange=null;
  const entered=Promise.withResolvers(),gate=Promise.withResolvers(),call=f.wall.hass.callWS;
  f.wall.hass.callWS=async message=>{
    if(message.type==='config/entity_registry/list'){entered.resolve();await gate.promise;}
    return call(message);
  };
  const running=f.reader.startSavedZone(id);
  try{
    await waitForStart(entered.promise,running);
    await f.base.hass.callApi('DELETE',path(id));await settle(f);
    assert.equal(f.reader._savedDisplayEntries.has(id),false);
    await f.base.hass.callApi('POST',path(id),raw);await settle(f);
    const replacement=f.reader._savedDisplayEntries.get(id);
    assert.notEqual(replacement,original);
    assert.equal(replacement.revision,original.revision,'entry replacement can reuse the same numeric revision');
    assert.ok(row(f.reader)?.canStart,'the replacement itself is valid for a new click');
  }finally{gate.resolve();await running;await settle(f);}
  assert.equal(f.wall.serviceCalls.length,0);assert.equal(f.reader.acceptedStart,undefined);
  await f.reader.startSavedZone(id);await settle(f);
  assert.equal(f.wall.serviceCalls.length,1);assert.ok(f.reader.acceptedStart);
});

for(const interruption of ['offline','unready','unknown map']){
  test(`a sent template request keeps its accepted dimensions through a temporary ${interruption} report`,{timeout:15000},async()=>{
    const f=await setup(),started=Promise.withResolvers(),reply=Promise.withResolvers();
    f.wall.hass.callService=(...args)=>{f.wall.serviceCalls.push(structuredClone(args));started.resolve();return reply.promise;};
    const running=f.reader.startSavedZone(id);
    try{
      await waitForStart(started.promise,running);
      if(interruption==='offline')f.wall.hass.connected=false;
      if(interruption==='unready')f.wall.hass.states[f.base.entity].attributes.ready_to_start=false;
      if(interruption==='unknown map')delete f.wall.hass.states[f.base.entity].attributes.map_id;
      await refresh(f.reader);
    }finally{reply.resolve();await running;await settle(f);}
    assert.equal(f.wall.serviceCalls.length,1);assert.ok(f.reader.acceptedStart);
    assert.deepEqual(f.reader.acceptedStart.dimensions,{widthCm:180,heightCm:120});
    assert.equal(f.reader.failedStart,undefined);
  });
}

for(const replacement of ['account','rights','connection']){
  test(`a late accepted script reply cannot be adopted after ${replacement} ownership changes`,{timeout:15000},async()=>{
    const f=await setup(),started=Promise.withResolvers(),reply=Promise.withResolvers();
    f.wall.hass.callService=(...args)=>{f.wall.serviceCalls.push(structuredClone(args));started.resolve();return reply.promise;};
    const running=f.reader.startSavedZone(id);
    try{
      await waitForStart(started.promise,running);
      if(replacement==='account')f.wall.hass.user={id:'different',is_admin:false};
      if(replacement==='rights')f.wall.hass.user={...f.wall.hass.user,is_read_only:true};
      if(replacement==='connection')f.wall.hass.connection={...f.wall.hass.connection};
      await refresh(f.reader);
    }finally{reply.resolve();await running;await settle(f);}
    assert.equal(f.wall.serviceCalls.length,1);assert.equal(f.reader.acceptedStart,undefined);
    assert.equal(f.reader.failedStart,undefined,'an old account does not own current feedback');
  });
}

test('a pending shared-storage publication does not keep a confirmed admin template edit busy',{timeout:15000},async()=>{
  const f=await setup(),key=haSavedZoneDisplayKey(id),entered=Promise.withResolvers(),gate=Promise.withResolvers(),call=f.admin.hass.callWS;
  f.admin.hass.callWS=async message=>{
    if(message.key===key && ['frontend/get_system_data','frontend/set_system_data'].includes(message.type)){
      entered.resolve();await gate.promise;
    }
    return call(message);
  };
  f.editor.openHaZoneSchedule(id,undefined,'edit','saved');
  f.editor.scheduleDialog.name='Updated template';
  f.editor.scheduleDialog.zonePlan.rectangle=[0,0,2.4,1.2];
  f.editor.updateScheduleZoneEditor=()=>{f.editor.scheduleDialog.zoneReady=true;};
  f.editor.showSavedZoneSuccess=kind=>{f.editor.lastSuccess=kind;};
  const saving=f.editor.submitSavedZone();
  try{
    await bounded(entered.promise,'The shared publication never started');
    await bounded(saving,'Admin confirmation is blocked by shared storage');
    assert.equal(readHaZoneScript(id,f.base.scripts.get(id)).rectangle[2],2.4);
    assert.ok(!f.editor.scheduleSending);assert.ok(!f.editor.scheduleDialog);
    assert.equal(f.editor.lastSuccess,'edit');assert.equal(f.values.get(key).widthCm,180);
  }finally{gate.resolve();await saving;await settle(f);}
  assert.equal(row(f.reader).widthCm,240);assert.equal(f.base.scripts.size,1);
});
