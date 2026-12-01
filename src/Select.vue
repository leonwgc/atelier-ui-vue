<script setup lang="ts">
import './styles/theme.css';
import { computed, ref, watch, nextTick, useAttrs } from 'vue';
import { useLocale } from './locale';
import InputPicker from './internal/InputPicker.vue';
import SelectorTag from './internal/SelectorTag.vue';
import SelectMenu from './internal/SelectMenu.vue';
import { useFieldId, useInputModel, nextEnabled, type PopupFieldProps } from './internal/input-state';
import type { SelectOption, SelectOptionGroup, SelectValue } from './internal/select-types';
import './styles/select.css';
type MenuSlots = Pick<InstanceType<typeof SelectMenu>['$slots'], 'option' | 'empty'>;
defineSlots<
  MenuSlots & {
    prefix?: () => unknown;
    label?: (props: { option: SelectOption }) => unknown;
    'popup-before'?: () => unknown;
    popup?: (props: { menu: typeof SelectMenu; menuProps: ReturnType<typeof menuProps> }) => unknown;
    'popup-after'?: () => unknown;
  }
>();
const p = withDefaults(
  defineProps<
    PopupFieldProps & {
      options: Array<SelectOption | SelectOptionGroup>;
      modelValue?: SelectValue;
      defaultValue?: SelectValue;
      searchable?: boolean;
      multiple?: boolean;
      allowCreate?: boolean;
      maxCount?: number;
      maxTagCount?: number;
      name?: string;
      prefix?: string;
      filterOption?: boolean | ((query: string, option: SelectOption) => boolean);
      notFoundContent?: string;
      popupMatchSelectWidth?: boolean;
    }
  >(),
  { open: undefined, size: 'md', filterOption: true, popupMatchSelectWidth: true },
);
const emit = defineEmits<{
  'update:modelValue': [value: SelectValue];
  change: [value: SelectValue, option: SelectOption | SelectOption[] | undefined];
  search: [query: string];
  'update:open': [open: boolean];
}>();
const { t } = useLocale();
const picker = ref<InstanceType<typeof InputPicker> | null>(null),
  search = ref<HTMLInputElement | null>(null);
const id = useFieldId('select', () => p.id),
  listId = computed(() => id.value + '-listbox');
const open = useInputModel(
  () => p.open,
  !!p.defaultOpen,
  (next) => emit('update:open', next),
);
const current = useInputModel<SelectValue>(
  () => p.modelValue,
  p.defaultValue ?? (p.multiple ? [] : ''),
  (next) => {
    emit('update:modelValue', next);
    emit(
      'change',
      next,
      Array.isArray(next) ? next.map(lookup).filter((o): o is SelectOption => !!o) : lookup(next),
    );
  },
);
const query = ref(''),
  active = ref(-1),
  canSearch = computed(() => p.searchable || p.allowCreate);
const flat = computed(() => p.options.flatMap((o) => ('options' in o ? o.options : [o])));
function lookup(value: string): SelectOption | undefined {
  return (
    flat.value.find((o) => o.value === value) ??
    (p.allowCreate && value ? { value, label: value } : undefined)
  );
}
const selected = computed(() =>
  Array.isArray(current.value) ? current.value : current.value ? [current.value] : [],
);
const labels = computed(() => selected.value.map(lookup).filter((o): o is SelectOption => !!o));
const shown = computed(() => (p.maxTagCount == null ? labels.value : labels.value.slice(0, p.maxTagCount)));
function unavailable(o: SelectOption) {
  return (
    !!o.disabled ||
    !!(
      p.multiple &&
      p.maxCount != null &&
      selected.value.length >= p.maxCount &&
      !selected.value.includes(o.value)
    )
  );
}
function match(o: SelectOption) {
  return (
    !query.value ||
    p.filterOption === false ||
    (typeof p.filterOption === 'function'
      ? p.filterOption(query.value, o)
      : o.label.toLocaleLowerCase().includes(query.value.toLocaleLowerCase()))
  );
}
const rows = computed(() => {
  const result: Array<{ group: string } | { option: SelectOption; index: number }> = [];
  let index = 0;
  const candidate = query.value.trim();
  if (
    p.allowCreate &&
    candidate &&
    !flat.value.some(
      (o) => o.value === candidate || o.label.toLocaleLowerCase() === candidate.toLocaleLowerCase(),
    )
  )
    result.push({ index: index++, option: { value: candidate, label: candidate } });
  for (const item of p.options) {
    if ('options' in item) {
      const visible = item.options.filter(match);
      if (visible.length) {
        result.push({ group: item.label });
        for (const option of visible) result.push({ index: index++, option });
      }
    } else if (match(item)) result.push({ index: index++, option: item });
  }
  return result;
});
const optionsVisible = computed(() => rows.value.flatMap((r) => ('option' in r ? [r.option] : [])));
const popup = computed(() => open.value && !p.disabled);
watch(
  popup,
  async (show) => {
    if (!show) {
      query.value = '';
      active.value = -1;
      return;
    }
    const chosen = optionsVisible.value.findIndex((o) => selected.value.includes(o.value));
    active.value = chosen >= 0 ? chosen : optionsVisible.value.findIndex((o) => !unavailable(o));
    await nextTick();
    if (canSearch.value) search.value?.focus();
  },
  { immediate: true },
);
function choose(o: SelectOption) {
  if (unavailable(o)) return;
  if (p.multiple) {
    current.value = selected.value.includes(o.value)
      ? selected.value.filter((v) => v !== o.value)
      : [...selected.value, o.value];
    query.value = '';
    search.value?.focus();
  } else {
    current.value = o.value;
    open.value = false;
    picker.value?.focus();
  }
}
function key(e: KeyboardEvent) {
  if (e.defaultPrevented || e.isComposing || e.keyCode === 229 || p.disabled) return;
  if (e.key === 'ArrowUp' || e.key === 'ArrowDown' || (popup.value && ['Home', 'End'].includes(e.key))) {
    e.preventDefault();
    if (!popup.value) open.value = true;
    else active.value = nextEnabled(optionsVisible.value, active.value, e.key, unavailable);
  } else if (e.key === 'Enter' || (e.key === ' ' && !(canSearch.value && popup.value))) {
    e.preventDefault();
    if (!popup.value) open.value = true;
    else if (optionsVisible.value[active.value]) choose(optionsVisible.value[active.value]);
  } else if (e.key === 'Escape' || e.key === 'Tab') {
    if (e.key === 'Escape') e.preventDefault();
    open.value = false;
  } else if (e.key === 'Backspace' && p.multiple && !query.value && selected.value.length)
    current.value = selected.value.slice(0, -1);
}
function filter(e: Event) {
  query.value = (e.target as HTMLInputElement).value;
  emit('search', query.value);
  active.value = optionsVisible.value.findIndex((o) => !unavailable(o));
}
function clear() {
  current.value = p.multiple ? [] : '';
  query.value = '';
}
const emptyLabel = computed(() => p.placeholder ?? t('common.select'));
const attrs = useAttrs();
function menuProps() {
  return {
    rows: rows.value,
    active: active.value,
    listId: listId.value,
    query: query.value,
    selected: selected.value,
    unavailable,
    multiple: p.multiple,
    labelledBy: p.label ? id.value + '-label' : (attrs['aria-labelledby'] as string | undefined),
    label: attrs['aria-label'] as string | undefined,
    empty: p.notFoundContent ?? t('common.noOptions'),
    onHover: (i: number) => {
      active.value = i;
    },
    onSelect: choose,
  };
}
defineExpose({ focus: () => picker.value?.focus() });
</script>

