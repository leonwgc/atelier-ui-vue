<script setup lang="ts">
import './styles/theme.css';
import './styles/segmented.css';
import { ref, computed, watchPostEffect, onMounted, onBeforeUnmount, type CSSProperties } from 'vue';
import { useInputModel, type FieldSize } from './internal/input-state';
import type { SegmentedOption } from './internal/choice';
import { useLocale } from './locale';
const p = withDefaults(
  defineProps<{
    options: Array<string | SegmentedOption>;
    modelValue?: string;
    defaultValue?: string;
    size?: FieldSize;
    block?: boolean;
    disabled?: boolean;
    vertical?: boolean;
    shape?: 'default' | 'round';
    label?: string;
  }>(),
  { size: 'md', shape: 'default' },
);
const emit = defineEmits<{ 'update:modelValue': [value: string]; change: [value: string] }>();
const { t } = useLocale(),
  root = ref<HTMLDivElement | null>(null),
  thumb = ref<CSSProperties | null>(null);
const items = computed<SegmentedOption[]>(() =>
  p.options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o)),
);
const current = useInputModel(
  () => p.modelValue,
  p.defaultValue ?? items.value.find((i) => !i.disabled)?.value ?? '',
  (v) => {
    emit('update:modelValue', v);
    emit('change', v);
  },
);
function measure() {
  const el = root.value,
    target = el?.querySelector<HTMLElement>('[aria-checked=true]');
  thumb.value =
    el && target
      ? {
          transform:
            'translate(' +
            (target.offsetLeft - el.clientLeft) +
            'px, ' +
            (target.offsetTop - el.clientTop) +
            'px)',
          width: target.offsetWidth + 'px',
          height: target.offsetHeight + 'px',
        }
      : null;
}
watchPostEffect(() => {
  void current.value;
  void items.value;
  void p.size;
  void p.block;
  void p.vertical;
  measure();
});
let observer: ResizeObserver | undefined;
onMounted(() => {
  if (root.value && typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(measure);
    observer.observe(root.value);
  }
});
onBeforeUnmount(() => observer?.disconnect());
function key(e: KeyboardEvent) {
  if (p.disabled || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key))
    return;
  e.preventDefault();
  const enabled = items.value.filter((i) => !i.disabled),
    len = enabled.length;
  if (!len) return;
  const at = enabled.findIndex((i) => i.value === current.value),
    idx =
      e.key === 'Home'
        ? 0
        : e.key === 'End'
          ? len - 1
          : (at + (['ArrowRight', 'ArrowDown'].includes(e.key) ? 1 : -1) + len) % len;
  current.value = enabled[idx].value;
  root.value?.querySelectorAll('button')[items.value.indexOf(enabled[idx])]?.focus();
}
</script>

<template>
  <div
    ref="root"
    role="radiogroup"
    :aria-label="label ?? t('segmented.label')"
    :aria-disabled="disabled || undefined"
    :class="[
      'at-segmented',
      'at-segmented--' + size,
      {
        'at-segmented--block': block,
        'at-segmented--disabled': disabled,
        'at-segmented--vertical': vertical,
        'at-segmented--round': shape === 'round',
      },
    ]"
    @keydown="key"
  >
    <span v-if="thumb" class="at-segmented__thumb" :style="thumb" aria-hidden="true" />
    <button
      v-for="(o, index) in items"
      :key="o.value"
      type="button"
      role="radio"
      :aria-checked="o.value === current"
      :tabindex="o.value === current || (index === 0 && !items.some((i) => i.value === current)) ? 0 : -1"
      :disabled="disabled || o.disabled"
      :class="['at-segmented__option', o.value === current && 'at-segmented__option--active']"
      @click="current = o.value"
      ><span v-if="o.icon || $slots.icon" class="at-segmented__icon"
        ><slot name="icon" :option="o">{{ o.icon }}</slot></span
      ><span class="at-segmented__label"
        ><slot name="option" :option="o">{{ o.label }}</slot></span
      ></button
    >
  </div>
</template>
