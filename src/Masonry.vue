<script lang="ts">
export type MasonryColumns = number | Record<number, number>;
export interface MasonryProps<T> {
  items?: T[];
  dataSource?: T[];
  itemKey?: (item: T, index: number) => string | number;
  columns?: MasonryColumns;
  gap?: number | [number, number];
  sequential?: boolean;
}
</script>

<script setup lang="ts" generic="T">
import './styles/theme.css';
import './styles/masonry.css';
import { ref, computed, watch, onMounted, onBeforeUnmount, onUpdated } from 'vue';
const props = withDefaults(defineProps<MasonryProps<T>>(), { columns: 3, gap: 16 });
const emit = defineEmits<{ layout: [{ columns: number; height: number }] }>();
const source = computed(() => props.dataSource ?? props.items);
const root = ref<HTMLElement>(),
  ready = ref(false),
  height = ref(0);
let observer: ResizeObserver | undefined;
let previous: HTMLElement[] = [];
let last: { columns: number; height: number } | undefined;
function layout() {
  if (!root.value) return;
  const width = root.value.clientWidth;
  const config = props.columns;
  const breakpoints =
    typeof config === 'object'
      ? Object.keys(config)
          .map(Number)
          .sort((a, b) => a - b)
      : [];
  const count = Math.max(
    1,
    typeof config === 'number'
      ? config
      : (config[breakpoints.filter((n) => n <= width).pop() ?? breakpoints[0]] ?? 1),
  );
  const [columnGap, rowGap] = Array.isArray(props.gap) ? props.gap : [props.gap, props.gap];
  const columnWidth = Math.max(0, (width - columnGap * (count - 1)) / count);
  const heights = Array<number>(count).fill(0);
  const children = Array.from(root.value.children).filter(
    (el): el is HTMLElement => el instanceof HTMLElement,
  );
  children.forEach((el, i) => {
    if (!previous.includes(el)) observer?.observe(el);
    el.classList.add('at-masonry__item');
    el.style.width = columnWidth + 'px';
    const column = props.sequential ? i % count : heights.indexOf(Math.min(...heights));
    el.style.transform = 'translate(' + column * (columnWidth + columnGap) + 'px, ' + heights[column] + 'px)';
    heights[column] += el.getBoundingClientRect().height + rowGap;
  });
  previous.filter((el) => !children.includes(el)).forEach((el) => observer?.unobserve(el));
  previous = children;
  ready.value = true;
  height.value = Math.max(0, Math.max(...heights) - rowGap);
  if (last?.height !== height.value || last.columns !== count) {
    last = { columns: count, height: height.value };
    emit('layout', last);
  }
}
onMounted(() => {
  if (typeof ResizeObserver !== 'undefined' && root.value) {
    observer = new ResizeObserver(layout);
    observer.observe(root.value);
  }
  layout();
});
onUpdated(layout);
watch(() => [props.columns, props.gap, props.sequential], layout, { flush: 'post', deep: true });
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <div
    ref="root"
    class="at-masonry"
    :class="{ 'at-masonry--ready': ready }"
    :style="{ height: ready ? height + 'px' : undefined }"
  >
    <template v-if="source"
      ><div v-for="(item, i) in source" :key="itemKey?.(item, i) ?? i" class="at-masonry__item">
        <slot name="item" :item="item" :index="i">{{ item }}</slot>
      </div></template
    >
    <slot v-else />
  </div>
</template>
