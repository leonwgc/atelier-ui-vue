<script setup lang="ts">
import './styles/theme.css';
import { ref, computed, nextTick } from 'vue';
import Textarea from './Textarea.vue';
import InputField from './internal/InputField.vue';
import InputPopup from './internal/InputPopup.vue';
import SuggestionList from './internal/SuggestionList.vue';
import {
  useInputModel,
  useFieldId,
  nextEnabled,
  fieldAttrs,
  type PopupFieldProps,
} from './internal/input-state';
import type { MentionOption, MentionOptionInput } from './internal/select-types';
import { caretOffset } from './internal/input-caret';
import { useLocale } from './locale';
import './styles/mentions.css';
defineOptions({ inheritAttrs: false });
const p = withDefaults(
  defineProps<
    PopupFieldProps & {
      options: MentionOptionInput[];
      modelValue?: string;
      defaultValue?: string;
      prefix?: string | string[];
      split?: string;
      filterOption?: boolean | ((q: string, o: MentionOption) => boolean);
      notFoundContent?: string;
      autoSize?: boolean | { minRows?: number; maxRows?: number };
      rows?: number;
    }
  >(),
  { prefix: '@', split: ' ', filterOption: true, rows: 3, size: 'md' },
);
const emit = defineEmits<{
  'update:modelValue': [value: string];
  change: [value: string];
  select: [option: MentionOption, prefix: string];
  search: [query: string, prefix: string];
}>();
const { t } = useLocale(),
  id = useFieldId('mentions', () => p.id),
  field = ref<InstanceType<typeof Textarea> | null>(null);
const anchor = ref<HTMLElement | null>(null),
  caret = ref<{ left: number; top: number; height: number }>(),
  trig = ref<{ prefix: string; start: number; query: string } | null>(null),
  active = ref(0);
const input = computed(() => field.value?.area ?? null),
  shown = computed(() => !!trig.value && !p.disabled);
const model = useInputModel(
  () => p.modelValue,
  p.defaultValue ?? '',
  (v) => {
    emit('update:modelValue', v);
    emit('change', v);
  },
);
const options = computed(() => {
  const q = trig.value?.query ?? '',
    filter = p.filterOption;
  return p.options
    .map((o) => (typeof o === 'string' ? { value: o, label: o } : o))
    .filter(
      (o) =>
        !q ||
        filter === false ||
        (typeof filter === 'function'
          ? filter(q, o)
          : [o.value, o.label].some((s) => s?.toLocaleLowerCase().includes(q.toLocaleLowerCase()))),
    );
});
function locate() {
  if (input.value && trig.value) caret.value = caretOffset(input.value, trig.value.start);
}
function sync() {
  const el = input.value;
  if (!el) return;
  const before = el.value.slice(0, el.selectionStart);
  for (const prefix of Array.isArray(p.prefix) ? p.prefix : [p.prefix]) {
    const start = before.lastIndexOf(prefix);
    if (start < 0 || (start > 0 && !/\s/.test(before[start - 1]))) continue;
    const query = before.slice(start + prefix.length);
    if (/\s/.test(query)) continue;
    trig.value = { start, query, prefix };
    active.value = 0;
    emit('search', query, prefix);
    locate();
    return;
  }
  trig.value = null;
}
async function select(o: MentionOption) {
  const el = input.value,
    trigger = trig.value;
  if (!trigger || o.disabled) return;
  const cursor = el?.selectionStart ?? model.value.length,
    insert = trigger.prefix + o.value + p.split;
  model.value = model.value.slice(0, trigger.start) + insert + model.value.slice(cursor);
  emit('select', o, trigger.prefix);
  trig.value = null;
  await nextTick();
  el?.focus();
  el?.setSelectionRange(trigger.start + insert.length, trigger.start + insert.length);
}
function key(e: KeyboardEvent) {
  if (!shown.value || e.isComposing || e.defaultPrevented) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    active.value = nextEnabled(options.value, active.value, e.key, (o) => !!o.disabled);
  } else if ((e.key === 'Enter' || e.key === 'Tab') && options.value[active.value]) {
    e.preventDefault();
    select(options.value[active.value]);
  } else if (e.key === 'Escape') {
    e.preventDefault();
    trig.value = null;
  }
}
defineExpose({ focus: () => field.value?.focus(), blur: () => field.value?.blur() });
</script>

<template>
  <InputField :id="id" :label="label" :hint="hint" :error="error" :class="$attrs.class">
    <div
      :class="[
        'at-mentions',
        'at-mentions--' + size,
        (status || error) && 'at-mentions--' + (status ?? 'error'),
        { 'at-mentions--open': shown, 'at-mentions--disabled': disabled },
      ]"
    >
      <Textarea
        ref="field"
        v-bind="fieldAttrs($attrs)"
        :id="id"
        :model-value="model"
        :auto-size="autoSize"
        :rows="rows"
        :disabled="disabled"
        :placeholder="placeholder ?? t('mentions.placeholder')"
        aria-autocomplete="list"
        :aria-controls="shown ? id + '-listbox' : undefined"
        :aria-activedescendant="shown && options[active] ? id + '-listbox-' + active : undefined"
        :aria-invalid="!!error || status === 'error' || undefined"
        @update:model-value="
          model = $event;
          sync();
        "
        @click="sync"
        @keyup="($event as KeyboardEvent).key.startsWith('Arrow') && !shown && sync()"
        @keydown="key"
        @scroll="locate"
      />
      <span
        ref="anchor"
        class="at-mentions__caret"
        aria-hidden="true"
        :style="
          caret ? { left: caret.left + 'px', top: caret.top + 'px', height: caret.height + 'px' } : undefined
        "
      />
    </div>
    <InputPopup
      :anchor="anchor"
      :inside="input"
      :open="shown"
      :placement="placement"
      :gap="4"
      :class="['at-mentions__popup', 'at-popup--' + size, popupClassName]"
      :style="popupStyle"
      @dismiss="trig = null"
    >
      <SuggestionList
        :id="id + '-listbox'"
        kind="mentions"
        :label="t('mentions.label')"
        :items="options"
        :active="active"
        :query="trig?.query ?? ''"
        highlight
        :empty="notFoundContent ?? t('mentions.empty')"
        @hover="active = $event"
        @select="select"
        ><template v-if="$slots.option" #option="scope"><slot name="option" v-bind="scope" /></template
        ><template v-if="$slots.empty" #empty><slot name="empty" /></template
      ></SuggestionList>
    </InputPopup>
  </InputField>
</template>
