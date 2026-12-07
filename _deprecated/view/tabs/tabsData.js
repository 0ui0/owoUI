export default {
  horizontalValue: "overview",
  verticalValue: "general",
  horizontalItems: [
    { key: "overview", label: "概览", desc: "展示工作区总体运行态势与最新动态。" },
    { key: "activity", label: "动态", desc: "按时间线汇总近期操作与变更记录。" },
    { key: "params", label: "参数", desc: "集中调节运行环境与偏好选项。" }
  ],
  verticalItems: [
    { key: "general", label: "常规设置", desc: "基础语言、启动项与默认目录配置。" },
    { key: "theme", label: "外观与配色", desc: "依托颜色对象实时调节深浅模式与主色。" },
    { key: "shortcut", label: "快捷键", desc: "自定义全局与局部操作热键映射。" }
  ]
}
