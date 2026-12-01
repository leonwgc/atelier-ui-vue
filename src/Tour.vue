<script setup lang="ts">
import './styles/theme.css';
import './styles/tour.css';
import { computed, isRef, ref, watch } from 'vue';
import StaticContent from './internal/StaticContent.vue';
import Button from './Button.vue';
import { useLocale } from './locale';
import { themeStyle, useConfig } from './config';
import type { TourStep, TourTarget } from './internal/overlayTypes';
import { positionForRects, type FloatingPosition, type RectLike } from './internal/popupPosition';
import { overlayId, observePosition, useClient, useDialog } from './internal/overlayLifecycle';
const props = withDefaults(
  defineProps<{
    steps: TourStep[];
    open?: boolean;
    current?: number;
    defaultCurrent?: number;
    mask?: boolean;
    type?: 'default' | 'primary';
    arrow?: boolean;
    gap?: number;
    radius?: number;
    closable?: boolean;
    zIndex?: number;
    scrollIntoViewOptions?: boolean | ScrollIntoViewOptions;
  }>(),
  {
    defaultCurrent: 0,
    mask: true,
    type: 'default',
    arrow: true,
    gap: 6,
    radius: 10,
    closable: true,
    zIndex: 1200,
    scrollIntoViewOptions: () => ({ block: 'center', behavior: 'smooth' }),
  },
);
const emit = defineEmits<{
  (e: 'update:open', open: boolean): void;
  (e: 'change' | 'update:current' | 'close', current: number): void;
  (e: 'finish'): void;
}>();
const pack = useLocale();
const config = useConfig();
const mounted = useClient();
const local = ref(props.defaultCurrent);
const total = computed(() => props.steps.length);
const index = computed(() =>
  Math.min(Math.max(props.current ?? local.value, 0), Math.max(total.value - 1, 0)),
);
const step = computed(() => props.steps[index.value]);
const placement = computed(() => step.value?.placement ?? 'bottom');
const id = overlayId();
const card = ref<HTMLElement | null>(null);
const spot = ref<RectLike>();
const position = ref<FloatingPosition>();
const resolveTarget = (value: TourTarget) =>
  isRef(value) ? value.value : typeof value === 'function' ? value() : value;
function setCurrent(value: number) {
  if (value === (props.current ?? local.value)) return;
  if (props.current === undefined) local.value = value;
  emit('update:current', value);
  emit('change', value);
}
function close() {
  emit('update:open', false);
  emit('close', index.value);
}
function previous() {
  step.value?.prevButtonProps?.onClick?.();
  setCurrent(Math.max(0, index.value - 1));
}
function next() {
  step.value?.nextButtonProps?.onClick?.();
  if (index.value === total.value - 1) {
    emit('finish');
    close();
  } else setCurrent(index.value + 1);
}
watch(
  () => props.open,
  (open) => {
    if (open && props.current === undefined) setCurrent(props.defaultCurrent);
  },
);
const target = computed(() => (mounted.value && props.open ? resolveTarget(step.value?.target) : null));
watch(
  [card, index, target],
  ([el, , anchor], [previousCard]) => {
    if (!el) return;
    if (previousCard === el) el.focus();
    const options = props.scrollIntoViewOptions;
    if (anchor && options)
      anchor.scrollIntoView(
        typeof options === 'object'
          ? {
              ...options,
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                ? 'auto'
                : options.behavior,
            }
          : undefined,
      );
  },
  { flush: 'post' },
);
useDialog(card, () => true, close);
watch(
  [card, target, placement, () => props.gap, () => props.arrow],
  ([el, anchor], _, cleanup) => {
    if (!el || !anchor) {
      position.value = undefined;
      spot.value = undefined;
      return;
    }
    function update() {
      if (!el || !anchor) return;
      const rect = anchor.getBoundingClientRect();
      const gap = props.gap;
      const padded = {
        top: rect.top - gap,
        left: rect.left - gap,
        width: rect.width + gap * 2,
        height: rect.height + gap * 2,
        right: rect.right + gap,
        bottom: rect.bottom + gap,
      };
      spot.value = padded;
      position.value = positionForRects(
        padded,
        el.getBoundingClientRect(),
        placement.value,
        props.arrow ? 14 : 8,
      );
    }
    cleanup(observePosition([anchor, el], update));
  },
  { flush: 'post' },
);
function navigate(event: KeyboardEvent) {
  if (event.key === 'ArrowRight' && index.value < total.value - 1) {
    event.preventDefault();
    next();
  }
  if (event.key === 'ArrowLeft' && index.value > 0) {
    event.preventDefault();
    previous();
  }
}
</script>

