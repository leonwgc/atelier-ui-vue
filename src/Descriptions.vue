<script lang="ts">
export interface DescriptionItem {
  key: string;
  label?: string;
  children?: string | number;
}
export interface DescriptionsProps {
  title?: string;
  items: DescriptionItem[];
  column?: number;
  bordered?: boolean;
}
</script>

<script setup lang="ts">
import './styles/theme.css';
import './styles/descriptions.css';
import { computed } from 'vue';
const props = withDefaults(defineProps<DescriptionsProps>(), { column: 3 });
const columns = computed(() =>
  Number.isFinite(props.column) ? Math.max(1, Math.min(6, Math.floor(props.column))) : 3,
);
</script>

<template>
  <div class="at-descriptions" :class="{ 'at-descriptions--bordered': bordered }">
    <h3 v-if="title || $slots.title" class="at-descriptions__title">
      <slot name="title">{{ title }}</slot>
    </h3>
    <dl
      class="at-descriptions__list"
      :style="{ gridTemplateColumns: 'repeat(' + columns + ', minmax(0, 1fr))' }"
    >
      <div v-for="item in items" :key="item.key" class="at-descriptions__item">
        <dt>
          <slot name="label" :item="item">{{ item.label }}</slot>
        </dt>
        <dd>
          <slot name="item" :item="item">{{ item.children }}</slot>
        </dd>
      </div>
    </dl>
  </div>
</template>
