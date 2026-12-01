<script setup lang="ts">
import './styles/theme.css';
import './styles/tooltip.css';
import { ref, watch } from 'vue';
import { getTooltipPosition, type TooltipPlacement } from './internal/tooltipPosition';
import { observePosition, overlayId, useClient, useOpenState } from './internal/overlayLifecycle';
import { useConfig, themeStyle } from './config';
import { useLocale } from './locale';
const props = withDefaults(
  defineProps<{ title?: string; placement?: TooltipPlacement; open?: boolean; defaultOpen?: boolean }>(),
  { placement: 'top', open: undefined },
);
const emit = defineEmits<{ (e: 'update:open', open: boolean): void }>();
const openState = useOpenState(
  () => props.open,
  props.defaultOpen,
  (value) => emit('update:open', value),
);
const anchor = ref<HTMLElement | null>(null);
const panel = ref<HTMLElement | null>(null);
const tipId = overlayId();
const mounted = useClient();
const config = useConfig();
const locale = useLocale();
const position = ref<ReturnType<typeof getTooltipPosition>>();
watch(
  [anchor, panel, () => props.title, () => props.placement],
  ([trigger, content], _, cleanup) => {
    if (!trigger || !content) {
      position.value = undefined;
      return;
    }
    cleanup(
      observePosition([trigger, content], () => {
        position.value = getTooltipPosition(trigger, content.getBoundingClientRect(), props.placement);
      }),
    );
  },
  { flush: 'post' },
);
function blur(event: FocusEvent) {
  if (!anchor.value?.contains(event.relatedTarget as Node)) openState.value = false;
}
</script>

<template>
  <span class="at-tooltip">
    <span
      ref="anchor"
      class="at-tooltip__trigger"
      tabindex="0"
      :aria-describedby="openState && mounted ? tipId : undefined"
      @keydown.esc="
        if (openState) {
          $event.stopPropagation();
          openState = false;
        }
      "
      @mouseenter="openState = true"
      @mouseleave="openState = false"
      @focusin="openState = true"
      @focusout="blur"
    >
      <slot />
    </span>
    <Teleport v-if="mounted && openState" to="body">
      <span
        ref="panel"
        :id="tipId"
        role="tooltip"
        :lang="locale.locale"
        :data-at-theme="config.colorScheme"
        :class="['at-tooltip__content', position && 'at-tooltip__content--' + position.placement]"
        :style="{
          ...themeStyle(config),
          top: (position?.top ?? -9999) + 'px',
          left: (position?.left ?? -9999) + 'px',
        }"
      >
        <slot name="title">{{ title }}</slot>
      </span>
    </Teleport>
  </span>
</template>
