/**
 * weatherfx entry — bundles the vendored iOS-Style-Weather rendering core
 * (12 canvas components + 12 engines) into a single vanilla-JS scene API.
 *
 * Built by weatherfx/build.js (esbuild) into ../weatherfx.js.
 */

import { mountComponent } from './react-shim.js';

import { ThunderstormCanvas } from '../vendor/components/ThunderstormCanvas';
import { ClearSkyCanvas } from '../vendor/components/ClearSkyCanvas';
import { BlowingDustCanvas } from '../vendor/components/BlowingDustCanvas';
import { CloudySkyCanvas } from '../vendor/components/CloudySkyCanvas';
import { FogCanvas } from '../vendor/components/FogCanvas';
import { HazeCanvas } from '../vendor/components/HazeCanvas';
import { SmokyCanvas } from '../vendor/components/SmokyCanvas';
import { BreezyCanvas } from '../vendor/components/BreezyCanvas';
import { WindyCanvas } from '../vendor/components/WindyCanvas';
import { DrizzleCanvas } from '../vendor/components/DrizzleCanvas';
import { HeavyRainCanvas } from '../vendor/components/HeavyRainCanvas';
import { ExtendedWeatherCanvas } from '../vendor/components/ExtendedWeatherCanvas';

import { solarHourToTimeOfDay } from '../vendor/lib/clearEngine';
import { isExtendedWeatherMode } from '../vendor/lib/extendedWeatherEngine';

/**
 * Viewport provider. The vendored components read window.innerWidth /
 * window.innerHeight; build.js rewrites those reads to this global so a
 * scene can be sized to either the full page or a widget-sized host.
 * Written by createScene() / the ResizeObserver it installs.
 */
window.__WEATHERFX_VIEWPORT__ = { width: window.innerWidth, height: window.innerHeight };

/** Map a WeatherMode to its canvas component (mirrors app/page.tsx). */
function componentForMode(mode) {
  if (isExtendedWeatherMode(mode)) return ExtendedWeatherCanvas;
  switch (mode) {
    case 'clear': return ClearSkyCanvas;
    case 'cloudy': return CloudySkyCanvas;
    case 'fog': return FogCanvas;
    case 'haze': return HazeCanvas;
    case 'smoky': return SmokyCanvas;
    case 'breezy': return BreezyCanvas;
    case 'windy': return WindyCanvas;
    case 'drizzle': return DrizzleCanvas;
    case 'heavy-rain': return HeavyRainCanvas;
    case 'dust': return BlowingDustCanvas;
    default: return ThunderstormCanvas; // thunderstorm, isolated/scattered variants
  }
}

function propsForMode(component, opts) {
  const { mode, timeOfDay = 'day', intensity = 'moderate', solarHour = 14 } = opts;
  // No-op callbacks: manual trigger effects and strike audio are unused here.
  switch (component) {
    case ClearSkyCanvas:
      return { solarHour, manualEffectTrigger: 0, onGpuDetected: opts.onGpuDetected };
    case ThunderstormCanvas:
      return { timeOfDay, intensity, uiVisible: false, manualStrikeTrigger: 0, onStrike: opts.onStrike, onGpuDetected: opts.onGpuDetected };
    case ExtendedWeatherCanvas:
      return { mode, timeOfDay, intensity, uiVisible: false, manualTrigger: 0, onLightningStrike: opts.onStrike, onGpuDetected: opts.onGpuDetected };
    case CloudySkyCanvas: return { timeOfDay, intensity, manualBreakTrigger: 0, onGpuDetected: opts.onGpuDetected };
    case FogCanvas: return { timeOfDay, intensity, manualRollTrigger: 0, onGpuDetected: opts.onGpuDetected };
    case HazeCanvas: return { timeOfDay, intensity, manualPulseTrigger: 0, onGpuDetected: opts.onGpuDetected };
    case SmokyCanvas: return { timeOfDay, intensity, manualPlumeTrigger: 0, onGpuDetected: opts.onGpuDetected };
    case BreezyCanvas: return { timeOfDay, intensity, manualGustTrigger: 0, onGpuDetected: opts.onGpuDetected };
    case WindyCanvas: return { timeOfDay, intensity, manualBurstTrigger: 0, onGpuDetected: opts.onGpuDetected };
    case DrizzleCanvas: return { timeOfDay, intensity, uiVisible: false, manualShowerTrigger: 0, onGpuDetected: opts.onGpuDetected };
    case HeavyRainCanvas: return { timeOfDay, intensity, uiVisible: false, manualSquallTrigger: 0, onGpuDetected: opts.onGpuDetected };
    case BlowingDustCanvas: return { timeOfDay, intensity, uiVisible: false, manualGustTrigger: 0, onGpuDetected: opts.onGpuDetected };
    default: return { timeOfDay, intensity, uiVisible: false, manualTrigger: 0, onGpuDetected: opts.onGpuDetected };
  }
}

