---
name: "暖灰粉棕 · 通用胶囊 UI 设计规范"
description: "软件无关的通用浅色默认、深浅动态切换 UI 设计标准：以主色派生五档灰阶表面与莫兰迪粉棕为核心，结合全站 32px 统一胶囊圆角、4px 数学网格与现代字重层级。"
---

## Overview

本规范是一套**软件无关的通用 UI 设计标准**，采用**柔和触感（Cozy Tactile）**视觉语言——默认启用浅色模式并支持深浅主题实时动态切换，在保持信息冷静、清晰可读的基础上，提供温和亲和的桌面与移动端交互体验。界面摒弃冷硬的纯黑高反差极客风与尖锐直角面板，全面使用主色派生的五档灰阶表面阶梯搭配低饱和粉棕（`#927273`）作为标题栏、激活导航与主操作锚点。

信息层级通过**表面明度阶梯**、**标准字重对比（`400`–`700`）**以及**严格的 `4px` 字号阶梯**（`12px` 至 `28px`）共同构建。所有几何尺寸严格遵循 `4px` 基础网格与**全站唯一圆角（`32px`）**，高度 ≤ 64px 的控件经圆角钳位后自然呈现全胶囊或圆角矩形形态。

---

## Colors

色彩系统包含 11 个基础语义色卡（`main`、`red`、`orange`、`yellow`、`green`、`cyan`、`blue`、`purple`、`gray`、`white`、`black`）以及浅色默认 / 暗色切换的五档灰阶表面阶梯。

- **同族配对纪律：** 所有带底色的组件必须成对取用对应前景色（`on-<role>`），严禁跨色名混搭背景色与文字色；前景保留同色相微调，呈现柔和的混色一体感（例如主色粉棕 `#927273` 搭配模拟半透混色的深紫棕文字 `#2C1B1C`）。
- **主色粉棕（`main: #927273`）：** 视觉焦点色，专用于浮窗标题栏、侧栏/标签页激活态以及核心主按钮。
- **五档灰阶表面阶梯（浅色默认、深浅自适应）：** 通过 `grayscale(0..4)` 五档明度区分底窗、侧栏、嵌套卡片与输入槽，无需依赖厚重边框。
- **动态描边派生：** 全部组件与图标按钮描边一律由对应表面或语义色通过 `.border()` / `.shadow()` 动态派生，不硬编码暗色专用死色值。

```yaml
colors:
  main: "#927273"
  on-main: "#2C1B1C"
  red: "#A85D5D"
  on-red: "#FDF9F9"
  orange: "#D27A45"
  on-orange: "#3F2312"
  yellow: "#A17520"
  on-yellow: "#161106"
  green: "#4F825B"
  on-green: "#020603"
  cyan: "#468E91"
  on-cyan: "#0B1D1E"
  blue: "#5A6F8C"
  on-blue: "#EDF1F7"
  purple: "#6B607B"
  on-purple: "#E5E0EE"
  gray: "#857E7A"
  on-gray: "#191512"
  white: "#EDEDED"
  on-white: "#1C1917"
  black: "#1C1917"
  on-black: "#A8968B"
  light:
    primary: "#725556"
    on-primary: "#FFFFFF"
    primary-container: "#8C6D6E"
    on-primary-container: "#FFFBFF"
    secondary: "#6A5B5B"
    on-secondary: "#FFFFFF"
    secondary-container: "#F3DEDE"
    on-secondary-container: "#706161"
    tertiary: "#4D6054"
    on-tertiary: "#FFFFFF"
    error: "#904A4A"
    on-error: "#FFFFFF"
    background: "#FFF8F5"
    on-background: "#1F1B18"
    surface: "#FFF8F5"
    surface-container-low: "#FBF2ED"
    surface-container: "#F6ECE7"
    surface-container-high: "#F0E6E1"
    surface-container-highest: "#EAE1DC"
    on-surface: "#1F1B18"
    on-surface-variant: "#4F4444"
    outline: "#817474"
    outline-variant: "#D3C3C3"
  dark:
    primary: "#E3BDBE"
    on-primary: "#422A2B"
    primary-container: "#AA8889"
    on-primary-container: "#190708"
    secondary: "#D6C2C2"
    on-secondary: "#3A2D2E"
    secondary-container: "#514344"
    on-secondary-container: "#C4B1B1"
    tertiary: "#B6CCBD"
    on-tertiary: "#22342A"
    error: "#FFB3B2"
    on-error: "#571D1F"
    background: "#161310"
    on-background: "#C2B5AD"
    surface: "#161310"
    surface-container-lowest: "#110D0B"
    surface-container-low: "#1F1B18"
    surface-container: "#231F1C"
    surface-container-high: "#2E2926"
    surface-container-highest: "#393431"
    on-surface: "#C2B5AD"
    on-surface-variant: "#9C8F87"
    outline: "#857A73"
    outline-variant: "#4F4444"
    icon-border: "#393432"
```

