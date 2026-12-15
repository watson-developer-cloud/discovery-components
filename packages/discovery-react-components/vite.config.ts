import path from 'node:path';
import { defineConfig } from 'vitest/config';
import dts from 'vite-plugin-dts';
import react from '@vitejs/plugin-react-swc';
import svgr from 'vite-plugin-svgr';
import pkg from './package.json';

// https://vitejs.dev/config/
export default defineConfig({
  resolve: {
    tsconfigPaths: true,
    alias: {
      '~': path.resolve(import.meta.dirname, './src')
    }
  },
  plugins: [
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
      // externalize deps that shouldn't be bundled into the library
      external: Object.keys(pkg.peerDependencies),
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
