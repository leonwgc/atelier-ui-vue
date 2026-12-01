import ts from 'typescript';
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
  const entry = (module) => join(root, 'dist/entries', module + '.d.ts');
  const program = ts.createProgram([...new Set(Object.values(childModules).map(entry))], {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    skipLibCheck: true,
    strict: true,
  });
  const checker = program.getTypeChecker();
  for (const [name, module] of Object.entries(childModules)) {
    const file = program.getSourceFile(entry(module));
    if (!file) throw new Error('Build the library declarations before running the property checks.');
    const symbol = checker
      .getExportsOfModule(checker.getSymbolAtLocation(file))
      .find((s) => s.name === name);
    const type = checker.getTypeOfSymbolAtLocation(symbol, file);
    const instance = type.getConstructSignatures()[0]?.getReturnType();
    const props = instance?.getProperty('$props') ?? type.getCallSignatures()[0]?.getParameters()[0];
    if (!props) throw new Error('Missing public props on ' + name);
    for (const property of checker.getTypeOfSymbolAtLocation(props, file).getProperties()) {
      if (
        property
          .getDeclarations()
          ?.every((declaration) => declaration.getSourceFile().fileName.includes('/node_modules/'))
      )
        continue;
      if (!examples.get(name).has(property.name))
        throw new Error('Missing ' + name + '.' + property.name);
    }
  }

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
      include: ['./*.vue'],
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
