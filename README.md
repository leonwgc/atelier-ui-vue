# Atelier UI Vue

Atelier UI 的 Vue 3 和 TypeScript 实现。组件使用单文件模板、组合式 API、具名插槽和作用域插槽。主题、图标、组件样式及动画参数来自同版本的 React 组件库。

## 本地开发

运行文档与构建工具需要 Node.js 20.19 或更新的 20.x，或 Node.js 22.12+。组件包支持 Vue 3.5.2 至 3.x，最低版本已通过浏览器和外部 TypeScript 严格类型检查。

```sh
npm ci
npm run dev
```

开发服务器会显示文档站地址。可以按组件、属性、事件或插槽打开示例，运行并复制对应的完整 Vue 单文件源码。文档支持中英文、深浅主题以及组件深链接。

## 在项目里使用

先在此仓库运行 `npm run build` 和 `npm pack`，再将生成的 `.tgz` 安装到使用 Vue 的项目。可以按组件引入，打包工具会加载对应的组件 CSS 和主题。

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { ConfigProvider } from 'atelier-ui-vue/config-provider';
import { Select as AtSelect } from 'atelier-ui-vue/select';
const material = ref('paper');
const options = [{ label: '纸张', value: 'paper' }, { label: '画布', value: 'canvas' }];
</script>

<template>
  <ConfigProvider locale="zh-CN" color-scheme="light">
    <AtSelect v-model="material" label="材质" :options="options" searchable allow-clear />
  </ConfigProvider>
</template>
```

表单值通过 `v-model` 同步，弹层支持 `v-model:open`。调用方可以使用插槽自定义标题、图标、选项和单元格。主题变量以 `--at-` 开头，明暗配色定义在 `src/styles/theme.css`，机器可读的镜像位于 `design-tokens.json`。

## 公开模块

下列名称均可拼接在 `atelier-ui-vue/` 后按需导入。复合组件保留父组件属性和具名导出，例如 `Typography.Title`、`Layout.Header` 和 `List.Item`。

| 分类 | 导入路径 |
| --- | --- |
| 布局与基础 | `affix`、`app`、`button`、`card`、`config-provider`、`divider`、`flex`、`float-button`、`grid`、`icon`、`layout`、`locale`、`space`、`splitter`、`typography` |
| 反馈 | `alert`、`drawer`、`empty`、`message`、`modal`、`notification`、`popconfirm`、`popover`、`progress`、`result`、`skeleton`、`spin`、`tooltip`、`tour` |
| 数据展示 | `avatar`、`badge`、`calendar`、`carousel`、`collapse`、`descriptions`、`image`、`list`、`listy`、`masonry`、`qrcode`、`statistic`、`table`、`tag`、`timeline`、`tree`、`watermark` |
| 数据录入 | `auto-complete`、`cascader`、`checkbox`、`color-picker`、`date-picker`、`form`、`input`、`input-number`、`input-otp`、`input-password`、`input-search`、`mentions`、`radio`、`rate`、`segmented`、`select`、`slider`、`switch`、`textarea`、`time-picker`、`transfer`、`tree-select`、`upload` |
| 导航 | `anchor`、`breadcrumb`、`dropdown`、`menu`、`pagination`、`steps`、`tabs` |
| 动效 | `animated-list`、`blur-fade`、`border-beam`、`confetti`、`expand`、`fade-in`、`flip-card`、`flip-in`、`glow`、`hover-lift`、`marquee`、`number-ticker`、`press`、`pulse`、`scale-in`、`scroll-reveal`、`shake`、`shimmer`、`slide-in`、`stagger`、`transition`、`transition-group`、`typing-animation`、`wobble` |
| 表单校验适配器 | `resolvers/zod`、`resolvers/yup` |

## 构建与核对

```sh
npm run typecheck
npm run build
npm run test:package
npm run test:prop-types
npm run test:ssr
```

浏览器对照使用本库和原 React 库各自的公开接口，向两者传入相同的数据并执行相同的交互。将原库检出到同级的 `atelier-ui` 并安装其依赖，或通过 `ATELIER_REACT` 指定路径。可使用 Playwright 的 Chromium，也可以通过 `CHROME_PATH` 指定本地 Chrome 可执行文件。

```sh
npx playwright install chromium
npm run test:parity
npm run test:parity:open
npm run test:parity:package
npm run test:overlays
npm run test:site
npm run test:props
```

库构建产物在 `dist/`，文档站产物在 `demo-dist/`，截图与检查结果在 `test-results/`。逐组件对照的基准、范围和已知差异见[验收记录](./PARITY.zh-CN.md)。
