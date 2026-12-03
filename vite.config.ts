import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

const entry = Object.fromEntries(
  readdirSync('src/entries')
    .filter((file) => file.endsWith('.ts'))
    .map((file) => [file.slice(0, -3), resolve('src/entries', file)]),
);
entry.index = resolve('src/index.ts');

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: { entry },
    rolldownOptions: {
      external: (id) => id === 'vue' || (!id.includes('?') && id.endsWith('.css')),
      output: ['es', 'cjs'].map((format) => ({
        format: format as 'es' | 'cjs',
        entryFileNames: '[name].' + (format === 'es' ? 'js' : 'cjs'),
        chunkFileNames: 'shared-[hash].' + (format === 'es' ? 'js' : 'cjs'),
        paths: (id: string) => (id.endsWith('.css') ? './styles/' + id.split('/').pop() : id),
      })),
    },
  },
});
