<script setup lang="ts">
import '../styles/field.css';
defineProps<{ id: string; label?: string; hint?: string; error?: string; as?: 'span' | 'div' }>();
</script>

<template>
  <component :is="as ?? 'div'" class="at-field">
    <label v-if="label" :id="id + '-label'" class="at-field__label" :for="id">{{ label }}</label>
    <slot />
    <span v-if="error" :id="id + '-description'" class="at-field__error" role="alert">{{ error }}</span>
    <span v-else-if="hint" :id="id + '-description'" class="at-field__hint">{{ hint }}</span>
  </component>
</template>
