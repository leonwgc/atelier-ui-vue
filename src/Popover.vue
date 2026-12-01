<script setup lang="ts">
import './styles/theme.css';
import './styles/popover.css';
import OverlayFrame from './internal/OverlayFrame.vue';
import type { OverlayProps } from './internal/overlayTypes';
interface Props extends OverlayProps {
  content?: string;
  title?: string;
  arrow?: boolean;
}
withDefaults(defineProps<Props>(), { arrow: true, open: undefined });
const emit = defineEmits<{ (e: 'update:open', value: boolean): void }>();
</script>

<template>
  <OverlayFrame
    :open="open"
    :default-open="defaultOpen"
    :trigger="trigger"
    :disabled="disabled"
    :placement="placement"
    :overlay-style="overlayStyle"
    :overlay-class-name="overlayClassName"
    :mouse-enter-delay="mouseEnterDelay"
    :mouse-leave-delay="mouseLeaveDelay"
    popup-role="dialog"
    trigger-class="at-popover__trigger"
    :gap="arrow ? 10 : 6"
    :labelled="!!title || !!$slots.title"
    :panel-class="arrow ? 'at-popover__panel at-popover__panel--arrow' : 'at-popover__panel'"
    @update:open="emit('update:open', $event)"
  >
    <template #trigger="{ open: shown, triggerProps }"
      ><slot :open="shown" :trigger-props="triggerProps"
    /></template>
    <template #default="{ id }">
      <strong v-if="title || $slots.title" :id="id + '-title'" class="at-popover__title"
        ><slot name="title">{{ title }}</slot></strong
      >
      <div class="at-popover__content">
        <slot name="content">{{ content }}</slot>
      </div>
    </template>
  </OverlayFrame>
</template>
