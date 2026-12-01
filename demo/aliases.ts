import { fileURLToPath } from 'node:url';

const src = fileURLToPath(new URL('../src/', import.meta.url));
export const aliases = [
  { find: /^atelier-ui-vue\/(.+)$/, replacement: src + 'entries/$1.ts' },
  { find: 'atelier-ui-vue', replacement: src + 'index.ts' },
];
