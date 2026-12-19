import test from 'node:test';
import assert from 'node:assert/strict';
import {LANGUAGES,translate} from '../src/localize.js';
import {haZoneScript,readHaZoneScript,haZoneScriptCandidates,haSavedZoneReady,writeHaZoneScript,savedZoneRequestConfirmed,haSavedZoneStartTarget} from '../src/ha-zone-scripts.js';
import {readHaZoneAutomation} from '../src/ha-zone-schedules.js';
import {haScheduleCardMethods} from '../src/ha-schedules-ui.js';
import {savedZoneCardMethods} from '../src/saved-zones-ui.js';
import {scheduleCardMethods} from '../src/schedules.js';
import {spotScrubAdapter} from '../src/adapters/spot-scrub.js';
import {spotSchedulesFixture} from './spot-schedules-fixture.mjs';
import {addHaZoneSchedules} from './ha-zone-schedules-fixture.mjs';

const id='dyson_planner_zone_'+'d'.repeat(32);
function fixture(){
  const f=addHaZoneSchedules(spotSchedulesFixture());
  f.hass.states[f.entity].attributes.ready_to_start=true;f.hass.services.dyson_spot_scrub.clean_zone={};
  f.plan={vacuum:f.entity,mapId:'123',name:'Under the table',rectangle:[0,0,2,1],
    settings:{clean_type:'vacuumThenMop',cleaning_strategy:'auto',water_level:'high',mop_passes:2,dry_passes:1}};
  return f;
}
const create=async f=>{await writeHaZoneScript(f.hass,{kind:'create',id,plan:f.plan});return f.scripts.get(id);};
const deferred=()=>{let resolve;const promise=new Promise(done=>{resolve=done;});return {promise,resolve};};

test('saved zone translations preserve accents and loading punctuation', () => {
  assert.equal(translate('de','Delete saved zone'),'Gespeicherte Zone löschen');
  assert.equal(translate('de','No saved zones for this map.'),'Keine gespeicherten Zonen für diese Karte.');
  assert.equal(translate('fr','Saved zone'),'Zone enregistrée');
  for(const language of ['en','de','nl','fr'])for(const key of ['Loading saved zones …','Saving zone …','Deleting saved zone …']){
    assert.ok(Object.hasOwn(LANGUAGES[language],key));
    assert.ok(translate(language,key).endsWith('…'));
  }
});

test('saved zones are scripts without scheduling fields and guard every caller before the zone action',async()=>{
  const f=fixture(),raw=await create(f);
  assert.equal(raw.triggers,undefined);assert.equal(raw.conditions,undefined);assert.equal(raw.id,undefined);
  assert.equal(raw.sequence[0].condition,'template');
  assert.match(raw.sequence[0].value_template,/map_id.*123.*ready_to_start/);
  assert.deepEqual(raw.sequence[1],{action:'dyson_spot_scrub.clean_zone',data:{entity_id:f.entity,map_id:'123',rectangle:f.plan.rectangle,...f.plan.settings}});
  assert.equal(readHaZoneScript(id,raw).name,f.plan.name);
  assert.equal(readHaZoneAutomation({...raw,id}),null,'a script is never interpreted as an automation');
  assert.equal(f.automations.size,0);assert.equal(f.calls.length,0);
});

test('script discovery follows stable registry keys across entity and alias renames',async()=>{
  const f=fixture();await create(f);
  const original=haZoneScriptCandidates(f.hass,f.registry)[0];
  const entry=f.registry.find(row=>row.unique_id===id);
  f.hass.states['script.renamed']=f.hass.states[original.entity];delete f.hass.states[original.entity];entry.entity_id='script.renamed';
  f.scripts.get(id).alias='New name';
  assert.deepEqual(haZoneScriptCandidates(f.hass,f.registry).map(row=>[row.id,row.entity]),[[id,'script.renamed']]);
  assert.equal(readHaZoneScript(id,f.scripts.get(id)).name,'New name');
  entry.disabled_by='user';assert.deepEqual(haZoneScriptCandidates(f.hass,f.registry),[]);
  entry.disabled_by=null;entry.platform='other';assert.deepEqual(haZoneScriptCandidates(f.hass,f.registry),[]);
});

