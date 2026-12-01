<script setup lang="ts">
import './styles/theme.css';

import { ref, computed, type CSSProperties } from 'vue';
import { useFieldId, useInputModel } from './internal/input-state';
import type { TransferItem, TransferDirection } from './internal/choice';
import Checkbox from './Checkbox.vue';
import Button from './Button.vue';
import Input from './Input.vue';
import InputGlyph from './internal/InputGlyph.vue';
import { useLocale } from './locale';
import './styles/transfer.css';
const p = withDefaults(
  defineProps<{
    dataSource: TransferItem[];
    targetKeys?: string[];
    modelValue?: string[];
    defaultTargetKeys?: string[];
    selectedKeys?: string[];
    titles?: [string, string];
    operations?: [string, string];
    showSearch?: boolean;
    searchPlaceholder?: string;
    filterOption?: (query: string, item: TransferItem) => boolean;
    showSelectAll?: boolean;
    oneWay?: boolean;
    disabled?: boolean;
    listStyle?: CSSProperties;
    notFoundContent?: string;
  }>(),
  { showSelectAll: true },
);
const emit = defineEmits<{
  'update:modelValue': [value: string[]];
  'update:targetKeys': [value: string[]];
  'update:selectedKeys': [value: string[]];
  change: [value: string[], direction: TransferDirection, keys: string[]];
  selectChange: [source: string[], target: string[]];
}>();
const { t } = useLocale(),
  id = useFieldId('transfer', () => undefined);
const targets = useInputModel(
  () => p.targetKeys ?? p.modelValue,
  p.defaultTargetKeys ?? [],
  (v) => {
    emit('update:modelValue', v);
    emit('update:targetKeys', v);
  },
);
const selected = useInputModel(
  () => p.selectedKeys,
  [] as string[],
  (v) => {
    emit('update:selectedKeys', v);
    emit(
      'selectChange',
      v.filter((k) => !targets.value.includes(k)),
      v.filter((k) => targets.value.includes(k)),
    );
  },
);
const queries = ref({ left: '', right: '' }),
  directions: TransferDirection[] = ['left', 'right'];
const panels = computed(() =>
  directions.map((dir, i) => {
    const all =
      dir === 'left'
        ? p.dataSource.filter((o) => !targets.value.includes(o.key))
        : targets.value.flatMap((k) => p.dataSource.find((o) => o.key === k) ?? []);
    const q = queries.value[dir].trim(),
      visible = all.filter(
        (o) =>
          !q ||
          (p.filterOption
            ? p.filterOption(q, o)
            : o.title.toLocaleLowerCase().includes(q.toLocaleLowerCase())),
      );
    const selectable = visible.filter((o) => !o.disabled).map((o) => o.key),
      checked = selectable.filter((k) => selected.value.includes(k)),
      allChecked = selectable.length > 0 && checked.length === selectable.length;
    return {
      dir,
      title: p.titles?.[i] ?? t(i ? 'transfer.target' : 'transfer.source'),
      all,
      visible,
      selectable,
      checked,
      allChecked,
      indeterminate: !!checked.length && !allChecked,
      removable: p.oneWay && dir === 'right',
      selected: all.filter((o) => !o.disabled && selected.value.includes(o.key)).map((o) => o.key),
    };
  }),
);
function move(direction: TransferDirection, keys: string[]) {
  if (!keys.length || p.disabled) return;
  const next =
    direction === 'right'
      ? [...new Set([...targets.value, ...keys])]
      : targets.value.filter((k) => !keys.includes(k));
  targets.value = next;
  emit('change', next, direction, keys);
  selected.value = selected.value.filter((k) => !keys.includes(k));
}
</script>

<template>
  <div :class="['at-transfer', oneWay && 'at-transfer--one-way']">
    <template v-for="(panel, i) in panels" :key="panel.dir">
      <div v-if="i === 1" class="at-transfer__actions"
        ><Button
          v-for="dir in oneWay ? ['right'] : ['right', 'left']"
          :key="dir"
          size="sm"
          variant="primary"
          class="at-transfer__move"
          :disabled="disabled || !panels[dir === 'right' ? 0 : 1].selected.length"
          :aria-label="
            operations?.[dir === 'right' ? 0 : 1] ??
            t(dir === 'right' ? 'transfer.moveRight' : 'transfer.moveLeft')
          "
          @click="move(dir as TransferDirection, panels[dir === 'right' ? 0 : 1].selected)"
          ><InputGlyph :name="dir === 'right' ? 'right' : 'left'" /><span
            v-if="panels[dir === 'right' ? 0 : 1].selected.length"
            class="at-transfer__move-count"
            >{{ panels[dir === 'right' ? 0 : 1].selected.length }}</span
          ></Button
        ></div
      >
      <section
        :class="['at-transfer__panel', disabled && 'at-transfer__panel--disabled']"
        :style="listStyle"
        :aria-labelledby="id + '-' + panel.dir + '-title'"
      >
        <header class="at-transfer__header"
          ><Checkbox
            v-if="showSelectAll && !panel.removable"
            :aria-label="t('transfer.selectAll', { title: panel.title })"
            :model-value="panel.allChecked"
            :disabled="disabled || !panel.selectable.length"
            :indeterminate="panel.indeterminate"
            @change="
              selected = $event
                ? [...new Set([...selected, ...panel.selectable])]
                : selected.filter((k) => !panel.selectable.includes(k))
            "
          /><strong :id="id + '-' + panel.dir + '-title'">{{ panel.title }}</strong
          ><span class="at-transfer__count"
            >{{ panel.checked.length ? panel.checked.length + '/' + panel.all.length : panel.all.length }}
            {{ t('transfer.items') }}</span
          ></header
        >
        <Input
          v-if="showSearch"
          v-model="queries[panel.dir]"
          class="at-transfer__search"
          size="sm"
          clearable
          :disabled="disabled"
          :aria-label="t('transfer.search', { title: panel.title })"
          :placeholder="searchPlaceholder ?? t('common.search')"
          ><template #prefix><InputGlyph name="search" /></template
        ></Input>
        <ul class="at-transfer__list" role="list"
          ><li v-if="!panel.visible.length" class="at-transfer__empty"
            ><slot name="empty">{{ notFoundContent ?? t('common.noData') }}</slot></li
          >
          <li
            v-for="item in panel.visible"
            :key="item.key"
            :class="[
              'at-transfer__item',
              {
                'at-transfer__item--checked': selected.includes(item.key),
                'at-transfer__item--disabled': item.disabled,
              },
            ]"
          >
            <component
              :is="panel.removable ? 'div' : Checkbox"
              class="at-transfer__option"
              v-bind="
                panel.removable
                  ? {}
                  : { modelValue: selected.includes(item.key), disabled: disabled || item.disabled }
              "
              @change="selected = $event ? [...selected, item.key] : selected.filter((k) => k !== item.key)"
              ><span class="at-transfer__text"
                ><slot name="item" :item="item">{{ item.title }}</slot
                ><small v-if="item.description">{{ item.description }}</small></span
              ></component
            >
            <button
              v-if="panel.removable"
              type="button"
              class="at-transfer__remove"
              :aria-label="t('common.removeItem', { name: item.title })"
              :disabled="disabled || item.disabled"
              @click="move('left', [item.key])"
              ><InputGlyph name="close" :size="12"
            /></button> </li></ul
        ><footer v-if="$slots.footer" class="at-transfer__footer"
          ><slot
            name="footer"
            :direction="panel.dir"
            :total="panel.all.length"
            :selected="panel.checked.length"
        /></footer>
      </section>
    </template>
  </div>
</template>