<template>
  <InputPicker
    ref="picker"
    :id="id"
    kind="select"
    :label="label"
    :hint="hint"
    :error="error"
    :size="size"
    :status="status"
    :disabled="disabled"
    :open="open"
    :allow-clear="allowClear"
    :has-value="!!selected.length"
    :trigger-class="
      [multiple && 'at-select--multiple', canSearch && 'at-select--searchable'].filter(Boolean).join(' ')
    "
    :list-id="listId"
    :placement="placement"
    :popup-class-name="popupClassName"
    :popup-style="popupStyle"
    :match-width="popupMatchSelectWidth"
    :active-descendant="active >= 0 && !canSearch ? listId + '-' + active : undefined"
    @update:open="open = $event"
    @clear="clear"
    @keydown="key"
  >
    <template v-if="prefix || $slots.prefix" #prefix
      ><slot name="prefix">{{ prefix }}</slot></template
    >
    <span
      :class="multiple ? 'at-selector__tags' : undefined"
      :style="multiple ? undefined : { display: 'contents' }"
    >
      <template v-if="multiple"
        ><SelectorTag
          v-for="o in shown"
          :key="o.value"
          :label="o.label"
          :disabled="disabled"
          @remove="choose(o)"
          ><slot name="label" :option="o">{{ o.label }}</slot></SelectorTag
        ><span v-if="labels.length > shown.length" class="at-selector__tag at-selector__tag--count"
          >+{{ labels.length - shown.length }}</span
        ></template
      >
      <input
        v-if="canSearch && popup"
        ref="search"
        class="at-selector__search"
        :value="query"
        :placeholder="multiple ? (selected.length ? '' : emptyLabel) : (labels[0]?.label ?? emptyLabel)"
        :aria-label="label ? t('common.searchLabel', { label }) : t('common.searchOptions')"
        aria-autocomplete="list"
        :aria-controls="listId"
        :aria-activedescendant="active >= 0 ? listId + '-' + active : undefined"
        @input="filter"
      />
      <span
        v-else-if="!multiple || !selected.length"
        :class="{ 'at-selector__value': !multiple, 'at-selector__placeholder': !labels.length }"
        ><template v-if="labels[0]"
          ><span v-if="labels[0].icon" class="at-select__option-icon">{{ labels[0].icon }}</span
          ><slot name="label" :option="labels[0]">{{ labels[0].label }}</slot></template
        ><template v-else>{{ emptyLabel }}</template></span
      >
    </span>
    <template v-if="name"
      ><input v-for="v in selected" :key="v" type="hidden" :name="name" :value="v"
    /></template>
    <template #popup>
      <slot name="popup-before" />
      <slot name="popup" :menu="SelectMenu" :menu-props="menuProps()">
        <SelectMenu v-bind="menuProps()"
          ><template v-if="$slots.option" #option="scope"><slot name="option" v-bind="scope" /></template
          ><template v-if="$slots.empty" #empty><slot name="empty" /></template
        ></SelectMenu>
      </slot>
      <slot name="popup-after" />
    </template>
  </InputPicker>
</template>
