<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useLocale } from '../locale';
import { useConfig, themeStyle } from '../config';
import { useDialog } from './overlayLifecycle';
import type { PreviewItem } from './imageGroup';
import DataChevron from './DataChevron.vue';
const props = defineProps<{ items: PreviewItem[]; index: number }>();
const emit = defineEmits<{ index: [number]; close: [] }>();
const locale = useLocale(),
  config = useConfig(),
  panel = ref<HTMLElement | null>(null);
useDialog(
  panel,
  () => true,
  () => emit('close'),
);
const scale = ref(1),
  angle = ref(0),
  flipX = ref(1),
  flipY = ref(1),
  x = ref(0),
  y = ref(0),
  loaded = ref(false);
const drag = ref<{ x: number; y: number; ox: number; oy: number }>();
const current = computed(() => props.items[props.index]);
function reset() {
  scale.value = flipX.value = flipY.value = 1;
  angle.value = x.value = y.value = 0;
}
watch(current, () => {
  reset();
  loaded.value = false;
});
function zoom(delta: number) {
  scale.value = Math.min(5, Math.max(0.25, Number((scale.value + delta).toFixed(2))));
}
function go(n: number) {
  if (props.items.length > 1) emit('index', (props.index + n + props.items.length) % props.items.length);
}
function down(e: PointerEvent) {
  if (scale.value <= 1) return;
  e.preventDefault();
  drag.value = { x: e.clientX, y: e.clientY, ox: x.value, oy: y.value };
  (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
}
function move(e: PointerEvent) {
  if (!drag.value) return;
  x.value = drag.value.ox + e.clientX - drag.value.x;
  y.value = drag.value.oy + e.clientY - drag.value.y;
}
function keyboard(e: KeyboardEvent) {
  switch (e.key) {
    case 'ArrowLeft':
      go(-1);
      break;
    case 'ArrowRight':
      go(1);
      break;
    case '+':
    case '=':
      zoom(0.25);
      break;
    case '-':
      zoom(-0.25);
      break;
    case 'r':
      angle.value += 90;
      break;
    case '0':
      reset();
      break;
    default:
      return;
  }
  e.preventDefault();
}
const tools = computed(
  () =>
    [
      { name: 'image.zoomIn', run: () => zoom(0.25), disabled: scale.value >= 5 },
      { name: 'image.zoomOut', run: () => zoom(-0.25), disabled: scale.value <= 0.25 },
      {
        name: 'image.rotateLeft',
        run: () => {
          angle.value -= 90;
        },
      },
      {
        name: 'image.rotateRight',
        run: () => {
          angle.value += 90;
        },
      },
      {
        name: 'image.flipHorizontal',
        run: () => {
          flipX.value *= -1;
        },
      },
      {
        name: 'image.flipVertical',
        run: () => {
          flipY.value *= -1;
        },
      },
    ] as const,
);
</script>
<template>
  <Teleport to="body">
    <div
      ref="panel"
      class="at-image-preview"
      role="dialog"
      aria-modal="true"
      tabindex="-1"
      :data-at-theme="config.colorScheme"
      :dir="config.direction"
      :lang="locale.locale"
      :style="themeStyle(config)"
      :aria-label="locale.t('image.preview')"
      @keydown="keyboard"
      @wheel="zoom($event.deltaY < 0 ? 0.1 : -0.1)"
    >
      <div class="at-image-preview__backdrop" @click="emit('close')" />
      <header class="at-image-preview__header">
        <span v-if="items.length > 1" class="at-image-preview__counter"
          >{{ index + 1 }} / {{ items.length }}</span
        >
        <div class="at-image-preview__tools" role="toolbar" :aria-label="locale.t('image.tools')">
          <button
            v-for="(tool, i) in tools"
            :key="tool.name"
            class="at-image-preview__tool"
            type="button"
            :aria-label="locale.t(tool.name)"
            :title="locale.t(tool.name)"
            :disabled="'disabled' in tool && tool.disabled"
            @click="tool.run"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
              :style="{ transform: i === 3 ? 'scaleX(-1)' : i === 5 ? 'rotate(90deg)' : undefined }"
            >
              <template v-if="i < 2">
                <circle cx="11" cy="11" r="7" />
                <path :d="i === 0 ? 'm20 20-4-4M11 8v6M8 11h6' : 'm20 20-4-4M8 11h6'" />
              </template>
              <template v-else-if="i < 4">
                <path d="M3 12a9 9 0 1 0 3-6.7" />
                <path d="M3 4v5h5" />
              </template>
              <template v-else>
                <path d="M12 3v18" />
                <path d="M8 7 3 12l5 5" />
                <path d="m16 7 5 5-5 5" />
              </template>
            </svg>
          </button>
          <span class="at-image-preview__scale" aria-live="polite">{{ Math.round(scale * 100) }}%</span>
          <button
            type="button"
            class="at-image-preview__tool"
            :aria-label="locale.t('image.reset')"
            :title="locale.t('image.reset')"
            @click="reset"
          >
            1:1
          </button>
        </div>
        <button
          type="button"
          class="at-image-preview__close"
          :aria-label="locale.t('image.close')"
          @click="emit('close')"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </header>
      <template v-if="items.length > 1"
        ><button
          class="at-image-preview__nav at-image-preview__nav--prev"
          type="button"
          :aria-label="locale.t('common.previousImage')"
          @click="go(-1)"
        >
          <DataChevron direction="left" :size="22" />
        </button>
        <button
          class="at-image-preview__nav at-image-preview__nav--next"
          type="button"
          :aria-label="locale.t('common.nextImage')"
          @click="go(1)"
        >
          <DataChevron direction="right" :size="22" />
        </button>
      </template>
      <img
        v-if="current"
        :key="current.id"
        :src="current.previewSrc ?? current.src"
        alt=""
        :draggable="false"
        class="at-image-preview__img"
        :class="{
          'at-image-preview__img--dragging': drag,
          'at-image-preview__img--loaded': loaded,
          'at-image-preview__img--zoomable': scale > 1,
        }"
        :style="{
          transform:
            'translate(' +
            x +
            'px, ' +
            y +
            'px) scale(' +
            scale * flipX +
            ', ' +
            scale * flipY +
            ') rotate(' +
            angle +
            'deg)',
        }"
        @load="loaded = true"
        @pointerdown="down"
        @pointermove="move"
        @pointerup="drag = undefined"
        @pointercancel="drag = undefined"
        @click.stop
      />
    </div>
  </Teleport>
</template>
