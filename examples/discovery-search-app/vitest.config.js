import { defineConfig } from 'vitest/config';

export default defineConfig({
  esbuild: {
    loader: 'tsx',
    include: /src\/.*\.[jt]sx?$/,
    exclude: []
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.js'],
    name: 'Search app (unit)',
    alias: {
      '^axios$': 'axios/dist/node/axios.cjs'
    }
  }
});