---

## Typography

排版体系采用离散的 `4px` 字号阶梯（`12px` 说明、`16px` 正文、`20px` 子级标题、`24px` 板块标题、`28px` 窗口标题，行高恒等于字号 + `4px`），并结合**标准字重层级**（`700` 封面与窗口主标题、`600` 板块与卡片标题、`500` 按钮与标签、`400` 正文与等宽代码）。

- **标题字体（`Poppins`）：** 几何感清晰，适用于窗口标题栏与分组标题。
- **正文与控件（`Commissioner`）：** 在 `12px`–`16px` 小字号下具备极佳的屏幕辨识度，适合工具条、表单与内容流。
- **等宽字体（`Spline Sans Mono`）：** 专用于命令行、代码片段、时间戳与技术元数据。

```yaml
typography:
  display-lg:
    fontFamily: "Poppins"
    fontSize: 64px
    fontWeight: 700
    lineHeight: 68px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Poppins"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Poppins"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Poppins"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Poppins"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Commissioner"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Commissioner"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Commissioner"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
```

---

## Layout & Spacing

所有尺寸与间距均基于 `4px`（`0.4rem`）网格推导。全站入口 `html` 统一启用 `box-sizing: border-box` 并由 `*, *::before, *::after { box-sizing: inherit; }` 全局继承，杜绝不同原生标签（如 `<span>` 与 `<button>`）因默认盒模型不同产生 `2px` 偏差；兄弟元素间距统一由父容器 `flex` / `grid` 的 `gap` 控制，避免外边距叠加。

- **圆角容器嵌套规则一（单子容器同心嵌套 — `0.4rem` / `4px`）：** 外层圆角容器仅包覆单个同心对齐的子容器时，内边距统一取 `0.4rem`（`4px`）。
- **圆角容器嵌套例外（浮窗与菜单外壳 — `0.4rem` / `4px`）：** 浮窗或单层菜单最外层外壳虽同时容纳「标题栏」与「内容区」两个子容器，但因二者与外框四角同心贴合，作为明确例外同样采用 `0.4rem`（`4px`）。
- **圆角容器嵌套规则二（常规多子容器嵌套 — `1.2rem` / `12px`）：** 圆角容器内部排布多个子容器、图标按钮组或复合控件块时，内边距统一取 `1.2rem`（`12px`，满足 `p ≥ 0.293R ≈ 9.37px` 的 `32px` 圆角裁切安全区）。
- **圆角容器嵌套规则三（容器直接包裹文字 — `1.6rem` / `16px`）：** 多行块级文本容器（文本卡片、正文区、多行输入框等）全向内边距统一取 `1.6rem`（`16px`）；单行输入框与读数胶囊水平文本内边距统一取 `1.6rem`（`16px`），彻底避开圆角弧线。
- **窗口标题栏与菜单栏自适应：** 标题栏**不预留副标题**，副标题或补充说明统一置于正文内容区顶部；标题栏内部预留菜单栏区域，并随窗口宽度自适应——**宽窗口**单行排布 `[图标 + 标题 + 辅助按钮 + 菜单胶囊] ... [窗口控制按钮]`，**窄窗口**在标题栏内部下方折出第二行圆角矩形菜单条承载菜单胶囊。
- **单行交互控件定高标准（`box-sizing: border-box`，严格遵循 `getSize(整数)` 模数）：** 所有单行交互控件（按钮、单行输入框、选择器、触发器）均采用定高加水平内边距，确保同排绝对齐平且总高严丝合缝落在 `getSize(整数)` 档位；多行容器、卡片与弹窗内容区保持自然撑高。四档精确规格如下：
  - `mini`（迷你）：定高 `2.4rem`（`24px`，`k=6`）、字号 `1.2rem`（`k=3`）、水平内边距 `0.8rem`（`k=2`，对应工具条与微标签）；
  - `small`（小号）：定高 `3.2rem`（`32px`，`k=8`）、字号 `1.2rem`（`k=3`）、水平内边距 `1.2rem`（`k=3`）；
  - `medium`（中号默认，单行输入框与选择器同步对齐此档）：定高 `3.6rem`（`36px`，`k=9`）、字号 `1.6rem`（`k=4`）、水平内边距 `1.6rem`（`k=4`）；
  - `large`（大号）：定高 `4.4rem`（`44px`，`k=11`）、字号 `1.6rem`（`k=4`）、水平内边距 `2.4rem`（`k=6`）。

