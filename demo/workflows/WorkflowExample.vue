<script setup lang="ts">
import { nextTick, ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import SourceCode from '../SourceCode.vue';

const props = defineProps<{
  id: string;
  title: string;
  description: string;
  english: boolean;
  source: string;
}>();
const tr = (zh: string, en: string) => (props.english ? en : zh);
const showSource = ref(false);
const revision = ref(0);
const code = ref<HTMLElement>();
const copyStatus = ref<'copied' | 'select'>();
async function copySource() {
  try {
    await navigator.clipboard.writeText(props.source);
    copyStatus.value = 'copied';
  } catch {
    showSource.value = true;
    await nextTick();
    if (code.value) {
      const range = document.createRange();
      range.selectNodeContents(code.value);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
    copyStatus.value = 'select';
  }
}
</script>

<template>
  <section class="workflow-example" :aria-labelledby="id + '-title'">
    <header>
      <h2 :id="id + '-title'">{{ title }}</h2>
      <p>{{ description }}</p>
    </header>
    <div :key="revision" class="workflow-example__preview"><slot /></div>
    <footer>
      <Button
        size="sm"
        variant="tertiary"
        :aria-expanded="showSource"
        :aria-controls="id + '-source'"
        @click="showSource = !showSource"
      >
        {{ showSource ? tr('收起源码', 'Hide source') : tr('查看源码', 'View source') }}
      </Button>
      <Button size="sm" variant="tertiary" @click="copySource">{{ tr('复制代码', 'Copy code') }}</Button>
      <Button size="sm" variant="tertiary" @click="revision++">{{ tr('重置示例', 'Reset example') }}</Button>
      <span v-if="copyStatus" role="status">
        {{
          copyStatus === 'copied'
            ? tr('已复制', 'Copied')
            : tr('源码已选中，请使用系统复制快捷键。', 'Source selected. Use your system copy shortcut.')
        }}
      </span>
    </footer>
    <pre
      v-if="showSource"
      :id="id + '-source'"
      ref="code"
      tabindex="0"
      :aria-label="tr('示例源码', 'Example source')"
    ><SourceCode :source="source" /></pre>
  </section>
</template>

<style scoped>
.workflow-example {
  min-width: 0;
  border: 1px solid var(--at-color-border);
  border-radius: var(--at-radius-lg);
  background: var(--at-color-surface);
}
.workflow-example > header,
.workflow-example__preview,
.workflow-example > footer {
  padding: var(--at-space-4) clamp(var(--at-space-3), 3vw, var(--at-space-5));
}
.workflow-example > header {
  border-bottom: 1px solid var(--at-color-border);
}
.workflow-example h2 {
  font-weight: 600;
  margin: 0;
  font-size: 1.35rem;
}
.workflow-example p {
  margin: var(--at-space-1) 0 0;
  color: var(--at-color-subtle);
}
.workflow-example > footer {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--at-space-2);
  border-top: 1px solid var(--at-color-border);
}
.workflow-example > footer span {
  font-size: var(--at-font-size-sm);
  color: var(--at-color-subtle);
}
.workflow-example pre {
  margin: 0 var(--at-space-4) var(--at-space-4);
  padding: var(--at-space-3);
  overflow: auto;
  max-height: 30rem;
  color: var(--at-color-text);
  border-radius: var(--at-radius-sm);
  background: var(--at-color-surface-muted);
}
</style>
