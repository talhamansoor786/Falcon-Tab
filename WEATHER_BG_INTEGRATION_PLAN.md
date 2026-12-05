# Falcon Tab × iOS-Style-Weather — Background Integration Plan

> Full context report prepared after analyzing both projects and benchmarking the iOS weather engine.
> Source project: `D:/Projects/iOS-Style-Weather` · Target: `D:/Projects/Falcon-Tab` (this repo)

---

## 0. Implementation status (COMPLETE — verified in browser)

All four phases shipped:

- **Phase 1** — `weatherfx/` module: vendored TS engines + canvas components
  (`weatherfx/vendor/`), compiled once with esbuild into the committed bundle
  `weatherfx/weatherfx.js` (~280 KB, rebuild with `npm run build:weatherfx`).
  React replaced by a ~100-line shim (`src/react-shim.js`) — the components only
  use `useRef`/`useEffect` and render static DOM; JSX fragments supported;
  WebGL contexts explicitly released on scene destroy.
- **Phase 2** — `weatherfx/conditions.js`: maps WMO code + temp + wind + is_day +
  UTC offset → `{ mode, timeOfDay, intensity }` covering all 29 conditions.
- **Phase 3** — Setting `weatherBackground` = `off | widget | full` (sync storage,
  default `widget`) with a new Settings card; live-applies via
  `chrome.storage.onChanged` without reload. Full mode: scene at `#weatherfx-fullbg`
  (`z-index:-2`, above the custom background image) + weather widget redesigned as
  a translucent glass card (temp/city/condition preserved in place). Widget mode:
  scene inside the widget. Off: original CSS-gradient widget.
- **Phase 4** — `prefers-reduced-motion` → static gradient; engine-level
  software-GL fallback kept; canvas resolution follows host size (widget-sized
  scenes stay cheap); hidden tabs cost nothing (rAF fully throttled).

**Verification performed**: all 31 mode/time-of-day/intensity combos swept with
pixel sampling (zero failures); visual checks of clear/thunderstorm(severe
night)/snow/sleet/wintry-mix/etc. in both widget and full hosts; full dashboard
harness (stubbed `chrome.*` + mock Open-Meteo data) exercising all three modes
and live mode switching; settings page toggle behavior.

---

## 1. Goal

Bring the **iOS-style animated weather backgrounds** from the iOS-Style-Weather project into the Falcon Tab Chrome extension:

1. **Widget upgrade** — replace the current simple CSS-particle weather widget background with the iOS-style animated canvas (same place, inside the widget).
2. **Full-background mode** — a new setting so the user can promote the animated weather scene to the **entire page background**. The weather widget is removed and other widgets reflow. The user can revert to widget mode anytime from Settings. Both directions must work dynamically.
3. **Condition-driven** — the scene must be driven by Falcon Tab's live weather data (Open-Meteo), which the current build only uses for simple labels/gradients. The iOS project supports 29 conditions; Falcon Tab's CSS animations cover far fewer.

---

## 2. Source project analysis — `D:/Projects/iOS-Style-Weather`

Next.js 15 + React 19 + TypeScript, but the rendering core is framework-agnostic.

### Weather modes (29 total)
- **11 base modes**: `clear`, `thunderstorm`, `dust`, `cloudy`, `fog`, `haze`, `smoky`, `breezy`, `windy`, `drizzle`, `heavy-rain`
- **18 extended modes** (all rendered by one shared canvas): `isolated-thunderstorm`, `rain`, `sun-showers`, `scattered-thunderstorm`, `strong-storms`, `frigid`, `hail`, `flurries`, `sleet`, `snow`, `sun-flurries`, `wintry-mix`, `blizzard`, `blowing-snow`, `freezing-drizzle`, `freezing-rain`, `hurricane`, `tropical-storm`

