<script setup lang="ts">
import StaticContent from './StaticContent.vue';
import { computed } from 'vue';
import { createTranslator, resolveLocale } from '../locale';
import { closeEntry, feedbackEntries } from './feedbackStore';
import '../styles/theme.css';
import '../styles/message.css';
import '../styles/notification.css';
const displayed = computed(() => {
  const counts = new Map<string, number>();
  return feedbackEntries.value.map((entry) => {
    const group = entry.kind === 'message' ? 'top' : (entry.placement ?? 'top-right');
    const index = counts.get(group) ?? 0;
    counts.set(group, index + 1);
    const position = 20 + index * (entry.kind === 'message' ? 58 : 104);
    const pack = resolveLocale(entry.locale);
    return {
      entry,
      locale: pack.locale,
      t: createTranslator(pack.messages),
      style: { [group.startsWith('top') ? 'top' : 'bottom']: position + 'px' },
    };
  });
});
</script>

<template>
  <div class="at-feedback-host" aria-live="polite">
    <template v-for="{ entry, locale, t, style } in displayed" :key="entry.id">
      <div
        v-if="entry.kind === 'message'"
        :lang="locale"
        :data-at-theme="entry.colorScheme"
        :class="['at-message', 'at-message--' + entry.type]"
        :role="entry.type === 'error' ? 'alert' : 'status'"
        :style="style"
      >
        <span aria-hidden="true">{{
          entry.type === 'success' ? '✓' : entry.type === 'error' ? '!' : '·'
        }}</span
        ><StaticContent :content="entry.content" />
        <button type="button" :aria-label="t('common.closeMessage')" @click="closeEntry(entry.id)">×</button>
      </div>
      <aside
        v-else
        :lang="locale"
        :data-at-theme="entry.colorScheme"
        :class="['at-notification', 'at-notification--' + entry.placement, 'at-notification--' + entry.type]"
        role="status"
        :style="style"
      >
        <div>
          <strong><StaticContent :content="entry.title" /></strong>
          <p v-if="entry.description"><StaticContent :content="entry.description" /></p>
        </div>
        <button type="button" :aria-label="t('common.closeNotification')" @click="closeEntry(entry.id)">
          ×
        </button>
      </aside>
    </template>
  </div>
</template>