/**
 * Create an animated weather scene inside `host`.
 *
 * @param {HTMLElement} host - container; the scene fills it (host must be
 *   position:relative/absolute/fixed and non-static).
 * @param {object} opts
 * @param {string} opts.mode - one of the 29 WeatherMode ids
 * @param {'day'|'dusk'|'night'} [opts.timeOfDay]
 * @param {'light'|'moderate'|'severe'} [opts.intensity]
 * @param {number} [opts.solarHour] - 0-24, clear mode only
 * @param {(hw: boolean) => void} [opts.onGpuDetected]
 * @returns {{ destroy(): void, setTimeOfDay(t): void, setIntensity(i): void }}
 */
export function createScene(host, opts) {
  const component = componentForMode(opts.mode);
  const props = propsForMode(component, opts);

  host.classList.add('weatherfx-host');

  // Size the scene to the host (works for both full-page and widget hosts).
  // The vendored components only re-read the viewport on a window `resize`
  // event, so when the host itself changes size (draggable/resizable grid
  // widgets) we re-dispatch a synthetic resize after updating the viewport.
  let lastW = 0;
  let lastH = 0;
  const syncViewport = () => {
    const rect = host.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    window.__WEATHERFX_VIEWPORT__.width = w;
    window.__WEATHERFX_VIEWPORT__.height = h;
    if (lastW && (w !== lastW || h !== lastH)) {
      window.dispatchEvent(new Event('resize'));
    }
    lastW = w;
    lastH = h;
  };
  syncViewport();

  let resizeObserver = null;
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(syncViewport);
    resizeObserver.observe(host);
  }
  // Track window resizes between RO callbacks for full-page hosts.
  const windowResize = () => syncViewport();
  window.addEventListener('resize', windowResize);

  const mounted = mountComponent(component, props);
  host.appendChild(mounted.node);

  return {
    destroy() {
      mounted.destroy();
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('resize', windowResize);
    },
    /** Prop changes require remount; returns true if mode supports it. */
    setTimeOfDay(timeOfDay) {
      mounted.destroy();
      const next = mountComponent(component, { ...props, timeOfDay });
      props.timeOfDay = timeOfDay;
      host.appendChild(next.node);
      Object.assign(mounted, next);
    },
    setIntensity(intensity) {
      mounted.destroy();
      const next = mountComponent(component, { ...props, intensity });
      props.intensity = intensity;
      host.appendChild(next.node);
      Object.assign(mounted, next);
    },
  };
}

/** Derive timeOfDay from API is_day + local hour (dusk window 5-8 / 17-20h). */
export function computeTimeOfDay(isDay, localHour) {
  const h = ((localHour % 24) + 24) % 24;
  if (!isDay) return h >= 5 && h < 8 ? 'dusk' : 'night';
  if ((h >= 5 && h < 8) || (h >= 17 && h < 20)) return 'dusk';
  return 'day';
}

export { solarHourToTimeOfDay, isExtendedWeatherMode };
