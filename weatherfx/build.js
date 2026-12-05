/**
 * weatherfx build script — bundles the vendored iOS-Style-Weather rendering
 * core (TypeScript + TSX) into the committed single-file bundle
 * `weatherfx/weatherfx.js` that the extension loads at runtime.
 *
 * Regenerate with:  npm run build:weatherfx
 *
 * Transform notes:
 *  - `react` is aliased to src/react-shim.js (see that file for why).
 *  - A plugin rewrites window.innerWidth / window.innerHeight reads inside
 *    vendor/ files to window.__WEATHERFX_VIEWPORT__.{width,height} so scenes
 *    can be sized to a widget host instead of only the full window.
 */

const esbuild = require('esbuild');
const path = require('path');

const vendorFilter = /vendor[\\/](lib|components)[\\/].+\.(ts|tsx)$/;

const viewportPlugin = {
  name: 'viewport-provider',
  setup(build) {
    build.onLoad({ filter: vendorFilter }, async (args) => {
      const fs = require('fs');
      let source = await fs.promises.readFile(args.path, 'utf8');
      source = source
        .replace(/window\.innerWidth\b/g, 'window.__WEATHERFX_VIEWPORT__.width')
        .replace(/window\.innerHeight\b/g, 'window.__WEATHERFX_VIEWPORT__.height');
      return { contents: source, loader: args.path.endsWith('.tsx') ? 'tsx' : 'ts' };
    });
  },
};

esbuild
  .build({
    entryPoints: [path.join(__dirname, 'src', 'main.js')],
    bundle: true,
    format: 'iife',
    globalName: 'WeatherFX',
    target: ['chrome110'],
    minify: true,
    sourcemap: false,
    outfile: path.join(__dirname, 'weatherfx.js'),
    alias: { react: path.join(__dirname, 'src', 'react-shim.js') },
    tsconfig: path.join(__dirname, 'tsconfig.json'),
    jsx: 'transform',
    plugins: [viewportPlugin],
    logLevel: 'info',
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
