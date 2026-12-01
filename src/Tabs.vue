<script lang="ts">
export interface TabItem {
  key: string;
  label?: string;
  children?: string;
  disabled?: boolean;
}
export interface TabsProps {
  items: TabItem[];
  modelValue?: string;
  activeKey?: string;
  defaultActiveKey?: string;
  orientation?: 'horizontal' | 'vertical';
}
</script>

<script setup lang="ts">
import './styles/theme.css';
import './styles/tabs.css';
import { computed } from 'vue';
import { dataId, useDataState } from './internal/data-state';
const props = withDefaults(defineProps<TabsProps>(), { orientation: 'horizontal' });
const emit = defineEmits<{ 'update:modelValue': [string]; 'update:activeKey': [string]; change: [string] }>();
const id = dataId('tab');
const enabled = computed(() => props.items.filter((item) => !item.disabled));
const current = useDataState(
  () => props.modelValue ?? props.activeKey,
  props.defaultActiveKey ?? enabled.value[0]?.key ?? '',
  (key) => {
    emit('update:modelValue', key);
    emit('update:activeKey', key);
    emit('change', key);
  },
);
const selected = computed(() => enabled.value.find((item) => item.key === current.value) ?? enabled.value[0]);
function keydown(event: KeyboardEvent) {
  const vertical = props.orientation === 'vertical';
  const next = vertical ? 'ArrowDown' : 'ArrowRight';
  const prev = vertical ? 'ArrowUp' : 'ArrowLeft';
  if (![next, prev, 'Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  const n = enabled.value.length;
  const i = enabled.value.findIndex((item) => item.key === selected.value?.key);
  const index =
    event.key === 'Home' ? 0 : event.key === 'End' ? n - 1 : (i + n + (event.key === next ? 1 : -1)) % n;
  const item = enabled.value[index];
  if (item) {
    current.value = item.key;
    document.getElementById(id + '-' + item.key)?.focus();
  }
}
</script>

<template>
  <div class="at-tabs" :class="{ 'at-tabs--vertical': orientation === 'vertical' }">
    <div class="at-tabs__list" role="tablist" :aria-orientation="orientation">
      <button
        v-for="item in items"
        :id="id + '-' + item.key"
        :key="item.key"
        type="button"
        role="tab"
        class="at-tabs__tab"
        :aria-selected="selected?.key === item.key"
        :aria-controls="id + '-panel-' + item.key"
        :tabindex="selected?.key === item.key ? 0 : -1"
        :disabled="item.disabled"
        @click="current = item.key"
        @keydown="keydown"
      >
        <slot name="label" :item="item">{{ item.label }}</slot>
      </button>
    </div>
    <div
      v-if="selected"
      :id="id + '-panel-' + selected.key"
      role="tabpanel"
      :aria-labelledby="id + '-' + selected.key"
      class="at-tabs__panel"
    >
      <slot name="panel" :item="selected">{{ selected.children }}</slot>
    </div>
  </div>
</template>