```yaml
spacing:
  none: 0px
  hairline: 2px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  control-mini: 24px
  control-small: 32px
  control-default: 36px
  control-lg: 44px
  control-touch: 48px
```

---

## Elevation & Depth

界面通过**表面明度阶梯**与**轻量环境阴影**区分景深，不使用 `backdrop-filter: blur()` 高斯模糊，确保高频滚动与交互流畅。

- **表面阶梯：** 基础底窗（`surface-container`）→ 侧栏/浮窗底板（`surface-container-low` 或 `main`）→ 嵌套卡片（`surface-container-high`）→ 交互胶囊/输入槽（`surface-container-highest`）。
- **物理描边与聚焦高亮：** 常规物理 `border` 恒定采用 `1px`（`size.getSize(0.25)`）动态派生色线；焦点状态、卡片选中态与报错状态在 `1px` 边框基础上叠加 `1px` 同色内阴影（`inset 0 0 0 0.1rem`），呈现纯粹 `2px` 高亮描边且外框与文字双双零跳动。
- **阴影档位：**
  - *小卡：* `0 1px 4px rgba(0, 0, 0, 0.08)`，用于行内卡片轻量抬升。
  - *浮窗与遮罩菜单：* `0 4px 16px rgba(0, 0, 0, 0.15)`，用于弹窗与下拉浮层。

---

## Shapes

全站锁定**单一圆角规格（`32px`）**，适用于所有窗口、卡片、标题栏、按钮、图标按钮与输入框。高度 `≤ 64px` 的矩形元素经圆角钳位后自动呈现全胶囊或圆角矩形形态；头像等正圆元素使用 `50%`（`full`）。

```yaml
rounded:
  DEFAULT: 32px
  lg: 32px
  full: 9999px
```

---

## Motion & Micro-interaction

动效保持克制、可随时打断；高频输入与流式输出区域不添加额外动画。

- **微动效（`200ms`）：** 按钮悬停、胶囊切换、开关滑块位移动画。
- **常规浮层（`300ms`）：** 菜单展开、浮窗淡入与面板切换。
- **氛围过渡（`500ms`）：** 非阻塞性的背景与主题色切换。

```yaml
motion:
  micro:
    duration: 200ms
    delay: 0ms
    timingFunction: ease
  standard:
    duration: 300ms
    delay: 0ms
    timingFunction: ease
  ambient:
    duration: 500ms
    delay: 0ms
    timingFunction: ease
```

---

## Voice & Content Strategy

- **语气风格：** 简洁、直白、友好且以结果为导向，所有文本需支持国际化配置。
- **按钮文案：** 使用 2–4 字清晰动词短语（如 `保存更改`、`新建项目`、`检查更新`、`应用配置`），避免笼统的“确定/提交”。
- **状态提示：** 状态标签需搭配前置圆点或 `16px/20px` 图标，并附带可验证的简明数据（如 `已完成 · 12 项检查 · 1.8s`）。

---

## 常用 CSS 组件库范例制作标准

无论使用 Tailwind CSS、CSS Modules 还是原生 CSS Variables，构建符合本规范的组件库范例均须遵循以下统一标准：

1. **CSS 变量映射（Tokens First）**
   - 所有组件样式禁止硬编码裸色值与像素值，必须映射到设计令牌（如 `--color-main`、`--color-on-main`、`--color-dark-icon-border`、`--radius-default: 32px`、`--space-xs: 4px`、`--space-md: 12px`、`--space-lg: 16px`）。
   - 切换浅色/暗色主题时，仅替换表面阶梯与 `icon-border` 变量，不修改组件结构代码。
