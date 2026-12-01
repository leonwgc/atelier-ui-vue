<script setup lang="ts">
import './styles/theme.css';
import './styles/alert.css';
import { ref } from 'vue';
import { useLocale } from './locale';
const props = withDefaults(
  defineProps<{
    variant?: 'info' | 'success' | 'warning' | 'error';
    title?: string;
    closable?: boolean;
  }>(),
  { variant: 'info' },
);
const emit = defineEmits<{ (e: 'close'): void }>();
const { t } = useLocale();
const visible = ref(true);
const icons = { info: 'i', success: '✓', warning: '!', error: '×' };
function close() {
  visible.value = false;
  emit('close');
}
</script>

<template>
  <div
    v-if="visible"
    class="at-alert"
    :class="`at-alert--${variant}`"
    :role="variant === 'error' ? 'alert' : 'status'"
  >
    <span class="at-alert__icon" aria-hidden="true">{{ icons[variant] }}</span>
    <div class="at-alert__content">
      <strong v-if="title || $slots.title" class="at-alert__title"
        ><slot name="title">{{ title }}</slot></strong
      >
      <div v-if="$slots.default" class="at-alert__description"><slot /></div>
    </div>
    <div v-if="$slots.action" class="at-alert__action"><slot name="action" /></div>
    <button
      v-if="closable"
      type="button"
      class="at-alert__close"
      :aria-label="t('common.closeMessage')"
      @click="close"
    >
      ×
    </button>
  </div>
</template>