test('invalid plans and modified scripts cannot reach create/edit/delete/start writes',async()=>{
  const f=fixture(),raw=await create(f);
  for(const patch of [{name:''},{mapId:'0'},{rectangle:[0,0,0,1]},{settings:{...f.plan.settings,mop_passes:5}}]){
    await assert.rejects(writeHaZoneScript(f.hass,{kind:'create',id:'dyson_planner_zone_'+'e'.repeat(32),plan:{...f.plan,...patch}}));
  }
  f.scripts.set(id,{...raw,sequence:[...raw.sequence,{action:'light.turn_on'}]});
  for(const kind of ['edit','delete','start'])await assert.rejects(writeHaZoneScript(f.hass,{kind,id,plan:f.plan,baseline:raw}),/changed outside/);
  assert.equal(f.calls.length,0);assert.equal(f.scripts.size,1);
});

test('direct starts target the renamed script and revalidate map, readiness, service and script availability',async()=>{
  const f=fixture(),raw=await create(f);
  const entity='script.'+id;
  for(const update of [
    ()=>{f.hass.connected=false;},()=>{f.hass.states[f.entity].attributes.map_id='456';},
    ()=>{f.hass.states[f.entity].attributes.ready_to_start=false;},()=>{f.hass.states[f.entity].state='cleaning';},
    ()=>{f.hass.states[entity].state='on';},()=>{delete f.hass.services.script.turn_on;},
  ]){
    const saved=structuredClone(f.hass.states);update();
    assert.equal(haSavedZoneReady(f.hass,f.plan)&&f.hass.states[entity]?.state==='off',false);
    await assert.rejects(writeHaZoneScript(f.hass,{kind:'start',id,baseline:raw}));
    f.hass.connected=true;f.hass.states=saved;f.hass.services.script.turn_on={};
  }
  assert.equal(f.calls.length,0);
  f.hass.states['script.renamed']=f.hass.states[entity];delete f.hass.states[entity];f.registry.find(row=>row.unique_id===id).entity_id='script.renamed';
  await writeHaZoneScript(f.hass,{kind:'start',id,baseline:raw});
  assert.deepEqual(f.calls[0],{domain:'script',service:'turn_on',data:{entity_id:'script.renamed',
    variables:{dyson_planner_target:haSavedZoneStartTarget(id,f.plan)}}});
  assert.equal(f.calls[1].service,'clean_zone');
});

test('saved start dispatch callback waits for GET and registry validation and precedes synchronous service activity',async()=>{
  const f=fixture(),raw=await create(f),read=f.hass.callApi,registry=f.hass.callWS;
  const gotRead=deferred(),releaseRead=deferred(),gotRegistry=deferred(),releaseRegistry=deferred(),sent=deferred(),response=deferred();
  const token={dispatched:false},events=[];let callbacks=0,observedDispatch=false,finished=false;
  f.hass.callApi=async(...args)=>{events.push('get');gotRead.resolve();await releaseRead.promise;return read(...args);};
  f.hass.callWS=async(...args)=>{events.push('registry');gotRegistry.resolve();await releaseRegistry.promise;return registry(...args);};
  f.hass.callService=(domain,service,data)=>{
    events.push('service');observedDispatch=token.dispatched;f.calls.push({domain,service,data:structuredClone(data)});
    f.hass.states[f.entity].state='cleaning';sent.resolve();return response.promise;
  };
  const operation=writeHaZoneScript(f.hass,{kind:'start',id,baseline:raw},()=>true,()=>f.hass,()=>{
    callbacks++;events.push('dispatch');token.dispatched=true;
  }).then(()=>{finished=true;});
  try{
    await gotRead.promise;
    assert.equal(callbacks,0,'GET preflight does not count as dispatch');assert.equal(f.calls.length,0);
    releaseRead.resolve();await gotRegistry.promise;
    assert.equal(callbacks,0,'registry preflight does not count as dispatch');assert.equal(f.calls.length,0);
    releaseRegistry.resolve();await sent.promise;
    assert.equal(observedDispatch,true,'synchronous activity inside callService observes the dispatched phase');
    assert.equal(callbacks,1);assert.equal(finished,false,'dispatch is distinct from service acceptance');
    assert.ok(events.indexOf('registry')<events.indexOf('dispatch')&&events.indexOf('dispatch')<events.indexOf('service'));
    assert.deepEqual(f.calls,[{domain:'script',service:'turn_on',data:{entity_id:'script.'+id,
      variables:{dyson_planner_target:haSavedZoneStartTarget(id,f.plan)}}}]);
    response.resolve();await operation;
    assert.equal(finished,true);assert.equal(callbacks,1);assert.equal(f.calls.length,1);
  }finally{releaseRead.resolve();releaseRegistry.resolve();response.resolve();await operation.catch(()=>{});}
});

