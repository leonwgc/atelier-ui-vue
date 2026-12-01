<script lang="ts">
import type { CSSProperties } from 'vue';
export interface ImagePreviewConfig {
  src?: string;
  mask?: string;
  visible?: boolean;
  onVisibleChange?: (value: boolean) => void;
}
export interface ImageProps {
  src: string;
  alt?: string;
  preview?: boolean | ImagePreviewConfig;
  fallback?: string;
  placeholder?: boolean | string;
  fit?: CSSProperties['objectFit'];
  rounded?: boolean | number;
  width?: string | number;
  height?: string | number;
  loading?: 'lazy' | 'eager';
}
</script>

<script setup lang="ts">
import './styles/theme.css';
import './styles/image.css';
import { computed, inject, ref, watch, useAttrs } from 'vue';
import { imageGroupKey } from './internal/imageGroup';
import { dataId, length, useDataState } from './internal/data-state';
import ImageLayer from './internal/ImageLayer.vue';
import { useLocale } from './locale';
defineOptions({ inheritAttrs: false });
const props = withDefaults(defineProps<ImageProps>(), {
  alt: '',
  preview: true,
  placeholder: true,
  fit: 'cover',
  rounded: true,
  loading: 'lazy',
});
const emit = defineEmits<{ previewOpen: []; load: [Event]; error: [Event]; visibleChange: [boolean] }>();
const locale = useLocale(),
  id = dataId('image'),
  group = inject(imageGroupKey, null),
  attrs = useAttrs();
const imageAttrs = () =>
  Object.fromEntries(Object.entries(attrs).filter(([k]) => k !== 'class' && k !== 'style'));
const config = computed(() => (props.preview === true ? {} : props.preview || null));
const open = useDataState(
  () => config.value?.visible,
  false,
  (v) => {
    config.value?.onVisibleChange?.(v);
    emit('visibleChange', v);
  },
);
const status = ref<'loading' | 'loaded' | 'error'>('loading'),
  failed = ref(false);
watch(
  () => props.src,
  () => {
    failed.value = false;
    status.value = 'loading';
  },
);
watch(
  [() => props.src, () => config.value?.src, () => !!config.value],
  (_, __, cleanup) => {
    if (group && config.value) cleanup(group.register({ id, src: props.src, previewSrc: config.value.src }));
  },
  { immediate: true },
);
const canOpen = computed(() => config.value && status.value === 'loaded' && !failed.value);
function show() {
  if (!canOpen.value) return;
  emit('previewOpen');
  if (group) group.open(id);
  else open.value = true;
}
function error(e: Event) {
  emit('error', e);
  if (props.fallback && !failed.value) {
    failed.value = true;
    status.value = 'loading';
  } else status.value = 'error';
}
</script>

<template>
  <span
    class="at-image"
    :class="[
      $attrs.class,
      {
        'at-image--previewable': canOpen,
        'at-image--loading': status === 'loading',
        'at-image--error': status === 'error',
        'at-image--square': rounded === false,
      },
    ]"
    :style="[
      {
        width: width != null ? length(width) : undefined,
        height: height != null ? length(height) : undefined,
        borderRadius: rounded === false ? '0' : typeof rounded === 'number' ? rounded + 'px' : undefined,
      },
      $attrs.style as CSSProperties,
    ]"
  >
    <span
      v-if="status === 'loading' && (placeholder || $slots.placeholder)"
      class="at-image__placeholder"
      aria-hidden="true"
      ><slot name="placeholder"
        ><span v-if="placeholder === true" class="at-image__skeleton" /><template v-else>{{
          placeholder
        }}</template></slot
      ></span
    >
    <img
      v-bind="imageAttrs()"
      :src="failed && fallback ? fallback : src"
      :alt="alt"
      :width="width"
      :height="height"
      :loading="loading"
      class="at-image__img"
      :style="{ objectFit: fit }"
      @load="
        status = 'loaded';
        emit('load', $event);
      "
      @error="error"
    />
    <span
      v-if="status === 'error' && !fallback"
      class="at-image__broken"
      role="img"
      :aria-label="alt || locale.t('image.failed')"
      ><svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 16 5-5 4 4 3-3 6 6" />
        <path d="m3 3 18 18" /></svg
    ></span>
    <button
      v-if="canOpen"
      type="button"
      class="at-image__mask"
      :aria-label="alt ? locale.t('image.openLabel', { alt }) : locale.t('image.preview')"
      @click="show"
    >
      <span class="at-image__mask-content"
        ><slot name="mask"
          ><template v-if="config?.mask != null">{{ config.mask }}</template
          ><template v-else
            ><svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
              <circle cx="12" cy="12" r="3" /></svg
            ><span>{{ locale.t('image.open') }}</span></template
          ></slot
        ></span
      >
    </button>
    <ImageLayer
      v-if="open && !group"
      :items="[{ id, src, previewSrc: config?.src }]"
      :index="0"
      @close="open = false"
    />
  </span>
</template>
