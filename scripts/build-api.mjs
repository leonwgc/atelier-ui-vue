import ts from 'typescript';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const catalog = JSON.parse(await readFile('demo/catalog.json', 'utf8'));
const entries = [...new Set(catalog.map((item) => resolve('dist/entries', item.module + '.d.ts')))];
const program = ts.createProgram(entries, {
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  strict: true,
  skipLibCheck: true,
});
const checker = program.getTypeChecker();
const format = (type) =>
  checker
    .typeToString(type, undefined, ts.TypeFormatFlags.NoTruncation)
    .replaceAll(/import\("[^"]+"\)\./g, '');
const api = {};
const alias = {
  ButtonLoading: 'Button',
  GradientPicker: 'ColorPicker.Gradient',
  DateRangePicker: 'DatePicker.RangePicker',
  MultipleDatePicker: 'DatePicker.MultiplePicker',
  TimeRangePicker: 'TimePicker.RangePicker',
};
for (const { name, module } of catalog) {
  const file = program.getSourceFile(resolve('dist/entries', module + '.d.ts'));
  const exports = checker.getExportsOfModule(checker.getSymbolAtLocation(file));
  if (name === 'Form' || name === 'Locale') {
    api[name] = exports
      .filter((s) => !/^[A-Z]/.test(s.name))
      .map((s) => ({ name: s.name, type: format(checker.getTypeOfSymbolAtLocation(s, file)) }));
    continue;
  }
  const [base, part] = (alias[name] || name).split('.');
  const symbol = exports.find((s) => s.name === base);
  let type = checker.getTypeOfSymbolAtLocation(symbol, file);
  if (part) type = checker.getTypeOfSymbolAtLocation(type.getProperty(part), file);
  const constructor = type.getConstructSignatures()[0];
  const instance = constructor?.getReturnType();
  const call = type.getCallSignatures()[0];
  const props = instance?.getProperty('$props') || call?.getParameters()[0];
  if (!props) throw new Error('Missing props declaration for ' + name);
  const propsType = checker.getTypeOfSymbolAtLocation(props, file);
  const members = propsType
    .getProperties()
    .filter(
      (p) =>
        !['key', 'ref', 'ref_for', 'ref_key', 'class', 'style'].includes(p.name) &&
        !p.name.startsWith('onVnode'),
    );
  api[name] = members.map((p) => ({
    name: p.name,
    type: format(checker.getTypeOfSymbolAtLocation(p, file)).replace(/ \| undefined$/, ''),
  }));
  const slotsSymbol = instance?.getProperty('$slots');
  if (slotsSymbol) {
    const slots = checker.getTypeOfSymbolAtLocation(slotsSymbol, file);
    for (const s of slots.getProperties()) {
      const callback = checker
        .getNonNullableType(checker.getTypeOfSymbolAtLocation(s, file))
        .getCallSignatures()[0];
      const arg = callback?.getParameters()[0];
      api[name].push({
        name: '#' + s.name,
        type: arg ? format(checker.getTypeOfSymbolAtLocation(arg, file)) : '{}',
      });
    }
  }
}
await writeFile('demo/api.json', JSON.stringify(api, null, 2) + '\n');
