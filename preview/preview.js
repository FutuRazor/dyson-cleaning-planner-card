import './ha-switch-preview.js';
import './ha-button-preview.js';
import '../dist/dyson-cleaning-planner-card.js';
import {createDemoProfile,situations} from './simulation.js';

// Stand-in for HA's icon component; the production card supplies its own robot.
if(!customElements.get('ha-icon')) customElements.define('ha-icon',class extends HTMLElement {
  static get observedAttributes() { return ['icon']; }
  connectedCallback() {
    if(this.shadowRoot) return;
    this.attachShadow({mode:'open'});this.render();
  }
  attributeChangedCallback(name,before,after) { if(this.shadowRoot&&before!==after)this.render(); }
  render() {
    const zoneGlyphs={
      'mdi:plus':'<path d="M12 4v16M4 12h16" stroke-linecap="round"/>',
      'mdi:fullscreen':'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5" stroke-linecap="square" stroke-linejoin="miter"/>',
      'mdi:fullscreen-exit':'<path d="M3 8h5V3m8 0v5h5M8 21v-5H3m18 0h-5v5" stroke-linecap="square" stroke-linejoin="miter"/>',
      'mdi:xml':'<path d="m8 7-5 5 5 5m8-10 5 5-5 5M14 3l-4 18" stroke-linecap="round" stroke-linejoin="round"/>',
      'mdi:chevron-left':'<path d="m15 5-7 7 7 7" stroke-linecap="round" stroke-linejoin="round"/>',
      'mdi:content-copy':'<rect x="8" y="7" width="12" height="14" rx="2"/><path d="M16 3H5a2 2 0 0 0-2 2v12" stroke-linecap="round"/>',
      'mdi:check':'<path d="m4 12 5 5L20 6" stroke-linecap="round" stroke-linejoin="round"/>',
      'mdi:folder-open-outline':'<path d="M3 9V5h6l2 2h10v3M3 9h18l-3 11H3z" stroke-linejoin="round"/>',
      'mdi:play':'<path d="m8 4 12 8-12 8z" fill="currentColor" stroke="none"/>',
      'mdi:dots-vertical':'<g fill="currentColor" stroke="none"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></g>',
      'mdi:close':'<path d="m6 6 12 12M6 18 18 6" stroke-linecap="round"/>',
      'mdi:content-save-outline':'<path d="M3 3h15l3 3v15H3zM7 3v6h10V3M7 21v-8h10v8" stroke-linejoin="round"/>',
      'mdi:pencil-outline':'<path d="m4 16 12-12 4 4L8 20H4zM13 7l4 4" stroke-linejoin="round"/>',
      'mdi:trash-can-outline':'<path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7" stroke-linejoin="round"/>',
      'mdi:loading':'<path d="M12 3a9 9 0 1 1-9 9" stroke-linecap="round"/>',
    };
    const glyph=this.getAttribute('icon')==='mdi:skip-next'
      ? '<path d="M6 6v12l8.5-6zM16 6h2v12h-2z" fill="currentColor" stroke="none"/>'
      : this.getAttribute('icon')==='mdi:restore'
      ? '<path d="M4 11a8 8 0 1 1 2 7M4 4v7h7" stroke-linecap="round" stroke-linejoin="round"/>'
      : zoneGlyphs[this.getAttribute('icon')] ?? '<circle cx="12" cy="12" r="9"/><path d="M4 9h16M7 18h10"/><circle cx="12" cy="6" r="1"/><path d="M10 13h4"/>';
    this.shadowRoot.innerHTML='<style>:host{display:inline-flex;width:24px;height:24px}svg{width:100%;height:100%}</style><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">'+glyph+'</svg>';
  }
});

const $=id=>document.getElementById(id),card=$('card');
let profile,editor,revision=0;
const presentation={theme:'modern',language:'auto'};
const descriptions={
  dyson_spot_scrub:'Recommended adapter · Switch maps, plan rooms or zones, and create or edit schedules. All actions are simulated.',
  hass_dyson:'Experimental adapter · Maps follow the app simulation above. Room settings and existing schedules are available; map chips are read-only and multi-map schedule creation is unavailable.',
  ha_rooms:'Basic adapter · Select Home Assistant areas and a shared suction level. Maps, per-room settings and native schedules are not available for this adapter.',
};
const showError=error=>{ $('demo-error').hidden=false;$('demo-error').textContent=`Demo: ${error.message}`; };
const run=action=>()=>Promise.resolve().then(action).catch(showError);
const options=(select,items)=>{select.replaceChildren(...items.map(([value,label])=>new Option(label,value)));};

