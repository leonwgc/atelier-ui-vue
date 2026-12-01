<script setup lang="ts">
import { ref, computed, watchEffect } from 'vue';
import { useFieldId, fieldAttrs, type PopupFieldProps } from './input-state';
import InputField from './InputField.vue';
import InputSelector from './InputSelector.vue';
import InputPopup from './InputPopup.vue';
defineOptions({ inheritAttrs: false });
const p = withDefaults(
  defineProps<
    PopupFieldProps & {
      kind: string;
      role?: 'combobox' | 'button';
      hasValue?: boolean;
      hasPopup?: 'tree' | 'listbox' | 'dialog';
      matchWidth?: boolean;
      triggerClass?: string;
      popupRole?: string;
      activeDescendant?: string;
      popupLabel?: string;
      listId?: string;
    }
  >(),
  { size: 'md', hasPopup: 'listbox', role: 'combobox' },
);
const emit = defineEmits<{
  'update:open': [value: boolean];
  clear: [];
  keydown: [e: KeyboardEvent];
  dismiss: [];
}>();
const id = useFieldId(p.kind, () => p.id);
const trigger = ref<InstanceType<typeof InputSelector> | null>(null);
const anchor = computed(() => (trigger.value?.$el as HTMLElement | null) ?? null);
const shown = computed(() => !!p.open && !p.disabled);
function toggle(e: MouseEvent) {
  if (!p.disabled && !(e.target instanceof HTMLInputElement)) emit('update:open', !shown.value);
}
defineExpose({ focus: () => anchor.value?.focus(), anchor });
</script>

<template>
  <InputField :id="id" :label="label" :hint="hint" :error="error" :class="$attrs.class">
    <InputSelector
      ref="trigger"
      v-bind="fieldAttrs($attrs)"
      :id="id"
      :role="role"
      :tabindex="disabled ? -1 : 0"
      :size="size"
      :status="status ?? (error ? 'error' : undefined)"
      :open="shown"
      :disabled="disabled"
      :has-value="hasValue"
      :allow-clear="allowClear"
      :class="['at-' + kind, triggerClass]"
      :aria-haspopup="hasPopup"
      :aria-expanded="shown"
      :aria-controls="shown ? listId : undefined"
      :aria-labelledby="label ? id + '-label' : ($attrs['aria-labelledby'] as string)"
      :aria-activedescendant="shown ? activeDescendant : undefined"
      :aria-invalid="!!error || status === 'error' || undefined"
      @click="toggle"
      @keydown="$emit('keydown', $event)"
      @clear="$emit('clear')"
    >
      <template v-if="$slots.prefix" #prefix><slot name="prefix" /></template
      ><template v-if="$slots.suffix" #suffix><slot name="suffix" /></template><slot />
    </InputSelector>
    <InputPopup
      :open="shown"
      :anchor="anchor"
      :placement="placement"
      :match-width="matchWidth"
      :role="popupRole"
      :aria-label="popupLabel"
      :class="['at-' + kind + '__popup', 'at-popup--' + size, popupClassName]"
      :style="popupStyle"
      @dismiss="
        $emit('update:open', false);
        $emit('dismiss');
      "
      ><slot name="popup"
    /></InputPopup>
  </InputField>
</template>