test('withdrawing the latest saved start during either read gate remains authoritative after readiness recovers',async()=>{
  for(const gate of ['GET','registry']){
    const f=fixture(),raw=await create(f),read=f.hass.callApi,registry=f.hass.callWS,entered=deferred(),release=deferred();
    const token={invalidated:false};let latest=token,callbacks=0;
    if(gate==='GET')f.hass.callApi=async(...args)=>{entered.resolve();await release.promise;return read(...args);};
    else f.hass.callWS=async(...args)=>{entered.resolve();await release.promise;return registry(...args);};
    const current=()=>latest===token&&!token.invalidated;
    const operation=writeHaZoneScript(f.hass,{kind:'start',id,baseline:raw},current,()=>f.hass,()=>{callbacks++;});
    try{
      await entered.promise;
      f.hass.states[f.entity].state='cleaning';token.invalidated=true;latest={};
      // The old frontend owner stays withdrawn even when a later HA snapshot
      // looks ready again before the asynchronous preflight finishes.
      f.hass={...f.hass,states:{...f.hass.states,[f.entity]:{...f.hass.states[f.entity],state:'docked',attributes:{...f.hass.states[f.entity].attributes,ready_to_start:true}}}};
      release.resolve();await assert.rejects(operation,/context changed|not available/,gate);
      assert.equal(callbacks,0,gate);assert.deepEqual(f.calls,[],gate);
      assert.deepEqual(f.scripts.get(id),raw,'a withdrawn Start never rewrites its script');
    }finally{release.resolve();await operation.catch(()=>{});}
  }
});

test('dispatch callback is absent from saved-zone create edit and delete operations',async()=>{
  const f=fixture();let callbacks=0;
  const dispatched=()=>{callbacks++;};
  await writeHaZoneScript(f.hass,{kind:'create',id,plan:f.plan},()=>true,()=>f.hass,dispatched);
  const raw=structuredClone(f.scripts.get(id));
  await writeHaZoneScript(f.hass,{kind:'edit',id,plan:{...f.plan,name:'Updated saved zone'},baseline:raw},()=>true,()=>f.hass,dispatched);
  await writeHaZoneScript(f.hass,{kind:'delete',id,baseline:structuredClone(f.scripts.get(id))},()=>true,()=>f.hass,dispatched);
  assert.equal(callbacks,0);assert.deepEqual(f.calls,[]);assert.equal(f.scripts.size,0);
});

test('failed saved-start preflight never announces dispatch or invokes a service',async()=>{
  for(const failure of ['admin','metadata','readiness','map','registry','script state','service']){
    const f=fixture(),raw=await create(f);let callbacks=0;
    if(failure==='admin')f.hass.user.is_admin=false;
    if(failure==='metadata')f.scripts.set(id,{...raw,sequence:[...raw.sequence,{action:'light.turn_on'}]});
    if(failure==='readiness')f.hass.states[f.entity].attributes.ready_to_start=false;
    if(failure==='map')f.hass.states[f.entity].attributes.map_id='456';
    if(failure==='registry')f.registry.find(row=>row.unique_id===id).disabled_by='user';
    if(failure==='script state')f.hass.states['script.'+id].state='on';
    if(failure==='service')delete f.hass.services.script.turn_on;
    await assert.rejects(writeHaZoneScript(f.hass,{kind:'start',id,baseline:raw},()=>true,()=>f.hass,()=>{callbacks++;}),undefined,failure);
    assert.equal(callbacks,0,failure);assert.deepEqual(f.calls,[],failure);
  }
});