2. **标准结构与状态完备性**
   - **Button（按钮与胶囊标签）**：统一 `32px` 圆角与 `box-sizing: border-box`，依四档纯整数定高规格实现（`mini` 高 `2.4rem` 左右 `0.8rem` / `small` 高 `3.2rem` 左右 `1.2rem` / `medium` 高 `3.6rem` 左右 `1.6rem` / `large` 高 `4.4rem` 左右 `2.4rem`）；至少提供 `primary`、`secondary`、`destructive`、`icon`、`with-icon` 五种变体，以及 `default / hover / focus-visible / active / disabled` 五种状态；图标按钮同样采用 `32px` 圆角矩形并配 `1px` 动态派生描边。
   - **Card & Window（卡片与浮窗）**：浮窗必须采用 `[[圆角矩形标题栏] 4px间距 [圆角矩形内容区]]` 嵌套在 `32px` 圆角外框内的结构（外框属多子容器取 `0.4rem` 的明确例外）；标题栏不设副标题（副标题置于正文区顶部），而是预留随窗口宽度自适应的菜单栏区域（宽窗口单行并排，窄窗口折为标题栏内第二行圆角菜单条）；内容区与卡片按内部结构区分内边距——承载多个子容器时取 `1.2rem`（`12px`），直接承载纯文本时取 `1.6rem`（`16px`），元素间距由 `flex/grid gap` 控制。
   - **Input & Select（输入框与选择器）**：圆角 `32px`、定高 `3.6rem`（`36px`，与默认中号按钮绝对齐平）、文本水平内边距 `1.6rem`（`16px`）；常规态采用 `1px` 边框，聚焦态与错误态通过 `1px` 同色边框叠加 `1px` 同色内阴影呈现零跳动 `2px` 主色/红色高亮描边，错误态配合 `role="alert"` 提示。
   - **Toggle（开关控件）**：使用原生 `<button role="switch" aria-checked="...">`；滑块位移动画固定 `200ms ease`；支持独立开关、单行标签、带辅助说明三种组合形式。
   - **Typography（排版标尺）**：每个文本节点显式绑定字号与字重令牌（`700 / 600 / 500 / 400`），行高严格比字号大一档（`+4px`）。
3. **可访问性与交互规范**
   - 纯图标按钮必须提供 `aria-label`，装饰性图标必须标记 `aria-hidden="true"`。
   - 所有交互控件必须支持键盘导航与 `focus-visible` 焦点环，禁用态同时设置 `disabled` 与 `cursor: not-allowed`。

## Components

组件范例以独立的 HTML 规范展示页保存在 `components/` 目录中，每个文件均包含带 `<!-- COMPONENT: name -->` 标记的标准组件代码：

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-single-collapsed`, `accordion-group`
- **Alert** → `@components/alert.html` — `alert-info`, `alert-success`, `alert-warning`, `alert-error`
- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-numeric-alert`, `badge-status-success`, `badge-status-warning`, `badge-status-error`, `badge-status-info`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-primary-lg`, `button-secondary`, `button-destructive`, `button-primary-disabled`, `button-icon`, `button-icon-confirm`, `button-icon-info`, `button-with-icon`, `button-tag-compact`, `button-tag-warning`
- **Card** → `@components/card.html` — `card-elevated`, `card-elevated-narrow`, `card-mini-vertical`, `card-mini-horizontal`, `card-action`, `card-interactive`, `card-interactive-2`
- **Checkbox** → `@components/checkbox.html` — `checkbox-standard`, `checkbox-checked`, `checkbox-error`, `checkbox-disabled`, `checkbox-group`
- **Dropdown Menu** → `@components/dropdown-menu.html` — `dropdown-menu-standard`, `dropdown-menu-with-icon`, `dropdown-menu-with-submenu`, `dropdown-menu-submenu-active`
- **Empty State** → `@components/empty-state.html` — `empty-state-default`, `empty-state-search`, `empty-state-error`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-error`, `input-field-disabled`, `input-field-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Progress** → `@components/progress.html` — `progress-linear`, `progress-linear-semantic`, `progress-circular`, `progress-spinner`
- **Radio** → `@components/radio.html` — `radio-standard`, `radio-horizontal`, `radio-card`
- **Select** → `@components/select.html` — `select-native`, `select-native-disabled`, `select-custom`
- **Settings Panel** → `@components/settings-panel.html` — `settings-panel-default`, `settings-panel-form`
- **Skeleton** → `@components/skeleton.html` — `skeleton-circle`, `skeleton-text`, `skeleton-card`
- **Slider** → `@components/slider.html` — `slider-continuous`, `slider-continuous-disabled`, `slider-discrete`, `slider-range`
- **Table** → `@components/table.html` — `table-standard`, `table-selectable`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`, `tabs-vertical`
- **Toast** → `@components/toast.html` — `toast-success`, `toast-default`, `toast-error`
- **Toggle** → `@components/toggle.html` — `toggle-standard`, `toggle-standard-on`, `toggle-standard-disabled`, `toggle-label`, `toggle-description`
- **Tooltip** → `@components/tooltip.html` — `tooltip-standard`, `tooltip-dismissible`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-headline-lg`, `typography-headline-md`, `typography-title-md`, `typography-body`, `typography-mono`, `typography-label`, `typography-caption`
