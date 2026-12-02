<script setup lang="ts">
import { computed, nextTick, ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Icon } from 'atelier-ui-vue/icon';
import { Segmented } from 'atelier-ui-vue/segmented';
import { version, exports as packageEntries } from '../package.json';
import { tokens } from '../design-tokens.json';
import { Form as formApi } from './api.json';
import catalog from './catalog.json';

const props = defineProps<{ english: boolean }>();
const tr = (zh: string, en: string) => (props.english ? en : zh);

const groups = [...new Set(catalog.map((item) => item.group))].map((name) => {
  const items = catalog.filter((item) => item.group === name);
  return { name, zh: items[0].groupZh, items };
});
const statistics = computed(() => [
  { value: catalog.length, label: tr('组件文档', 'Component guides') },
  {
    value: Object.entries(packageEntries).filter(
      ([key, entry]) => key !== '.' && typeof entry === 'object' && 'import' in entry,
    ).length,
    label: tr('公开模块', 'Public modules'),
  },
  {
    value: formApi.filter((item) => /^use[A-Z]/.test(item.name)).length,
    label: tr('表单组合式函数', 'Form composables'),
  },
  {
    value: new Set(
      Object.values(tokens).flatMap((group) => Object.values(group).map((token) => token.cssVariable)),
    ).size,
    label: tr('主题变量', 'Theme variables'),
  },
]);
const directory = ref<HTMLElement | null>(null);
const selectedGroup = ref(groups[0].name);
const selectedItems = computed(() => groups.find((group) => group.name === selectedGroup.value)!.items);
const variants = ['primary', 'secondary', 'danger'] as const;
const variant = ref<(typeof variants)[number]>('primary');
const saved = ref(0);
const mode = ref('local');
const copied = ref(false);
const code = ref<HTMLElement | null>(null);
const commands = computed(() =>
  mode.value === 'local'
    ? 'git clone https://github.com/leonwgc/atelier-ui-vue.git\ncd atelier-ui-vue\nnpm ci\nnpm run dev'
    : 'npm ci\nnpm run build\nnpm pack',
);
const install = 'npm install ../atelier-ui-vue/atelier-ui-vue-' + version + '.tgz';

function browse() {
  directory.value?.focus({ preventScroll: true });
  directory.value?.scrollIntoView({ block: 'start' });
}
function setMode(value: string) {
  mode.value = value;
  copied.value = false;
}
async function copy() {
  try {
    await navigator.clipboard.writeText(commands.value);
    copied.value = true;
  } catch {
    if (!code.value) return;
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(code.value);
    selection?.removeAllRanges();
    selection?.addRange(range);
    copied.value = document.execCommand('copy');
  }
}
function setVariant(value: string) {
  variant.value = variants.find((item) => item === value) ?? 'primary';
  saved.value = 0;
}
const heading = ref<HTMLElement | null>(null);
async function guide() {
  await nextTick();
  heading.value?.focus({ preventScroll: true });
  heading.value?.scrollIntoView({ block: 'start' });
}
</script>

