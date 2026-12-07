export default {
  logText: "点击菜单项体验交互，或在下方迷你浮窗中点击「分享方式」体验层叠下钻",
  standardItems: [
    { key: "new", label: "新建", shortcut: "⌘N" },
    { key: "open", label: "打开" },
    { key: "save", label: "保存", shortcut: "⌘S" },
    { key: "saveAs", label: "另存为", disabled: true },
    { divider: true },
    { key: "export", label: "导出系统设置" },
    { key: "import", label: "导入系统设置" },
    { divider: true },
    { key: "delete", label: "删除项目", danger: true }
  ],
  drillItems: [
    { key: "prefs", icon: "tune", label: "偏好设置" },
    {
      key: "share",
      icon: "share",
      label: "分享方式",
      children: [
        { key: "copyLink", icon: "link", label: "复制链接" },
        { key: "qrCode", icon: "qr_code_2", label: "生成二维码" },
        { key: "exportFile", icon: "file_download", label: "导出文件" }
      ]
    },
    { key: "reset", icon: "restart_alt", label: "重置布局" }
  ]
}
