<div align="center">

# Atelier UI Vue

Atelier UI 的 Vue 3 + TypeScript 版本，提供交互组件、动画效果和在线组件手册。

[English](./README.md) · 简体中文

[在线组件手册](https://leonwgc.github.io/atelier-ui-vue/) · [业务场景](https://leonwgc.github.io/atelier-ui-vue/#/workflows) · [组件目录](#组件目录) · [本地开发](#本地开发)

</div>

---

## 项目介绍

Atelier UI Vue 将 React 版 Atelier UI 的组件和设计 token 移植到 Vue 3。组件采用单文件模板、组合式 API、具名插槽和作用域插槽。表单控件通过 `v-model` 同步值，受控浮层可用 `v-model:open` 管理开关。[React 原库](https://github.com/leonwgc/atelier-ui)

项目采用单一 npm 工程。

- `src/` 存放组件源码、表单组合式函数和组件样式。
- `demo/` 存放组件手册、独立 Vue 示例和业务场景。
- `dist/` 存放构建后的组件库，`demo-dist/` 存放静态文档站。

## 设计与文档体验

组件沿用原库的间距、排版、焦点样式与动效时长，深浅配色共用 `--at-` 设计 token。[运行时主题](./src/styles/theme.css) · [机器可读设计 token](./design-tokens.json)

- 通过链接直接打开组件页，或按 `⌘/Ctrl + K` 搜索手册。方向键选择结果，Enter 打开，Escape 关闭搜索。[选择器示例](https://leonwgc.github.io/atelier-ui-vue/#/select)
- 在组件页切换属性、事件或插槽示例，可复制完整的 Vue 单文件源码。
- 在发布任务清单与费用申请中体验多个组件如何配合使用。[业务场景](https://leonwgc.github.io/atelier-ui-vue/#/workflows)

### 异步确认

`Modal.confirm` 和 `useModal().confirm` 支持异步 `onOk`。执行期间确认按钮显示加载状态，并阻止重复提交或手动关闭。成功后弹窗关闭，焦点回到仍在页面上的触发元素。失败时保留弹窗，显示错误消息或当前语言的默认提示，允许重试。返回值的 `destroy()` 方法可主动关闭弹窗。

## 组件目录

组件包共提供 102 个独立模块子路径，包含表单校验适配器。下表列出包根入口导出的组件。[React 与 Vue 逐组件验收及已知差异](./PARITY.zh-CN.md)

### 基础与布局

| 组件 | 说明 |
| --- | --- |
| [Affix](https://leonwgc.github.io/atelier-ui-vue/#/affix) 固钉 | 滚动时保持内容在视口内可见 |
| [Divider](https://leonwgc.github.io/atelier-ui-vue/#/divider) 分割线 | 分隔相关内容 |
| [Flex](https://leonwgc.github.io/atelier-ui-vue/#/flex) 弹性布局 | 以 Flexbox 属性排列内容 |
| [FloatButton](https://leonwgc.github.io/atelier-ui-vue/#/float-button) 悬浮按钮 | 视口快捷操作，包含 `FloatButtonGroup` 按钮组和 `BackTop` 回到顶部 |
| [Grid](https://leonwgc.github.io/atelier-ui-vue/#/grid) 栅格 | 基于列数的网格布局，包含 GridCol |
| [App](https://leonwgc.github.io/atelier-ui-vue/#/app) 应用上下文 | 在子组件中调用消息、通知和确认框 |
| [Icon](https://leonwgc.github.io/atelier-ui-vue/#/icon) 图标 | 轻量内联 SVG 图标 |
| [Layout](https://leonwgc.github.io/atelier-ui-vue/#/layout) 布局 | 组合 `LayoutHeader`、`LayoutSider`、`LayoutContent` 与 `LayoutFooter` |
| [Space](https://leonwgc.github.io/atelier-ui-vue/#/space) 间距 | 为相邻元素设置一致间距 |
| [Splitter](https://leonwgc.github.io/atelier-ui-vue/#/splitter) 分隔面板 | 拖动调整相邻 `SplitterPanel` 空间 |
| [Typography](https://leonwgc.github.io/atelier-ui-vue/#/typography) 排版 | 统一标题、正文、段落与链接层级，包含 `Title`、`Text`、`Paragraph` 和 `Link` |

### 操作与导航

| 组件 | 说明 |
| --- | --- |
| [Button](https://leonwgc.github.io/atelier-ui-vue/#/button) 按钮 | 操作按钮、视觉类型、尺寸及加载状态 |
| [Anchor](https://leonwgc.github.io/atelier-ui-vue/#/anchor) 锚点 | 跳转到页面内指定区块 |
| [Breadcrumb](https://leonwgc.github.io/atelier-ui-vue/#/breadcrumb) 面包屑 | 展示层级路径 |
| [Dropdown](https://leonwgc.github.io/atelier-ui-vue/#/dropdown) 下拉菜单 | 展示关联操作或导航选项 |
| [Menu](https://leonwgc.github.io/atelier-ui-vue/#/menu) 导航菜单 | 在菜单项之间切换 |
| [Pagination](https://leonwgc.github.io/atelier-ui-vue/#/pagination) 分页 | 分页导航与页码切换 |
| [Steps](https://leonwgc.github.io/atelier-ui-vue/#/steps) 步骤条 | 展示流程进度 |
| [Tabs](https://leonwgc.github.io/atelier-ui-vue/#/tabs) 标签页 | 切换同级内容视图 |

### 数据录入

| 组件 | 说明 |
| --- | --- |
| [AutoComplete](https://leonwgc.github.io/atelier-ui-vue/#/auto-complete) 自动完成 | 输入时提供匹配建议 |
| [Cascader](https://leonwgc.github.io/atelier-ui-vue/#/cascader) 级联选择 | 按层级选择路径 |
| [Checkbox](https://leonwgc.github.io/atelier-ui-vue/#/checkbox) 复选框 | 单项及 `CheckboxGroup` 复选框组 |
| [ColorPicker](https://leonwgc.github.io/atelier-ui-vue/#/color-picker) 颜色选择器 | 编辑纯色、透明度和线性渐变色标 |
| [DatePicker](https://leonwgc.github.io/atelier-ui-vue/#/date-picker) 日期选择 | 选择日期、月份、周、本地日期时间、日期范围或多个日期 |
| [Input](https://leonwgc.github.io/atelier-ui-vue/#/input) 输入框 | 单行文本输入 |
| [InputPassword](https://leonwgc.github.io/atelier-ui-vue/#/input-password) 密码框 | 输入密码并切换明文显示 |
| [InputSearch](https://leonwgc.github.io/atelier-ui-vue/#/input-search) 搜索框 | 通过按钮或回车提交搜索 |
| [InputNumber](https://leonwgc.github.io/atelier-ui-vue/#/input-number) 数字输入框 | 按范围和步长录入数值 |
| [InputOTP](https://leonwgc.github.io/atelier-ui-vue/#/input-otp) 验证码输入 | 输入分段验证码 |
| [Mentions](https://leonwgc.github.io/atelier-ui-vue/#/mentions) 提及 | 在文本中输入成员提及 |
| [Radio](https://leonwgc.github.io/atelier-ui-vue/#/radio) 单选框 | 单项及 `RadioGroup` 单选框组 |
| [Rate](https://leonwgc.github.io/atelier-ui-vue/#/rate) 评分 | 通过星级收集评分 |
| [Segmented](https://leonwgc.github.io/atelier-ui-vue/#/segmented) 分段控制器 | 在互斥选项间切换 |
| [Select](https://leonwgc.github.io/atelier-ui-vue/#/select) 选择器 | 从下拉选项中选择 |
| [Slider](https://leonwgc.github.io/atelier-ui-vue/#/slider) 滑动输入条 | 在数值范围内拖动选择 |
| [Switch](https://leonwgc.github.io/atelier-ui-vue/#/switch) 开关 | 切换两种状态 |
| [Textarea](https://leonwgc.github.io/atelier-ui-vue/#/textarea) 多行输入 | 多行文本输入 |
| [TimePicker](https://leonwgc.github.io/atelier-ui-vue/#/time-picker) 时间选择 | 选择本地时间或起止时间，可设置步长和确认后提交 |
| [Transfer](https://leonwgc.github.io/atelier-ui-vue/#/transfer) 穿梭框 | 在两个列表间移动条目 |
| [TreeSelect](https://leonwgc.github.io/atelier-ui-vue/#/tree-select) 树选择 | 从层级选项中选择 |
| [Upload](https://leonwgc.github.io/atelier-ui-vue/#/upload) 上传 | 选择、拖放、粘贴和预览文件，支持上传进度、取消和重试 |

### 数据展示

| 组件 | 说明 |
| --- | --- |
| [Avatar](https://leonwgc.github.io/atelier-ui-vue/#/avatar) 头像 | 展示用户或对象头像 |
| [Badge](https://leonwgc.github.io/atelier-ui-vue/#/badge) 徽标 | 展示数量与状态标记 |
| [Calendar](https://leonwgc.github.io/atelier-ui-vue/#/calendar) 日历 | 按月浏览和选择日期、月份、周、本地日期时间、日期范围或多个日期 |
| [Card](https://leonwgc.github.io/atelier-ui-vue/#/card) 卡片 | 内容容器 |
| [Carousel](https://leonwgc.github.io/atelier-ui-vue/#/carousel) 走马灯 | 轮换展示内容 |
| [Collapse](https://leonwgc.github.io/atelier-ui-vue/#/collapse) 折叠面板 | 按需展开和收起内容 |
| [Descriptions](https://leonwgc.github.io/atelier-ui-vue/#/descriptions) 描述列表 | 展示结构化属性 |
| [Empty](https://leonwgc.github.io/atelier-ui-vue/#/empty) 空状态 | 展示无数据占位 |
| [Image](https://leonwgc.github.io/atelier-ui-vue/#/image) 图片 | 展示图片并支持 `ImagePreviewGroup` 预览组 |
| [List](https://leonwgc.github.io/atelier-ui-vue/#/list) 列表 | 展示自定义数据行及 `ListItem`、`ListItemMeta` 元数据 |
| [Listy](https://leonwgc.github.io/atelier-ui-vue/#/listy) 虚拟列表 | 高效展示长列表 |
| [Masonry](https://leonwgc.github.io/atelier-ui-vue/#/masonry) 瀑布流 | 多列排列不同高度的内容 |
| [Progress](https://leonwgc.github.io/atelier-ui-vue/#/progress) 进度条 | 展示任务进度 |
| [QRCode](https://leonwgc.github.io/atelier-ui-vue/#/qrcode) 二维码 | 将文本或链接编码成可扫描二维码 |
| [Skeleton](https://leonwgc.github.io/atelier-ui-vue/#/skeleton) 骨架屏 | 内容加载占位 |
| [Statistic](https://leonwgc.github.io/atelier-ui-vue/#/statistic) 统计数值 | 突出展示关键数值，包含倒计时 |
| [Table](https://leonwgc.github.io/atelier-ui-vue/#/table) 表格 | 数据表格、分页、排序、筛选与行选择 |
| [Tag](https://leonwgc.github.io/atelier-ui-vue/#/tag) 标签 | 状态与分类标记 |
| [Timeline](https://leonwgc.github.io/atelier-ui-vue/#/timeline) 时间轴 | 按时间顺序展示事件 |
| [Tree](https://leonwgc.github.io/atelier-ui-vue/#/tree) 树形控件 | 展示可展开的层级结构 |
| [Watermark](https://leonwgc.github.io/atelier-ui-vue/#/watermark) 水印 | 在内容区域平铺归属标记 |

### 反馈与浮层

| 组件 | 说明 |
| --- | --- |
| [Alert](https://leonwgc.github.io/atelier-ui-vue/#/alert) 提示 | 页面内状态提示 |
| [Drawer](https://leonwgc.github.io/atelier-ui-vue/#/drawer) 抽屉 | 侧边抽屉面板 |
| [Message](https://leonwgc.github.io/atelier-ui-vue/#/message) 全局提示 | 显示轻量操作结果，并提供 `message` 全局调用方法 |
| [Modal](https://leonwgc.github.io/atelier-ui-vue/#/modal) 弹窗 | 对话框及确认交互 |
| [Notification](https://leonwgc.github.io/atelier-ui-vue/#/notification) 通知 | 展示带标题和描述的通知卡片，并提供 `notification` 全局调用方法 |
| [Popconfirm](https://leonwgc.github.io/atelier-ui-vue/#/popconfirm) 气泡确认框 | 就地确认轻量操作 |
| [Popover](https://leonwgc.github.io/atelier-ui-vue/#/popover) 气泡卡片 | 展示带标题或内容的浮层 |
| [Result](https://leonwgc.github.io/atelier-ui-vue/#/result) 结果 | 展示任务状态和后续操作 |
| [Spin](https://leonwgc.github.io/atelier-ui-vue/#/spin) 加载中 | 局部或页面加载状态 |
| [Tooltip](https://leonwgc.github.io/atelier-ui-vue/#/tooltip) 文字提示 | 悬停或聚焦时显示说明 |
| [Tour](https://leonwgc.github.io/atelier-ui-vue/#/tour) 漫游式引导 | 分步介绍产品功能 |

### 动效与特效

| 组件 | 说明 |
| --- | --- |
| [AnimatedList](https://leonwgc.github.io/atelier-ui-vue/#/animated-list) 列表渐入 | 为列表项添加渐入动画，支持自定义列表项 |
| [BlurFade](https://leonwgc.github.io/atelier-ui-vue/#/blur-fade) 模糊渐入 | 以模糊渐入方式显示内容 |
| [BorderBeam](https://leonwgc.github.io/atelier-ui-vue/#/border-beam) 边框流光 | 为重点内容添加动态边框 |
| [Confetti](https://leonwgc.github.io/atelier-ui-vue/#/confetti) 彩纸效果 | 展示庆祝反馈动画 |
| [Expand](https://leonwgc.github.io/atelier-ui-vue/#/expand) 平滑展开 | 平滑展开或收起内容 |
| [FadeIn](https://leonwgc.github.io/atelier-ui-vue/#/fade-in) 淡入 | 为内容添加淡入效果 |
| [FlipCard](https://leonwgc.github.io/atelier-ui-vue/#/flip-card) 翻转卡片 | 通过翻转展示卡片背面内容 |
| [FlipIn](https://leonwgc.github.io/atelier-ui-vue/#/flip-in) 翻转进入 | 以翻转动画显示内容 |
| [Glow](https://leonwgc.github.io/atelier-ui-vue/#/glow) 发光 | 添加强调性发光效果 |
| [HoverLift](https://leonwgc.github.io/atelier-ui-vue/#/hover-lift) 悬停浮起 | 悬停时抬升内容 |
| [Marquee](https://leonwgc.github.io/atelier-ui-vue/#/marquee) 跑马灯 | 循环滚动展示内容 |
| [NumberTicker](https://leonwgc.github.io/atelier-ui-vue/#/number-ticker) 数字滚动 | 动画展示数值变化 |
| [Press](https://leonwgc.github.io/atelier-ui-vue/#/press) 按压反馈 | 为交互内容添加按压效果 |
| [Pulse](https://leonwgc.github.io/atelier-ui-vue/#/pulse) 脉冲 | 循环强调内容 |
| [ScaleIn](https://leonwgc.github.io/atelier-ui-vue/#/scale-in) 缩放进入 | 以缩放动画显示内容 |
| [ScrollReveal](https://leonwgc.github.io/atelier-ui-vue/#/scroll-reveal) 滚动显现 | 滚动到视口时显示内容 |
| [Shake](https://leonwgc.github.io/atelier-ui-vue/#/shake) 摇晃 | 通过摇晃提供反馈 |
| [Shimmer](https://leonwgc.github.io/atelier-ui-vue/#/shimmer) 流光 | 展示流动高光效果 |
| [SlideIn](https://leonwgc.github.io/atelier-ui-vue/#/slide-in) 滑入 | 从指定方向滑入内容 |
| [Stagger](https://leonwgc.github.io/atelier-ui-vue/#/stagger) 交错动画 | 为子项依次添加动画 |
| [Transition](https://leonwgc.github.io/atelier-ui-vue/#/transition) / [TransitionGroup](https://leonwgc.github.io/atelier-ui-vue/#/transition-group) 过渡 | 为元素或列表管理进入、离开状态 |
| [TypingAnimation](https://leonwgc.github.io/atelier-ui-vue/#/typing-animation) 打字动画 | 逐字显示文本 |
| [Wobble](https://leonwgc.github.io/atelier-ui-vue/#/wobble) 摆动 | 添加轻量摆动效果 |

### 全局配置与工具

`ConfigProvider` 配置组件前缀、方向、尺寸、语言、主题变量和配色模式。`useConfig()` 可读取当前配置。在 Provider 内放置 `App`，其子组件即可在 setup 中通过 `App.useApp()` 使用当前语言和主题打开消息、通知及确认框。

公开工具函数包括 `formatTime`、`parseTime`、`formatCountdown`、`formatStatistic`、`hsvToRgb`、`parseColor`、`rgbToHsv` 和 `toHex`。

### 浅色与深色主题

文档站首次访问时跟随系统配色，手动选择的主题保存在 localStorage。整站可以通过文档根节点的 `data-at-theme="light"` 或 `data-at-theme="dark"` 切换主题，局部区域也可嵌套 Provider 指定配色。

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { ConfigProvider } from 'atelier-ui-vue/config-provider';
</script>

<template>
  <ConfigProvider color-scheme="dark">
    <Button variant="primary">深色主题</Button>
    <ConfigProvider color-scheme="light">
      <Button>浅色区域</Button>
    </ConfigProvider>
  </ConfigProvider>
</template>
```

下拉浮层和对话框继承 Provider 显式设置的配色。在 setup 中调用 `useModal()`、`useMessage()`、`useNotification()`，即可将当前配色传给独立浮层。静态 API 也可通过 `colorScheme` 指定配色。

### 国际化

组件默认使用简体中文（`zh-CN`），可通过 `locale="en-US"` 切换英文，也可注册自定义语言包。文档站保存所选语言，刷新组件页后会恢复该选择。

```vue
<script setup lang="ts">
import { ConfigProvider } from 'atelier-ui-vue/config-provider';
import { Empty } from 'atelier-ui-vue/empty';
import { createLocale, enUS } from 'atelier-ui-vue/locale';

const jaJP = createLocale('ja-JP', { 'common.noData': 'データがありません' }, enUS);
</script>

<template>
  <ConfigProvider locale="en-US" :locales="{ 'ja-JP': jaJP }">
    <Empty />
    <ConfigProvider :messages="{ 'common.noData': '此区域暂时没有内容' }">
      <Empty />
    </ConfigProvider>
    <ConfigProvider locale="ja-JP"><Empty /></ConfigProvider>
  </ConfigProvider>
</template>
```

- `locale` 接受语言标识或 `zhCN`、`enUS` 等语言包对象。
- `locales` 用于注册其他语言包。`createLocale(code, messages, base, formatLocale)` 会从基础语言包补全缺少的翻译。
- `messages` 可覆盖当前 Provider 及其子组件使用的部分文案。
- `useLocale()` 返回 `locale`、`formatLocale`、`messages` 和 `t(key, params)`。例如，`t('pagination.total', { total: 12 })` 可生成分页总数文案。
- Provider 内的反馈组合式函数使用当前语言。调用静态反馈 API 时，也可在参数中传入语言包。

### 表单组合式函数

`useForm` 管理表单值、错误、校验与提交。`Controller` 通过作用域插槽绑定控件。`FormProvider` 和 `useFormContext` 用于向后代组件共享表单状态，`useWatch` 监听字段，`useFieldArray` 管理动态字段数组。Zod 和 Yup 的可选校验适配器分别由 `atelier-ui-vue/resolvers/zod` 和 `atelier-ui-vue/resolvers/yup` 导出。[表单示例](https://leonwgc.github.io/atelier-ui-vue/#/form)

## 本地开发

开发环境需要 Node.js 20.19 或更新的 20.x 版本，或 Node.js 22.12+。组件包支持 Vue 3.5.2 至 3.x，最低版本已通过浏览器交互及外部 TypeScript 项目的严格类型检查。

```bash
npm ci
npm run dev
```

开发服务器会在终端输出本地访问地址。运行 React 与 Vue 浏览器对照前，将 React 原库检出到同级 `atelier-ui` 目录并安装其依赖，或使用 `ATELIER_REACT` 指定原库位置。首次运行时安装 Playwright Chromium，也可用 `CHROME_PATH` 指向本机 Chrome 可执行文件。

```bash
npx playwright install chromium
npm run build
npm run test:parity
```

## 构建与检查

```bash
npm run typecheck
npm run build
npm run test:package
```

推送到 `main` 分支后，GitHub Actions 自动检查类型并构建组件库与文档站。Pages 只部署 `demo-dist/`。组件库产物保存在 `dist/`，可单独打包供其他项目安装。[部署工作流](./.github/workflows/pages.yml)

| 命令 | 用途 |
| --- | --- |
| `npm run dev` | 启动手册开发服务器 |
| `npm run typecheck` | 检查 TypeScript 和 Vue 组件类型 |
| `npm run build:lib` | 构建组件库及类型声明到 `dist/` |
| `npm run build:demo` | 构建文档站到 `demo-dist/` |
| `npm run build` | 构建组件库和文档站 |
| `npm run test:package` | 检查包导出、表单行为和使用方类型 |
| `npm run test:ssr` | 检查示例的服务端渲染 |
| `npm run test:parity` | 在 Chromium 中对照 Vue 源码与 React 示例 |
| `npm run test:parity:open` | 对照输入控件的展开状态 |
| `npm run test:parity:package` | 使用构建后的组件包复验 |
| `npm run test:overlays` | 检查浮层、布局与排版的行为和外观 |
| `npm run test:site` | 使用浏览器检查文档站 |
| `npm run test:props` | 在浏览器中挂载各个属性、事件与插槽示例 |
| `npm run test:prop-types` | 对单个属性的独立 Vue 示例进行类型检查 |

浏览器截图及对照结果保存在 `test-results/`。[验收范围与结果](./PARITY.zh-CN.md)

## 按需导入

如需在其他 Vue 项目使用本库，先在本仓库依次运行 `npm run build` 和 `npm pack`，再到使用方项目运行 `npm install /path/to/atelier-ui-vue-0.1.0.tgz`。Vite 等支持 CSS 导入的构建工具会自动加载所用组件的样式。

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select as AtSelect } from 'atelier-ui-vue/select';

const material = ref('paper');
const materials = [
  { label: '纸张', value: 'paper' },
  { label: '画布', value: 'canvas' },
];
</script>

<template>
  <AtSelect v-model="material" label="材质" :options="materials" searchable allow-clear />
</template>
```

也可从包根入口 `atelier-ui-vue` 集中导入。复合组件保留父组件属性与具名导出，例如 `Typography.Title`、`Layout.Header` 和 `List.Item`。
