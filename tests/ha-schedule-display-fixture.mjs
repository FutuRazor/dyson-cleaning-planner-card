import {spotSchedulesFixture} from './spot-schedules-fixture.mjs';
import {addHaZoneSchedules} from './ha-zone-schedules-fixture.mjs';
import {hassRoomSchedulesFixture} from './hass-room-schedules-fixture.mjs';
import {spotScrubAdapter} from '../src/adapters/spot-scrub.js';
import {hassDysonAdapter} from '../src/adapters/hass-dyson.js';
import {scheduleCardMethods} from '../src/schedules.js';
import {haScheduleCardMethods} from '../src/ha-schedules-ui.js';
import {haScheduleDisplayCatalogKey} from '../src/ha-schedule-display.js';

// Two independent authenticated connections and state snapshots, with one HA
// automation backend and one persistent, keyed frontend System Data store.
// No real HA instance, account or robot is accessed by this fixture.
export function haScheduleDisplayFixture(integration='dyson_spot_scrub') {
  const base=integration==='hass_dyson'?hassRoomSchedulesFixture():addHaZoneSchedules(spotSchedulesFixture());
  const adapter=integration==='hass_dyson'?hassDysonAdapter:spotScrubAdapter;
  if (integration==='hass_dyson') base.hass.services.hass_dyson.start_target_clean={};
  if (integration==='dyson_spot_scrub') base.hass.states[base.camera].attributes.cleaning_path_colors={
    VACUUMING:'#825fc8',MOPPING:'#4880d6',VACUUMING_AND_MOPPING:'#2ea885'};
  const values=new Map(),listeners=new Map(),sessions=[];
  const sync=()=>{
    for (const session of sessions) {
      session.hass.states=structuredClone(base.hass.states);
      session.onChange?.();
    }
  };
  base.onChange=sync;
  function session(admin) {
    const s={flags:{},wsCalls:[],apiCalls:[],serviceCalls:[],subscriptions:[],pending:[],errors:[]};
    const connection={subscribeMessage:async(callback,message)=>{
      s.subscriptions.push(message);
      if (s.flags.subscribeUnsupported) throw new Error('unknown_command');
      if (s.flags.subscribeWait) await s.flags.subscribeWait;
      const callbacks=listeners.get(message.key) ?? new Set();listeners.set(message.key,callbacks);
      callbacks.add(callback);callback({value:structuredClone(values.get(message.key) ?? null)});
      return ()=>callbacks.delete(callback);
    }};
    s.hass={...base.hass,connection,user:{id:admin?'admin':'wall',is_admin:admin},states:structuredClone(base.hass.states),
      callWS:async message=>{
        s.wsCalls.push(structuredClone(message));
        if (message.type==='frontend/get_system_data') {
          if (s.flags.readError) throw new Error('System Data unavailable');
          return {value:structuredClone(values.get(message.key) ?? null)};
        }
        if (message.type==='frontend/set_system_data') {
          if (!s.hass.user.is_admin) throw new Error('unauthorized');
          if (s.flags.writeError) throw new Error('Storage write failed');
          values.set(message.key,structuredClone(message.value));
          for (const callback of listeners.get(message.key) ?? []) callback({value:structuredClone(message.value)});
          return;
        }
        return base.hass.callWS(message);
      },
      callApi:async(...args)=>{
        s.apiCalls.push(args);
        if (!s.hass.user.is_admin) throw new Error('unauthorized');
        if (args[0]==='GET' && s.flags.apiReadError) throw s.flags.apiReadError;
        return base.hass.callApi(...args);
      },
      callService:async(...args)=>{
        s.serviceCalls.push(structuredClone(args));
        if (s.flags.denyControl || s.hass.connected===false) throw new Error('unauthorized or disconnected');
        return base.hass.callService(...args);
      }};
    sessions.push(s);return s;
  }
  const admin=session(true),wall=session(false);
  const f={base,adapter,values,listeners,sessions,admin,wall,sync,session,
    async flush(){for(let i=0;i<8;i++)await Promise.all(sessions.flatMap(s=>[...s.pending.splice(0),...(s.card?._haDisplayTasks ?? []),...(s.card?._savedDisplayTasks ?? [])]));},
    // Count plan-record publications separately from ID-only catalog writes.
    writes(){return sessions.flatMap(s=>s.wsCalls).filter(call=>call.type==='frontend/set_system_data' && call.key!==haScheduleDisplayCatalogKey);},
    plan(kind){
      const common={vacuum:base.entity,mapId:String(adapter.mapId(base.hass,base.entity,base.registry)),
        name:kind==='rooms'?'Morning rooms':'Morning zone',days:['mon','fri'],time:'09:15',
        ...(integration==='hass_dyson'?{backend:adapter.zonePlanContext(base.hass,base.registry,base.entity)}:{})};
      return kind==='rooms'?{...common,roomIds:['10','12'],rooms:['Bedroom','Living room'],roomSettings:{
        '10':{cleaning_mode:'Vacuum',cleaning_strategy:'Auto',mop_repetitions:'One Pass'},
        '12':{cleaning_mode:'Vacuum then Mop',cleaning_strategy:'Quiet',water_level:'High',mop_repetitions:'Two Passes'}}}
        : {...common,rectangle:[0,0,1.8,1.2],settings:{clean_type:'vacuumThenMop',cleaning_strategy:'auto',water_level:'low',mop_passes:1,dry_passes:1},
          naming:{nameMode:'manual',zoneLabelMode:'auto',zoneLabel:'180 × 120 cm'}};
    }};
  return f;
}

export function haScheduleDisplayCard(f,session) {
  const card={...scheduleCardMethods,...haScheduleCardMethods,_hass:session.hass,config:{...f.base.config},adapter:f.adapter,
    registry:f.base.registry,devices:[{id:f.base.registry.find(entry=>entry.entity_id===f.base.entity)?.device_id,model:'804'}],
    get supportsZone(){return this.adapter.supportsZoneDevice(this.registry,this.devices,this.config.entity,this._hass);},
    isConnected:true,view:{active:false},_detachRevision:0,
    shadowRoot:{querySelector(){return null;}},render(){},updateHeaderNotice(){},
    update(){this.reconcileScheduleConfirmation();}};
  card.model=f.adapter.discover(session.hass,card.registry,card.config);
  session.card=card;
  session.onChange=()=>{
    session.pending.push(card.refreshHaZoneSchedules().catch(error=>session.errors.push(error)));
    card.reconcileScheduleConfirmation();
  };
  return card;
}
