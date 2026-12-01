<script setup lang="ts">
import { computed, ref, watch, onBeforeUnmount } from 'vue';
import type { LinkProps, TitleProps } from './typography';
import StaticContent from './StaticContent.vue';
import DecoratedText from './DecoratedText.vue';
import Textarea from '../Textarea.vue';
import { useLocale } from '../locale';
interface Props extends TitleProps, LinkProps {
  kind: 'text' | 'paragraph' | 'title' | 'link';
}
const props = withDefaults(defineProps<Props>(), { level: 1 });
const pack = useLocale();
const copied = ref(false);
const editing = ref(false);
const expanded = ref(false);
const content = ref<HTMLElement | null>(null);
const plain = ref('');
const draft = ref('');
const editor = ref<InstanceType<typeof Textarea> | null>(null);
const editConfig = computed(() => (typeof props.editable === 'object' ? props.editable : {}));
const copyConfig = computed(() => (typeof props.copyable === 'object' ? props.copyable : {}));
const clamp = computed(() => (typeof props.ellipsis === 'object' ? props.ellipsis : {}));
const clamped = computed(() => !!props.ellipsis && !expanded.value);
const rows = computed(() => clamp.value.rows ?? 1);
const edit = computed(() => !!props.editable && (editConfig.value.editing ?? editing.value));
const tags = computed(() =>
  [
    props.strong && 'strong',
    props.italic && 'i',
    props.underline && 'u',
    props.delete && 'del',
    props.mark && 'mark',
    props.keyboard && 'kbd',
    props.code && 'code',
  ].filter((tag): tag is string => !!tag),
);
const rootTag = computed(() =>
  props.kind === 'title'
    ? edit.value
      ? 'div'
      : 'h' + props.level
    : props.kind === 'link'
      ? 'a'
      : props.kind === 'paragraph'
        ? 'div'
        : 'span',
);
const hint = computed(() => (clamped.value && clamp.value.tooltip !== false ? plain.value : undefined));
const copyLabel = computed(
  () =>
    copyConfig.value.tooltips?.[copied.value ? 1 : 0] ??
    pack.t(copied.value ? 'typography.copied' : 'typography.copy'),
);
watch(
  content,
  (el, _, cleanup) => {
    if (!el) return;
    const sync = () => {
      plain.value = el.textContent ?? '';
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(el, { characterData: true, subtree: true, childList: true });
    cleanup(() => observer.disconnect());
  },
  { flush: 'post' },
);
let activeEdit = false;
watch(
  editor,
  (el) => {
    if (!el) return;
    activeEdit = true;
    draft.value = content.value?.textContent ?? plain.value;
    el.focus();
    requestAnimationFrame(() => el.area?.setSelectionRange(el.area.value.length, el.area.value.length));
  },
  { flush: 'post' },
);
function start() {
  editConfig.value.onStart?.();
  if (editConfig.value.editing === undefined) editing.value = true;
}
function finish(commit: boolean) {
  if (!activeEdit) return;
  activeEdit = false;
  if (commit) editConfig.value.onChange?.(draft.value);
  else editConfig.value.onCancel?.();
  editConfig.value.onEnd?.();
  editing.value = false;
}
function key(event: KeyboardEvent) {
  if (event.key === 'Escape' || (event.key === 'Enter' && !event.shiftKey && !event.isComposing)) {
    event.preventDefault();
    finish(event.key === 'Enter');
  }
}
let timer: ReturnType<typeof setTimeout> | undefined;
onBeforeUnmount(() => clearTimeout(timer));
async function copy() {
  const text = copyConfig.value.text ?? content.value?.textContent ?? plain.value;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    document.body.appendChild(area);
    try {
      area.select();
      document.execCommand('copy');
    } finally {
      area.remove();
    }
  }
  copied.value = true;
  clearTimeout(timer);
  timer = setTimeout(() => {
    copied.value = false;
  }, 2000);
  copyConfig.value.onCopy?.();
}
function expand() {
  expanded.value = true;
  clamp.value.onExpand?.();
}
function preventDisabled(event: MouseEvent) {
  if (props.kind === 'link' && props.disabled) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
}
</script>

<template>
  <component
    :is="rootTag"
    class="at-typography"
    :class="[
      kind === 'title' && 'at-typography--h' + level,
      kind !== 'text' && 'at-typography--' + kind,
      type && 'at-typography--' + type,
      {
        'at-typography--disabled': disabled,
        'at-typography--editing': edit,
        'at-typography--ellipsis': clamped && rows <= 1,
        'at-typography--clamp': clamped && rows > 1,
      },
    ]"
    :style="kind !== 'paragraph' && clamped && rows > 1 ? { WebkitLineClamp: rows } : undefined"
    :title="kind === 'paragraph' ? undefined : hint"
    :href="kind === 'link' && !disabled ? href : undefined"
    :target="target"
    :rel="target === '_blank' ? (rel ?? 'noopener noreferrer') : rel"
    :aria-disabled="(kind === 'link' && disabled) || undefined"
    :tabindex="kind === 'link' && disabled ? -1 : undefined"
    @click.capture="preventDisabled"
  >
    <Textarea
      v-if="edit"
      ref="editor"
      v-model="draft"
      auto-size
      class="at-typography__editor"
      :maxlength="editConfig.maxLength"
      :rows="1"
      :aria-label="pack.t('typography.editText')"
      @keydown="key"
      @blur="finish(true)"
    />
    <component
      :is="kind === 'paragraph' ? 'p' : 'span'"
      v-show="!edit"
      :class="kind === 'paragraph' ? 'at-typography__paragraph-text' : undefined"
      :style="kind === 'paragraph' && clamped && rows > 1 ? { WebkitLineClamp: rows } : undefined"
      :title="kind === 'paragraph' ? hint : undefined"
    >
      <span ref="content"
        ><DecoratedText :tags="tags"><slot /></DecoratedText
      ></span>
      <template v-if="kind === 'paragraph' && clamped && clamp.expandable">{{ ' ' }}</template>
      <button
        v-if="clamped && clamp.expandable && kind !== 'link'"
        type="button"
        class="at-typography__expand"
        @click="expand"
      >
        <StaticContent :content="clamp.symbol ?? pack.t('common.expand')" />
      </button>
    </component>
    <span v-if="!edit && (copyable || editable)" class="at-typography__actions">
      <button
        v-if="editable"
        type="button"
        class="at-typography__action"
        :aria-label="pack.t('typography.edit')"
        :title="pack.t('typography.edit')"
        @click.stop.prevent="start"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      </button>
      <button
        v-if="copyable"
        type="button"
        class="at-typography__action"
        :class="{ 'at-typography__action--done': copied }"
        :aria-label="copyLabel"
        :title="copyLabel"
        @click.stop.prevent="copy"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path v-if="copied" d="m5 12 4.5 4.5L19 7" />
          <template v-else>
            <rect x="9" y="9" width="13" height="13" rx="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </template>
        </svg>
      </button>
    </span>
  </component>
</template>
