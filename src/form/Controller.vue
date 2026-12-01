<script setup lang="ts" generic="T extends FieldValues">
import { computed, shallowRef, watch } from 'vue';
import type { Control, FieldValues, RegisterOptions } from './types';

const props = defineProps<{ control: Control<T>; name: string; rules?: RegisterOptions<T> }>();
const snapshot = shallowRef(props.control._control.getSnapshot());
watch(
  () => [props.control._control, props.name] as const,
  ([instance, name], _, clean) => {
    instance.register(name, props.rules);
    snapshot.value = instance.getSnapshot();
    const unsubscribe = instance.subscribe(() => {
      snapshot.value = instance.getSnapshot();
    });
    clean(() => {
      unsubscribe();
      instance.unregister(name, !instance.options.shouldUnregister);
    });
  },
  { immediate: true },
);
watch(
  () => props.rules,
  (rules) => props.control._control.register(props.name, rules),
);
const field = computed(() => {
  void snapshot.value;
  const input = props.control._control.controller(props.name);
  return { ...input, modelValue: input.value, 'onUpdate:modelValue': input.onChange };
});
const fieldState = computed(() => ({
  error: snapshot.value.errors[props.name],
  isTouched: Boolean(snapshot.value.touchedFields[props.name]),
  isDirty: Boolean(snapshot.value.dirtyFields[props.name]),
}));
</script>

<template><slot :field="field" :field-state="fieldState" :form-state="snapshot" /></template>
