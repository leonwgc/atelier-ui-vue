<script setup lang="ts">
import './styles/theme.css';
import './styles/badge.css';
import { computed } from 'vue';
import { useLocale } from './locale';
const props = withDefaults(
  defineProps<{
    count?: number | string;
    dot?: boolean;
    overflowCount?: number;
    showZero?: boolean;
    status?: 'default' | 'success' | 'processing' | 'warning' | 'error';
    text?: string;
  }>(),
  { overflowCount: 99 },
);
const { t } = useLocale();
const display = computed(() =>
  typeof props.count === 'number' && props.count > props.overflowCount
    ? props.overflowCount + '+'
    : props.count,
);
const visible = computed(
  () =>
    props.dot ||
    (props.count != null && (props.showZero || typeof props.count !== 'number' || props.count > 0)),
);
</script>

<template>
  <span v-if="!$slots.default" class="at-badge__standalone">
    <i class="at-badge__status" :class="`at-badge__status--${status ?? 'default'}`" /><slot name="text">{{
      text ?? count
    }}</slot>
  </span>
  <span v-else class="at-badge"
    ><slot />
    <sup
      v-if="visible || $slots.count"
      class="at-badge__count"
      :class="[status && `at-badge__count--${status}`, { 'at-badge__count--dot': dot }]"
      :aria-label="dot ? t('badge.new') : t('badge.count', { count: String(display ?? '') })"
    >
      <slot v-if="!dot" name="count">{{ display }}</slot>
    </sup>
  </span>
</template>
