<script lang="ts">
export type CarouselEffect = 'slide' | 'fade';
export type DotPosition = 'bottom' | 'top' | 'left' | 'right';
export interface CarouselRef {
  next: () => void;
  prev: () => void;
  goTo: (index: number) => void;
}
export interface CarouselProps {
  items?: unknown[];
  autoplay?: boolean;
  autoplaySpeed?: number;
  pauseOnHover?: boolean;
  effect?: CarouselEffect;
  dots?: boolean;
  dotPosition?: DotPosition;
  arrows?: boolean;
  infinite?: boolean;
  draggable?: boolean;
  speed?: number;
  current?: number;
  modelValue?: number;
  defaultCurrent?: number;
  aspectRatio?: number;
  label?: string;
}
</script>

<script setup lang="ts">
import './styles/theme.css';
import './styles/carousel.css';
import { computed, ref, onMounted, onBeforeUnmount, watch, watchEffect, onUpdated } from 'vue';
import DataChevron from './internal/DataChevron.vue';
import { useLocale } from './locale';
import { useDataState } from './internal/data-state';
const props = withDefaults(defineProps<CarouselProps>(), {
  autoplaySpeed: 4000,
  pauseOnHover: true,
  effect: 'slide',
  dots: true,
  dotPosition: 'bottom',
  infinite: true,
  draggable: true,
  speed: 450,
  defaultCurrent: 0,
});
const emit = defineEmits<{
  change: [number];
  beforeChange: [number, number];
  afterChange: [number];
  'update:current': [number];
  'update:modelValue': [number];
}>();
const locale = useLocale(),
  track = ref<HTMLElement>(),
  count = ref(props.items?.length ?? 0);
const current = useDataState(
  () => props.current ?? props.modelValue,
  props.defaultCurrent,
  (n) => {
    emit('update:current', n);
    emit('update:modelValue', n);
    emit('change', n);
  },
);
const vertical = computed(() => props.dotPosition === 'left' || props.dotPosition === 'right');
const hover = ref(false),
  focus = ref(false),
  paused = computed(() => props.pauseOnHover && (hover.value || focus.value));
const offset = ref(0),
  drag = ref<{ origin: number; width: number }>();
const style = computed(() =>
  props.effect === 'slide'
    ? {
        transform:
          (vertical.value ? 'translateY' : 'translateX') +
          '(calc(' +
          -current.value * 100 +
          '% + ' +
          offset.value +
          'px))',
        transition: drag.value ? 'none' : 'transform ' + props.speed + 'ms var(--at-ease-emphasized)',
      }
    : undefined,
);
function goTo(index: number) {
  const n = count.value;
  if (!n) return;
  const to = props.infinite ? ((index % n) + n) % n : Math.max(0, Math.min(n - 1, index));
  if (to === current.value) return;
  emit('beforeChange', current.value, to);
  current.value = to;
}
const next = () => goTo(current.value + 1),
  prev = () => goTo(current.value - 1);
