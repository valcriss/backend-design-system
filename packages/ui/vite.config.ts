import { basename } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  css: {
    modules: {
      // Stable, readable class names: ds-button__primary
      generateScopedName: (name: string, filename: string) =>
        `ds-${basename(filename).replace(/\.module\.css.*$/, '')}__${name}`,
    },
  },
  build: {
    sourcemap: true,
    cssCodeSplit: false,
    lib: {
      entry: 'src/library.ts',
      formats: ['es'],
      fileName: 'index',
      cssFileName: 'ui',
    },
    rollupOptions: {
      external: [/^react($|\/)/, /^react-dom($|\/)/, /^react-aria-components($|\/)/],
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