function updateLog() {
  $('command-count').textContent=`${profile.calls.length} ${profile.calls.length===1?'action':'actions'}`;
  $('log').textContent=profile.calls.length?JSON.stringify(profile.calls,null,2):'No actions yet.';
}
function updateControls() {
  $('adapter').value=profile.adapter;$('scenario').value=profile.scenario;
  $('demo-map').value=profile.currentMap??'';
  $('demo-map').disabled=profile.scenario!=='ready'||!!card._mapRequest;
  $('path-colour-settings').hidden=typeof profile.setPathColor!=='function';
  const colors=profile.hass.states[profile.camera]?.attributes?.cleaning_path_colors;
  for(const input of document.querySelectorAll('[data-path-color]')) {
    if(colors?.[input.dataset.pathColor]) input.value=colors[input.dataset.pathColor];
  }
  $('capabilities').textContent=descriptions[profile.adapter];updateLog();
}
function updateEditor() {
  if(!editor) return;
  editor.setConfig(card.config);editor.hass={...profile.hass};
}
async function activate(adapter,overrides={}) {
  const generation=++revision;
  if(profile) profile.onChange=()=>{};
  $('demo-error').hidden=true;
  const f=createDemoProfile(adapter);profile=f;
  if (new URLSearchParams(location.search).get('multizone')==='1' && f.hass.services.dyson_spot_scrub?.clean_zone) {
    f.hass.services.dyson_spot_scrub.clean_zones={};
  }
  const images=await mapsReady;
  if(generation!==revision) return;
  const picture=()=>images[f.currentMap===f.maps[1]?.map_id?'upper':'ground'];
  f.updateMapImage=()=>{
    const source=picture();
    if(f.camera) Object.assign(f.hass.states[f.camera].attributes,{
      entity_picture:`/api/camera_proxy/${f.camera}`,map_calibration:{...source.calibration,map_id:f.currentMap},
    });
    if(f.image) f.hass.states[f.image].attributes.entity_picture=`/api/image_proxy/${f.image}`;
  };
  f.updateMapImage();
  f.hass.hassUrl=path=>path.startsWith('/api/camera_proxy/')||path.startsWith('/api/image_proxy/')
    ?new URL(picture().image,import.meta.url).href:path;
  const call=f.hass.callService;
  f.hass.callService=async(...args)=>{try{return await call(...args);}finally{if(profile===f) updateLog();}};
  f.onChange=()=>{
    if(profile!==f||generation!==revision) return;
    card.hass={...f.hass};if(editor) editor.hass={...f.hass};updateControls();
  };
  card.setConfig({...f.config,...presentation,...overrides,entity:f.entity,integration:adapter});
  card.hass={...f.hass};f.card=card;window.demo=f;
  options($('scenario'),f.situations.map(key=>[key,situations[key]]));
  options($('demo-map'),f.maps.map(map=>[map.map_id,map.option]));
  $('map-control').hidden=!f.maps.length;
  await card.loadRegistry();
  if(generation!==revision) return;
  updateEditor();updateControls();
}
const mapsReady=fetch(new URL('./maps.json',import.meta.url)).then(response=>{
  if(!response.ok) throw new Error('Could not load the sample maps');return response.json();
});

$('adapter').addEventListener('change',run(()=>activate($('adapter').value)));
$('scenario').addEventListener('change',run(()=>profile.setScenario($('scenario').value)));
$('demo-map').addEventListener('change',run(()=>profile.setMap($('demo-map').value)));
$('reset-demo').addEventListener('click',run(()=>activate(profile.adapter)));
$('design').addEventListener('change',()=>{
  presentation.theme=$('design').value;card.setConfig({...card.config,theme:presentation.theme});updateEditor();
});
$('language').addEventListener('change',()=>{
  presentation.language=$('language').value;card.setConfig({...card.config,language:presentation.language});updateEditor();
});
$('appearance').addEventListener('change',()=>document.body.classList.toggle('dark',$('appearance').value==='dark'));
$('width').addEventListener('change',()=>document.documentElement.style.setProperty('--preview-width',`${$('width').value}px`));
for(const input of document.querySelectorAll('[data-path-color]')) {
  input.addEventListener('change',run(()=>profile.setPathColor(input.dataset.pathColor,input.value)));
}
$('settings').addEventListener('click',()=>{
  const host=$('editor');host.hidden=!host.hidden;
  $('settings').setAttribute('aria-expanded',String(!host.hidden));
  $('settings').textContent=host.hidden?'Configure card':'Close configuration';
  if(!editor) {
    editor=document.createElement('dyson-cleaning-planner-card-editor');
    editor.addEventListener('config-changed',event=>{
      const config=event.detail.config;
      Object.assign(presentation,{theme:config.theme??'modern',language:config.language??'auto'});
      $('design').value=presentation.theme;$('language').value=presentation.language;
      if(config.integration&&config.integration!=='auto'&&config.integration!==profile.adapter) {
        activate(config.integration,config).catch(showError);
      } else card.setConfig(config);
    });
    host.append(editor);
  }
  updateEditor();
});

activate('dyson_spot_scrub').catch(showError);
