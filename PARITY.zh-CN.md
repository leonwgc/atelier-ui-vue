# React 与 Vue 逐组件验收

对照基准为 React 仓库提交 [70ee96b](https://github.com/leonwgc/atelier-ui/commit/70ee96badf9ce331c6f056ca0c56de4e4978728e)。完整组件回归使用 Vue 3.5.46，另在 Vue 3.5.2 验证了外部项目的严格类型检查和代表性表单交互。

## 验证范围

- 112 个基础示例分别在 900px 中文浅色、375px 英文深色下渲染。224 组截图比较均通过。两端使用相同 Chromium、视口和设备像素比。pixelmatch 的颜色差异阈值为 0.03，每组超出阈值的差异像素数均为零。使用本库源码和使用构建后的包各执行了一次，两次均通过。
- 8 个输入类弹层还检查了展开状态，16 组截图比较均通过。交互检查覆盖录入、清空、选项选择与禁用、键盘操作、表单校验、受控状态及焦点。
- 数据组件检查覆盖表格排序、服务端筛选、展开、虚拟滚动和选择，树的键盘操作，图片预览，列表分页和响应式瀑布流。动效检查覆盖减少动态效果设置，也验证了正常动画时序下的进退场、打字和数值变化。
- 弹层、布局与排版的 18 个专项场景各在两种配置下检查，共 36 组同状态截图通过。额外验证了自定义触发器、Tab 顺序、嵌套浮层的 Escape 优先级、异步确认失败重试和静态反馈 API。
- 112 个基础示例均通过服务端渲染。构建产物覆盖 React 根入口的 142 个运行时导出、226 个具名类型及 102 个独立包子路径。表单适配器通过了 Zod 和 Yup 风格输入的错误映射检查。

独立构建的文档站还有 112 个示例页面。4 套视口、语言与主题配置共检查 448 次页面访问，并检查导航、搜索、复制源码和刷新后恢复偏好。文档中的 1,333 个属性、事件、插槽和组合用法示例逐一挂载，并全部通过独立 SFC 类型检查。浏览器检查同时核对页面展示的可复制源码。可运行 `npm run test:props` 复验，或运行 `npm run test:prop-types` 对这些单文件示例逐个做类型检查。

[基础截图及交互检查](tests/parity/run.mjs) · [浮层与布局专项检查](tests/parity/overlays/run.mjs) · [包入口检查](tests/package.mjs) · [外部项目类型检查](tests/consumer/PackageConsumer.vue)

## 组件记录

下表按包入口列出实际渲染的示例。复合组件的子件在对应示例中渲染，包括布局区域、网格列、排版元素和分栏面板。数值为该入口所列示例超出阈值的差异像素总数。

| 包入口 | 示例 | 桌面差异像素 | 手机差异像素 |
| --- | --- | ---: | ---: |
| `affix` | Affix | 0 | 0 |
| `alert` | Alert | 0 | 0 |
| `anchor` | Anchor | 0 | 0 |
| `animated-list` | AnimatedList | 0 | 0 |
| `app` | App | 0 | 0 |
| `auto-complete` | AutoComplete | 0 | 0 |
| `avatar` | Avatar | 0 | 0 |
| `badge` | Badge | 0 | 0 |
| `blur-fade` | BlurFade | 0 | 0 |
| `border-beam` | BorderBeam | 0 | 0 |
| `breadcrumb` | Breadcrumb | 0 | 0 |
| `button` | Button、ButtonLoading | 0 | 0 |
| `calendar` | Calendar | 0 | 0 |
| `card` | Card | 0 | 0 |
| `carousel` | Carousel | 0 | 0 |
| `cascader` | Cascader | 0 | 0 |
| `checkbox` | Checkbox、CheckboxGroup | 0 | 0 |
| `collapse` | Collapse | 0 | 0 |
| `color-picker` | ColorPicker、GradientPicker | 0 | 0 |
| `confetti` | Confetti | 0 | 0 |
| `config-provider` | ConfigProvider | 0 | 0 |
| `date-picker` | DatePicker、DateRangePicker、MultipleDatePicker | 0 | 0 |
| `descriptions` | Descriptions | 0 | 0 |
| `divider` | Divider | 0 | 0 |
| `drawer` | Drawer | 0 | 0 |
| `dropdown` | Dropdown | 0 | 0 |
| `empty` | Empty | 0 | 0 |
| `expand` | Expand | 0 | 0 |
| `fade-in` | FadeIn | 0 | 0 |
| `flex` | Flex | 0 | 0 |
| `flip-card` | FlipCard | 0 | 0 |
| `flip-in` | FlipIn | 0 | 0 |
| `float-button` | FloatButton、FloatButtonGroup、BackTop | 0 | 0 |
| `form` | Form | 0 | 0 |
| `glow` | Glow | 0 | 0 |
| `grid` | Grid | 0 | 0 |
| `hover-lift` | HoverLift | 0 | 0 |
| `icon` | Icon | 0 | 0 |
| `image` | Image、ImagePreviewGroup | 0 | 0 |
| `input` | Input | 0 | 0 |
| `input-number` | InputNumber | 0 | 0 |
| `input-otp` | InputOTP | 0 | 0 |
| `input-password` | InputPassword | 0 | 0 |
| `input-search` | InputSearch | 0 | 0 |
| `layout` | Layout | 0 | 0 |
| `list` | List、ListItem | 0 | 0 |
| `listy` | Listy | 0 | 0 |
| `locale` | Locale | 0 | 0 |
| `marquee` | Marquee | 0 | 0 |
| `masonry` | Masonry | 0 | 0 |
| `mentions` | Mentions | 0 | 0 |
| `menu` | Menu | 0 | 0 |
| `message` | Message | 0 | 0 |
| `modal` | Modal | 0 | 0 |
| `notification` | Notification | 0 | 0 |
| `number-ticker` | NumberTicker | 0 | 0 |
| `pagination` | Pagination | 0 | 0 |
| `popconfirm` | Popconfirm | 0 | 0 |
| `popover` | Popover | 0 | 0 |
| `press` | Press | 0 | 0 |
| `progress` | Progress | 0 | 0 |
| `pulse` | Pulse | 0 | 0 |
| `qrcode` | QRCode | 0 | 0 |
| `radio` | Radio、RadioGroup | 0 | 0 |
| `rate` | Rate | 0 | 0 |
| `result` | Result | 0 | 0 |
| `scale-in` | ScaleIn | 0 | 0 |
| `scroll-reveal` | ScrollReveal | 0 | 0 |
| `segmented` | Segmented | 0 | 0 |
| `select` | Select | 0 | 0 |
| `shake` | Shake | 0 | 0 |
| `shimmer` | Shimmer | 0 | 0 |
| `skeleton` | Skeleton | 0 | 0 |
| `slide-in` | SlideIn | 0 | 0 |
| `slider` | Slider | 0 | 0 |
| `space` | Space | 0 | 0 |
| `spin` | Spin | 0 | 0 |
| `splitter` | Splitter | 0 | 0 |
| `stagger` | Stagger | 0 | 0 |
| `statistic` | Statistic、Countdown | 0 | 0 |
| `steps` | Steps | 0 | 0 |
| `switch` | Switch | 0 | 0 |
| `table` | Table | 0 | 0 |
| `tabs` | Tabs | 0 | 0 |
| `tag` | Tag | 0 | 0 |
| `textarea` | Textarea | 0 | 0 |
| `time-picker` | TimePicker、TimeRangePicker | 0 | 0 |
| `timeline` | Timeline | 0 | 0 |
| `tooltip` | Tooltip | 0 | 0 |
| `tour` | Tour | 0 | 0 |
| `transfer` | Transfer | 0 | 0 |
| `transition` | Transition | 0 | 0 |
| `transition-group` | TransitionGroup | 0 | 0 |
| `tree` | Tree | 0 | 0 |
| `tree-select` | TreeSelect | 0 | 0 |
| `typing-animation` | TypingAnimation | 0 | 0 |
| `typography` | Typography | 0 | 0 |
| `upload` | Upload | 0 | 0 |
| `watermark` | Watermark | 0 | 0 |
| `wobble` | Wobble | 0 | 0 |

## 已知行为与边界

- 默认宽度为 520px 的 Modal 在 375px 的窄屏可能溢出，两个版本表现相同。使用方可通过 `width` 指定适合窄屏的宽度。
- 横向 Menu 和 Dropdown 用键盘首次打开时，React 偶尔把焦点留在触发器。Vue 在浮层可见后将焦点移入菜单。
- Space 的文本和插槽分隔符在 Vue 客户端挂载后插入，首份服务端 HTML 中暂时不可见。
- 截图和交互结论限于记录的示例及 Chromium 配置。Safari、Firefox、系统原生日期面板和所有属性的组合尚未做逐项截图对照。
