<script lang="ts">
export interface ListyRef {
  scrollTo: (index: number, align?: 'start' | 'center' | 'end') => void;
  scrollToTop: () => void;
}
export interface ListyProps<T> {
  items: T[];
  itemKey?: (item: T, index: number) => string | number;
  height?: number;
  itemHeight?: number;
  dynamicHeight?: boolean;
  overscan?: number;
  endReachedThreshold?: number;
  emptyText?: string;
  footer?: string;
  split?: boolean;
}
</script>

<script setup lang="ts" generic="T">
import './styles/theme.css';
import './styles/listy.css';
import { computed, ref, watch, shallowRef } from 'vue';
import { useLocale } from './locale';
const props = withDefaults(defineProps<ListyProps<T>>(), {
  height: 320,
  itemHeight: 44,
  overscan: 4,
  endReachedThreshold: 120,
  split: true,
});
const emit = defineEmits<{ endReached: []; visibleRangeChange: [{ start: number; end: number }] }>();
const locale = useLocale(),
  viewport = ref<HTMLElement>(),
  scrollTop = ref(0);
const heights = shallowRef<Record<number, number>>({});
let endFired = false;
watch(
  () => props.items,
  () => {
    heights.value = {};
  },
);
watch(
  () => props.items.length,
  () => {
    endFired = false;
  },
);
const offsets = computed(() => {
  const values = [0];
  props.items.forEach((_, i) =>
    values.push(
      values[i] + (props.dynamicHeight ? (heights.value[i] ?? props.itemHeight) : props.itemHeight),
    ),
  );
  return values;
});
function find(offset: number) {
  let low = 0,
    high = props.items.length - 1;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (offsets.value[mid + 1] <= offset) low = mid + 1;
    else high = mid;
  }
  return low;
}
const start = computed(() => Math.max(0, find(scrollTop.value) - props.overscan));
const end = computed(() =>
  Math.min(props.items.length, find(scrollTop.value + props.height) + 1 + props.overscan),
);
watch([start, end], ([start, end]) => emit('visibleRangeChange', { start, end }), { immediate: true });
function measure(index: number, el: unknown) {
  if (!props.dynamicHeight || !(el instanceof HTMLElement)) return;
  const h = el.getBoundingClientRect().height;
  if (Math.abs((heights.value[index] ?? props.itemHeight) - h) >= 0.5)
    heights.value = { ...heights.value, [index]: h };
}
function scroll() {
  if (!viewport.value) return;
  const { scrollTop: top, clientHeight, scrollHeight } = viewport.value;
  scrollTop.value = top;
  if (!endFired && top + clientHeight >= scrollHeight - props.endReachedThreshold) {
    endFired = true;
    emit('endReached');
  }
}
function scrollTo(index: number, align: 'start' | 'center' | 'end' = 'start') {
  const i = Math.max(0, Math.min(index, props.items.length - 1)),
    top = offsets.value[i] ?? 0;
  const remaining = props.height - ((offsets.value[i + 1] ?? top + props.itemHeight) - top);
  viewport.value?.scrollTo({
    top: Math.max(0, top - (align === 'center' ? remaining / 2 : align === 'end' ? remaining : 0)),
  });
}
defineExpose({ scrollTo, scrollToTop: () => viewport.value?.scrollTo({ top: 0 }) });
</script>

<template>
  <div class="at-listy" :class="{ 'at-listy--split': split }" :style="{ height: height + 'px' }">
    <div ref="viewport" class="at-listy__viewport" role="list" @scroll="scroll">
      <div v-if="!items.length" class="at-listy__empty">
        <slot name="empty">{{ emptyText ?? locale.t('common.noData') }}</slot>
      </div>
      <div v-else class="at-listy__spacer" :style="{ height: offsets[items.length] + 'px' }">
        <div
          v-for="(item, offset) in items.slice(start, end)"
          :key="itemKey?.(item, start + offset) ?? start + offset"
          :ref="(el) => measure(start + offset, el)"
          role="listitem"
          class="at-listy__item"
          :data-index="start + offset"
          :style="{
            transform: 'translateY(' + offsets[start + offset] + 'px)',
            height: dynamicHeight ? undefined : itemHeight + 'px',
          }"
        >
          <slot name="item" :item="item" :index="start + offset">{{ item }}</slot>
        </div>
      </div>
      <div v-if="footer || $slots.footer" class="at-listy__footer">
        <slot name="footer">{{ footer }}</slot>
      </div>
    </div>
  </div>
</template>