test('rejected or uncertain saved-start service responses keep exactly one dispatch and never retry',async()=>{
  for(const message of ['Script rejected the request','Service response was lost']){
    const f=fixture(),raw=await create(f),failure=new Error(message);let callbacks=0,dispatched=false;
    f.hass.callService=(domain,service,data)=>{
      assert.equal(dispatched,true,'the dispatch hook runs before the service even when it rejects');
      f.calls.push({domain,service,data:structuredClone(data)});return Promise.reject(failure);
    };
    await assert.rejects(writeHaZoneScript(f.hass,{kind:'start',id,baseline:raw},()=>true,()=>f.hass,()=>{callbacks++;dispatched=true;}),error=>error===failure);
    assert.equal(callbacks,1);assert.deepEqual(f.calls,[{domain:'script',service:'turn_on',data:{entity_id:'script.'+id,
      variables:{dyson_planner_target:haSavedZoneStartTarget(id,f.plan)}}}]);
    assert.deepEqual(f.scripts.get(id),raw,'an uncertain Start does not rewrite or retry the saved script');
  }
});

test('context or permission changes during asynchronous reads prevent script writes and starts',async()=>{
  const f=fixture(),raw=await create(f),read=f.hass.callApi;
  f.hass.user.is_admin=false;await assert.rejects(writeHaZoneScript(f.hass,{kind:'delete',id,baseline:raw}),/Administrator/);
  f.hass.user.is_admin=true;let current=true;
  f.hass.callApi=async(...args)=>{const value=await read(...args);current=false;return value;};
  await assert.rejects(writeHaZoneScript(f.hass,{kind:'edit',id,plan:f.plan,baseline:raw},()=>current),/context changed/);
  assert.equal(f.calls.length,0);assert.equal(f.scripts.get(id).alias,f.plan.name);
});

test('saved zone discovery is scoped by map/robot and never changes the schedule badge or countdown inputs',async()=>{
  const f=fixture();await create(f);
  await writeHaZoneScript(f.hass,{kind:'create',id:'dyson_planner_zone_'+'f'.repeat(32),plan:{...f.plan,mapId:'456'}});
  const card={...haScheduleCardMethods,...savedZoneCardMethods,...scheduleCardMethods,_hass:f.hass,config:f.config,
    registry:f.registry,adapter:spotScrubAdapter,supportsZone:true,isConnected:true,update(){}};
  await card.refreshHaZoneSchedules();await card.refreshSavedZones();
  assert.equal(card.savedZoneState().zones.length,1);
  assert.equal(card.getScheduleState().schedules.length,2);assert.equal(card.getScheduleState().enabledCount,1);
  f.hass.states[f.entity].attributes.map_id='456';
  assert.deepEqual(card.savedZoneState().zones,[],'a changed map retires the previous saved-zone access context');
  await card.refreshSavedZones();
  assert.equal(card.savedZoneState().zones[0].mapId,'456');
  f.hass.user={id:'viewer',is_admin:false};await card.refreshSavedZones();
  assert.deepEqual(card.savedZoneState().zones,[]);
});

test('deletion removes the script and waits for entity removal before confirming',async()=>{
  const f=fixture(),raw=await create(f);
  const plan=readHaZoneScript(id,raw),request={kind:'delete',id};
  assert.equal(savedZoneRequestConfirmed({available:true,complete:true,zones:[],entities:[id]},request),false);
  assert.equal(savedZoneRequestConfirmed({available:true,complete:true,zones:[plan],entities:[]},request),false);
  await writeHaZoneScript(f.hass,{kind:'delete',id,baseline:raw});
  assert.equal(f.scripts.has(id),false);assert.equal(haZoneScriptCandidates(f.hass,f.registry).length,0);
  assert.equal(savedZoneRequestConfirmed({available:true,complete:true,zones:[],entities:[]},request),true);
  assert.equal(savedZoneRequestConfirmed({available:false,complete:true,zones:[],entities:[]},request),false);
});