<template>
  <div class="overview">
    <section class="overview-hero" aria-labelledby="overview-title">
      <div class="overview-intro">
        <div class="overview-platform">Vue 3 <span aria-hidden="true">/</span> TypeScript</div>
        <h1 id="overview-title">Atelier UI <em>Vue</em></h1>
        <p>
          {{
            tr(
              '为 Vue 3 项目挑选组件，试用每个属性，并复制可以直接运行的单文件示例。',
              'Choose components for your Vue 3 project, explore their properties, and copy working single-file examples.',
            )
          }}
        </p>
        <div class="overview-actions">
          <Button variant="primary" @click="browse"
            >{{ tr('浏览组件', 'Browse components') }} <Icon name="arrow-right" :size="16"
          /></Button>
          <Button @click="guide">{{ tr('快速入门', 'Quick start') }}</Button>
        </div>
      </div>
      <section class="overview-playground" :aria-label="tr('按钮预览', 'Button playground')">
        <div class="overview-playground-heading"><a href="#/button">Button</a><code>variant</code></div>
        <div class="overview-sample">
          <Button :variant="variant" @click="saved++">
            <template #icon><Icon :name="saved ? 'check' : 'edit'" :size="16" /></template
            >{{ saved ? tr('已保存', 'Saved') : tr('保存草稿', 'Save draft') }}
          </Button>
          <output v-if="saved" aria-live="polite">{{ tr('保存次数', 'Saves') }} · {{ saved }}</output>
        </div>
        <Segmented
          size="sm"
          block
          :label="tr('按钮样式', 'Button variant')"
          :options="[...variants]"
          :model-value="variant"
          @change="setVariant"
        />
      </section>
    </section>

    <dl class="overview-stats">
      <div v-for="item in statistics" :key="item.label">
        <dt>{{ item.label }}</dt>
        <dd>{{ item.value }}</dd>
      </div>
    </dl>

    <section class="overview-directory" aria-labelledby="component-directory">
      <h2 id="component-directory" ref="directory" tabindex="-1">
        {{ tr('组件目录', 'Component directory') }}
      </h2>
      <div class="overview-categories" role="group" :aria-label="tr('组件分类', 'Component categories')">
        <button
          v-for="group in groups"
          :key="group.name"
          type="button"
          :aria-pressed="selectedGroup === group.name"
          @click="selectedGroup = group.name"
        >
          {{ english ? group.name : group.zh }} <span>{{ group.items.length }}</span>
        </button>
      </div>
      <ul class="overview-components">
        <li v-for="item in selectedItems" :key="item.slug">
          <a :href="'#/' + item.slug">
            <i aria-hidden="true">{{ item.icon }}</i
            ><span
              >{{ item.name }}<small v-if="!english && item.zh">{{ item.zh }}</small></span
            >
          </a>
        </li>
      </ul>
    </section>

    <a class="overview-workflows" href="#/workflows">
      <span class="overview-workflows-icon" aria-hidden="true"><Icon name="folder" :size="24" /></span>
      <span
        ><strong>{{ tr('业务场景', 'Workflows') }}</strong
        ><small>{{
          tr(
            '在发布任务清单和费用申请中试用筛选、表单与确认操作。',
            'Try filtering, editing forms and confirming changes in a release checklist and an expense request.',
          )
        }}</small></span
      >
      <Icon name="arrow-right" :size="20" />
    </a>

    <section class="overview-start" aria-labelledby="quick-start">
      <h2 id="quick-start" ref="heading" tabindex="-1">{{ tr('快速入门', 'Quick start') }}</h2>
      <Segmented
        :label="tr('入门方式', 'Getting started')"
        :model-value="mode"
        @change="setMode"
        :options="[
          { value: 'local', label: tr('本地运行文档', 'Run the docs') },
          { value: 'project', label: tr('在项目里使用', 'Use in a project') },
        ]"
      />
      <p>
        {{
          mode === 'local'
            ? tr(
                '使用 Node.js 20.19+（20.x）或 22.12+，在终端运行以下命令。',
                'With Node.js 20.19+ (20.x) or 22.12+, run these commands in your terminal.',
              )
            : tr(
                '先在组件库仓库目录构建并打包。',
                'Build and pack the library from its repository directory.',
              )
        }}
      </p>
      <div class="overview-terminal">
        <pre><code ref="code">{{ commands }}</code></pre>
        <Button size="sm" @click="copy">{{
          copied ? tr('已复制', 'Copied') : tr('复制', 'Copy')
        }}</Button>
      </div>
      <template v-if="mode === 'project'">
        <p>
          {{
            tr(
              '在同级目录下的 Vue 3 项目中安装生成的包。',
              'In a Vue 3 project alongside the library directory, install the generated archive.',
            )
          }}
        </p>
        <pre class="overview-install"><code>{{ install }}</code></pre>
        <a href="#/button">{{ tr('查看 Button 的导入和用法', 'View Button imports and usage') }} →</a>
      </template>
    </section>
  </div>
</template>
