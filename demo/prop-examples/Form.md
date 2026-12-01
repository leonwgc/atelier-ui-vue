# Form

## useForm

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Controller, FormProvider, useForm } from 'atelier-ui-vue/form';
import { Button } from 'atelier-ui-vue/button';
import { Input as AtInput } from 'atelier-ui-vue/input';
const form = useForm({ defaultValues: { project: '' } });
const saved = ref('');
const save = form.handleSubmit((values) => {
  saved.value = values.project;
});
</script>
<template>
  <FormProvider :control="form.control">
    <form @submit="save">
      <Controller :control="form.control" name="project" :rules="{ required: true }">
        <template #default="{ field, fieldState }">
          <AtInput
            label="Project"
            :model-value="String(field.value ?? '')"
            :error="fieldState.error?.message"
            @update:model-value="field.onChange"
            @blur="field.onBlur"
          />
        </template>
      </Controller>
      <Button type="submit" variant="primary">Save</Button>
      <output>{{ saved }}</output>
    </form>
  </FormProvider>
</template>
```

## useWatch

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Controller, FormProvider, useForm } from 'atelier-ui-vue/form';
import { Button } from 'atelier-ui-vue/button';
import { Input as AtInput } from 'atelier-ui-vue/input';
const form = useForm({ defaultValues: { project: '' } });
const saved = ref('');
const save = form.handleSubmit((values) => {
  saved.value = values.project;
});
import { useWatch } from 'atelier-ui-vue/form';
const project = useWatch({ control: form.control, name: 'project' });
</script>
<template>
  <FormProvider :control="form.control">
    <form @submit="save">
      <Controller :control="form.control" name="project" :rules="{ required: true }">
        <template #default="{ field, fieldState }">
          <AtInput
            label="Project"
            :model-value="String(field.value ?? '')"
            :error="fieldState.error?.message"
            @update:model-value="field.onChange"
            @blur="field.onBlur"
          />
        </template>
      </Controller>
      <Button type="submit" variant="primary">Save</Button>
      <output>{{ project }}</output>
    </form>
  </FormProvider>
</template>
```

## useFieldArray

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { useForm, useFieldArray } from 'atelier-ui-vue/form';
const form = useForm({ defaultValues: { lines: [{ title: 'Aurora' }] } });
const { fields, append, remove } = useFieldArray({ control: form.control, name: 'lines' });
</script>

<template>
  <Button @click="append({ title: 'New sketch' })">Add sketch</Button>
  <ul>
    <li v-for="(line, i) in fields" :key="line.id">
      {{ line.title }}
      <Button @click="remove(i)">Remove</Button>
    </li>
  </ul>
</template>
```

## useFormContext

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { FormProvider, useForm, useFormContext, useWatch } from 'atelier-ui-vue/form';
defineOptions({ name: 'StudioForm' });
const props = defineProps<{ inside?: boolean }>();
const form = props.inside
  ? useFormContext<{ studio: string }>()
  : useForm({ defaultValues: { studio: 'Draft' } });
const studio = useWatch({ control: form.control, name: 'studio' });
</script>

<template>
  <FormProvider v-if="!inside" :control="form.control"><StudioForm inside /></FormProvider>
  <template v-else>
    <Button @click="form.setValue('studio', 'Published')">Publish</Button>
    <output>{{ studio }}</output>
  </template>
</template>
```
