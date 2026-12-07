export default {
  horizontalValue: "overview",
  iconValue: "charts",
  verticalValue: "general",
  horizontalItems: [
    { key: "overview", label: "概览", desc: "当前选中“概览”面板，内容区与标签栏之间保留 4px 圆角嵌套间距。" },
    { key: "activity", label: "动态", desc: "按时间顺序汇聚近期构建与交互变更。" },
    { key: "params", label: "参数", desc: "集中配置运行参数与导出选项。" }
  ],
  iconItems: [
    { key: "charts", icon: "bar_chart", label: "图表", desc: "已切换至图表视图，展示趋势汇总与关键指标。" },
    { key: "rows", icon: "table_rows", label: "列表", desc: "已切换至列表视图，支持高密度明细扫读与快速筛选。" }
  ],
  verticalItems: [
    { key: "general", icon: "tune", label: "常规", desc: "常规偏好设置内容区，支持独立滚动与局部表单保存。" },
    { key: "appearance", icon: "palette", label: "外观", desc: "基于十一种纯色对象实时驱动深浅模式与主色调换肤。" }
  ]
}
