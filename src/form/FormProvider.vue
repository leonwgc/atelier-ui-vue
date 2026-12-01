<script setup lang="ts" generic="T extends FieldValues">
import { provide } from 'vue';
import { formKey } from './useForm';
import type { Control, FieldValues } from './types';
const props = defineProps<{ control: Control<T> }>();
provide(formKey, {
  get _control() {
    return (props.control as unknown as Control)._control;
  },
});
</script>

<template><slot /></template>
