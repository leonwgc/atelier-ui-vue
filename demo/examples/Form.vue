<script setup lang="ts">
import { ref } from 'vue';
import { Controller, FormProvider, useForm } from 'atelier-ui-vue/form';
import { Button } from 'atelier-ui-vue/button';
import { Input as AtInput } from 'atelier-ui-vue/input';
const form = useForm({ defaultValues: { project: '' } });
const saved = ref('');
const save = form.handleSubmit(values => { saved.value = values.project; });
</script>
<template>
  <FormProvider :control="form.control">
    <form @submit="save">
      <Controller :control="form.control" name="project" :rules="{ required: true }">
        <template #default="{ field, fieldState }">
          <AtInput label="Project" :model-value="String(field.value ?? '')" :error="fieldState.error?.message"
            @update:model-value="field.onChange" @blur="field.onBlur" />
        </template>
      </Controller>
      <Button type="submit" variant="primary">Save</Button>
      <output>{{ saved }}</output>
    </form>
  </FormProvider>
</template>
