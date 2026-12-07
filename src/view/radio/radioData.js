export default {
  standardValue: "balanced",
  horizontalValue: "medium",
  cardValue: "local",
  modeOptions: [
    { value: "performance", label: "性能优先" },
    { value: "balanced", label: "均衡模式" },
    { value: "quiet", label: "静音节能" }
  ],
  sizeOptions: [
    { value: "compact", label: "紧凑" },
    { value: "medium", label: "标准" },
    { value: "large", label: "宽松" }
  ],
  storageOptions: [
    { value: "local", label: "本地磁盘存储", description: "数据仅保留在本机工作区目录，离线可用。" },
    { value: "sync", label: "多端加密同步", description: "自动同步主题与偏好设置至已关联设备。" }
  ]
}
