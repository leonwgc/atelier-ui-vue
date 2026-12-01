<script setup lang="ts">
import './styles/theme.css';
import './styles/space.css';
import { onMounted, onBeforeUnmount, ref, shallowRef, useSlots, watchEffect } from 'vue';
import { cssLength } from './internal/layout';

const props = withDefaults(
  defineProps<{
    size?: number | string;
    direction?: 'horizontal' | 'vertical';
    wrap?: boolean;
    separator?: string;
  }>(),
  { size: 12, direction: 'horizontal' },
);
const slots = useSlots();
const root = ref<HTMLElement | null>(null);
const gaps = shallowRef<HTMLElement[]>([]);
const ready = ref(false);
onMounted(() => {
  ready.value = true;
});
onBeforeUnmount(() => {
  ready.value = false;
});

// Separators are inserted between the actual rendered elements, including multi-root children.
watchEffect((cleanup) => {
  const row = root.value;
  if (!row || !ready.value || (props.separator == null && !slots.separator)) return;
  const markers = new Map<Node, HTMLElement>();
  function sync() {
    if (!row) return;
    const children = Array.from(row.childNodes).filter((node) =>
      node.nodeType === Node.ELEMENT_NODE
        ? !(node as HTMLElement).hasAttribute('data-at-space-separator')
        : node.nodeType === Node.TEXT_NODE && !!node.textContent?.trim(),
    );
    const next = children.slice(1);
    for (const [child, marker] of markers) {
      if (!next.includes(child as ChildNode)) {
        marker.remove();
        markers.delete(child);
      }
    }
    for (const child of next) {
      let marker = markers.get(child);
      if (!marker) {
        marker = document.createElement('span');
        marker.setAttribute('aria-hidden', 'true');
        marker.dataset.atSpaceSeparator = '';
        markers.set(child, marker);
      }
      if (child.previousSibling !== marker) row.insertBefore(marker, child);
    }
    const targets = next.map((node) => markers.get(node)!);
    if (targets.some((el, i) => gaps.value[i] !== el) || gaps.value.length !== targets.length)
      gaps.value = targets;
  }
  sync();
  const observer = new MutationObserver(sync);
  observer.observe(row, { childList: true });
  cleanup(() => {
    observer.disconnect();
    markers.forEach((marker) => marker.remove());
    gaps.value = [];
  });
});
</script>

<template>
  <div
    ref="root"
    :class="['at-space', 'at-space--' + direction]"
    :style="{ gap: cssLength(size), flexWrap: wrap ? 'wrap' : 'nowrap' }"
  >
    <slot />
    <template v-if="separator != null || $slots.separator">
      <Teleport v-for="(gap, index) in gaps" :key="index" :to="gap"
        ><slot name="separator">{{ separator }}</slot></Teleport
      >
    </template>
  </div>
</template>
