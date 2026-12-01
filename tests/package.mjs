import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import * as nodeModule from 'node:module';
import { load as styleLoader } from './style-loader.mjs';
import { resolve } from 'node:path';
import ts from 'typescript';

const require = nodeModule.createRequire(import.meta.url);
// Node doesn't apply CSS. The production demo build verifies consumption by a CSS-aware bundler.
require.extensions['.css'] = () => {};
if (nodeModule.registerHooks) nodeModule.registerHooks({ load: styleLoader });
else nodeModule.register(new URL('./style-loader.mjs', import.meta.url));
const templateOnly = new Set([
  'h',
  'createVNode',
  'cloneVNode',
  'isVNode',
  'VNode',
  'createElementVNode',
  'createBlock',
  'openBlock',
  'render',
  'renderSlot',
  'resolveDynamicComponent',
]);
function checkSources(folder) {
  for (const file of readdirSync(folder, { withFileTypes: true })) {
    const path = resolve(folder, file.name);
    if (file.isDirectory()) {
      checkSources(path);
      continue;
    }
    assert.ok(!/\.[jt]sx$/.test(file.name), 'JSX implementation: ' + path);
    if (!/\.(vue|ts)$/.test(file.name)) continue;
    const source = readFileSync(path, 'utf8');
    const scripts = file.name.endsWith('.ts')
      ? [source]
      : [...source.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map((match) => match[1]);
    for (const script of scripts) {
      const ast = ts.createSourceFile(path, script, ts.ScriptTarget.Latest);
      for (const stmt of ast.statements.filter(ts.isImportDeclaration)) {
        assert.ok(!/^react(?:$|[-/])/.test(stmt.moduleSpecifier.text), 'React dependency: ' + path);
        if (stmt.moduleSpecifier.text !== 'vue') continue;
        const imports = stmt.importClause?.namedBindings;
        if (!imports) continue;
        assert.ok(ts.isNamedImports(imports), 'Use named Vue imports in ' + path);
        for (const spec of imports.elements)
          assert.ok(!templateOnly.has((spec.propertyName || spec.name).text), 'Manual render API in ' + path);
      }
    }
  }
}
checkSources('src');
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const root = await import(pkg.name);
let entries = 0;
for (const [path, target] of Object.entries(pkg.exports)) {
  if (typeof target === 'string') continue;
  for (const file of Object.values(target)) assert.ok(existsSync(file), file);
  const specifier = path === '.' ? pkg.name : pkg.name + '/' + path.slice(2);
  const esm = await import(specifier);
  const cjs = require(specifier);
  assert.deepEqual(
    Object.keys(cjs)
      .filter((k) => k !== '__esModule')
      .sort(),
    Object.keys(esm).sort(),
    specifier,
  );
  if (path !== '.') entries++;
}
const reference = process.env.ATELIER_REACT || '../atelier-ui';
const index = resolve(reference, 'src/index.ts');
if (existsSync(index)) {
  const file = ts.createSourceFile(index, readFileSync(index, 'utf8'), ts.ScriptTarget.Latest);
  const values = file.statements
    .filter((s) => ts.isExportDeclaration(s) && !s.isTypeOnly)
    .flatMap((s) => s.exportClause?.elements.map((e) => e.name.text) ?? []);
  for (const name of values) assert.ok(name in root, 'Missing React export ' + name);
  const types = file.statements
    .filter((s) => ts.isExportDeclaration(s) && s.isTypeOnly)
    .flatMap((s) => s.exportClause?.elements.map((e) => e.name.text) ?? []);
  const entry = resolve('dist/index.d.ts');
  const program = ts.createProgram([entry], {
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    module: ts.ModuleKind.ESNext,
    strict: true,
    skipLibCheck: true,
  });
  const checker = program.getTypeChecker();
  const symbols = checker.getExportsOfModule(checker.getSymbolAtLocation(program.getSourceFile(entry)));
  const publicNames = new Set(symbols.map((s) => s.name));
  for (const name of types) assert.ok(publicNames.has(name), 'Missing public type ' + name);
  console.log(values.length + ' React exports and ' + types.length + ' named types accounted for');
}
console.log(entries + ' subpaths and the package root loaded as ESM and CommonJS');
