<script lang="ts">
export type StepStatus = 'wait' | 'process' | 'finish' | 'error';
export interface StepItem {
  title?: string;
  description?: string;
  status?: StepStatus;
  disabled?: boolean;
}
export interface StepsProps {
  items: StepItem[];
  current?: number;
  direction?: 'horizontal' | 'vertical';
  onChange?: (index: number) => void;
}
</script>

<script setup lang="ts">
import './styles/theme.css';
import './styles/steps.css';
import { computed } from 'vue';
import { useLocale } from './locale';
const props = withDefaults(defineProps<StepsProps>(), { current: 0, direction: 'horizontal' });
const locale = useLocale();
const active = computed(() => Math.max(0, Math.min(props.current, props.items.length - 1)));
const rows = computed(() =>
  props.items.map((item, i) => ({
    item,
    status: item.status ?? (i < active.value ? 'finish' : i === active.value ? 'process' : 'wait'),
  })),
);
</script>

<template>
  <ol class="at-steps" :class="'at-steps--' + direction" :aria-label="locale.t('steps.label')">
    <li
      v-for="({ item, status }, i) in rows"
      :key="i"
      class="at-steps__item"
      :class="['at-steps__item--' + status, { 'at-steps__item--current': i === active }]"
      :aria-current="i === active ? 'step' : undefined"
    >
      <component
        :is="onChange ? 'button' : 'div'"
        class="at-steps__action"
        :type="onChange ? 'button' : undefined"
        :disabled="onChange && item.disabled"
        @click="onChange?.(i)"
      >
        <span class="at-steps__indicator" aria-hidden="true">{{
          status === 'finish' ? '✓' : status === 'error' ? '!' : i + 1
        }}</span>
        <span class="at-steps__content"
          ><span class="at-steps__title"
            ><slot name="title" :item="item" :index="i">{{ item.title }}</slot></span
          >
          <span v-if="item.description || $slots.description" class="at-steps__description"
            ><slot name="description" :item="item" :index="i">{{ item.description }}</slot></span
          >
        </span>
      </component>
      <span v-if="i < items.length - 1" class="at-steps__connector" aria-hidden="true" />
    </li>
  </ol>
</template>
