export default {
  activeTab: "general",
  tabs: [
    { key: "general", label: "常规", icon: "tune" },
    { key: "appearance", label: "外观", icon: "palette" },
    { key: "notify", label: "通知", icon: "notifications" }
  ],
  workspaceName: "默认工作区",
  lang: "zh",
  langOptions: [
    { value: "zh", label: "简体中文 (zh-CN)" },
    { value: "en", label: "English (en-US)" }
  ],
  autoSave: true,
  volume: 64,
  savedTip: "调节参数后点击右下角“应用配置”",
  envKey: "API_ENDPOINT",
  envValue: "https://api.example.com/v1",
  envSecret: true,
  formTip: "独立单栏表单卡片，16px 内边距搭配右对齐操作栏"
}
