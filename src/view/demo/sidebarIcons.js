import { getSize } from "../../core/size.js"

// 侧边栏组件分类矢量图标（纯 currentColor 线条，自动继承色表前景色）
const iconPaths = {
  surface: [
    ["rect", { x: 4, y: 4, width: 16, height: 16, rx: 4 }],
    ["rect", { x: 8, y: 8, width: 8, height: 8, rx: 2 }]
  ],
  divider: [
    ["line", { x1: 4, y1: 12, x2: 20, y2: 12 }],
    ["line", { x1: 7, y1: 7, x2: 17, y2: 7 }],
    ["line", { x1: 7, y1: 17, x2: 17, y2: 17 }]
  ],
  typography: [
    ["path", { d: "M5 6h14" }],
    ["path", { d: "M12 6v12" }],
    ["path", { d: "M9 18h6" }]
  ],
  button: [
    ["rect", { x: 3, y: 7, width: 18, height: 10, rx: 5 }],
    ["line", { x1: 9, y1: 12, x2: 15, y2: 12 }]
  ],
  formItem: [
    ["line", { x1: 4, y1: 6, x2: 11, y2: 6 }],
    ["rect", { x: 4, y: 10, width: 16, height: 8, rx: 3 }]
  ],
  inputField: [
    ["rect", { x: 3, y: 7, width: 18, height: 10, rx: 4 }],
    ["line", { x1: 8, y1: 10, x2: 8, y2: 14 }]
  ],
  textarea: [
    ["rect", { x: 4, y: 4, width: 16, height: 16, rx: 3 }],
    ["line", { x1: 8, y1: 9, x2: 16, y2: 9 }],
    ["line", { x1: 8, y1: 13, x2: 14, y2: 13 }]
  ],
  inputNumber: [
    ["rect", { x: 3, y: 7, width: 18, height: 10, rx: 4 }],
    ["path", { d: "M7 12h4" }],
    ["path", { d: "M15 10v4" }],
    ["path", { d: "M13 12h4" }]
  ],
  select: [
    ["rect", { x: 3, y: 6, width: 18, height: 12, rx: 4 }],
    ["path", { d: "M14 11l2 2 2-2" }],
    ["line", { x1: 7, y1: 12, x2: 11, y2: 12 }]
  ],
  dateTimeInput: [
    ["rect", { x: 4, y: 5, width: 16, height: 15, rx: 3 }],
    ["line", { x1: 8, y1: 3, x2: 8, y2: 7 }],
    ["line", { x1: 16, y1: 3, x2: 16, y2: 7 }],
    ["line", { x1: 4, y1: 10, x2: 20, y2: 10 }]
  ],
  dropzone: [
    ["path", { d: "M12 15V6" }],
    ["path", { d: "M8.5 9.5L12 6l3.5 3.5" }],
    ["path", { d: "M5 15v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2" }]
  ],
  checkbox: [
    ["rect", { x: 4, y: 4, width: 16, height: 16, rx: 4 }],
    ["path", { d: "M8.5 12.2l2.3 2.3 4.8-5" }]
  ],
  radio: [
    ["circle", { cx: 12, cy: 12, r: 8 }],
    ["circle", { cx: 12, cy: 12, r: 3.5, fill: "currentColor" }]
  ],
  toggle: [
    ["rect", { x: 3, y: 7, width: 18, height: 10, rx: 5 }],
    ["circle", { cx: 16, cy: 12, r: 3, fill: "currentColor" }]
  ],
  slider: [
    ["line", { x1: 4, y1: 12, x2: 20, y2: 12 }],
    ["circle", { cx: 14, cy: 12, r: 3, fill: "currentColor" }]
  ],
  colorPicker: [
    ["path", { d: "M12 4a8 8 0 1 0 0 16h1.5a2.5 2.5 0 0 0 0-5H12a2 2 0 0 1 0-4h4a4 4 0 0 0-4-7z" }],
    ["circle", { cx: 8.5, cy: 10, r: 1, fill: "currentColor" }],
    ["circle", { cx: 11.5, cy: 8, r: 1, fill: "currentColor" }]
  ],
  avatar: [
    ["circle", { cx: 12, cy: 12, r: 8 }],
    ["circle", { cx: 12, cy: 9.5, r: 2.5 }],
    ["path", { d: "M7.5 17.5a5 5 0 0 1 9 0" }]
  ],
  tag: [
    ["path", { d: "M4 11V5h6l9 9-6 6-9-9z" }],
    ["circle", { cx: 8, cy: 8, r: 1, fill: "currentColor" }]
  ],
  badge: [
    ["rect", { x: 4, y: 7, width: 14, height: 12, rx: 3 }],
    ["circle", { cx: 18, cy: 7, r: 3, fill: "currentColor" }]
  ],
  table: [
    ["rect", { x: 4, y: 5, width: 16, height: 14, rx: 2.5 }],
    ["line", { x1: 4, y1: 10, x2: 20, y2: 10 }],
    ["line", { x1: 4, y1: 14.5, x2: 20, y2: 14.5 }],
    ["line", { x1: 10, y1: 10, x2: 10, y2: 19 }]
  ],
  calendar: [
    ["rect", { x: 4, y: 5, width: 16, height: 15, rx: 3 }],
    ["line", { x1: 4, y1: 10, x2: 20, y2: 10 }],
    ["circle", { cx: 9, cy: 14, r: 1, fill: "currentColor" }],
    ["circle", { cx: 15, cy: 14, r: 1, fill: "currentColor" }]
  ],
  markdown: [
    ["rect", { x: 3, y: 5, width: 18, height: 14, rx: 3 }],
    ["path", { d: "M7 15V9l2.5 3L12 9v6" }],
    ["path", { d: "M16 9v6m0 0l-2-2m2 2l2-2" }]
  ],
  card: [
    ["rect", { x: 4, y: 5, width: 16, height: 14, rx: 3 }],
    ["line", { x1: 4, y1: 9.5, x2: 20, y2: 9.5 }]
  ],
  tabs: [
    ["rect", { x: 4, y: 5, width: 16, height: 14, rx: 3 }],
    ["path", { d: "M4 10h16" }],
    ["path", { d: "M10 5v5" }]
  ],
  accordion: [
    ["rect", { x: 4, y: 5, width: 16, height: 5, rx: 2 }],
    ["rect", { x: 4, y: 12, width: 16, height: 7, rx: 2 }]
  ],
  dropdownMenu: [
    ["rect", { x: 4, y: 4, width: 16, height: 5, rx: 2 }],
    ["rect", { x: 6, y: 11, width: 14, height: 9, rx: 2.5 }],
    ["line", { x1: 9, y1: 14.5, x2: 17, y2: 14.5 }],
    ["line", { x1: 9, y1: 17.5, x2: 15, y2: 17.5 }]
  ],
  settingsPanel: [
    ["circle", { cx: 12, cy: 12, r: 3 }],
    ["path", { d: "M12 4v2m0 12v2M4 12h2m12 0h2M6.3 6.3l1.4 1.4m8.6 8.6l1.4 1.4M17.7 6.3l-1.4 1.4M7.7 16.3l-1.4 1.4" }]
  ],
  modal: [
    ["rect", { x: 3, y: 5, width: 18, height: 14, rx: 3 }],
    ["line", { x1: 3, y1: 9, x2: 21, y2: 9 }],
    ["circle", { cx: 17.5, cy: 7, r: 0.8, fill: "currentColor" }]
  ],
  tooltip: [
    ["rect", { x: 4, y: 5, width: 16, height: 10, rx: 3 }],
    ["path", { d: "M10 15l2 3 2-3" }]
  ],
  alert: [
    ["path", { d: "M12 4L3.5 19h17L12 4z" }],
    ["line", { x1: 12, y1: 10, x2: 12, y2: 14 }],
    ["circle", { cx: 12, cy: 16.5, r: 0.7, fill: "currentColor" }]
  ],
  toast: [
    ["rect", { x: 4, y: 7, width: 16, height: 10, rx: 5 }],
    ["circle", { cx: 8.5, cy: 12, r: 1.2, fill: "currentColor" }],
    ["line", { x1: 12, y1: 12, x2: 16.5, y2: 12 }]
  ],
  progress: [
    ["rect", { x: 3, y: 9.5, width: 18, height: 5, rx: 2.5 }],
    ["line", { x1: 5.5, y1: 12, x2: 13.5, y2: 12, "stroke-width": 2.4 }]
  ],
  skeleton: [
    ["circle", { cx: 7.5, cy: 9, r: 2.5 }],
    ["line", { x1: 12, y1: 8, x2: 19, y2: 8 }],
    ["line", { x1: 12, y1: 11.5, x2: 17, y2: 11.5 }],
    ["line", { x1: 5, y1: 16, x2: 19, y2: 16 }]
  ],
  emptyState: [
    ["rect", { x: 4, y: 5, width: 16, height: 14, rx: 3, "stroke-dasharray": "3 2" }],
    ["line", { x1: 9, y1: 12, x2: 15, y2: 12 }]
  ]
}

export default function renderSidebarIcon(key, sizeK = 4.5) {
  const shapes = iconPaths[key] || iconPaths.surface
  const sizeRem = "" + getSize(sizeK) + "rem"

  return m(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 1.8,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
      style: {
        width: sizeRem,
        height: sizeRem,
        flexShrink: 0,
        display: "block"
      }
    },
    shapes.map(([tag, attrs]) => m(tag, { ...attrs }))
  )
}