defineExpose({ next, prev, goTo });
function sync() {
  if (!track.value) return;
  const slides = Array.from(track.value.children).filter(
    (el): el is HTMLElement => el instanceof HTMLElement,
  );
  count.value = slides.length;
  slides.forEach((el, i) => {
    el.classList.add('at-carousel__slide');
    el.classList.toggle('at-carousel__slide--active', i === current.value);
    el.setAttribute('role', 'group');
    el.setAttribute('aria-roledescription', 'slide');
    el.setAttribute('aria-label', i + 1 + ' / ' + slides.length);
    el.setAttribute('aria-hidden', String(i !== current.value));
    el.style.transition =
      props.effect === 'fade' ? 'opacity ' + props.speed + 'ms var(--at-ease-standard)' : '';
  });
}
let observer: MutationObserver | undefined;
onMounted(() => {
  sync();
  if (track.value) {
    observer = new MutationObserver(sync);
    observer.observe(track.value, { childList: true });
  }
  watch(
    [current, () => props.speed],
    ([n, speed], _, cleanup) => {
      const t = window.setTimeout(() => emit('afterChange', n), Math.max(0, speed));
      cleanup(() => clearTimeout(t));
    },
    { immediate: true },
  );
  watchEffect((cleanup) => {
    if (!props.autoplay || paused.value || count.value < 2) return;
    const t = window.setInterval(
      next,
      Math.max(
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 6000 : 1000,
        props.autoplaySpeed,
      ),
    );
    cleanup(() => clearInterval(t));
  });
});
onUpdated(sync);
onBeforeUnmount(() => observer?.disconnect());
function down(e: PointerEvent) {
  if (!props.draggable || count.value < 2 || e.button !== 0) return;
  const el = e.currentTarget as HTMLElement;
  drag.value = {
    origin: vertical.value ? e.clientY : e.clientX,
    width: vertical.value ? el.offsetHeight : el.offsetWidth,
  };
  el.setPointerCapture(e.pointerId);
}
function move(e: PointerEvent) {
  if (drag.value) offset.value = (vertical.value ? e.clientY : e.clientX) - drag.value.origin;
}
function up() {
  if (!drag.value) return;
  const threshold = drag.value.width * 0.18;
  if (offset.value < -threshold) next();
  else if (offset.value > threshold) prev();
  drag.value = undefined;
  offset.value = 0;
}
function keyboard(e: KeyboardEvent) {
  if (e.key === (vertical.value ? 'ArrowDown' : 'ArrowRight')) {
    e.preventDefault();
    next();
  } else if (e.key === (vertical.value ? 'ArrowUp' : 'ArrowLeft')) {
    e.preventDefault();
    prev();
  }
}
function blur(e: FocusEvent) {
  if (!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node | null)) focus.value = false;
}
</script>

<template>
  <div
    class="at-carousel"
    :class="[
      'at-carousel--' + effect,
      'at-carousel--dots-' + dotPosition,
      { 'at-carousel--vertical': vertical, 'at-carousel--dragging': drag },
    ]"
    :style="aspectRatio ? { '--at-carousel-ratio': String(aspectRatio) } : undefined"
    role="region"
    aria-roledescription="carousel"
    :aria-label="label ?? locale.t('carousel.label')"
    @mouseenter="hover = true"
    @mouseleave="hover = false"
    @focusin="focus = true"
    @focusout="blur"
    @keydown="keyboard"
  >
    <div
      class="at-carousel__viewport"
      @pointerdown="down"
      @pointermove="move"
      @pointerup="up"
      @pointercancel="up"
    >
      <div
        ref="track"
        class="at-carousel__track"
        :style="style"
        :aria-live="autoplay && !paused ? 'off' : 'polite'"
      >
        <template v-if="items"
          ><div v-for="(item, i) in items" :key="i" class="at-carousel__slide">
            <slot name="item" :item="item" :index="i">{{ item }}</slot>
          </div></template
        ><slot v-else />
      </div>
    </div>
    <template v-if="arrows && count > 1">
      <button
        type="button"
        class="at-carousel__arrow at-carousel__arrow--prev"
        :disabled="!infinite && current <= 0"
        :aria-label="locale.t('common.previousImage')"
        @click="prev"
      >
        <DataChevron direction="left" :size="18" />
      </button>
      <button
        type="button"
        class="at-carousel__arrow at-carousel__arrow--next"
        :disabled="!infinite && current >= count - 1"
        :aria-label="locale.t('common.nextImage')"
        @click="next"
      >
        <DataChevron direction="right" :size="18" />
      </button>
    </template>
    <div
      v-if="dots && count > 1"
      class="at-carousel__dots"
      role="tablist"
      :aria-label="locale.t('carousel.select')"
    >
      <button
        v-for="n in count"
        :key="n"
        type="button"
        role="tab"
        :aria-selected="n - 1 === current"
        :aria-label="locale.t('carousel.slide', { index: n })"
        class="at-carousel__dot"
        :class="{ 'at-carousel__dot--active': n - 1 === current }"
        @click="goTo(n - 1)"
      >
        <span
          v-if="autoplay && n - 1 === current && !paused"
          class="at-carousel__progress"
          :style="{ animationDuration: autoplaySpeed + 'ms' }"
        />
      </button>
    </div>
  </div>
</template>
