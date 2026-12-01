<script setup lang="ts">
import './styles/theme.css';
import './styles/transition.css';
import {
  computed,
  inject,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  useSlots,
  watch,
  watchEffect,
} from 'vue';
import {
  groupKey,
  groupLeaves,
  type TransitionAnimation,
  type TransitionClassNames,
  type TransitionStatus,
} from './internal/transition';
const props = withDefaults(
  defineProps<{
    in?: boolean;
    timeout?: number;
    appear?: boolean;
    mountOnEnter?: boolean;
    unmountOnExit?: boolean;
    animation?: TransitionAnimation;
    classNames?: TransitionClassNames;
    childrenClassName?: string;
    exit?: string;
    onEnter?: (node: HTMLDivElement) => void;
    onEntered?: (node: HTMLDivElement) => void;
    onExit?: (node: HTMLDivElement) => void;
    onExited?: (node: HTMLDivElement) => void;
  }>(),
  { in: true, timeout: 200, appear: undefined, mountOnEnter: true, unmountOnExit: true, animation: 'fade' },
);
const grouped = inject(groupKey, false);
const appear = props.appear ?? grouped;
const status = ref<TransitionStatus>(props.in ? (appear ? 'entering' : 'entered') : 'exited');
const mounted = ref(props.in || !props.mountOnEnter);
const hasEntered = ref(props.in);
const node = ref<HTMLDivElement | null>(null);
const slots = useSlots();
const snapshot = computed(
  () => !props.in && hasEntered.value && Boolean(slots.exit || props.exit !== undefined),
);
function statusClass(value: TransitionStatus) {
  return typeof props.classNames === 'string'
    ? props.classNames
      ? props.classNames + '-' + value
      : ''
    : (props.classNames?.[value] ?? '');
}
const extra = computed(() => statusClass(status.value));
let timer: number | undefined;
let revision = 0;
const delay = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : Math.max(0, props.timeout);
async function start(enter: boolean) {
  const current = ++revision;
  clearTimeout(timer);
  if (enter) {
    mounted.value = true;
    hasEntered.value = true;
  }
  status.value = enter ? 'entering' : 'exiting';
  await nextTick();
  if (current !== revision || !node.value) return;
  (enter ? props.onEnter : props.onExit)?.(node.value);
  timer = window.setTimeout(() => {
    status.value = enter ? 'entered' : 'exited';
    if (node.value) (enter ? props.onEntered : props.onExited)?.(node.value);
  }, delay());
}
onMounted(() => {
  if (props.in && appear) void start(true);
  watch(
    () => [props.in, props.timeout],
    () => start(props.in),
  );
  watchEffect(() => {
    const element = node.value;
    if (!grouped || !element) return;
    groupLeaves.set(element, (done) => {
      element.classList.remove('at-transition--entered', 'at-transition--entering');
      element.classList.add('at-transition--exiting');
      if (extra.value) element.classList.remove(...extra.value.split(/\s+/).filter(Boolean));
      const exitingClass = statusClass('exiting');
      if (exitingClass) element.classList.add(...exitingClass.split(/\s+/).filter(Boolean));
      const exitContent = element.querySelector<HTMLElement>(':scope > [data-at-exit]');
      if (exitContent) {
        element.inert = true;
        element.setAttribute('aria-hidden', 'true');
        element.firstElementChild?.setAttribute('hidden', '');
        exitContent.hidden = false;
      }
      props.onExit?.(element);
      window.setTimeout(() => {
        props.onExited?.(element);
        done();
      }, delay());
    });
  });
});
onBeforeUnmount(() => {
  revision++;
  clearTimeout(timer);
});
</script>

<template>
  <div
    v-if="mounted && !(unmountOnExit && status === 'exited')"
    ref="node"
    class="at-transition"
    :class="[`at-transition--${animation}`, `at-transition--${status}`, extra]"
    :style="{ '--at-transition-duration': Math.max(0, timeout) + 'ms' }"
    :inert="snapshot"
    :aria-hidden="snapshot || status === 'exited' ? true : undefined"
  >
    <div class="at-transition__content" :class="childrenClassName">
      <slot v-if="snapshot" name="exit">{{ exit }}</slot
      ><slot v-else />
    </div>
    <div
      v-if="grouped && !snapshot && ($slots.exit || exit !== undefined)"
      data-at-exit
      hidden
      class="at-transition__content"
      :class="childrenClassName"
    >
      <slot name="exit">{{ exit }}</slot>
    </div>
  </div>
</template>
