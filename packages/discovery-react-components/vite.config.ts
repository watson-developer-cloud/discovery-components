import path from 'node:path';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import dts from 'vite-plugin-dts';
import react from '@vitejs/plugin-react-swc';
import svgr from 'vite-plugin-svgr';
import pkg from './package.json';

const VIRTUAL_PREFIX = '\0cjs-external:';

// Rolldown leaves a bare `require("react")` in ESM output when bundled CJS deps (e.g. prop-types)
// require an external module, which throws in browsers. Vite's `esmExternalRequirePlugin` fixes
// this, but its output reads a `module.exports` named export that webpack (used by consumers
// such as discovery-search-app) doesn't provide for CJS packages. This plugin does the same
// conversion using the default import, which works in webpack, Vite and Node.
function esmExternalRequire(externals: string[]): Plugin {
  return {
    name: 'esm-external-require',
    enforce: 'pre',
    // Only for library builds; in dev/test (vitest) deps must resolve normally.
    apply: 'build',
    // Also owns externalization (instead of `rollupOptions.external`), since a top-level
    // external takes priority and would leave `require()` calls untouched.
    resolveId(source, _importer, options) {
      if (!externals.includes(source)) return null;
      if ((options as { kind?: string }).kind === 'require-call') {
        return VIRTUAL_PREFIX + source;
      }
      return { id: source, external: true };
    },
    load(id) {
      if (id.startsWith(VIRTUAL_PREFIX)) {
        const source = JSON.stringify(id.slice(VIRTUAL_PREFIX.length));
        return `import * as m from ${source};\nmodule.exports = m.default !== undefined ? m.default : m;`;
      }
      return null;
    }
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  resolve: {
    tsconfigPaths: true,
    alias: {
      '~': path.resolve(import.meta.dirname, './src')
    }
  },
  plugins: [
    esmExternalRequire(Object.keys(pkg.peerDependencies)),
    react(),
    // svgr options: https://react-svgr.com/docs/options/
    svgr({
      include: '**/*.svg',
      svgrOptions: {
        icon: true,
        exportType: 'named',
        namedExport: 'ReactComponent'
      }
    }),
    dts()
  ],
  build: {
    sourcemap: true,
    lib: {
      entry: path.resolve(import.meta.dirname, 'src/index.tsx'),
      name: pkg.name,
      // the proper extensions will be added
      fileName: 'discovery-react-components'
    },
    rollupOptions: {
      // peer deps are externalized by the esmExternalRequire plugin above
      output: {
        // provide global variables to use in the UMD build for externalized deps
        globals: {
          react: 'React'
        }
      }
    }
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.ts'],
    name: 'Disco React Components (unit)',
    testTimeout: 10000,
    server: {
      deps: {
        inline: ['react-virtualized']
      }
    },
    coverage: {
      include: ['src/**/*.{ts,tsx,js,jsx}'],
      exclude: [
        'src/**/messages.{ts,js}',
        'src/**/types.{ts,js}',
        'src/**/typings.d.ts',
        'src/**/__fixtures__/**',
        'src/**/__stories__/**',
        'src/**/*.stories.*'
      ]
    }
  }
});
