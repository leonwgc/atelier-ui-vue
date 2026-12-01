<script setup lang="ts">
import { computed, ref, shallowRef, watch } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Select } from 'atelier-ui-vue/select';
import SourceCode from './SourceCode.vue';
import groups from 'virtual:atelier-props/index';

const props = defineProps<{ name: string; english: boolean; selection: string }>();
const emit = defineEmits<{ select: [value: string] }>();
const compound: Record<string, string[]> = {
  Form: ['Controller', 'FormProvider'],
  Grid: ['GridCol'],
  Layout: ['LayoutHeader', 'LayoutContent', 'LayoutSider', 'LayoutFooter'],
  Typography: ['Title', 'Text', 'Paragraph', 'Link'],
  ListItem: ['ListItemMeta'],
  Splitter: ['SplitterPanel'],
};
type Entry = Awaited<ReturnType<(typeof groups)[string]>>['default'][number];
const options = shallowRef<{ label: string; options: { label: string; value: string }[] }[]>([]);
const entries = shallowRef<Record<string, Entry>>({});
const selected = computed(() => props.selection);
const active = computed(() => entries.value[selected.value]);
const shown = ref(false);
const revision = ref(0);
const status = ref('');
const tr = (zh: string, en: string) => (props.english ? en : zh);
watch(
  () => props.name,
  async (name, _, cleanup) => {
    let cancelled = false;
    cleanup(() => {
      cancelled = true;
    });
    options.value = [];
    const names = [name, ...(compound[name] ?? [])].filter((key) => key in groups);
    const loaded = await Promise.all(
      names.map(async (key) => ({ key, rows: (await groups[key]()).default })),
    );
    if (cancelled) return;
    entries.value = Object.fromEntries(
      loaded.flatMap(({ key, rows }) => rows.map((row) => [key + '.' + row.name, row])),
    );
    options.value = loaded.map(({ key, rows }) => ({
      label: key,
      options: rows.map((row) => ({ label: key + '.' + row.name, value: key + '.' + row.name })),
    }));
  },
  { immediate: true },
);
watch(selected, () => {
  shown.value = false;
  revision.value = 0;
  status.value = '';
});
async function copy() {
  if (!active.value) return;
  try {
    await navigator.clipboard.writeText(active.value.source);
    status.value = 'copied';
  } catch {
    shown.value = true;
    status.value = 'select';
  }
}
</script>
<template>
  <section v-if="options.length" class="prop-explorer">
    <h2>{{ tr('属性示例', 'Property examples') }}</h2>
    <Select
      size="sm"
      :label="tr('选择属性、事件或插槽', 'Choose a prop, event or slot')"
      :options="options"
      :model-value="selected"
      searchable
      allow-clear
      @change="(value) => emit('select', String(value))"
    />
    <template v-if="active">
      <div class="prop-preview" :data-example="selected">
        <component :is="active.component" :key="selected + revision" />
      </div>
      <div class="prop-actions">
        <Button size="sm" @click="revision++">{{ tr('重新运行', 'Run again') }}</Button>
        <Button size="sm" :aria-expanded="shown" @click="shown = !shown">{{
          shown ? tr('收起源码', 'Hide source') : tr('查看源码', 'View source')
        }}</Button>
        <Button size="sm" @click="copy">{{ tr('复制代码', 'Copy code') }}</Button>
        <span role="status">{{
          status === 'copied'
            ? tr('已复制', 'Copied')
            : status === 'select'
              ? tr('请选择源码并复制', 'Select the source and copy it')
              : ''
        }}</span>
      </div>
      <pre v-if="shown" class="prop-code"><SourceCode :source="active.source" /></pre>
    </template>
  </section>
</template>
