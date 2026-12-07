export default {
  singleOpen: ["s1"],
  collapsedOpen: [],
  groupOpen: ["g1"],
  singleItems: [
    { key: "s1", title: "什么是 4px 数学网格与 32px 唯一圆角？", content: "全站所有长度与间距均通过 size.getSize(k) 推导，高度不超过 64px 的矩形经 32px 圆角钳位自然呈现胶囊形态。" }
  ],
  collapsedItems: [
    { key: "c1", title: "默认收起的折叠条目（点击展开）", content: "展开后通过表面明度阶梯自然抬升，不叠加多余外边框。" }
  ],
  groupItems: [
    { key: "g1", title: "色彩如何实现全站同步微染？", content: "表面阶梯统一依托 main 原色相做低饱和明度推导，替换主色映射即可全站联动变色。" },
    { key: "g2", title: "边框三原则覆盖哪些场景？", content: "仅窗体底座、文本框与表单控件、按钮与选定按钮保留描边，其余容器与卡片保持清爽无框。" },
    { key: "g3", title: "为何禁用高斯模糊 backdrop-filter？", content: "高斯模糊在高频滚动与多浮窗叠加下会显著拉低帧率，改用纯色半透遮罩更为流畅稳定。" }
  ]
}