<template>
  <Teleport v-if="mounted && open && step" to="body">
    <div
      v-bind="$attrs"
      :lang="pack.locale"
      :data-at-theme="config.colorScheme"
      :class="['at-tour', 'at-tour--' + type]"
      :style="{ ...themeStyle(config), zIndex }"
    >
      <svg v-if="step.mask ?? mask" class="at-tour__mask" aria-hidden="true">
        <defs>
          <mask :id="id + '-mask'">
            <rect x="0" y="0" width="100%" height="100%" fill="#fff" />
            <rect
              v-if="spot"
              class="at-tour__hole"
              :x="spot.left"
              :y="spot.top"
              :width="spot.width"
              :height="spot.height"
              :rx="radius"
              fill="#000"
            />
          </mask>
        </defs>
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill="rgb(20 22 45 / 55%)"
          :mask="'url(#' + id + '-mask)'"
        />
      </svg>
      <div
        v-if="spot"
        class="at-tour__spotlight"
        :style="{
          top: spot.top + 'px',
          left: spot.left + 'px',
          width: spot.width + 'px',
          height: spot.height + 'px',
          borderRadius: radius + 'px',
        }"
        aria-hidden="true"
      ></div>
      <div
        ref="card"
        role="dialog"
        aria-modal="true"
        tabindex="-1"
        :aria-labelledby="id + '-title'"
        :aria-describedby="step.description || $slots.description ? id + '-description' : undefined"
        class="at-tour__card"
        :class="{ 'at-tour__card--arrow': spot && arrow, 'at-tour__card--centered': !spot }"
        :data-placement="position?.placement ?? placement"
        :style="
          spot
            ? {
                top: (position?.top ?? -9999) + 'px',
                left: (position?.left ?? -9999) + 'px',
                visibility: position ? undefined : 'hidden',
              }
            : { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }
        "
        @keydown="navigate"
      >
        <button
          v-if="closable"
          type="button"
          class="at-tour__close"
          :aria-label="pack.t('tour.close')"
          @click="close"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <div v-if="step.cover || $slots.cover" class="at-tour__cover">
          <slot name="cover" :step="step" :current="index"><StaticContent :content="step.cover" /></slot>
        </div>
        <div class="at-tour__body">
          <h3 :id="id + '-title'" class="at-tour__title">
            <slot name="title" :step="step" :current="index"><StaticContent :content="step.title" /></slot>
          </h3>
          <p
            v-if="step.description || $slots.description"
            :id="id + '-description'"
            class="at-tour__description"
          >
            <slot name="description" :step="step" :current="index"
              ><StaticContent :content="step.description"
            /></slot>
          </p>
        </div>
        <footer class="at-tour__footer">
          <div
            class="at-tour__indicators"
            role="group"
            :aria-label="pack.t('tour.step', { current: index + 1, total })"
          >
            <slot name="indicators" :current="index" :total="total"
              ><span
                v-for="n in total"
                :key="n"
                class="at-tour__dot"
                :class="{ 'at-tour__dot--active': index + 1 === n }"
              ></span
            ></slot>
          </div>
          <div class="at-tour__actions">
            <Button
              v-if="index > 0"
              size="sm"
              :variant="type === 'primary' ? 'ghost' : 'secondary'"
              class="at-tour__button"
              @click="previous"
              ><slot name="prevButton" :step="step" :current="index"
                ><StaticContent :content="step.prevButtonProps?.children ?? pack.t('tour.previous')" /></slot
            ></Button>
            <Button size="sm" variant="primary" class="at-tour__button at-tour__button--next" @click="next"
              ><slot name="nextButton" :step="step" :current="index"
                ><StaticContent
                  :content="
                    step.nextButtonProps?.children ??
                    pack.t(index === total - 1 ? 'tour.finish' : 'tour.next')
                  " /></slot
            ></Button>
          </div>
        </footer>
      </div>
    </div>
  </Teleport>
</template>
