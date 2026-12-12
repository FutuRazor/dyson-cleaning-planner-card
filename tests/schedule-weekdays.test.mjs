import test from 'node:test';
import assert from 'node:assert/strict';
import {scheduleWeekdayOrder,scheduleCardMethods} from '../src/schedules.js';

const monday=['mon','tue','wed','thu','fri','sat','sun'];
const sunday=['sun','mon','tue','wed','thu','fri','sat'];
const saturday=['sat','sun','mon','tue','wed','thu','fri'];

test('schedule display follows explicit HA first weekdays independently of language',()=>{
  assert.deepEqual(scheduleWeekdayOrder({first_weekday:'monday',language:'en-US'}),monday);
  assert.deepEqual(scheduleWeekdayOrder({first_weekday:'sunday',language:'de-DE'}),sunday);
  assert.deepEqual(scheduleWeekdayOrder({first_weekday:'saturday'}),saturday);
  assert.equal(scheduleWeekdayOrder({first_weekday:'wednesday'})[0],'wed');
  for(const locale of [undefined,null,{}, {first_weekday:'invalid'}, {first_weekday:0}])assert.deepEqual(scheduleWeekdayOrder(locale),monday);
});

test('automatic schedule week start uses the HA locale region and handles invalid data',()=>{
  for(const [language,expected]of [['en-US',sunday],['en-GB',monday],['de-DE',monday],['cs-CZ',monday],['fr-CA',sunday],['ar-EG',saturday]]) {
    assert.deepEqual(scheduleWeekdayOrder({first_weekday:'language',language}),expected,language);
  }
  assert.deepEqual(scheduleWeekdayOrder({first_weekday:'language'},'en-GB'),monday);
  assert.deepEqual(scheduleWeekdayOrder({first_weekday:'language',language:'not_a_locale'}),monday);
});

test('regional schedule order works with the legacy weekInfo API and without browser week data',t=>{
  const prototype=Intl.Locale.prototype;
  const method=Object.getOwnPropertyDescriptor(prototype,'getWeekInfo'),property=Object.getOwnPropertyDescriptor(prototype,'weekInfo');
  t.after(()=>{
    if(method)Object.defineProperty(prototype,'getWeekInfo',method);else delete prototype.getWeekInfo;
    if(property)Object.defineProperty(prototype,'weekInfo',property);else delete prototype.weekInfo;
  });
  Object.defineProperty(prototype,'getWeekInfo',{value:undefined,configurable:true});
  Object.defineProperty(prototype,'weekInfo',{get(){return {firstDay:7};},configurable:true});
  assert.deepEqual(scheduleWeekdayOrder({first_weekday:'language',language:'de-DE'}),sunday,'legacy browser week data takes precedence');
  Object.defineProperty(prototype,'weekInfo',{value:undefined,configurable:true});
  for(const [language,expected]of [['en',sunday],['en-US',sunday],['en-GB',monday],['de',monday],['fr-CA',sunday],['ar-EG',saturday],['dv-MV',['fri','sat','sun','mon','tue','wed','thu']]]) {
    assert.deepEqual(scheduleWeekdayOrder({first_weekday:'language',language}),expected,language);
  }
});

test('overview labels, accessibility text and all schedule forms share the HA week order',()=>{
  const card={...scheduleCardMethods,language:'de',_hass:{locale:{first_weekday:'language',language:'en-US'},config:{}},
    ht:value=>value,t:value=>value,nativeScheduleState:()=>({}),scheduleRoomsHtml:()=>'',scheduleTimePickerHtml:()=>''};
  assert.deepEqual(card.scheduleWeekdays(),sunday,'card translation override does not override HA regional preferences');
  card.language='en';
  const days=['mon','sun'],before=[...days];
  const overview=card.scheduleWeekdaysHtml({days});
  assert.equal(card.scheduleDaysText(days),'Sun, Mon');
  assert.match(overview,/aria-label="Sun, Mon"/);
  assert.deepEqual([...overview.matchAll(/title="(.*?)"/g)].map(match=>match[1]),['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']);
  assert.deepEqual([...overview.matchAll(/class="schedule-day selected"[^>]*title="(.*?)"/g)].map(match=>match[1]),['Sunday','Monday']);
  for(const dialog of [{}, {id:101}, {source:'ha',targetKind:'rooms',name:'Rooms'}, {id:'room-plan',source:'ha',targetKind:'rooms',name:'Rooms'},
    {source:'ha',targetKind:'zone',name:'Zone'}, {id:'zone-plan',source:'ha',targetKind:'zone',name:'Zone'}]) {
    card.scheduleDialog={...dialog,days,time:'10:00'};
    const form=card.scheduleOverlayHtml();
    assert.deepEqual([...form.matchAll(/data-schedule-day="(.*?)"/g)].map(match=>match[1]),sunday);
    assert.deepEqual([...form.matchAll(/data-schedule-day="(.*?)"[^>]* checked/g)].map(match=>match[1]),['sun','mon']);
  }
  assert.deepEqual(days,before,'rendering never reorders stored selections');
  card._hass.locale.first_weekday='monday';
  assert.equal(card.scheduleDaysText(days),'Mon, Sun');
  assert.deepEqual(card.scheduleWeekdays(),monday);
});

test('weekday selection keeps canonical schedule values when displayed Sunday first',()=>{
  const card={...scheduleCardMethods,_hass:{locale:{first_weekday:'sunday'}},scheduleDialog:{days:['tue']},
    shadowRoot:{querySelector:()=>null},updateScheduleDialog(){}};
  const select=(day,checked)=>card.scheduleInput({type:'change',target:{dataset:{scheduleDay:day},checked,hasAttribute:()=>false}});
  select('sun',true);select('mon',true);
  assert.deepEqual(card.scheduleDialog.days,['mon','tue','sun']);
  select('tue',false);
  assert.deepEqual(card.scheduleDialog.days,['mon','sun']);
});
