<script lang="ts">
export interface CollapseItem {
  key: string;
  title?: string;
  children?: string;
  disabled?: boolean;
}
export interface CollapseProps {
  items: CollapseItem[];
  accordion?: boolean;
  activeKey?: string | string[];
  modelValue?: string | string[];
  defaultActiveKey?: string | string[];
}
</script>

<script setup lang="ts">
import './styles/theme.css';
import './styles/collapse.css';
import { computed } from 'vue';
import { dataId, useDataState } from './internal/data-state';
const props = defineProps<CollapseProps>();
type Keys = string | string[];
const emit = defineEmits<{ 'update:modelValue': [Keys]; 'update:activeKey': [Keys]; change: [Keys] }>();
const id = dataId('collapse');
const current = useDataState<Keys>(
  () => props.modelValue ?? props.activeKey,
  props.defaultActiveKey ?? (props.accordion ? '' : []),
  (keys) => {
    emit('update:modelValue', keys);
    emit('update:activeKey', keys);
    emit('change', keys);
  },
);
const keys = computed(() =>
  Array.isArray(current.value) ? current.value : current.value ? [current.value] : [],
);
function toggle(key: string) {
  const next = keys.value.includes(key)
    ? keys.value.filter((item) => item !== key)
    : props.accordion
      ? [key]
      : [...keys.value, key];
  current.value = props.accordion ? (next[0] ?? '') : next;
}
</script>

<template>
  <div class="at-collapse">
    <section v-for="item in items" :key="item.key" class="at-collapse__item">
      <h3 class="at-collapse__heading">
        <button
          :id="id + '-' + item.key + '-trigger'"
          class="at-collapse__trigger"
          type="button"
          :aria-expanded="keys.includes(item.key)"
          :aria-controls="id + '-' + item.key"
          :disabled="item.disabled"
          @click="toggle(item.key)"
        >
          <span
            ><slot name="title" :item="item">{{ item.title }}</slot></span
          ><span class="at-collapse__chevron" aria-hidden="true">⌄</span>
        </button>
      </h3>
      <div
        v-if="keys.includes(item.key)"
        :id="id + '-' + item.key"
        class="at-collapse__panel"
        role="region"
        :aria-labelledby="id + '-' + item.key + '-trigger'"
      >
        <slot name="panel" :item="item">{{ item.children }}</slot>
      </div>
    </section>
  </div>
</template>