### Architecture
| Layer | Files | Notes |
|---|---|---|
| Engines (pure TS, no React) | `lib/stormEngine.ts`, `clearEngine.ts`, `cloudyEngine.ts`, `drizzleEngine.ts`, `dustEngine.ts`, `fogEngine.ts`, `hazeEngine.ts`, `heavyRainEngine.ts`, `smokyEngine.ts`, `windyEngine.ts`, `breezyEngine.ts`, `extendedWeatherEngine.ts` (~3,600 lines — covers all 18 extended modes) | Palettes, particle physics, lightning generation, sky gradients, GLSL shader sources. Units: `RGBTuple`, `TimeOfDay` (`day/dusk/night`), `StormIntensity` (`light/moderate/severe`) |
| Canvas components (React wrappers, thin) | `components/*Canvas.tsx` — `ThunderstormCanvas` (1000 lines), `ExtendedWeatherCanvas` (944), `ClearSkyCanvas` (807), `BlowingDustCanvas` (699), `CloudySkyCanvas` (680), `FogCanvas`, `HazeCanvas`, `SmokyCanvas`, `BreezyCanvas`, `WindyCanvas`, `DrizzleCanvas`, `HeavyRainCanvas` | Each mounts 1 WebGL sky canvas + 1–2 2D canvas layers (particles/splashes), runs rAF loops. React is only lifecycle glue (refs, useEffect mount/unmount, props-in-refs) |
| Demo UI — **not needed** | `WeatherCards.tsx`, `StormControlDock.tsx`, `WeatherIcons.tsx`, `thunderAudio.ts` | The showcase's forecast cards / control dock / audio engine |

Key built-ins we reuse:
- `detectSoftwareGl()` in every canvas — detects SwiftShader/llvmpipe and **falls back to a static `fallbackGradient`** (zero-GPU path for weak machines)
- Per-mode sky palettes for day/dusk/night
- `solarHourToTimeOfDay()` in `clearEngine.ts`
- GPU detection flag (`data-gpu` on root)

Entry point wiring example: `app/page.tsx` maps `weatherMode` → the right canvas component with props `{ timeOfDay, intensity, ... }`.

---

## 3. Target project analysis — `D:/Projects/Falcon-Tab`

Chrome extension, Manifest V3, pure JS, no build step. Clean git, `main` in sync with origin.

| File | Role |
|---|---|
| `manifest.json` | MV3. Permissions: `storage, topSites, bookmarks, notifications` + `<all_urls>` host. `newtab` override = `dashboard.html`, popup = `settings.html`, SW = `background/background.js` |
| `background/background.js` (90 lines) | Message-based fetch proxy: `FETCH_RSS`, `FETCH_STORIES`, `FETCH_WEATHER` (Open-Meteo), `REVERSE_GEOCODE` (BigDataCloud), `FETCH_IP_LOCATION` (freeipapi) |
| `dashboard.js` (~1,400 lines) | All widget logic. Weather pipeline: `loadWeather()` (30-min cache in `chrome.storage.local` under `weatherCache`) → `renderWeather()` → `determineExactCondition(code, tempC, windKmh, isDay)` → `getWeatherBgClass()` (CSS gradient) + `generateWeatherAnimations()` (DOM particles) inside the widget |
| Layout | Draggable/resizable `.block` grid; order+size persisted in local `blockLayout`; `restoreLayout()` re-appends saved order, appends unknown blocks |
| Backgrounds | `#custom-bg-layer` / `#custom-bg-overlay` at `z-index:-3`; page otherwise solid dark blue |
| Settings | `settings.js/html` — sync-stored: `tempUnit`, `theme`, `searchEngine`, feeds; local: `customBgImage`. Simple section pattern of toggle buttons |

`determineExactCondition` already infers rich conditions (Hurricane, Tropical Storm, Blowing Snow, Sandstorm/Dust, Windy, Breezy, Hot, Frigid, Wintry Mix, Freezing Rain/Drizzle, Hail, etc.) from WMO code + temp + wind — this logic maps almost 1:1 onto the iOS WeatherModes. It also supports `window._testWeatherCondition` override for testing.

---

## 4. Measured performance (real numbers, Intel UHD iGPU + hardware WebGL)

Full sweep of all 29 modes (3,000+ frames each, UI hidden, ~1265px viewport):

| Scenario | FPS | p95 frame time | JS ms/frame | JS heap |
|---|---|---|---|---|
| clear (lightest) | ~143 | 12.5 ms | 0.14 | 47 MB |
| cloudy/fog/haze/smoky/breezy/windy/dust | 92–154 | 8.5–12.6 ms | 0.16–0.65 | 44–60 MB |
| drizzle/heavy-rain/thunderstorm (moderate) | 93–114 | 12.6 ms | 0.34–0.80 | 50–61 MB |
| extended modes (rain, snow, hail, blizzard…) | 54–71 | 17–21 ms | 0.40–1.03 | 44–67 MB |
| hurricane / tropical-storm (heaviest) | ~54 | 21 ms | ~0.9 | ~55 MB |