test('same-session script writes are mutually exclusive and failures are not retried',async()=>{
  const f=fixture(),raw=await create(f),call=f.hass.callApi;let release;
  f.hass.callApi=async(...args)=>{if(args[0]==='GET')await new Promise(resolve=>{release=resolve;});return call(...args);};
  const first=writeHaZoneScript(f.hass,{kind:'edit',id,plan:f.plan,baseline:raw});
  await assert.rejects(writeHaZoneScript(f.hass,{kind:'delete',id,baseline:raw}),/already running/);
  release();await first;
  let writes=0;f.hass.callApi=async(method,...args)=>{if(method==='POST'){writes++;throw new Error('Rejected');}return call(method,...args);};
  await assert.rejects(writeHaZoneScript(f.hass,{kind:'edit',id,plan:f.plan,baseline:raw}),/Rejected/);
  assert.equal(writes,1);
});

const notePrefix='Personal notes {before}: "quoted" \\ text\n',noteSuffix=' test\nAfter: <b>keep this</b> & "quotes"\n';

test('saved zone descriptions accept notes around their metadata and formatted JSON',()=>{
  const f=fixture(),raw=haZoneScript(id,f.plan),newline=raw.description.indexOf('\n')+1;
  for(const notes of [{prefix:'',suffix:' test'},{prefix:'test ',suffix:''},{prefix:notePrefix,suffix:noteSuffix}]){
    const withNotes={...raw,description:notes.prefix+raw.description+notes.suffix},read=readHaZoneScript(id,withNotes);
    assert.ok(read);assert.deepEqual(read.descriptionNotes,notes);
    assert.deepEqual(haZoneScript(id,read),withNotes);
    assert.equal(readHaZoneAutomation({...withNotes,id}),null,'notes do not turn a saved zone into an automation');
  }
  const formatted={...raw,description:notePrefix+raw.description.slice(0,newline)+JSON.stringify(JSON.parse(raw.description.slice(newline)),null,2)+noteSuffix};
  const read=readHaZoneScript(id,formatted);
  assert.deepEqual(read.descriptionNotes,{prefix:notePrefix,suffix:noteSuffix});
  assert.equal(haZoneScript(id,read).description,notePrefix+raw.description+noteSuffix);
});

test('saved zones with notes remain available, map scoped and independent of schedules',async()=>{
  const f=fixture(),raw=await create(f);
  raw.description=notePrefix+raw.description+noteSuffix;
  await f.hass.callApi('POST',`config/script/config/${id}`,raw);
  await writeHaZoneScript(f.hass,{kind:'create',id:'dyson_planner_zone_'+'e'.repeat(32),plan:{...f.plan,mapId:'456',descriptionNotes:{prefix:notePrefix,suffix:noteSuffix}}});
  const card={...haScheduleCardMethods,...savedZoneCardMethods,...scheduleCardMethods,_hass:f.hass,config:f.config,
    registry:f.registry,adapter:spotScrubAdapter,supportsZone:true,isConnected:true,update(){}};
  await card.refreshHaZoneSchedules();await card.refreshSavedZones();
  assert.equal(card._savedReadError,false);assert.equal(card.savedZoneState().complete,true);
  const zone=card.savedZoneById(id);
  assert.equal(zone.editable,true);assert.equal(zone.canStart,true);
  assert.equal(savedZoneRequestConfirmed(card.savedZoneState(),{kind:'edit',id,plan:f.plan}),true);
  assert.deepEqual(zone.descriptionNotes,{prefix:notePrefix,suffix:noteSuffix});
  assert.equal(card.getScheduleState().enabledCount,1);assert.equal(card.getScheduleState().schedules.length,2);
  f.hass.states[f.entity].attributes.map_id='456';
  await card.refreshSavedZones();
  assert.equal(card.savedZoneState().zones.length,1);assert.equal(card.savedZoneState().zones[0].mapId,'456');
});

