# Controller

## control

```vue
<script setup lang="ts">
import { Input } from 'atelier-ui-vue/input';
import { Controller, useForm } from 'atelier-ui-vue/form';
const form = useForm({ defaultValues: { studio: 'Aurora', owner: 'Luna' } });
</script>

<template>
  <Controller :control="form.control" name="studio">
    <template #default="{ field, fieldState }">
      <Input
        label="Studio"
        :modelValue="String(field.value)"
        @change="field.onChange"
        @blur="field.onBlur"
        :error="fieldState.error?.message"
      />
    </template>
  </Controller>
</template>
```

## name

```vue
<script setup lang="ts">
import { Input } from 'atelier-ui-vue/input';
import { Controller, useForm } from 'atelier-ui-vue/form';
const form = useForm({ defaultValues: { studio: 'Aurora', owner: 'Luna' } });
</script>

<template>
  <Controller :control="form.control" name="owner">
    <template #default="{ field, fieldState }">
      <Input
        label="Owner"
        :modelValue="String(field.value)"
        @change="field.onChange"
        @blur="field.onBlur"
        :error="fieldState.error?.message"
      />
    </template>
  </Controller>
</template>
```

## rules

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Input } from 'atelier-ui-vue/input';
import { Controller, useForm } from 'atelier-ui-vue/form';
const form = useForm({ defaultValues: { studio: 'Aurora', owner: 'Luna' } });
</script>

<template>
  <form @submit="form.handleSubmit(() => {})">
    <Controller :control="form.control" name="studio" :rules="{ required: 'Required' }">
      <template #default="{ field, fieldState }">
        <Input
          label="Studio"
          :modelValue="String(field.value)"
          @change="field.onChange"
          @blur="field.onBlur"
          :error="fieldState.error?.message"
        />
      </template>
    </Controller>
    <Button type="submit">Validate</Button>
  </form>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Select } from 'atelier-ui-vue/select';
import { Controller, useForm } from 'atelier-ui-vue/form';
const form = useForm({ defaultValues: { studio: 'Aurora', owner: 'Luna' } });
</script>

<template>
  <Controller :control="form.control" name="studio">
    <template #default="{ field }">
      <Select
        label="Project"
        :modelValue="String(field.value)"
        @change="field.onChange"
        :options="[
          { label: 'Aurora', value: 'Aurora' },
          { label: 'Orion', value: 'Orion' },
        ]"
      />
    </template>
  </Controller>
</template>
```
