<script lang="ts">
export interface AnchorItem {
  key?: string;
  href: string;
  title?: string;
  children?: AnchorItem[];
}
export interface AnchorProps {
  items: AnchorItem[];
  offsetTop?: number;
  bounds?: number;
  targetOffset?: number;
  direction?: 'vertical' | 'horizontal';
  affix?: boolean;
  getContainer?: () => HTMLElement | Window;
  replace?: boolean;
}
</script>

<script setup lang="ts">
import './styles/theme.css';
import './styles/anchor.css';
import { computed, ref, watch, watchEffect, onMounted, nextTick, type CSSProperties } from 'vue';
import { useLocale } from './locale';
import AnchorLinks from './internal/AnchorLinks.vue';
const props = withDefaults(defineProps<AnchorProps>(), {
  offsetTop: 0,
  bounds: 5,
  direction: 'vertical',
  affix: true,
});
const emit = defineEmits<{ change: [string]; click: [MouseEvent, AnchorItem] }>();
const locale = useLocale(),
  root = ref<HTMLElement>(),
  active = ref(''),
  ink = ref<CSSProperties>();
let lock = 0;
function flatten(items: AnchorItem[]): AnchorItem[] {
  return items.flatMap((item) => [item, ...flatten(item.children ?? [])]);
}
const anchors = computed(() => flatten(props.items));
function target(href: string) {
  if (!href.startsWith('#') || href.length < 2) return null;
  try {
    return document.getElementById(decodeURIComponent(href.slice(1)));
  } catch {
    return null;
  }
}
const container = () => props.getContainer?.() ?? window;
const top = (el: HTMLElement | Window) => (el instanceof Window ? 0 : el.getBoundingClientRect().top);
function measureInk() {
  const el = root.value?.querySelector<HTMLElement>('.at-anchor__link--active');
  ink.value = !el
    ? undefined
    : props.direction === 'vertical'
      ? { top: el.offsetTop + 'px', height: el.offsetHeight + 'px' }
      : { left: el.offsetLeft + 'px', width: el.offsetWidth + 'px' };
}
function update() {
  if (Date.now() < lock) return;
  const origin = top(container());
  let best = -Infinity,
    href = '';
  for (const item of anchors.value) {
    const el = target(item.href);
    if (!el) continue;
    const y = el.getBoundingClientRect().top - origin;
    if (y <= props.offsetTop + props.bounds && y > best) {
      best = y;
      href = item.href;
    }
  }
  if (active.value !== href) {
    active.value = href;
    emit('change', href);
  }
}
onMounted(() => {
  watchEffect((cleanup) => {
    const el = container();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    cleanup(() => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    });
  });
  watch([active, () => props.direction, anchors], () => nextTick(measureInk), { immediate: true });
});
function jump(event: MouseEvent, item: AnchorItem) {
  emit('click', event, item);
  if (event.defaultPrevented) return;
  const node = target(item.href);
  if (!node) return;
  event.preventDefault();
  const el = container();
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollTo({
    top:
      node.getBoundingClientRect().top -
      top(el) +
      (el instanceof Window ? el.scrollY : el.scrollTop) -
      (props.targetOffset ?? props.offsetTop),
    behavior: reduced ? 'auto' : 'smooth',
  });
  lock = Date.now() + (reduced ? 0 : 500);
  active.value = item.href;
  emit('change', item.href);
  if (props.replace) window.history.replaceState(null, '', item.href);
  else window.history.pushState(null, '', item.href);
}
</script>

<template>
  <nav
    ref="root"
    class="at-anchor"
    :class="['at-anchor--' + direction, { 'at-anchor--affix': affix }]"
    :aria-label="locale.t('anchor.label')"
    :style="affix ? { top: offsetTop + 'px' } : undefined"
  >
    <span
      class="at-anchor__ink"
      :class="{ 'at-anchor__ink--visible': ink }"
      :style="ink"
      aria-hidden="true"
    />
    <AnchorLinks :items="items" :depth="0" :active="active" :direction="direction" :jump="jump"
      ><template v-if="$slots.title" #title="args"><slot name="title" v-bind="args" /></template
    ></AnchorLinks>
  </nav>
</template>
