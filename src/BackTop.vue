<script setup lang="ts">
import './styles/theme.css';
import './styles/float-button.css';
import { ref, watch, onBeforeUnmount } from 'vue';
import FloatButton from './FloatButton.vue';
import { useLocale } from './locale';
import { useClient } from './internal/overlayLifecycle';
import type { FloatButtonShape, FloatButtonType } from './internal/layout';
const props = withDefaults(
  defineProps<{
    visibilityHeight?: number;
    target?: () => HTMLElement | Window | null;
    duration?: number;
    icon?: string;
    tooltip?: string;
    inline?: boolean;
    shape?: FloatButtonShape;
    type?: FloatButtonType;
    htmlType?: 'button' | 'submit' | 'reset';
    badge?: { count?: number; dot?: boolean; overflowCount?: number };
    description?: string;
  }>(),
  { visibilityHeight: 400, duration: 450, inline: undefined },
);
const emit = defineEmits<{ (e: 'click'): void }>();
const pack = useLocale();
const visible = ref(false);
const mounted = useClient();
const target = () => props.target?.() ?? window;
watch(
  [mounted, () => (mounted.value ? target() : undefined), () => props.visibilityHeight],
  ([ready, box], _, cleanup) => {
    if (!ready || !box) return;
    const update = () => {
      visible.value = (box instanceof Window ? box.scrollY : box.scrollTop) > props.visibilityHeight;
    };
    update();
    box.addEventListener('scroll', update, { passive: true });
    cleanup(() => box.removeEventListener('scroll', update));
  },
);
let animation = 0;
onBeforeUnmount(() => {
  if (animation) cancelAnimationFrame(animation);
});
function scrollToTop() {
  const box = target();
  if (animation) cancelAnimationFrame(animation);
  const start = box instanceof Window ? box.scrollY : box.scrollTop;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || props.duration <= 0)
    box.scrollTo({ top: 0 });
  else {
    const begin = performance.now();
    const frame = (now: number) => {
      const progress = Math.min(1, (now - begin) / props.duration);
      box.scrollTo({ top: start * Math.pow(1 - progress, 3) });
      if (progress < 1) animation = requestAnimationFrame(frame);
    };
    animation = requestAnimationFrame(frame);
  }
  emit('click');
}
</script>

<template>
  <FloatButton
    class="at-back-top"
    :class="{ 'at-back-top--visible': visible }"
    :shape="shape"
    :type="type"
    :html-type="htmlType"
    :badge="badge"
    :inline="inline"
    :description="description"
    :tooltip="tooltip ?? pack.t('backTop.label')"
    :aria-hidden="!visible"
    :tabindex="visible ? 0 : -1"
    @click="scrollToTop"
  >
    <template v-if="$slots.description" #description><slot name="description" /></template>
    <template #icon
      ><slot name="icon"
        ><template v-if="icon">{{ icon }}</template
        ><svg
          v-else
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M12 19V6M5 12l7-7 7 7" /></svg></slot
    ></template>
  </FloatButton>
</template>
