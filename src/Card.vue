<script setup lang="ts">
import './styles/theme.css';
import './styles/card.css';
import Skeleton from './Skeleton.vue';
const props = withDefaults(
  defineProps<{
    title?: string;
    extra?: string;
    loading?: boolean;
    hoverable?: boolean;
    bordered?: boolean;
  }>(),
  { bordered: true },
);
</script>

<template>
  <div class="at-card" :class="{ 'at-card--hoverable': hoverable, 'at-card--borderless': !bordered }">
    <div v-if="title || extra || $slots.title || $slots.extra" class="at-card__header">
      <h3 v-if="title || $slots.title">
        <slot name="title">{{ title }}</slot>
      </h3>
      <div v-if="extra || $slots.extra" class="at-card__extra">
        <slot name="extra">{{ extra }}</slot>
      </div>
    </div>
    <div v-if="$slots.cover" class="at-card__cover"><slot name="cover" /></div>
    <div class="at-card__body"><Skeleton v-if="loading" active /><slot v-else /></div>
    <div v-if="$slots.actions" class="at-card__actions"><slot name="actions" /></div>
  </div>
</template>
