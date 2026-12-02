<div align="center">

# Atelier UI Vue

The Vue 3 and TypeScript edition of Atelier UI, with interactive components, animations, and a live component handbook.

English · [简体中文](./README.zh-CN.md)

[Live Documentation](https://leonwgc.github.io/atelier-ui-vue/) · [Workflows](https://leonwgc.github.io/atelier-ui-vue/#/workflows) · [Component Catalog](#component-catalog) · [Local Development](#local-development)

</div>

---

## Introduction

Atelier UI Vue brings the components and design tokens of Atelier UI for React to Vue 3. Components use single-file templates, the Composition API, and named and scoped slots. Use `v-model` for form values and `v-model:open` on controlled overlays. [Original React library](https://github.com/leonwgc/atelier-ui)

The repository is a single npm project.

- `src/` contains components, form composables, and component styles.
- `demo/` contains the handbook, standalone Vue examples, and workflow examples.
- `dist/` contains the built library. `demo-dist/` contains the static documentation site.

## Design and documentation

Components share the original spacing, typography, focus styles, and motion timings. The light and dark palettes use the same `--at-` tokens. [Runtime theme](./src/styles/theme.css) · [Machine-readable design tokens](./design-tokens.json)

- Open a component page directly or press `⌘/Ctrl + K` to search the handbook. Use the arrow keys to select a result, Enter to open it, and Escape to close search. [Select example](https://leonwgc.github.io/atelier-ui-vue/#/select)
- Explore the props, events, and slots on a component page, then copy the complete Vue single-file example.
- Try a release checklist and an expense request to see how the components work together. [Workflows](https://leonwgc.github.io/atelier-ui-vue/#/workflows)

### Asynchronous confirmation

`Modal.confirm` and `useModal().confirm` accept an asynchronous `onOk`. While it runs, the confirm button shows a loading state and the dialog blocks repeated submission and dismissal. Success closes the dialog and restores focus to the trigger if it is still mounted. Failure keeps the dialog open, displays the error message or the localized fallback, and allows a retry. The returned `destroy()` method closes it programmatically.

## Component Catalog

The package exposes 102 module subpaths, including the form resolvers. The tables below cover the components exported through the package root. [React and Vue comparison results and known differences (Chinese)](./PARITY.zh-CN.md)

### Foundations and Layout

| Component | Description |
| --- | --- |
| [Affix](https://leonwgc.github.io/atelier-ui-vue/#/affix) | Keep content visible in the viewport while scrolling |
| [Divider](https://leonwgc.github.io/atelier-ui-vue/#/divider) | Separate related content |
| [Flex](https://leonwgc.github.io/atelier-ui-vue/#/flex) | Arrange content using Flexbox properties |
| [FloatButton](https://leonwgc.github.io/atelier-ui-vue/#/float-button) | Viewport shortcuts, including `FloatButtonGroup` and `BackTop` |
| [Grid](https://leonwgc.github.io/atelier-ui-vue/#/grid) | Column-based grid layout, including `GridCol` |
| [App](https://leonwgc.github.io/atelier-ui-vue/#/app) | Access messages, notifications and confirmation dialogs within the application context |
| [Icon](https://leonwgc.github.io/atelier-ui-vue/#/icon) | Lightweight inline SVG icons |
| [Layout](https://leonwgc.github.io/atelier-ui-vue/#/layout) | Compose `LayoutHeader`, `LayoutSider`, `LayoutContent`, and `LayoutFooter` |
| [Space](https://leonwgc.github.io/atelier-ui-vue/#/space) | Apply consistent spacing between adjacent elements |
| [Splitter](https://leonwgc.github.io/atelier-ui-vue/#/splitter) | Resize adjacent `SplitterPanel` sections by dragging |
| [Typography](https://leonwgc.github.io/atelier-ui-vue/#/typography) | Consistent headings, text, paragraphs, and links through `Title`, `Text`, `Paragraph`, and `Link` |

### Actions and Navigation

| Component | Description |
| --- | --- |
| [Button](https://leonwgc.github.io/atelier-ui-vue/#/button) | Action buttons with variants, sizes, and loading states |
| [Anchor](https://leonwgc.github.io/atelier-ui-vue/#/anchor) | Navigate to sections within a page |
| [Breadcrumb](https://leonwgc.github.io/atelier-ui-vue/#/breadcrumb) | Display hierarchical navigation paths |
| [Dropdown](https://leonwgc.github.io/atelier-ui-vue/#/dropdown) | Present related actions or navigation options |
| [Menu](https://leonwgc.github.io/atelier-ui-vue/#/menu) | Navigate between menu items |
| [Pagination](https://leonwgc.github.io/atelier-ui-vue/#/pagination) | Navigate between pages of content |
| [Steps](https://leonwgc.github.io/atelier-ui-vue/#/steps) | Display progress through a sequence of steps |
| [Tabs](https://leonwgc.github.io/atelier-ui-vue/#/tabs) | Switch between related content views |

### Data Entry

| Component | Description |
| --- | --- |
| [AutoComplete](https://leonwgc.github.io/atelier-ui-vue/#/auto-complete) | Suggest matching options while typing |
| [Cascader](https://leonwgc.github.io/atelier-ui-vue/#/cascader) | Select a path through hierarchical options |
| [Checkbox](https://leonwgc.github.io/atelier-ui-vue/#/checkbox) | Individual checkboxes and `CheckboxGroup` |
| [ColorPicker](https://leonwgc.github.io/atelier-ui-vue/#/color-picker) | Edit solid colors, opacity and linear gradient stops |
| [DatePicker](https://leonwgc.github.io/atelier-ui-vue/#/date-picker) | Choose one or more dates, date ranges, months, weeks or local date and time |
| [Input](https://leonwgc.github.io/atelier-ui-vue/#/input) | Single-line text input |
| [InputPassword](https://leonwgc.github.io/atelier-ui-vue/#/input-password) | Mask a password and toggle its visibility |
| [InputSearch](https://leonwgc.github.io/atelier-ui-vue/#/input-search) | Submit a search by button or Enter |
| [InputNumber](https://leonwgc.github.io/atelier-ui-vue/#/input-number) | Enter numbers with range and step constraints |
| [InputOTP](https://leonwgc.github.io/atelier-ui-vue/#/input-otp) | Enter verification codes in separate cells |
| [Mentions](https://leonwgc.github.io/atelier-ui-vue/#/mentions) | Mention members within text |
| [Radio](https://leonwgc.github.io/atelier-ui-vue/#/radio) | Individual radio buttons and `RadioGroup` |
| [Rate](https://leonwgc.github.io/atelier-ui-vue/#/rate) | Collect star ratings |
| [Segmented](https://leonwgc.github.io/atelier-ui-vue/#/segmented) | Switch between mutually exclusive options |
| [Select](https://leonwgc.github.io/atelier-ui-vue/#/select) | Choose from dropdown options |
| [Slider](https://leonwgc.github.io/atelier-ui-vue/#/slider) | Select values within a numeric range |
| [Switch](https://leonwgc.github.io/atelier-ui-vue/#/switch) | Toggle between two states |
| [Textarea](https://leonwgc.github.io/atelier-ui-vue/#/textarea) | Multiline text input |
| [TimePicker](https://leonwgc.github.io/atelier-ui-vue/#/time-picker) | Choose a time or range with steps and optional confirmation |
| [Transfer](https://leonwgc.github.io/atelier-ui-vue/#/transfer) | Move items between two lists |
| [TreeSelect](https://leonwgc.github.io/atelier-ui-vue/#/tree-select) | Select from hierarchical options |
| [Upload](https://leonwgc.github.io/atelier-ui-vue/#/upload) | Select, paste, preview and transfer files with progress, cancellation and retry |

### Data Display

| Component | Description |
| --- | --- |
| [Avatar](https://leonwgc.github.io/atelier-ui-vue/#/avatar) | Display a user or entity avatar |
| [Badge](https://leonwgc.github.io/atelier-ui-vue/#/badge) | Show counts and status indicators |
| [Calendar](https://leonwgc.github.io/atelier-ui-vue/#/calendar) | Browse months and select dates |
| [Card](https://leonwgc.github.io/atelier-ui-vue/#/card) | Group content in a container |
| [Carousel](https://leonwgc.github.io/atelier-ui-vue/#/carousel) | Cycle through content |
| [Collapse](https://leonwgc.github.io/atelier-ui-vue/#/collapse) | Expand and collapse content on demand |
| [Descriptions](https://leonwgc.github.io/atelier-ui-vue/#/descriptions) | Display structured attributes |
| [Empty](https://leonwgc.github.io/atelier-ui-vue/#/empty) | Show a placeholder when no data is available |
| [Image](https://leonwgc.github.io/atelier-ui-vue/#/image) | Display images with `ImagePreviewGroup` support |
| [List](https://leonwgc.github.io/atelier-ui-vue/#/list) | Render custom data rows with `ListItem` and `ListItemMeta` |
| [Listy](https://leonwgc.github.io/atelier-ui-vue/#/listy) | Render long lists efficiently through virtualization |
| [Masonry](https://leonwgc.github.io/atelier-ui-vue/#/masonry) | Arrange content of varying heights in columns |
| [Progress](https://leonwgc.github.io/atelier-ui-vue/#/progress) | Display task progress |
| [QRCode](https://leonwgc.github.io/atelier-ui-vue/#/qrcode) | Encode text or links as scannable QR codes |
| [Skeleton](https://leonwgc.github.io/atelier-ui-vue/#/skeleton) | Show placeholders while content loads |
| [Statistic](https://leonwgc.github.io/atelier-ui-vue/#/statistic) | Highlight key values, including countdowns |
| [Table](https://leonwgc.github.io/atelier-ui-vue/#/table) | Data tables with pagination, sorting, filtering, and row selection |
| [Tag](https://leonwgc.github.io/atelier-ui-vue/#/tag) | Label status and categories |
| [Timeline](https://leonwgc.github.io/atelier-ui-vue/#/timeline) | Display events in chronological order |
| [Tree](https://leonwgc.github.io/atelier-ui-vue/#/tree) | Display expandable hierarchical structures |
| [Watermark](https://leonwgc.github.io/atelier-ui-vue/#/watermark) | Tile ownership marks across content |

### Feedback and Overlays

| Component | Description |
| --- | --- |
| [Alert](https://leonwgc.github.io/atelier-ui-vue/#/alert) | Display inline status feedback |
| [Drawer](https://leonwgc.github.io/atelier-ui-vue/#/drawer) | Show a panel from the side of the viewport |
| [Message](https://leonwgc.github.io/atelier-ui-vue/#/message) | Display lightweight action feedback, with an imperative `message` API |
| [Modal](https://leonwgc.github.io/atelier-ui-vue/#/modal) | Present dialogs and confirmation interactions |
| [Notification](https://leonwgc.github.io/atelier-ui-vue/#/notification) | Display notification cards with titles and descriptions, with an imperative `notification` API |
| [Popconfirm](https://leonwgc.github.io/atelier-ui-vue/#/popconfirm) | Confirm lightweight actions in place |
| [Popover](https://leonwgc.github.io/atelier-ui-vue/#/popover) | Display an overlay with a title or custom content |
| [Result](https://leonwgc.github.io/atelier-ui-vue/#/result) | Show task outcomes and follow-up actions |
| [Spin](https://leonwgc.github.io/atelier-ui-vue/#/spin) | Indicate loading within a section or page |
| [Tooltip](https://leonwgc.github.io/atelier-ui-vue/#/tooltip) | Show explanations on hover or focus |
| [Tour](https://leonwgc.github.io/atelier-ui-vue/#/tour) | Introduce product features step by step |

### Animations and Effects

| Component | Description |
| --- | --- |
| [AnimatedList](https://leonwgc.github.io/atelier-ui-vue/#/animated-list) | Animate list items into view with custom item rendering |
| [BlurFade](https://leonwgc.github.io/atelier-ui-vue/#/blur-fade) | Reveal content with a blur and fade effect |
| [BorderBeam](https://leonwgc.github.io/atelier-ui-vue/#/border-beam) | Add an animated border to highlighted content |
| [Confetti](https://leonwgc.github.io/atelier-ui-vue/#/confetti) | Celebrate an action with animated confetti |
| [Expand](https://leonwgc.github.io/atelier-ui-vue/#/expand) | Smoothly expand or collapse content |
| [FadeIn](https://leonwgc.github.io/atelier-ui-vue/#/fade-in) | Fade content into view |
| [FlipCard](https://leonwgc.github.io/atelier-ui-vue/#/flip-card) | Reveal the back of a card with a flip |
| [FlipIn](https://leonwgc.github.io/atelier-ui-vue/#/flip-in) | Reveal content with a flip animation |
| [Glow](https://leonwgc.github.io/atelier-ui-vue/#/glow) | Add an emphasis glow |
| [HoverLift](https://leonwgc.github.io/atelier-ui-vue/#/hover-lift) | Lift content on hover |
| [Marquee](https://leonwgc.github.io/atelier-ui-vue/#/marquee) | Scroll content in a continuous loop |
| [NumberTicker](https://leonwgc.github.io/atelier-ui-vue/#/number-ticker) | Animate numeric values |
| [Press](https://leonwgc.github.io/atelier-ui-vue/#/press) | Add press feedback to interactive content |
| [Pulse](https://leonwgc.github.io/atelier-ui-vue/#/pulse) | Emphasize content with a repeating pulse |
| [ScaleIn](https://leonwgc.github.io/atelier-ui-vue/#/scale-in) | Reveal content with a scaling animation |
| [ScrollReveal](https://leonwgc.github.io/atelier-ui-vue/#/scroll-reveal) | Reveal content as it enters the viewport |
| [Shake](https://leonwgc.github.io/atelier-ui-vue/#/shake) | Provide feedback with a shake animation |
| [Shimmer](https://leonwgc.github.io/atelier-ui-vue/#/shimmer) | Add a moving highlight |
| [SlideIn](https://leonwgc.github.io/atelier-ui-vue/#/slide-in) | Slide content in from a specified direction |
| [Stagger](https://leonwgc.github.io/atelier-ui-vue/#/stagger) | Animate child elements in sequence |
| [Transition](https://leonwgc.github.io/atelier-ui-vue/#/transition) / [TransitionGroup](https://leonwgc.github.io/atelier-ui-vue/#/transition-group) | Manage enter and exit states for elements and lists |
| [TypingAnimation](https://leonwgc.github.io/atelier-ui-vue/#/typing-animation) | Reveal text character by character |
| [Wobble](https://leonwgc.github.io/atelier-ui-vue/#/wobble) | Add a gentle wobble effect |

### Global Configuration and Utilities

`ConfigProvider` sets component prefix, direction, size, locale, theme tokens, and color scheme. Read the current configuration with `useConfig()`. Place `App` inside the provider and call `App.useApp()` in a descendant's setup to open messages, notifications, and confirmations with the active locale and theme.

Public utilities include `formatTime`, `parseTime`, `formatCountdown`, `formatStatistic`, `hsvToRgb`, `parseColor`, `rgbToHsv`, and `toHex`.

### Light and Dark Themes

The handbook follows the system color scheme on first visit and saves manual theme selections in local storage. To switch an entire application, set `data-at-theme="light"` or `data-at-theme="dark"` on the document root. A nested provider can set a different scheme for a section.

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { ConfigProvider } from 'atelier-ui-vue/config-provider';
</script>

<template>
  <ConfigProvider color-scheme="dark">
    <Button variant="primary">Dark theme</Button>
    <ConfigProvider color-scheme="light">
      <Button>Light section</Button>
    </ConfigProvider>
  </ConfigProvider>
</template>
```

Popups and dialogs use the provider's explicit color scheme. Call `useModal()`, `useMessage()`, or `useNotification()` inside setup to pass the current scheme to standalone feedback, or pass `colorScheme` to the static API.

### Internationalization

Simplified Chinese (`zh-CN`) is the default language. Set `locale="en-US"` to use the built-in English translations or register your own pack. The handbook saves the selected language and restores it when you reload a component page.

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
    <ConfigProvider :messages="{ 'common.noData': 'Nothing here yet' }">
      <Empty />
    </ConfigProvider>
    <ConfigProvider locale="ja-JP"><Empty /></ConfigProvider>
  </ConfigProvider>
</template>
```

- `locale` accepts a language identifier or a locale pack such as `zhCN` or `enUS`.
- `locales` registers additional packs. `createLocale(code, messages, base, formatLocale)` fills missing translations from the base pack.
- `messages` overrides individual translations for a provider and its descendants.
- `useLocale()` provides `locale`, `formatLocale`, `messages`, and `t(key, params)`. For example, `t('pagination.total', { total: 12 })` formats a pagination message.
- The provider-bound feedback composables pick up the current language. Static feedback calls can also receive a locale pack in their options.

### Form Composables

`useForm` manages values, errors, validation, and submission. `Controller` connects a control through a scoped slot. `FormProvider` and `useFormContext` share form state with descendants, `useWatch` observes field changes, and `useFieldArray` manages repeated fields. The optional adapters are available at `atelier-ui-vue/resolvers/zod` and `atelier-ui-vue/resolvers/yup`. [Form example](https://leonwgc.github.io/atelier-ui-vue/#/form)

## Local Development

Use Node.js 20.19 or newer in the 20.x series, or Node.js 22.12+. The library supports Vue 3.5.2 through 3.x. The minimum version has been checked in a browser and with a strict TypeScript consumer.

```bash
npm ci
npm run dev
```

Open the local address printed by the development server. To run the React/Vue browser comparisons, install the original library and its dependencies in a sibling `atelier-ui` checkout, or set `ATELIER_REACT` to its location. Install Playwright Chromium once, or set `CHROME_PATH` to a local Chrome executable.

```bash
npx playwright install chromium
npm run build
npm run test:parity
```

## Build and Checks

```bash
npm run typecheck
npm run build
npm run test:package
```

A push to `main` triggers GitHub Actions to check types and build the library and documentation. The Pages deployment uploads only `demo-dist/`. The component library is built in `dist/` and can be packed separately. [Deployment workflow](./.github/workflows/pages.yml)

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the handbook development server |
| `npm run typecheck` | Check TypeScript and Vue component types |
| `npm run build:lib` | Build the library and type declarations in `dist/` |
| `npm run build:demo` | Build the handbook in `demo-dist/` |
| `npm run build` | Build the library and the handbook |
| `npm run test:package` | Check package exports, form behavior, and consumer types |
| `npm run test:ssr` | Render the examples on the server |
| `npm run test:parity` | Compare Vue source examples with React examples in Chromium |
| `npm run test:parity:open` | Compare expanded input overlays |
| `npm run test:parity:package` | Repeat comparisons against the built package |
| `npm run test:overlays` | Check overlay, layout, and typography behavior and appearance |
| `npm run test:site` | Check the handbook in a browser |
| `npm run test:props` | Mount individual prop, event, and slot examples in a browser |
| `npm run test:prop-types` | Type-check the standalone Vue examples for individual props |

Browser screenshots and comparison results are written to `test-results/`. [Verification scope and results](./PARITY.zh-CN.md)

## Component Imports

To install the locally built package in another Vue application, run `npm run build` and `npm pack` in this repository, then run `npm install /path/to/atelier-ui-vue-0.1.0.tgz` in the consuming project. A bundler such as Vite loads component CSS from the corresponding entry point.

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select as AtSelect } from 'atelier-ui-vue/select';

const material = ref('paper');
const materials = [
  { label: 'Paper', value: 'paper' },
  { label: 'Canvas', value: 'canvas' },
];
</script>

<template>
  <AtSelect v-model="material" label="Material" :options="materials" searchable allow-clear />
</template>
```

The root `atelier-ui-vue` entry also provides named exports. Compound components retain parent properties and named exports, including `Typography.Title`, `Layout.Header`, and `List.Item`.
