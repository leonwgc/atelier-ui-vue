<script setup lang="ts">
import { computed, ref } from 'vue';
import StaticContent from './StaticContent.vue';
import ConfigProvider from '../ConfigProvider.vue';
import Modal from '../Modal.vue';
import Button from '../Button.vue';
import { createTranslator, resolveLocale } from '../locale';
import type { ConfirmOptions } from './overlayTypes';
const props = defineProps<{ options: ConfirmOptions; destroy: () => void }>();
const pending = ref(false);
const error = ref('');
const t = computed(() => createTranslator(resolveLocale(props.options.locale).messages));
async function confirm() {
  if (pending.value) return;
  pending.value = true;
  error.value = '';
  try {
    await props.options.onOk?.();
    props.destroy();
  } catch (reason) {
    error.value = reason instanceof Error && reason.message ? reason.message : t.value('modal.confirmFailed');
  } finally {
    pending.value = false;
  }
}
function cancel() {
  if (pending.value) return;
  props.options.onCancel?.();
  props.destroy();
}
</script>

<template>
  <ConfigProvider :locale="options.locale" :color-scheme="options.colorScheme">
    <Modal open @close="cancel">
      <template #title><StaticContent :content="options.title" /></template>
      <StaticContent :content="options.content" />
      <p v-if="error" class="at-modal__error" role="alert">{{ error }}</p>
      <template #footer>
        <Button :disabled="pending" @click="cancel">{{ options.cancelText ?? t('common.cancel') }}</Button>
        <Button :variant="options.danger ? 'danger' : 'primary'" :loading="pending" @click="confirm">{{
          options.okText ?? t('common.ok')
        }}</Button>
      </template>
    </Modal>
  </ConfigProvider>
</template>
