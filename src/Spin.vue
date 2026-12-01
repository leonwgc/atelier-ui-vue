<script setup lang="ts">
import './styles/theme.css';
import './styles/spin.css';
import { useLocale } from './locale';
const props = withDefaults(
  defineProps<{
    spinning?: boolean;
    size?: 'sm' | 'md' | 'lg';
    tip?: string;
  }>(),
  { spinning: true, size: 'md' },
);
const { t } = useLocale();
</script>

<template>
  <div v-if="$slots.default || spinning" :class="$slots.default ? 'at-spin-container' : 'at-spin-standalone'">
    <slot />
    <template v-if="spinning">
      <div v-if="$slots.default" class="at-spin-container__overlay">
        <span
          class="at-spin"
          :class="`at-spin--${size}`"
          role="status"
          :aria-label="tip ?? t('common.loading')"
          ><span /><span /><span /><span
        /></span>
        <span v-if="tip || $slots.tip" class="at-spin__tip"
          ><slot name="tip">{{ tip }}</slot></span
        >
      </div>
      <template v-else>
        <span
          class="at-spin"
          :class="`at-spin--${size}`"
          role="status"
          :aria-label="tip ?? t('common.loading')"
          ><span /><span /><span /><span
        /></span>
        <span v-if="tip || $slots.tip" class="at-spin__tip"
          ><slot name="tip">{{ tip }}</slot></span
        >
      </template>
    </template>
  </div>
</template>
