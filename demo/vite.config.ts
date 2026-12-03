import { defineConfig } from 'vite';
import { propertyExamples } from './prop-examples-plugin.mjs';
import vue from '@vitejs/plugin-vue';
import { aliases } from './aliases.ts';

export default defineConfig(({ command }) => ({
  plugins: [propertyExamples(), vue()],
  resolve: { alias: command === 'serve' ? aliases : [] },
  base: './',
  build: { outDir: '../demo-dist', emptyOutDir: true },
}));
