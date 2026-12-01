<script lang="ts">
export interface ImagePreviewGroupProps {
  items?: (string | { src: string; previewSrc?: string })[];
  current?: number;
  visible?: boolean;
}
</script>

<script setup lang="ts">
import './styles/theme.css';
import './styles/image.css';
import { computed, provide, shallowRef } from 'vue';
import { imageGroupKey, type PreviewItem } from './internal/imageGroup';
import ImageLayer from './internal/ImageLayer.vue';
import { useDataState } from './internal/data-state';
const props = withDefaults(defineProps<ImagePreviewGroupProps>(), { visible: undefined });
const emit = defineEmits<{
  'update:current': [number];
  change: [number];
  'update:visible': [boolean];
  visibleChange: [boolean];
}>();
const registered = shallowRef<PreviewItem[]>([]);
const list = computed(
  () =>
    props.items?.map((item, i) =>
      typeof item === 'string' ? { id: 'item-' + i, src: item } : { ...item, id: 'item-' + i },
    ) ?? registered.value,
);
const index = useDataState(
  () => props.current,
  0,
  (v) => {
    emit('update:current', v);
    emit('change', v);
  },
);
const open = useDataState(
  () => props.visible,
  false,
  (v) => {
    emit('update:visible', v);
    emit('visibleChange', v);
  },
);
provide(imageGroupKey, {
  register(item) {
    registered.value = [...registered.value.filter((i) => i.id !== item.id), item];
    return () => {
      registered.value = registered.value.filter((i) => i.id !== item.id);
    };
  },
  open(id) {
    index.value = Math.max(
      0,
      list.value.findIndex((item) => item.id === id),
    );
    open.value = true;
  },
});
</script>

<template>
  <slot /><ImageLayer
    v-if="open && list.length"
    :items="list"
    :index="Math.min(index, list.length - 1)"
    @index="(v) => (index = v)"
    @close="open = false"
  />
</template>