- **Main thread never exceeds ~1 ms/frame** (6% of the 16.7 ms budget) — the workload is GPU-bound
- Process-level CPU (10 s sample, thunderstorm + severe): **~0.77 CPU cores total** (renderer ~0.43 + GPU process ~0.2); ≈2.4% of a 32-thread CPU
- RAM: 44–67 MB JS heap; weather tab renderer working set ≈500 MB (typical WebGL)
- **Hidden/background tab: rAF fully throttled → zero cost** (verified) — important for a new-tab extension
- Software-GL machines: canvases auto-fall back to static gradients → near-zero cost

---

## 5. Implementation plan

### Phase 1 — Port rendering core to vanilla JS (`weatherfx/` module)
- Create `weatherfx/` in this repo. Transpile the TS engines **once** with esbuild into committed `.js` (extension stays build-free at runtime; regenerate with a documented command)
- Convert each `*Canvas.tsx` React wrapper into a vanilla factory:
  `createXCanvas(container, { timeOfDay, intensity }) → { destroy(), setProps() }`
  (mechanical unwrapping — hooks/refs become locals, useEffect becomes mount/destroy)
- Skip WeatherCards / StormControlDock / WeatherIcons / thunderAudio (demo chrome)

### Phase 2 — Condition mapper (`weatherfx/conditions.js`)
`mapToScene(wmoCode, tempC, windKmh, isDay, localHour) → { mode, timeOfDay, intensity }`
Draft mapping (from Falcon's `determineExactCondition`):
- 0–1 → `clear` · 2 → `cloudy` (light) · 3 → `cloudy`
- 45 → `fog` · 48 → `haze`
- 51–55 → `drizzle` · 56 → `freezing-drizzle` · 61/80 → `rain` (day → `sun-showers`) · 63/81 → `rain` · 65/82 → `heavy-rain` · 66–67 → `freezing-rain`
- 71 → `flurries` · 73 → `snow` · 75/86 → `snow` (severe) · 77 → `sleet` · 85 → `blowing-snow` · rain 51–67 near 0°C → `wintry-mix`
- 95 → `thunderstorm` / `isolated-thunderstorm` · 96 → `hail` · 99 → `strong-storms`
- wind >118 → `hurricane` (severe) · >80 → `tropical-storm` · >60+code<10 → `dust` · >40 → `windy` · >20 → `breezy`
- temp >35 + clear → `clear` (day) · temp <−10 → `frigid`
- `timeOfDay`: API `is_day` + dusk window from local hour · `intensity`: from code magnitude/wind

### Phase 3 — Settings: `weatherBackground` = `off | widget | full`
Stored in `chrome.storage.sync`, default `widget`.
- **widget** — current widget + new animated canvas inside the widget (replaces CSS gradient)
- **full** — hide the weather `.block` (keep in saved `blockLayout` so its position survives; grid reflows automatically), mount the canvas as a fixed full-viewport host at `z-index:-2` (above `#custom-bg-layer` at −3), driven by the same `weatherCache`; reverting unmounts and restores the widget
- **off** — plain widget, no animation
- Settings UI section follows the existing toggle-button pattern in `settings.html/js`

### Phase 4 — Safety & performance (from benchmarks)
- Pause rAF on `visibilitychange` (background tab)
- `prefers-reduced-motion` → static gradient
- Keep software-GL fallback; cap canvas resolution/DPR (≤1080p) so 4K screens don't 4× the GPU load
- Optional "quality" selector (Light/Medium/High) mapping to intensity + resolution caps
- Full mode visually overrides the custom background image while active

### Suggested build order
1. Scaffold + mapper + `ClearSkyCanvas` end-to-end proof
2. Port remaining 10 base canvases
3. Port extended engine + `ExtendedWeatherCanvas` (unlocks 18 conditions at once)
4. Settings toggle + widget hide/show + full-bg mounting
5. Polish: dusk palettes from local hour, glass readability overlay on widgets in full mode, fallbacks

---

## 6. Decisions (confirmed by user)

1. **Full mode info**: KEEP the weather widget in full mode — redesigned as a transparent/glass card showing temp, city, and condition, in the same grid spot the widget occupies now (widget is not removed; other widgets do not reflow).
2. **Audio**: SKIP — no thunder/rain audio engine.
3. **Build**: COMMIT a pre-built `weatherfx/` bundle (esbuild output, committed to the repo; regeneration documented via a single command).
4. **Scope**: ALL 29 conditions implemented up front.

## 7. Current git state

- `D:/Projects/Falcon-Tab` — clone of `git@github.com:talhamansoor786/Falcon-Tab.git`, `main` = `a1e8cc9`, clean
- `D:/Projects/iOS-Style-Weather` — source of the rendering engines; `main` = `0be357b`; the older `d8fefb2` (cloud taxonomy work) is preserved on `feature/cloud-taxonomy`
