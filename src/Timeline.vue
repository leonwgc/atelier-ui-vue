<script lang="ts">
export interface TimelineItem {
  key: string;
  content?: string;
  label?: string;
  color?: string;
}
export interface TimelineProps {
  items: TimelineItem[];
  pending?: string;
}
</script>

<script setup lang="ts">
import './styles/theme.css';
import './styles/timeline.css';
defineProps<TimelineProps>();
</script>

<template>
  <ol class="at-timeline">
    <li v-for="(item, i) in items" :key="item.key" class="at-timeline__item">
      <span
        class="at-timeline__dot"
        aria-hidden="true"
        :style="{ backgroundColor: item.color, borderColor: item.color }"
      />
      <div class="at-timeline__body">
        <time v-if="item.label || $slots.label" class="at-timeline__label"
          ><slot name="label" :item="item">{{ item.label }}</slot></time
        >
        <div class="at-timeline__content">
          <slot name="item" :item="item">{{ item.content }}</slot>
        </div>
      </div>
      <span
        v-if="i < items.length - 1 || pending || $slots.pending"
        class="at-timeline__line"
        aria-hidden="true"
      />
    </li>
    <li v-if="pending || $slots.pending" class="at-timeline__item at-timeline__item--pending">
      <span class="at-timeline__dot" aria-hidden="true" />
      <div class="at-timeline__content">
        <slot name="pending">{{ pending }}</slot>
      </div>
    </li>
  </ol>
</template>
