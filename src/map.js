import { getIntegrationAdapter } from './integration.js';
import { translate } from './localize.js';
import { available, fitMap } from './core.js';
import { mapMinimumHeight } from './map-minimum.js';

// Owns image refresh independently from card rendering. No direct Dyson calls.
class DysonPlannerMap extends HTMLElement {
  constructor() {
    super(); this.language = 'en'; this.messageKey = 'Loading cleaning map …'; this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>
      :host{display:block;min-width:0}.viewport{position:relative;width:100%;aspect-ratio:4/3;overflow:hidden;background:var(--secondary-background-color,#f5f7f9);isolation:isolate}
      :host([fit-height]),:host([manual-height]){display:flex;flex-direction:column;min-height:0}:host([fit-height]) .viewport,:host([manual-height]) .viewport{flex:1;min-height:0;aspect-ratio:auto;background:transparent}
      :host([manual-height]) .viewport{min-height:var(--manual-map-min-height,0px)}:host([manual-height]) .caption{flex-shrink:0}
      :host([fullscreen]){display:flex;flex-direction:column;width:100%;height:100%;min-height:0;overflow:hidden}
      :host([fullscreen]) .viewport{flex:1;min-height:0;aspect-ratio:auto;background:transparent}
      img{position:absolute;left:50%;top:50%;max-width:none;max-height:none;transform-origin:center;visibility:hidden}.placeholder{position:absolute;inset:0;display:grid;place-items:center;padding:16px;text-align:center;color:var(--secondary-text-color,#52616e);font:13px/1.5 Arial,sans-serif}
      .session-fullscreen-open{position:absolute;z-index:3;top:6px;right:6px;display:flex;align-items:center;justify-content:center;width:44px;height:44px;min-height:44px;box-sizing:border-box;padding:8px;border:1px solid var(--dp-line);border-radius:12px;background:var(--dp-modern-surface,var(--dp-bg));color:inherit;font:inherit;box-shadow:0 2px 8px #0003;cursor:pointer}
      .session-fullscreen-open:focus-visible{outline:2px solid var(--dp-accent);outline-offset:2px}.session-fullscreen-open ha-icon{width:24px;height:24px;--mdc-icon-size:24px}
      .caption{display:none;margin:8px 0 0;padding:0 var(--dp-padding,24px);color:var(--secondary-text-color,#52616e);font:12px/1.5 Arial,sans-serif}.caption:empty{display:none}[hidden]{display:none}
      </style><div class="viewport"><img alt="Live cleaning map"><div class="placeholder">Loading cleaning map …</div><button class="session-fullscreen-open" type="button" aria-haspopup="dialog" hidden><ha-icon icon="mdi:fullscreen" aria-hidden="true"></ha-icon></button></div><p class="caption" role="status" aria-live="polite"></p>`;
    this.img = this.shadowRoot.querySelector('img');
    this.viewport = this.shadowRoot.querySelector('.viewport');
    this.placeholder = this.shadowRoot.querySelector('.placeholder');
    this.caption = this.shadowRoot.querySelector('.caption');
    this.fullscreenButton = this.shadowRoot.querySelector('.session-fullscreen-open');
    this.fullscreenButton.addEventListener('click', event => {
      event.preventDefault(); event.stopPropagation();
      if (this._fullscreenAvailable && !this.hasAttribute('fullscreen')) {
        this.dispatchEvent(new CustomEvent('session-fullscreen',{detail:{open:true},bubbles:true,composed:true}));
      }
    });
    this.inView = false;
    this.visibilityChanged = () => this.schedule();
  }
  connectedCallback() {
    if (this._presentationMove) return;
    this.resizeObserver = new ResizeObserver(() => {
      if (!this.hasAttribute('manual-height')) { this.resize(); return; }
      // Width can change the required minimum height. Commit outside observer
      // delivery so resizing the observed viewport cannot feed the same pass.
      if (this._manualResizeFrame) return;
      this._manualResizeFrame = requestAnimationFrame(() => { this._manualResizeFrame = null; this.resize(); });
    });
    this.resizeObserver.observe(this.viewport);
    if (this.hasAttribute('manual-height')) this.resizeObserver.observe(this.caption);
    this.intersectionObserver = new IntersectionObserver(entries => {
      this.inView = entries.some(e => e.isIntersecting);
      this.schedule();
    });
    this.intersectionObserver.observe(this);
    document.addEventListener('visibilitychange', this.visibilityChanged);
  }
  disconnectedCallback() {
    if (this._presentationMove) return;
    cancelAnimationFrame(this._manualResizeFrame); this._manualResizeFrame = null;
    this.cancel(); this.resizeObserver?.disconnect(); this.intersectionObserver?.disconnect();
    document.removeEventListener('visibilitychange', this.visibilityChanged);
    if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
    this.objectUrl = undefined; this.img.removeAttribute('src'); this.img.style.visibility = 'hidden';
  }
  // Synchronous presentation changes retain this polling owner, its decoded
  // current image and any in-flight request. Ordinary removal still cleans up.
  movePresentation(callback) {
    this._presentationMove = (this._presentationMove || 0) + 1;
    try { return callback(); }
    finally {
      this._presentationMove--;
      if (!this._presentationMove && this.isConnected) this.resize();
    }
  }
  setFullscreen(enabled) {
    const fullscreen = !!enabled;
    if (this.hasAttribute('fullscreen') === fullscreen) return;
    this.toggleAttribute('fullscreen',fullscreen);
    if (fullscreen) this.viewport.style.removeProperty('height');
    this.fullscreenLabels(); this.resize();
  }
  setFullscreenAvailable(enabled) {
    const available = !!enabled;
    if (this._fullscreenAvailable === available) return;
    this._fullscreenAvailable = available;
    this.fullscreenLabels();
  }
  fullscreenLabels() {
    const label = translate(this.language,'Open fullscreen cleaning view');
    this.fullscreenButton.hidden = !this._fullscreenAvailable || this.hasAttribute('fullscreen');
    this.fullscreenButton.title = label; this.fullscreenButton.setAttribute('aria-label',label);
  }
  setFitHeight(enabled) {
    const fit = !!enabled;
    if (this.hasAttribute('fit-height') === fit) return;
    this.toggleAttribute('fit-height',fit);
    if (fit) this.viewport.style.removeProperty('height');
    this.resize();
  }
  setManualHeight(enabled) {
    const manual = !!enabled;
    if (this.hasAttribute('manual-height') === manual) return;
    this.toggleAttribute('manual-height',manual);
    if (manual) {
      this.viewport.style.removeProperty('height');
      this.resizeObserver?.observe(this.caption);
    } else {
      cancelAnimationFrame(this._manualResizeFrame); this._manualResizeFrame = null;
      this.viewport.style.removeProperty('--manual-map-min-height');
      this.resizeObserver?.unobserve(this.caption);
      this._manualHeightMinimum = undefined;
    }
    this.resize();
  }
  getManualHeightMinimum(extraWidth = 0) {
    const whole = this.updateManualHeightMinimum();
    if (this.hasAttribute('fullscreen')) return whole;
    if (!this.hasAttribute('manual-height') || !(Number.isFinite(extraWidth) && extraWidth > 0)) return whole;
    const width = this.viewport.getBoundingClientRect().width;
    const current = mapMinimumHeight(this.imageWidth,this.imageHeight,width,this.rotation);
    const expanded = mapMinimumHeight(this.imageWidth,this.imageHeight,width+extraWidth,this.rotation);
    // Compare against a scrollbar-free width without mutating the real viewport.
    return whole + Math.max(0,expanded-current);
  }
  updateManualHeightMinimum() {
    if (this.hasAttribute('fullscreen')) return this._manualHeightMinimum ?? 0;
    if (!this.hasAttribute('manual-height')) return 0;
    const minimum = mapMinimumHeight(this.imageWidth,this.imageHeight,this.viewport.getBoundingClientRect().width,this.rotation);
    const target = `${minimum}px`;
    if (this.viewport.style.getPropertyValue('--manual-map-min-height') !== target) this.viewport.style.setProperty('--manual-map-min-height',target);
    const css = getComputedStyle(this.caption);
    const caption = css.display === 'none' ? 0 : this.caption.getBoundingClientRect().height + (parseFloat(css.marginTop) || 0) + (parseFloat(css.marginBottom) || 0);
    const whole = minimum + caption;
    if (whole !== this._manualHeightMinimum) {
      this._manualHeightMinimum = whole;
      this.dispatchEvent(new CustomEvent('planner-layout',{bubbles:true,composed:true}));
    }
    return whole;
  }
  setOptions(hass, entity, rotation, live, language = 'en', adapter = getIntegrationAdapter()) {
    const adapterChanged = this.adapter && this.adapter !== adapter;
    this.adapter = adapter;
    this.language = language;
    this.img.alt = translate(language, 'Live cleaning map');
    this.fullscreenLabels();
    if (this.messageKey) this.showMessage(this.messageKey);
    if (adapterChanged || this.entity !== entity || this.hass?.connection !== hass.connection) {
      this.cancel();
      if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
      this.objectUrl = undefined; this.img.removeAttribute('src'); this.img.style.visibility = 'hidden';
      this.imageWidth = undefined; this.imageHeight = undefined;
      this.lastAttempt = 0; this.placeholder.hidden = false;
    }
    this.hass = hass; this.entity = entity; this.rotation = rotation; this.live = live;
    this.resize(); this.schedule();
  }
  cancel() {
    clearTimeout(this.timer); this.timer = undefined;
    this.abortController?.abort(); this.abortController = undefined;
  }
  schedule() {
    clearTimeout(this.timer); this.timer = undefined;
    if (!this.isConnected || !this.inView || document.hidden) { this.cancel(); return; }
    if (!this.live) { this.cancel(); this.showMessage('Waiting for an active robot status.'); return; }
    if (!this.entity || !available(this.hass?.states?.[this.entity])) {
      this.cancel();
      this.showMessage(this.entity ? 'Camera unavailable.' : 'No map camera found. Select one in the card editor.');
      return;
    }
    if (this.abortController) return;
    const delay = Math.max(0, 5000 - (Date.now() - (this.lastAttempt ?? 0)));
    this.timer = setTimeout(() => this.refresh(), delay);
  }
  showMessage(key) {
    this.messageKey = key;
    const message = translate(this.language, key);
    this.placeholder.hidden = !!this.objectUrl;
    this.placeholder.textContent = message;
    this.caption.textContent = this.objectUrl ? translate(this.language, '{message} Showing the last received image.', { message }) : message;
    this.headerMessage = this.caption.textContent;
    this.updateManualHeightMinimum();
    this.dispatchEvent(new CustomEvent('planner-notice', { bubbles: true, composed: true }));
  }
  async refresh() {
    if (!this.isConnected || !this.inView || document.hidden || !this.live) return;
    const picture = this.adapter.mapPicture(this.hass, this.entity);
    this.lastAttempt = Date.now();
    // Use the HA-provided proxy path/token; never save or log tokens in config.
    if (!this.adapter.mapPictureAllowed(picture)) {
      this.showMessage('The camera image is not available yet.'); this.schedule(); return;
    }
    const url = new URL(this.hass.hassUrl ? this.hass.hassUrl(picture) : picture, location.href);
    url.searchParams.set('_planner', String(this.lastAttempt));
    const controller = new AbortController(); this.abortController = controller;
    const timeout = setTimeout(() => controller.abort(), 10000);
    let objectUrl;
    try {
      const response = await fetch(url, { signal: controller.signal, cache: 'no-store', credentials: 'same-origin' });
      if (!response.ok) throw new Error('Image request failed');
      const blob = await response.blob();
      if (!blob.type.startsWith('image/')) throw new Error('Invalid camera image');
      objectUrl = URL.createObjectURL(blob);
      const image = new Image(); image.src = objectUrl; await image.decode();
      if (controller !== this.abortController || controller.signal.aborted || !this.isConnected) return;
      const previous = this.objectUrl;
      this.objectUrl = objectUrl; objectUrl = undefined;
      this.imageWidth = image.naturalWidth; this.imageHeight = image.naturalHeight;
      this.img.src = this.objectUrl; this.img.style.visibility = 'visible';
      this.placeholder.hidden = true; this.resize();
      this.caption.textContent = ''; this.messageKey = null; this.headerMessage = '';
      this.updateManualHeightMinimum();
      this.dispatchEvent(new CustomEvent('planner-notice', { bubbles: true, composed: true }));
      if (previous) URL.revokeObjectURL(previous);
    } catch {
      if (controller === this.abortController) this.showMessage('Map update unavailable.');
    } finally {
      clearTimeout(timeout);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      if (controller === this.abortController) { this.abortController = undefined; this.schedule(); }
    }
  }
  resize() {
    this.updateManualHeightMinimum();
    const fit = this.hasAttribute('fit-height') || this.hasAttribute('manual-height') || this.hasAttribute('fullscreen'), box = this.viewport.getBoundingClientRect();
    const size = fitMap(this.imageWidth, this.imageHeight, box.width, this.rotation, fit ? box.height : undefined);
    // Wide matched views own both bounds; other layouts retain width-based
    // height and the initial CSS aspect-ratio placeholder.
    if (!fit) this.viewport.style.height = size.frameHeight > 0 ? `${size.frameHeight}px` : '';
    this.img.style.width = `${size.width}px`; this.img.style.height = `${size.height}px`;
    this.img.style.transform = `translate(-50%, -50%) rotate(${this.rotation ?? 0}deg)`;
  }
}
if (!customElements.get('dyson-planner-map')) customElements.define('dyson-planner-map', DysonPlannerMap);
