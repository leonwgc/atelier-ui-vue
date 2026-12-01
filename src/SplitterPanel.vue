<script lang="ts">
export interface SplitterPanelProps {
  size?: number | string;
  defaultSize?: number | string;
  min?: number | string;
  max?: number | string;
  resizable?: boolean;
  collapsible?: boolean | { start?: boolean; end?: boolean };
}
</script>

<script setup lang="ts">
import './styles/theme.css';
import './styles/splitter.css';
import { computed, inject, onMounted, onBeforeUnmount, ref } from 'vue';
import { splitKey } from './internal/splitter';
import { dataId } from './internal/data-state';
import DataChevron from './internal/DataChevron.vue';
import { useLocale } from './locale';
defineOptions({ inheritAttrs: false });
const props = withDefaults(defineProps<SplitterPanelProps>(), { resizable: true });
const ctx = inject(splitKey, null),
  locale = useLocale(),
  el = ref<HTMLElement>(),
  id = dataId('splitter-panel');
let remove: (() => void) | undefined;
onMounted(() => {
  if (el.value) remove = ctx?.register({ id, el: el.value, props });
});
onBeforeUnmount(() => remove?.());
const i = computed(() => ctx?.index(id) ?? -1),
  next = computed(() => ctx?.next(i.value)),
  sizePx = computed(() => ctx?.size(i.value)),
  horizontal = computed(() => ctx?.horizontal());
const resizable = computed(() => props.resizable && next.value?.resizable !== false);
const start = computed(
  () => props.collapsible === true || (typeof props.collapsible === 'object' && props.collapsible.end),
);
const end = computed(
  () =>
    next.value?.collapsible === true ||
    (typeof next.value?.collapsible === 'object' && next.value.collapsible.start),
);
function rotation(index: number) {
  return horizontal.value
    ? ctx?.collapsed(index)
      ? 'rotate(180deg)'
      : undefined
    : ctx?.collapsed(index)
      ? 'rotate(-90deg)'
      : 'rotate(90deg)';
}
</script>

<template>
  <div
    ref="el"
    v-bind="$attrs"
    class="at-splitter__panel"
    :class="{ 'at-splitter__panel--collapsed': ctx?.collapsed(i) }"
    :style="
      sizePx != null
        ? { flex: '0 0 ' + sizePx + 'px', [horizontal ? 'width' : 'height']: sizePx + 'px' }
        : undefined
    "
  >
    <slot />
  </div>
  <div
    v-if="ctx && next"
    class="at-splitter__bar"
    :class="{ 'at-splitter__bar--static': !resizable, 'at-splitter__bar--active': ctx.active(i) }"
    role="separator"
    :aria-orientation="horizontal ? 'vertical' : 'horizontal'"
    :aria-valuenow="ctx.total() ? Math.round(((sizePx ?? 0) / ctx.total()) * 100) : undefined"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-label="locale.t('splitter.resize', { first: i + 1, second: i + 2 })"
    :tabindex="resizable ? 0 : -1"
    @pointerdown="resizable && ctx.down(i, $event)"
    @keydown="resizable && ctx.key(i, $event)"
  >
    <span v-if="start || end" class="at-splitter__collapse">
      <button
        v-if="start"
        type="button"
        class="at-splitter__collapse-button"
        :aria-label="locale.t(ctx.collapsed(i) ? 'splitter.expand' : 'splitter.collapseStart')"
        @pointerdown.stop
        @click="ctx.toggle(i, 'start')"
      >
        <DataChevron direction="left" :size="12" :style="{ transform: rotation(i) }" />
      </button>
      <button
        v-if="end"
        type="button"
        class="at-splitter__collapse-button"
        :aria-label="locale.t(ctx.collapsed(i + 1) ? 'splitter.expand' : 'splitter.collapseEnd')"
        @pointerdown.stop
        @click="ctx.toggle(i, 'end')"
      >
        <DataChevron direction="right" :size="12" :style="{ transform: rotation(i + 1) }" />
      </button> </span
    ><span v-else class="at-splitter__grip" aria-hidden="true" />
  </div>
</template>
