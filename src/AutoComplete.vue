<script setup lang="ts">
import './styles/theme.css';
import { computed, ref, watch, useSlots, nextTick } from 'vue';
import { useLocale } from './locale';
import {
  useInputModel,
  useFieldId,
  fieldAttrs,
  nextEnabled,
  type PopupFieldProps,
} from './internal/input-state';
import type { AutoCompleteOption, AutoCompleteOptionInput } from './internal/select-types';
import InputField from './internal/InputField.vue';
import InputPopup from './internal/InputPopup.vue';
import InputGlyph from './internal/InputGlyph.vue';
import SuggestionList from './internal/SuggestionList.vue';
import './styles/input.css';
import './styles/auto-complete.css';
defineOptions({ inheritAttrs: false });
type MenuSlots = Pick<InstanceType<typeof SuggestionList>['$slots'], 'option' | 'empty'>;
defineSlots<
  MenuSlots & {
    prefix?: () => unknown;
    suffix?: () => unknown;
    'popup-before'?: () => unknown;
    popup?: (props: { menu: typeof SuggestionList; menuProps: ReturnType<typeof menuProps> }) => unknown;
    'popup-after'?: () => unknown;
  }
>();
const p = withDefaults(
  defineProps<
    PopupFieldProps & {
      modelValue?: string;
      defaultValue?: string;
      options: AutoCompleteOptionInput[];
      filterOption?: boolean | ((query: string, option: AutoCompleteOption) => boolean);
      highlight?: boolean;
      prefix?: string;
      suffix?: string;
      notFoundContent?: string;
      popupMatchSelectWidth?: boolean;
    }
  >(),
  { open: undefined, highlight: true, filterOption: true, popupMatchSelectWidth: true, size: 'md' },
);
const emit = defineEmits<{
  'update:modelValue': [value: string];
  change: [value: string];
  select: [value: string, option: AutoCompleteOption];
  search: [query: string];
  'update:open': [value: boolean];
}>();
const { t } = useLocale(),
  id = useFieldId('autocomplete', () => p.id),
  slots = useSlots();
const input = ref<HTMLInputElement | null>(null),
  anchor = ref<HTMLElement | null>(null),
  active = ref(-1);
const model = useInputModel(
  () => p.modelValue,
  p.defaultValue ?? '',
  (v) => {
    emit('update:modelValue', v);
    emit('change', v);
  },
);
const open = useInputModel(
  () => p.open,
  !!p.defaultOpen,
  (v) => emit('update:open', v),
);
const options = computed(() => {
  const q = model.value.trim(),
    filter = p.filterOption;
  return p.options
    .map((o) => (typeof o === 'string' ? { label: o, value: o } : o))
    .filter(
      (o) =>
        !q ||
        filter === false ||
        (typeof filter === 'function'
          ? filter(q, o)
          : [o.value, o.label].some((s) => s?.toLocaleLowerCase().includes(q.toLocaleLowerCase()))),
    );
});
const shown = computed(
  () => open.value && !p.disabled && (!!options.value.length || p.notFoundContent != null || !!slots.empty),
);
watch(shown, (b) => {
  if (!b) active.value = -1;
});
const placeholder = computed(() => p.placeholder ?? t('autocomplete.placeholder'));
function type(v: string) {
  model.value = v;
  emit('search', v);
  active.value = -1;
  open.value = true;
  nextTick(() => {
    if (input.value) input.value.value = model.value;
  });
}
function select(o: AutoCompleteOption) {
  if (o.disabled) return;
  model.value = o.value;
  emit('select', o.value, o);
  input.value?.focus();
  open.value = false;
}
function key(e: KeyboardEvent) {
  if (e.defaultPrevented || e.isComposing) return;
  if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
    e.preventDefault();
    if (!shown.value) open.value = true;
    else active.value = nextEnabled(options.value, active.value, e.key, (o) => !!o.disabled);
  } else if (e.key === 'Enter' && shown.value && options.value[active.value]) {
    e.preventDefault();
    select(options.value[active.value]);
  } else if (e.key === 'Escape' || e.key === 'Tab') open.value = false;
}
function menuProps() {
  return {
    id: id.value + '-listbox',
    kind: 'autocomplete' as const,
    label: p.label ?? placeholder.value,
    items: options.value,
    active: active.value,
    modelValue: model.value,
    query: model.value.trim(),
    highlight: p.highlight,
    empty: p.notFoundContent,
    onHover: (i: number) => {
      active.value = i;
    },
    onSelect: select,
  };
}
defineExpose({ input, focus: () => input.value?.focus(), blur: () => input.value?.blur() });
</script>

<template>
  <InputField :id="id" :label="label" :error="error" :hint="hint" :class="$attrs.class"
    ><div
      ref="anchor"
      :class="[
        'at-input-wrap',
        'at-input-wrap--' + size,
        'at-autocomplete',
        {
          'at-input-wrap--error': error || status === 'error',
          'at-input-wrap--warning': status === 'warning',
          'at-input-wrap--disabled': disabled,
          'at-autocomplete--open': shown,
        },
      ]"
    >
      <span v-if="prefix || $slots.prefix" class="at-input-wrap__adornment"
        ><slot name="prefix">{{ prefix }}</slot></span
      >
      <input
        ref="input"
        v-bind="fieldAttrs($attrs)"
        :id="id"
        role="combobox"
        aria-autocomplete="list"
        :aria-expanded="shown"
        :aria-controls="shown ? id + '-listbox' : undefined"
        :aria-activedescendant="shown && active >= 0 ? id + '-listbox-' + active : undefined"
        :aria-invalid="!!error || status === 'error' || undefined"
        class="at-input"
        autocomplete="off"
        :disabled="disabled"
        :placeholder="placeholder"
        :value="model"
        @input="type(($event.target as HTMLInputElement).value)"
        @focus="open = true"
        @click="open = true"
        @keydown="key"
      />
      <button
        v-if="allowClear && model && !disabled"
        type="button"
        class="at-input-wrap__clear at-autocomplete__clear"
        :aria-label="t('common.clearInput')"
        @mousedown.prevent
        @click="
          model = '';
          $emit('search', '');
          input?.focus();
        "
      >
        <InputGlyph name="close" :size="12" />
      </button>
      <span v-if="suffix || $slots.suffix" class="at-input-wrap__adornment"
        ><slot name="suffix">{{ suffix }}</slot></span
      >
    </div>
    <InputPopup
      :anchor="anchor"
      :open="shown"
      :placement="placement"
      :match-width="popupMatchSelectWidth"
      :class="['at-autocomplete__popup', 'at-popup--' + size, popupClassName]"
      :style="popupStyle"
      @dismiss="open = false"
    >
      <slot name="popup-before" />
      <slot name="popup" :menu="SuggestionList" :menu-props="menuProps()">
        <SuggestionList v-bind="menuProps()"
          ><template v-if="$slots.option" #option="scope"><slot name="option" v-bind="scope" /></template
          ><template v-if="$slots.empty" #empty><slot name="empty" /></template
        ></SuggestionList>
      </slot>
      <slot name="popup-after" />
    </InputPopup>
  </InputField>
</template>
