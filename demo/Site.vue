<script setup lang="ts">
import {
  computed,
  defineAsyncComponent,
  nextTick,
  onMounted,
  onBeforeUnmount,
  ref,
  watch,
  type Component,
} from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Icon } from 'atelier-ui-vue/icon';
import { ConfigProvider } from 'atelier-ui-vue/config-provider';
import { Input as AtInput } from 'atelier-ui-vue/input';
import { Modal } from 'atelier-ui-vue/modal';
import Overview from './Overview.vue';
import SourceCode from './SourceCode.vue';
import PropExamples from './PropExamples.vue';
import catalog from './catalog.json';
import apiData from './api.json';
import './site.css';

type ApiMember = { name: string; type: string };
const api: Record<string, ApiMember[]> = apiData;
const examples = import.meta.glob<{ default: Component }>('./examples/*.vue');
const sources = import.meta.glob<string>('./examples/*.vue', {
  eager: true,
  query: '?raw',
  import: 'default',
});
const views = Object.fromEntries(
  catalog.map(({ name }) => [name, defineAsyncComponent(examples['./examples/' + name + '.vue'])]),
);
const Workflows = defineAsyncComponent(() => import('./Workflows.vue'));
const platform = navigator.platform;
const lang = ref(document.documentElement.lang === 'en-US' ? 'en-US' : 'zh-CN');
const dark = ref(document.documentElement.dataset.atTheme === 'dark');
const english = computed(() => lang.value === 'en-US');
const tr = (zh: string, en: string) => (english.value ? en : zh);
const route = ref(location.hash.slice(2).split('?')[0]);
const property = ref(new URLSearchParams(location.hash.split('?')[1]).get('example') || '');
function selectProperty(value: string) {
  if (!current.value) return;
  property.value = value;
  const query = value ? '?' + new URLSearchParams({ example: value }) : '';
  history.replaceState(null, '', '#/' + current.value.slug + query);
}
const current = computed(() => catalog.find((c) => c.slug === route.value));
const isWorkflows = computed(() => route.value === 'workflows');
const isOverview = computed(() => !isWorkflows.value && !current.value);
const pageTitle = computed(
  () =>
    current.value?.name ??
    (isWorkflows.value ? tr('业务场景', 'Workflows') : tr('组件总览', 'Overview')),
);
const source = computed(() =>
  current.value ? sources['./examples/' + current.value.name + '.vue'] : '',
);
watch(
  pageTitle,
  (title) => {
    document.title = title + ' · Atelier UI Vue';
  },
  { immediate: true },
);
const query = ref('');
const search = ref(false);
const searchInput = ref<{ focus: () => void } | null>(null);
const sidebar = ref<HTMLElement | null>(null);
const code = ref<HTMLElement | null>(null);
const copyError = ref(false);
const compact = ref(false);
const mobile = ref(false);
const collapsed = ref<string[]>([]);
const codeOpen = ref(false);
const copied = ref(false);
const active = ref(0);
const matches = computed(() =>
  catalog.filter((c) => (c.name + c.zh).toLowerCase().includes(query.value.trim().toLowerCase())),
);
const groups = computed(() => [...new Set(catalog.map((c) => c.group))]);
function changeGroup(id: string) {
  collapsed.value = collapsed.value.includes(id)
    ? collapsed.value.filter((group) => group !== id)
    : [...collapsed.value, id];
}
function navigate(slug: string) {
  location.hash = '/' + slug;
  mobile.value = false;
  search.value = false;
}
function onHash() {
  mobile.value = false;
  route.value = location.hash.slice(2).split('?')[0];
  property.value = new URLSearchParams(location.hash.split('?')[1]).get('example') || '';
  codeOpen.value = false;
  copied.value = false;
  copyError.value = false;
  window.scrollTo(0, 0);
}
function closeNavigation() {
  mobile.value = false;
  nextTick(() => document.querySelector<HTMLButtonElement>('.mobile-toggle')?.focus());
}
async function openNavigation() {
  mobile.value = true;
  await nextTick();
  // Move focus after the browser applies the workspace's inert state.
  requestAnimationFrame(() => {
    if (!mobile.value) return;
    const target =
      sidebar.value?.querySelector<HTMLElement>('[aria-current="page"]') ??
      sidebar.value?.querySelector<HTMLElement>('.mobile-nav-close');
    target?.focus();
  });
}
function shortcut(e: KeyboardEvent) {
  if (mobile.value && e.key === 'Escape') {
    e.preventDefault();
    closeNavigation();
    return;
  }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    mobile.value = false;
    search.value = !search.value;
  }
  if (!search.value || matches.value.length === 0 || e.isComposing) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    active.value =
      (active.value + (e.key === 'ArrowDown' ? 1 : -1) + matches.value.length) % matches.value.length;
    document.getElementById('result-' + active.value)?.scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'Enter' && e.target instanceof HTMLInputElement) {
    e.preventDefault();
    navigate(matches.value[active.value].slug);
  }
}
async function copy() {
  copyError.value = false;
  try {
    await navigator.clipboard.writeText(source.value);
    copied.value = true;
  } catch {
    const selection = window.getSelection();
    if (!code.value || !selection) return;
    const range = document.createRange();
    range.selectNodeContents(code.value);
    selection.removeAllRanges();
    selection.addRange(range);
    copied.value = document.execCommand('copy');
    copyError.value = !copied.value;
  }
}
watch(query, () => {
  active.value = 0;
});
watch(search, async (value) => {
  if (!value) return;
  query.value = '';
  active.value = 0;
  await nextTick();
  searchInput.value?.focus();
});
watch([lang, dark], () => {
  const theme = dark.value ? 'dark' : 'light';
  document.documentElement.lang = lang.value;
  document.documentElement.dataset.atTheme = theme;
  try {
    localStorage.setItem('atelier-vue-lang', lang.value);
    localStorage.setItem('atelier-vue-theme', theme);
  } catch {
    /* Browser storage can be disabled in private browsing. */
  }
});
const narrow = window.matchMedia('(max-width:760px)');
function resize() {
  if (!narrow.matches) mobile.value = false;
}
onMounted(() => {
  narrow.addEventListener('change', resize);
  window.addEventListener('hashchange', onHash);
  window.addEventListener('keydown', shortcut);
});
onBeforeUnmount(() => {
  narrow.removeEventListener('change', resize);
  window.removeEventListener('hashchange', onHash);
  window.removeEventListener('keydown', shortcut);
});
</script>

