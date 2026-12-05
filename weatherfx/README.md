# weatherfx — Animated Weather Scenes

iOS-style animated weather backgrounds for Falcon Tab, ported from the
[iOS-Style-Weather](https://github.com/talhamansoor786/iOS-Style-Weather) project
(source: `D:/Projects/iOS-Style-Weather`). Supports **29 weather conditions** across
day / dusk / night with light / moderate / severe intensities.

## Layout

| Path | Purpose |
|---|---|
| `vendor/lib/*.ts` | Rendering engines (pure TypeScript, framework-free): sky palettes, particle physics, WebGL shaders |
| `vendor/components/*.tsx` | Canvas components (thin React wrappers around the engines) |
| `src/react-shim.js` | ~100-line React replacement — the components only use `useRef`/`useEffect` and render a fixed DOM subtree, so a real React runtime is unnecessary |
| `src/main.js` | Scene API: maps a weather mode to its canvas component, sizes scenes to any host element |
| `build.js` | esbuild bundler → `weatherfx.js` (committed, minified IIFE) |
| `weatherfx.js` | **Committed build artifact** loaded by `dashboard.html` |
| `weatherfx.css` | Utility classes the vendored components use (Tailwind-free replacement) + scene host styles |
| `conditions.js` | Maps Open-Meteo data (WMO code, temp, wind, is_day, UTC offset) → `{ mode, timeOfDay, intensity }` |

## Rebuilding the bundle

```
npm install
npm run build:weatherfx
```

Build notes (see `build.js`):
- `react` is aliased to `src/react-shim.js`
- A plugin rewrites `window.innerWidth/innerHeight` reads inside `vendor/` to
  `window.__WEATHERFX_VIEWPORT__.{width,height}` so scenes can be sized to a
  widget host instead of only the full window
- On destroy, every scene explicitly releases its WebGL contexts

## Integration (dashboard.js)

- Setting `weatherBackground` (`chrome.storage.sync`): `off | widget | full` (default `widget`)
- **widget** — scene renders inside the weather widget (replaces CSS particles)
- **full** — scene renders as the full page background (`#weatherfx-fullbg`,
  `z-index:-2`, above `#custom-bg-layer`); the weather widget becomes a glass card
- **off** — original CSS-gradient + DOM-particle widget
- Scene is re-created only when the mapped condition changes; teardown on errors
- `prefers-reduced-motion` → falls back to the static CSS gradient
- Software-GL machines → engines fall back to static gradients automatically
- Testing override: set `window._testWeatherScene = { mode, timeOfDay, intensity }`
  before the weather renders (e.g. from the DevTools console)