test('saved zone edits preserve baseline notes while direct start and deletion keep their contracts',async()=>{
  const f=fixture(),raw=await create(f);
  raw.description=notePrefix+raw.description+noteSuffix;
  await f.hass.callApi('POST',`config/script/config/${id}`,raw);
  const changed={...f.plan,name:'Updated template',rectangle:[0,0,1.5,1.5],descriptionNotes:{prefix:'Discard this',suffix:'Discard this too'}};
  await writeHaZoneScript(f.hass,{kind:'edit',id,plan:changed,baseline:raw});
  const saved=structuredClone(f.scripts.get(id)),read=readHaZoneScript(id,saved);
  assert.equal(read.name,changed.name);assert.deepEqual(read.rectangle,changed.rectangle);
  assert.deepEqual(read.descriptionNotes,{prefix:notePrefix,suffix:noteSuffix});
  const posts=f.apiCalls.filter(row=>row.method==='POST').length;
  await writeHaZoneScript(f.hass,{kind:'start',id,baseline:saved});
  assert.equal(f.calls[0].domain,'script');assert.equal(f.calls[1].service,'clean_zone');
  assert.deepEqual(f.calls[1].data.rectangle,changed.rectangle);
  assert.deepEqual(f.scripts.get(id),saved,'starting does not rewrite the script or notes');
  assert.equal(f.apiCalls.filter(row=>row.method==='POST').length,posts);
  await writeHaZoneScript(f.hass,{kind:'delete',id,baseline:saved});
  assert.equal(f.scripts.has(id),false);assert.equal(haZoneScriptCandidates(f.hass,f.registry).length,0);
});

test('saved zone notes changed during an open operation cause a conflict without being overwritten',async()=>{
  const f=fixture(),raw=await create(f),stale={...raw,description:raw.description+' old note'},fresh={...raw,description:raw.description+' new note'};
  f.scripts.set(id,fresh);f.apiCalls.length=0;
  for(const kind of ['edit','delete','start'])await assert.rejects(writeHaZoneScript(f.hass,{kind,id,plan:f.plan,baseline:stale}),/changed outside/);
  assert.deepEqual(f.scripts.get(id),fresh);assert.equal(f.calls.length,0);
  assert.equal(f.apiCalls.every(row=>row.method==='GET'),true);
});

test('saved zone notes do not permit ambiguous metadata, unknown fields or executable changes',async()=>{
  const f=fixture(),raw=haZoneScript(id,f.plan),newline=raw.description.indexOf('\n')+1;
  const marker=raw.description.slice(0,newline),metadata=JSON.parse(raw.description.slice(newline));
  for(const description of ['test',raw.description+'\n'+raw.description,marker+'{broken} test',
    marker+JSON.stringify({...metadata,extra:true})+' test',marker+JSON.stringify({...metadata,mapId:'456'})+' test']){
    assert.equal(readHaZoneScript(id,{...raw,description}),null);
  }
  const withNotes={...raw,description:notePrefix+raw.description+noteSuffix};
  for(const custom of [
    {...withNotes,sequence:[...raw.sequence,{action:'light.turn_on'}]},
    {...withNotes,sequence:[{...raw.sequence[0],value_template:'true'},raw.sequence[1]]},
    {...withNotes,mode:'parallel'},
    {...withNotes,unknown:true},
  ]){
    assert.equal(readHaZoneScript(id,custom),null);f.scripts.set(id,custom);
    for(const kind of ['edit','delete','start'])await assert.rejects(writeHaZoneScript(f.hass,{kind,id,plan:f.plan,baseline:custom}),/changed outside/);
    assert.deepEqual(f.scripts.get(id),custom);
  }
  assert.equal(f.calls.length,0);assert.equal(f.apiCalls.every(row=>row.method==='GET'),true);
});
