import { defineConfig } from 'vitest/config';

export default defineConfig({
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
