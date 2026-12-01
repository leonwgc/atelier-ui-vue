import { spawnSync } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readPropertyExamples } from '../demo/prop-examples-plugin.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
await mkdir(join(root, 'test-results'), { recursive: true });
const fixtures = await mkdtemp(join(root, 'test-results', 'prop-types-'));
let count = 0;
try {
  const examples = readPropertyExamples();
  for (const [owner, rows] of examples) {
    for (const [name, source] of rows) {
      await writeFile(join(fixtures, owner + '__' + name.replace(/[^\w]/g, '_') + '.vue'), source);
      count++;
    }
  }
  const childModules = {
    Controller: 'form',
    FormProvider: 'form',
    GridCol: 'grid',
    LayoutHeader: 'layout',
    LayoutContent: 'layout',
    LayoutSider: 'layout',
    LayoutFooter: 'layout',
    Title: 'typography',
    Text: 'typography',
    Paragraph: 'typography',
    Link: 'typography',
    ListItemMeta: 'list',
    SplitterPanel: 'splitter',
  };
  // The catalog lists pages. Check the published types of their compound parts as well.
  const declarations = [
    'type Props<C> = C extends abstract new (...args: never[]) => { $props: infer P } ? P : C extends (props: infer P, ...args: never[]) => unknown ? P : {};',
    'import { defineComponent } from "vue";',
    'const Plain = defineComponent({});',
    'type Standard = keyof Props<typeof Plain>;',
    'type Covered<T extends never> = T;',
  ];
  for (const [name, module] of Object.entries(childModules)) {
    declarations.push('import type {' + name + '} from "atelier-ui-vue/' + module + '";');
    const covered = [...examples.get(name).keys()].map((n) => JSON.stringify(n)).join(' | ');
    declarations.push(
      'type Check' +
        name +
        ' = Covered<Exclude<keyof Props<typeof ' +
        name +
        '>, Standard | ' +
        covered +
        '>>;',
    );
  }
  await writeFile(join(fixtures, 'coverage.ts'), declarations.join('\n'));

  // Generic SFC declarations can omit the slot map from the public instance.
  const extraSlots = {
    List: ['header', 'footer', 'item', 'empty'],
    Listy: ['item', 'empty', 'footer'],
    Masonry: ['default', 'item'],
    AnimatedList: ['item'],
    Stagger: ['item', 'default'],
    Table: ['header', 'cell', 'empty', 'expandedRow'],
    ...Object.fromEntries(
      Object.keys(childModules).map((n) => [
        n,
        n === 'ListItemMeta' ? ['title', 'description', 'avatar'] : ['default'],
      ]),
    ),
  };
  for (const [owner, slots] of Object.entries(extraSlots)) {
    for (const slot of slots) {
      if (!examples.get(owner).has('#' + slot)) throw new Error('Missing ' + owner + '.#' + slot);
    }
  }
  const config = join(fixtures, 'tsconfig.json');
  await writeFile(
    config,
    JSON.stringify({
      extends: '../../tsconfig.json',
      include: ['./*.vue', './coverage.ts'],
      exclude: [],
    }),
  );
  const result = spawnSync(
    process.execPath,
    [join(root, 'node_modules/vue-tsc/bin/vue-tsc.js'), '-p', config, '--noEmit'],
    { stdio: 'inherit' },
  );
  if (result.error) throw result.error;
  if (result.status !== 0) process.exitCode = result.status ?? 1;
  else console.log(count + ' standalone Vue SFCs passed vue-tsc');
} finally {
  await rm(fixtures, { recursive: true, force: true });
}
