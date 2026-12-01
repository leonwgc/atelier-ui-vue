import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const directory = fileURLToPath(new URL('./prop-examples/', import.meta.url));
const prefix = 'virtual:atelier-props/';

export function readPropertyExamples() {
  const owners = new Map();
  for (const file of readdirSync(directory).filter((path) => path.endsWith('.md'))) {
    const owner = file.slice(0, -3);
    const examples = new Map();
    const text = readFileSync(join(directory, file), 'utf8');
    for (const [, name, source] of text.matchAll(
      /^## (\S+)\n+\x60\x60\x60vue\n([\s\S]*?)^\x60\x60\x60$/gm,
    )) {
      if (examples.has(name)) throw new Error('Duplicate example ' + owner + '.' + name);
      examples.set(name, source);
    }
    if (!examples.size) throw new Error('Missing examples in ' + file);
    owners.set(owner, examples);
  }
  return owners;
}

// Each group is a lazy-loaded chunk. Vue's normal SFC compiler processes the
// exact fenced block used for both the source panel and clipboard.
export function propertyExamples() {
  let owners;
  const snippets = new Map();
  const root = fileURLToPath(new URL('./.compiled-prop-examples/', import.meta.url));
  return {
    name: 'atelier-property-examples',
    enforce: 'pre',
    buildStart() {
      owners = readPropertyExamples();
      for (const owner of owners.keys()) this.addWatchFile(join(directory, owner + '.md'));
    },
    resolveId(id) {
      if (id.startsWith(prefix)) return '\0' + id;
      if (id.startsWith(root) && id.endsWith('.vue')) return id;
    },
    load(id) {
      if (snippets.has(id)) return snippets.get(id);
      if (!id.startsWith('\0' + prefix)) return;
      const owner = id.slice(prefix.length + 1);
      if (owner === 'index') {
        return (
          'export default {' +
          [...owners]
            .map(
              ([name]) => JSON.stringify(name) + ': () => import(' + JSON.stringify(prefix + name) + ')',
            )
            .join(',\n') +
          '}'
        );
      }
      const entries = [...owners.get(owner)];
      const imports = entries.map(([name, source], index) => {
        const id = join(root, owner + '-' + index + '.vue');
        snippets.set(id, source);
        return 'import Demo' + index + ' from ' + JSON.stringify(id);
      });
      return (
        imports.join('\n') +
        '\nexport default [' +
        entries
          .map(
            ([name, source], index) =>
              '{ name: ' +
              JSON.stringify(name) +
              ', source: ' +
              JSON.stringify(source) +
              ', component: Demo' +
              index +
              ' }',
          )
          .join(',\n') +
        '];'
      );
    },
    handleHotUpdate({ file, server }) {
      if (!file.startsWith(directory)) return;
      owners = readPropertyExamples();
      server.moduleGraph.invalidateAll();
      server.ws.send({ type: 'full-reload' });
      return [];
    },
  };
}
