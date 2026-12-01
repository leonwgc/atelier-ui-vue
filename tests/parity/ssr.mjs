import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createServer as createHttpServer } from 'node:http';
import { createServer } from 'vite';
import vue from '@vitejs/plugin-vue';
import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';

const examples = JSON.parse(await readFile('demo/catalog.json', 'utf8'));
const server = await createServer({
  configFile: false,
  optimizeDeps: { noDiscovery: true, include: [] },
  plugins: [vue()],
  appType: 'custom',
  resolve: { alias: [{ find: /^atelier-ui-vue\/(.+)$/, replacement: resolve('src/entries') + '/$1.ts' }] },
  // Attach Vite's upgrade handler to an unbound server for an offline SSR check.
  server: { middlewareMode: true, hmr: { server: createHttpServer() }, watch: null },
});
const failures = [];
try {
  for (const { name } of examples) {
    try {
      const component = await server.ssrLoadModule('/demo/examples/' + name + '.vue');
      await renderToString(createSSRApp(component.default));
    } catch (error) {
      failures.push(name + ': ' + error.message);
    }
  }
} finally {
  await server.close();
}
console.log(examples.length - failures.length + '/' + examples.length + ' examples rendered on the server');
if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
}
