/// <reference types="vitest" />
/// <reference types="vite/client" />
import { TanStackRouterVite } from '@tanstack/router-plugin/vite';
// Plugins
import viteReact from '@vitejs/plugin-react';
// Node
import path from 'path';
import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';

// vitest automatically sets NODE_ENV to 'test' when running tests
const isTest = process.env.NODE_ENV === 'test';

// https://vitejs.dev/config/
export default defineConfig({
  optimizeDeps: {
    include: ['@reduxjs/toolkit/query/react'],
  },
  plugins: [!isTest && TanStackRouterVite(), viteReact(), tsconfigPaths()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/__tests__/setup.ts',
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