<template>
  <ConfigProvider :color-scheme="dark ? 'dark' : 'light'" :locale="lang">
    <div class="docs" :class="{ compact, mobile }">
      <aside id="docs-navigation" ref="sidebar" class="sidebar">
        <div class="sidebar-heading">
          <a class="brand" href="#/overview" aria-label="Atelier UI Vue" @click="mobile = false"
            ><span aria-hidden="true">A</span><strong>Atelier UI <small>Vue</small></strong></a
          ><Button
            size="sm"
            variant="ghost"
            class="mobile-nav-close"
            :aria-label="tr('关闭导航', 'Close navigation')"
            @click="closeNavigation"
            ><template #icon><Icon name="close" :size="18" /></template
          ></Button>
        </div>
        <div class="guide-links">
          <a
            href="#/overview"
            :aria-current="isOverview ? 'page' : undefined"
            :title="tr('组件总览', 'Overview')"
            @click="mobile = false"
            ><Icon name="home" :size="17" /><span>{{ tr('组件总览', 'Overview') }}</span></a
          >
          <a
            href="#/workflows"
            :aria-current="isWorkflows ? 'page' : undefined"
            :title="tr('业务场景', 'Workflows')"
            @click="mobile = false"
            ><Icon name="folder" :size="17" /><span>{{ tr('业务场景', 'Workflows') }}</span></a
          >
        </div>
        <nav :aria-label="tr('组件导航', 'Components')">
          <section v-for="group in groups" :key="group">
            <button
              type="button"
              class="category"
              :aria-expanded="!collapsed.includes(group)"
              :title="english ? group : catalog.find((c) => c.group === group)?.groupZh"
              @click="changeGroup(group)"
            >
              <span>{{ english ? group : catalog.find((c) => c.group === group)?.groupZh }}</span
              ><i aria-hidden="true">{{ collapsed.includes(group) ? '›' : '⌄' }}</i>
            </button>
            <template v-if="!collapsed.includes(group)">
              <a
                v-for="item in catalog.filter((c) => c.group === group)"
                :key="item.slug"
                :href="'#/' + item.slug"
                :title="item.name"
                :aria-label="english || !item.zh ? item.name : item.name + ' ' + item.zh"
                :aria-current="current?.slug === item.slug ? 'page' : undefined"
                @click="mobile = false"
              >
                <i aria-hidden="true">{{ item.icon }}</i
                ><span
                  >{{ item.name }}<small v-if="!english && item.zh">{{ item.zh }}</small></span
                >
              </a>
            </template>
          </section>
        </nav>
      </aside>
      <button
        v-if="mobile"
        type="button"
        class="scrim"
        :aria-label="tr('关闭导航', 'Close navigation')"
        @click="closeNavigation"
      />
      <div class="workspace" :inert="mobile || undefined">
        <header>
          <Button
            class="rail-toggle"
            aria-controls="docs-navigation"
            :aria-expanded="!compact"
            size="sm"
            variant="ghost"
            :aria-label="tr('切换导航', 'Toggle navigation')"
            @click="compact = !compact"
            >{{ compact ? '›' : '‹' }}</Button
          >
          <Button
            class="mobile-toggle"
            aria-controls="docs-navigation"
            :aria-expanded="mobile"
            size="sm"
            variant="ghost"
            :aria-label="tr('打开导航', 'Open navigation')"
            @click="openNavigation"
            >☰</Button
          >
          <span class="crumb">{{ pageTitle }}</span>
          <div class="tools">
            <Button
              size="sm"
              class="search-trigger"
              :aria-label="tr('搜索组件', 'Search components')"
              @click="search = true"
            >
              <template #icon><Icon name="search" :size="16" /></template
              ><kbd>{{ /Mac|iPhone|iPad/.test(platform) ? '⌘ K' : 'Ctrl K' }}</kbd>
            </Button>
            <Button size="sm" @click="lang = english ? 'zh-CN' : 'en-US'">{{
              english ? '中文' : 'English'
            }}</Button>
            <Button size="sm" :aria-label="tr('切换主题', 'Change theme')" @click="dark = !dark">{{
              dark ? '☀' : '☾'
            }}</Button>
          </div>
        </header>
        <main>
          <Overview v-if="isOverview" :english="english" />
          <Workflows v-else-if="isWorkflows" :english="english" />
          <template v-else-if="current">
            <p class="section-name">{{ english ? current.group : current.groupZh }}</p>
            <h1>
              {{ current.name }} <small v-if="!english">{{ current.zh }}</small>
            </h1>
            <article class="example">
              <div class="example-toolbar">
                <h2>{{ tr('用法', 'Usage') }}</h2>
                <Button
                  size="sm"
                  variant="tertiary"
                  :aria-expanded="codeOpen"
                  @click="codeOpen = !codeOpen"
                  >{{ tr('示例源码', 'Source') }}</Button
                >
              </div>
              <div class="preview"><component :is="views[current.name]" :key="current.slug" /></div>
              <div v-if="codeOpen" class="source">
                <Button size="sm" @click="copy">{{
                  copied ? tr('已复制', 'Copied') : tr('复制', 'Copy')
                }}</Button
                ><span v-if="copyError" role="status">{{
                  tr(
                    '源码已选中，可使用系统复制快捷键。',
                    'Source selected. Use your system copy shortcut.',
                  )
                }}</span>
                <pre ref="code"><SourceCode :source="source" /></pre>
              </div>
            </article>
            <PropExamples
              :name="current.name"
              :english="english"
              :selection="property"
              @select="selectProperty"
            />
            <section v-if="api[current.name]?.length" class="api">
              <h2>API</h2>
              <table>
                <thead>
                  <tr>
                    <th>{{ tr('属性或事件', 'Prop or event') }}</th>
                    <th>TypeScript</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="member in api[current.name]" :key="member.name">
                    <td>{{ member.name }}</td>
                    <td>
                      <code>{{ member.type }}</code>
                    </td>
                  </tr>
                </tbody>
              </table>
            </section>
          </template>
        </main>
      </div>
    </div>
    <Modal v-model:open="search" :title="tr('搜索组件', 'Search components')" :footer="null">
      <AtInput
        ref="searchInput"
        v-model="query"
        role="combobox"
        aria-autocomplete="list"
        aria-controls="search-results"
        :aria-expanded="search"
        :aria-activedescendant="matches.length ? 'result-' + active : undefined"
        :aria-label="tr('组件名称', 'Component name')"
        :placeholder="tr('组件名称', 'Component name')"
        ><template #prefix><Icon name="search" :size="16" /></template
      ></AtInput>
      <div
        id="search-results"
        class="results"
        role="listbox"
        :aria-label="tr('匹配组件', 'Matching components')"
      >
        <button
          v-for="(item, i) in matches"
          :id="'result-' + i"
          :key="item.slug"
          type="button"
          role="option"
          :aria-selected="i === active"
          tabindex="-1"
          :class="{ active: i === active }"
          @click="navigate(item.slug)"
        >
          {{ item.name }}
        </button>
        <p v-if="!matches.length">{{ tr('未找到组件', 'No matching components') }}</p>
      </div>
    </Modal>
  </ConfigProvider>
</template>
