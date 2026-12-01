<script setup lang="ts">
import './styles/theme.css';
import './styles/upload.css';
import { shallowRef, ref, onBeforeUnmount } from 'vue';
import { useFieldId } from './internal/input-state';
import { useLocale } from './locale';
import Progress from './Progress.vue';
import UploadThumbnail from './internal/UploadThumbnail.vue';
import type { UploadRequest } from './internal/choice';
interface Item {
  id: number;
  file: File;
  percent: number;
  status?: 'uploading' | 'done' | 'error';
}
const p = withDefaults(
  defineProps<{
    accept?: string;
    multiple?: boolean;
    maxCount?: number;
    directory?: boolean;
    pastable?: boolean;
    listType?: 'text' | 'picture';
    customRequest?: (request: UploadRequest) => Promise<void>;
    disabled?: boolean;
  }>(),
  { listType: 'text' },
);
const emit = defineEmits<{ change: [files: File[]] }>();
const { t } = useLocale(),
  id = useFieldId('upload', () => undefined),
  input = ref<HTMLInputElement | null>(null);
const items = shallowRef<Item[]>([]),
  requests = new Map<number, AbortController>();
let seq = 0;
function cancel(key: number) {
  requests.get(key)?.abort();
  requests.delete(key);
}
onBeforeUnmount(() => {
  requests.forEach((r) => r.abort());
  requests.clear();
});
async function upload(item: Item) {
  if (!p.customRequest) return;
  cancel(item.id);
  const controller = new AbortController();
  requests.set(item.id, controller);
  function update(status: Item['status'], percent: number) {
    if (!controller.signal.aborted && requests.get(item.id) === controller)
      items.value = items.value.map((row) => (row.id === item.id ? { ...row, status, percent } : row));
  }
  update('uploading', 0);
  try {
    await p.customRequest({
      file: item.file,
      signal: controller.signal,
      onProgress: (n) => {
        if (Number.isFinite(n)) update('uploading', Math.min(100, Math.max(0, n)));
      },
    });
    update('done', 100);
  } catch {
    update('error', 0);
  } finally {
    if (requests.get(item.id) === controller) requests.delete(item.id);
  }
}
function updateFiles(incoming: File[]) {
  if (p.disabled) return;
  const types =
    p.accept
      ?.split(',')
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean) ?? [];
  const accepted = incoming.filter(
    (f) =>
      !types.length ||
      types.some((t) =>
        t.startsWith('.')
          ? f.name.toLowerCase().endsWith(t)
          : t.endsWith('/*')
            ? f.type.toLowerCase().startsWith(t.slice(0, -1))
            : f.type.toLowerCase() === t,
      ),
  );
  if (!accepted.length) return;
  const multi = p.multiple || p.directory,
    limit = Math.max(0, Math.floor(p.maxCount ?? Infinity)),
    prev = multi && limit !== 1 ? items.value : [];
  const added = accepted
      .slice(0, Math.max(0, (multi ? limit : Math.min(limit, 1)) - prev.length))
      .map((file) => ({ id: ++seq, file, percent: 0 })),
    next = [...prev.slice(0, limit), ...added];
  items.value.filter((i) => !next.includes(i)).forEach((i) => cancel(i.id));
  items.value = next;
  emit(
    'change',
    next.map((i) => i.file),
  );
  added.forEach(upload);
}
function inputChange(e: Event) {
  const el = e.target as HTMLInputElement;
  updateFiles(Array.from(el.files ?? []));
  el.value = '';
}
function paste(e: ClipboardEvent) {
  if (!p.pastable || p.disabled || e.defaultPrevented || !e.clipboardData?.files.length) return;
  e.preventDefault();
  updateFiles(Array.from(e.clipboardData.files));
}
function remove(i: Item) {
  cancel(i.id);
  items.value = items.value.filter((row) => row.id !== i.id);
  emit(
    'change',
    items.value.map((row) => row.file),
  );
}
</script>

<template>
  <div
    :class="['at-upload', disabled && 'at-upload--disabled']"
    @dragover.prevent
    @drop.prevent="updateFiles(Array.from($event.dataTransfer?.files ?? []))"
    @paste="paste"
  >
    <input
      ref="input"
      :id="id"
      class="at-upload__input"
      type="file"
      :aria-label="t('upload.choose')"
      :accept="accept"
      :multiple="multiple || directory"
      :webkitdirectory="directory ? '' : undefined"
      :disabled="disabled"
      @change="inputChange"
    />
    <div class="at-upload__prompt"
      ><span class="at-upload__icon" aria-hidden="true">↑</span
      ><div
        ><strong
          >{{ t('upload.prompt') }}
          <button type="button" :disabled="disabled" @click="input?.click()">{{
            t('upload.choose')
          }}</button></strong
        ><span>{{ accept ? t('upload.accept', { accept }) : t('upload.hint') }}</span></div
      ></div
    >
    <ul v-if="items.length" class="at-upload__list" :aria-label="t('upload.selected')"
      ><li v-for="item in items" :key="item.id">
        <UploadThumbnail
          v-if="listType === 'picture' && item.file.type.startsWith('image/')"
          :file="item.file"
        />
        <span class="at-upload__file"
          >{{ (directory && item.file.webkitRelativePath) || item.file.name
          }}<Progress v-if="item.status === 'uploading'" :percent="item.percent" /><small
            v-if="item.status === 'done'"
            role="status"
            >{{ t('upload.done') }}</small
          ><small v-if="item.status === 'error'" role="alert">{{ t('upload.failed') }}</small></span
        >
        <button
          v-if="item.status === 'error' && customRequest"
          type="button"
          :disabled="disabled"
          @click="upload(item)"
          >{{ t('upload.retry') }}</button
        >
        <button
          type="button"
          :disabled="disabled"
          :aria-label="t('common.removeItem', { name: item.file.name })"
          @click="remove(item)"
          >{{ t('common.remove') }}</button
        >
      </li></ul
    >
  </div>
</template>
