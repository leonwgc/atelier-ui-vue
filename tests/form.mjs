import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createSSRApp, effectScope, reactive } from 'vue';

const require = createRequire(import.meta.url);
require.extensions['.css'] = () => {};
const { useForm, useWatch, useFieldArray } = require('atelier-ui-vue/form');
const { zodResolver } = require('atelier-ui-vue/resolvers/zod');
const { yupResolver } = require('atelier-ui-vue/resolvers/yup');

const app = createSSRApp({});
const scope = effectScope();
const { form, watched, rows } = app.runWithContext(() =>
  scope.run(() => {
    const form = useForm({
      defaultValues: reactive({ profile: { name: '' }, rows: [{ name: 'A' }, { name: 'B' }] }),
    });
    const watched = useWatch({ control: form.control, name: 'profile.name' });
    const rows = useFieldArray({ control: form.control, name: 'rows' });
    return { form, watched, rows };
  }),
);
try {
  form.register('profile.name', { required: 'Required' });
  assert.equal(await form.trigger('profile.name'), false);
  assert.equal(form.formState.errors['profile.name'].message, 'Required');
  form.setValue('profile.name', 'Ada');
  assert.equal(watched.value, 'Ada');
  assert.equal(await form.trigger(), true);
  assert.equal(form.formState.isDirty, true);
  const [first, second] = rows.fields.value.map((item) => item.id);
  rows.swap(0, 1);
  assert.deepEqual(
    rows.fields.value.map((item) => item.id),
    [second, first],
  );
  rows.append({ name: 'C' });
  rows.prepend({ name: 'D' });
  rows.move(0, 3);
  rows.insert(1, { name: 'E' });
  rows.update(1, { name: 'F' });
  rows.remove(2);
  assert.deepEqual(
    rows.fields.value.map((item) => item.name),
    ['B', 'F', 'C', 'D'],
  );
  assert.equal(rows.fields.value[0].id, second);
  rows.replace([{ name: 'Z' }]);
  assert.deepEqual(form.getValues().rows, [{ name: 'Z' }]);
  let submitted;
  await form.handleSubmit((values) => {
    submitted = values;
  })();
  assert.equal(submitted.profile.name, 'Ada');
  assert.equal(form.formState.submitCount, 1);
  form.reset();
  assert.equal(watched.value, '');
  assert.equal(form.formState.isDirty, false);
  assert.equal(rows.fields.value.length, 2);
  const zod = zodResolver({
    safeParse: () => ({
      success: false,
      error: { issues: [{ path: ['profile', 'name'], message: 'Required', code: 'required' }] },
    }),
  });
  assert.deepEqual((await zod({})).errors, { 'profile.name': { message: 'Required', type: 'required' } });
  const yup = yupResolver({
    validate: async () => {
      throw { inner: [{ path: 'name', message: 'Required', type: 'required' }] };
    },
  });
  assert.deepEqual((await yup({})).errors, { name: { message: 'Required', type: 'required' } });
} finally {
  scope.stop();
}
console.log(
  'Form validation, subscriptions, field-array identity, submission, reset and both schema adapters passed',
);
