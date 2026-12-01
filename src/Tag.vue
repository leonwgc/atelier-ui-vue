<script setup lang="ts">
import './styles/theme.css';
import './styles/tag.css';
import { useLocale } from './locale';
const props = withDefaults(
  defineProps<{
    variant?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
    closable?: boolean;
  }>(),
  { variant: 'neutral' },
);
const { t } = useLocale();
defineEmits<{ (e: 'close'): void }>();
</script>

<template>
  <span class="at-tag" :class="`at-tag--${variant}`"
    ><slot />
    <button
      v-if="closable"
      type="button"
      class="at-tag__close"
      :aria-label="t('tag.remove')"
      @click="$emit('close')"
    >
      ×
    </button>
  </span>
</template>
