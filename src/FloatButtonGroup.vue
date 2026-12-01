<script setup lang="ts">
import './styles/theme.css';
import './styles/float-button.css';
import { computed, provide, ref, watch } from 'vue';
import FloatButton from './FloatButton.vue';
import { floatShapeKey, type FloatButtonShape, type FloatButtonType } from './internal/layout';
import { useOpenState } from './internal/overlayLifecycle';
const props = withDefaults(
  defineProps<{
    shape?: FloatButtonShape;
    type?: FloatButtonType;
    trigger?: 'click' | 'hover';
    open?: boolean;
    icon?: string;
    closeIcon?: string;
    description?: string;
    tooltip?: string;
    placement?: 'top' | 'bottom' | 'left' | 'right';
    inline?: boolean;
  }>(),
  { shape: 'circle', type: 'default', placement: 'top', open: undefined },
);
const emit = defineEmits<{ (e: 'update:open', value: boolean): void }>();
const model = useOpenState(
  () => props.open,
  false,
  (value) => emit('update:open', value),
);
const expanded = computed(() => !props.trigger || model.value);
const container = ref<HTMLElement | null>(null);
provide(
  floatShapeKey,
  computed(() => props.shape),
);
watch([model, container, () => props.trigger], ([open, root, trigger], _, cleanup) => {
  if (!trigger || !open || !root) return;
  const pointer = (event: PointerEvent) => {
    if (!root.contains(event.target as Node)) model.value = false;
  };
  const escape = (event: KeyboardEvent) => {
    if (event.key === 'Escape') model.value = false;
  };
  document.addEventListener('pointerdown', pointer);
  document.addEventListener('keydown', escape);
  cleanup(() => {
    document.removeEventListener('pointerdown', pointer);
    document.removeEventListener('keydown', escape);
  });
});
</script>

<template>
  <div
    ref="container"
    class="at-float-button-group"
    :class="[
      'at-float-button-group--' + shape,
      'at-float-button-group--' + placement,
      {
        'at-float-button-group--menu': trigger,
        'at-float-button-group--open': expanded,
        'at-float-button-group--inline': inline,
      },
    ]"
    @mouseenter="trigger === 'hover' && (model = true)"
    @mouseleave="trigger === 'hover' && (model = false)"
  >
    <div
      class="at-float-button-group__items"
      :role="trigger ? 'menu' : undefined"
      :aria-hidden="!expanded"
      :inert="!expanded"
    >
      <slot />
    </div>
    <FloatButton
      v-if="trigger"
      inline
      class="at-float-button-group__trigger"
      :type="type"
      :shape="shape"
      :description="model ? undefined : description"
      :tooltip="tooltip"
      :aria-expanded="model"
      aria-haspopup="menu"
      @click="model = !model"
    >
      <template v-if="!model && $slots.description" #description><slot name="description" /></template>
      <template #icon
        ><slot :name="model ? 'closeIcon' : 'icon'">
          <template v-if="model ? closeIcon : icon">{{ model ? closeIcon : icon }}</template>
          <svg
            v-else
            :width="model ? 20 : 22"
            :height="model ? 20 : 22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path :d="model ? 'm6 6 12 12M18 6 6 18' : 'M12 5v14M5 12h14'" />
          </svg> </slot
      ></template>
    </FloatButton>
  </div>
</template>
