export default {
  sampleDoc: `# owoUI 设计体系说明

欢迎使用 **owoUI** 通用胶囊组件库。本预览卡片完全基于 *纯函数 Mithril 虚拟节点* 实时格式化，支持行内 \`getColor("main").grayscale(3)\` 主题色联动、~~废弃裸色值~~以及 [设计规范参考](https://mithril.js.org)。

> 全站锁定单一 \`32px\` 圆角与五档表面灰阶，切换主色或者明暗模式后整篇 Markdown 文档同步换肤。

## 核心特性清单

- [x] 零外部解析库与零 CSS 类名，天然防 XSS 注入
- [x] 完整支持标题、引用、任务清单、表格与代码块复制
- [ ] 后续可按需扩展数学公式与图表块渲染

### 标准五档灰阶映射

| 灰阶等级 | 标准层级 | 典型组件 |
| :--- | :--- | :--- |
| \`grayscale(0)\` | surface | 页面底窗画布 |
| \`grayscale(1)\` | container-low | 侧栏浮岛、浮窗外框 |
| \`grayscale(2)\` | container | 演示分组底板 |
| \`grayscale(3)\` | container-high | 常规卡片、Markdown 预览卡 |
| \`grayscale(4)\` | container-highest | 代码块、表头与悬停态 |

### 代码块示例

\`\`\`javascript
import getColor from "./core/colorTable.js"

const cardBg = getColor("main").grayscale(3).toHsl()
const textFg = getColor("main").grayscale(3).front().toHsl()
\`\`\`

---

1. 左侧编辑源码即可即时预览格式化结果
2. 支持传参 \`card: false\` 嵌入任意浮窗正文区`,

  liveSource: `## 实时 Markdown 沙盒

试着修改左侧文本，右侧预览卡片将 **零延迟** 同步格式化：

- 支持 \`行内代码\` 与 **粗体**、*斜体*
- [x] 任务项勾选状态
- [ ] 待完成项

> 引用块会自动跟随当前 \`main\` 主色实时变色。

\`\`\`javascript
const tone = getColor("red").grayscale(1)
console.log(tone.toHsl())
\`\`\``
}
