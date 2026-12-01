<script setup lang="ts">
import './styles/theme.css';
import './styles/popconfirm.css';
import { ref } from 'vue';
import OverlayFrame from './internal/OverlayFrame.vue';
import type { OverlayProps } from './internal/overlayTypes';
import Button from './Button.vue';
import { useLocale } from './locale';
interface Props extends Omit<OverlayProps, 'trigger'> {
  title?: string;
  description?: string;
  icon?: string;
  okText?: string;
  cancelText?: string;
  okType?: 'primary' | 'danger';
  showCancel?: boolean;
  errorText?: string;
  onConfirm?: (event: MouseEvent) => void | Promise<void>;
}
const props = withDefaults(defineProps<Props>(), {
  open: undefined,
  placement: 'top',
  okType: 'primary',
  showCancel: true,
});
const emit = defineEmits<{
  (e: 'update:open', value: boolean): void;
  (e: 'cancel', event: MouseEvent): void;
}>();
const frame = ref<InstanceType<typeof OverlayFrame>>();
const confirmButton = ref<InstanceType<typeof Button> | null>(null);
const busy = ref(false);
const failed = ref(false);
const pack = useLocale();
async function confirm(event: MouseEvent) {
  if (busy.value) return;
  busy.value = true;
  failed.value = false;
  try {
    await props.onConfirm?.(event);
    frame.value?.restoreFocus();
    frame.value?.setOpen(false);
  } catch {
    failed.value = true;
  } finally {
    busy.value = false;
  }
}
function cancel(event: MouseEvent) {
  emit('cancel', event);
  frame.value?.restoreFocus();
  frame.value?.setOpen(false);
}
</script>

<template>
  <OverlayFrame
    ref="frame"
    :open="open"
    :default-open="defaultOpen"
    :placement="placement"
    :disabled="disabled"
    :mouse-enter-delay="mouseEnterDelay"
    :mouse-leave-delay="mouseLeaveDelay"
    :overlay-class-name="overlayClassName"
    :overlay-style="overlayStyle"
    popup-role="alertdialog"
    trigger-class="at-popconfirm__trigger"
    panel-class="at-popconfirm__panel"
    :gap="10"
    @ready="confirmButton?.$el?.focus()"
    labelled
    @update:open="emit('update:open', $event)"
  >
    <template #trigger="{ open: shown, triggerProps }"
      ><slot :open="shown" :trigger-props="triggerProps"
    /></template>
    <template #default="{ id }">
      <div class="at-popconfirm__body">
        <span
          class="at-popconfirm__icon"
          :class="{ 'at-popconfirm__icon--danger': okType === 'danger' }"
          aria-hidden="true"
        >
          <slot name="icon"
            ><template v-if="icon">{{ icon }}</template
            ><svg
              v-else
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v4.5M12 15.5h.01" /></svg
          ></slot>
        </span>
        <div class="at-popconfirm__text">
          <strong :id="id + '-title'" class="at-popconfirm__title"
            ><slot name="title">{{ title }}</slot></strong
          >
          <span v-if="description || $slots.description" class="at-popconfirm__description"
            ><slot name="description">{{ description }}</slot></span
          >
          <span v-if="failed" class="at-popconfirm__error" role="alert"
            ><slot name="error">{{ errorText ?? pack.t('popconfirm.error') }}</slot></span
          >
        </div>
      </div>
      <div class="at-popconfirm__actions">
        <Button v-if="showCancel" size="sm" variant="secondary" :disabled="busy" @click="cancel">
          <slot name="cancelText">{{ cancelText ?? pack.t('common.cancel') }}</slot>
        </Button>
        <Button ref="confirmButton" size="sm" :variant="okType" :loading="busy" @click="confirm">
          <slot name="okText">{{ okText ?? pack.t('common.ok') }}</slot>
        </Button>
      </div>
    </template>
  </OverlayFrame>
</template>
