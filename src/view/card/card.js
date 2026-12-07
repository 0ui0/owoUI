import size from "../../core/size.js"
import getColor from "../../core/colorTable.js"
import { pageShell, group } from "../pageBase.js"
import Card from "../common/card/Card.js"
import Button from "../common/button/Button.js"
import Icon from "../common/icon/Icon.js"
import data from "./cardData.js"

export default {
  view: () => pageShell(
    "卡片与浮窗 Card & Window Nesting",
    "严格 1:1 复刻 elevated 宽窄浮窗、mini 迷你浮窗、action 操作卡片与 interactive 交互卡片，图标采用 Material Symbols Outlined，控制键采用深色压边。",
    [
      group("elevated · 浮窗与响应式标题栏菜单", data.logText, [
        m("",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "" + size.getSize(4) + "rem"
            }
          },
          [
            m("",
              {
                style: {
                  maxWidth: "" + size.getSize(180) + "rem"
                }
              },
              m(Card,
                {
                  variant: "window",
                  title: "编辑器",
                  icon: "edit_note",
                  menus: data.menus.map(item => ({
                    label: item.label,
                    onclick: () => { data.logText = "宽窗菜单：" + item.label }
                  })),
                  onPin: () => { data.logText = "触发了置顶窗口" },
                  onFold: () => { data.logText = "触发了折叠面板" },
                  onQuote: () => { data.logText = "触发了引用" },
                  onMinimize: () => { data.logText = "触发了最小化" },
                  onClose: () => { data.logText = "触发了关闭" }
                },
                [
                  m("",
                    {
                      style: {
                        fontSize: "" + size.getSize(3) + "rem",
                        lineHeight: "" + size.getSize(4) + "rem",
                        color: "inherit",
                        opacity: 0.68,
                        marginBottom: "" + size.getSize(1) + "rem"
                      }
                    },
                    "宽窗口布局 · 菜单胶囊与标题同处一行，副标题说明置于正文区顶部"
                  ),
                  m("", "当前工作区已就绪，可直接新建项目或打开本地目录。")
                ]
              )
            ),
            m("",
              {
                style: {
                  maxWidth: "" + size.getSize(105) + "rem"
                }
              },
              m(Card,
                {
                  variant: "window",
                  title: "编辑器",
                  icon: "edit_note",
                  narrow: true,
                  menus: data.menus.map(item => ({
                    label: item.label,
                    onclick: () => { data.logText = "窄窗菜单：" + item.label }
                  })),
                  onPin: () => { data.logText = "窄窗置顶" },
                  onFold: () => { data.logText = "窄窗折叠" },
                  onQuote: () => { data.logText = "窄窗引用" },
                  onMinimize: () => { data.logText = "窄窗最小化" },
                  onClose: () => { data.logText = "窄窗关闭" }
                },
                [
                  m("",
                    {
                      style: {
                        fontSize: "" + size.getSize(3) + "rem",
                        lineHeight: "" + size.getSize(4) + "rem",
                        color: "inherit",
                        opacity: 0.68,
                        marginBottom: "" + size.getSize(1) + "rem"
                      }
                    },
                    "窄窗口布局 · 标题栏内自动折出第二行圆角菜单条"
                  ),
                  m("", "支持导出配置文件或切换主题参数。")
                ]
              )
            )
          ]
        )
      ]),

      group("mini · 迷你浮窗操作卡片（纵向与横向）", "小号标题栏向上溢出底部外框上边 50%，内容区保留 12px 转角安全边距", [
        m("",
          {
            style: {
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-start",
              gap: "" + size.getSize(4) + "rem"
            }
          },
          [
            m(Card,
              {
                variant: "mini",
                title: "快捷操作",
                onPin: () => { data.logText = "置顶快捷操作" }
              },
              m("",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "" + size.getSize(2) + "rem"
                  }
                },
                [
                  m(Button, { size: "mini", color: "gray", variant: "soft", onclick: () => { data.logText = "新建窗口" } }, [m(Icon, { name: "add_circle", size: 4 }), m("span", "新建窗口")]),
                  m(Button, { size: "mini", color: "green", onclick: () => { data.logText = "保存方案" } }, [m(Icon, { name: "save", size: 4 }), m("span", "保存方案")]),
                  m(Button, { size: "mini", color: "purple", onclick: () => { data.logText = "重置状态" } }, [m(Icon, { name: "restart_alt", size: 4 }), m("span", "重置状态")])
                ]
              )
            ),
            m(Card,
              {
                variant: "mini",
                title: "引用操作",
                onPin: () => { data.logText = "置顶引用操作" },
                onConfirm: () => { data.logText = "确认引用操作" },
                onClose: () => { data.logText = "关闭引用操作" }
              },
              m("",
                {
                  style: {
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "" + size.getSize(1) + "rem"
                  }
                },
                [
                  m(Button, { size: "mini", color: "gray", onclick: () => { data.logText = "复制" } }, [m(Icon, { name: "content_copy", size: 4 }), m("span", "复制")]),
                  m(Button, { size: "mini", color: "blue", onclick: () => { data.logText = "引用" } }, [m(Icon, { name: "format_quote", size: 4 }), m("span", "引用")]),
                  m(Button, { size: "mini", color: "red", onclick: () => { data.logText = "批注" } }, [m(Icon, { name: "edit", size: 4 }), m("span", "批注")])
                ]
              )
            )
          ]
        )
      ]),

      group("action & interactive · 操作卡片与交互列表行", "无多余边框，依靠明度阶梯与悬停反馈区分层次", [
        m("",
          {
            style: {
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-start",
              gap: "" + size.getSize(3) + "rem"
            }
          },
          [
            m(Card,
              {
                title: "工作区配置",
                ext: {
                  style: {
                    width: "" + size.getSize(92) + "rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "" + size.getSize(2.5) + "rem",
                    padding: "" + size.getSize(4) + "rem",
                    borderRadius: "" + size.getSize(8) + "rem",
                    background: getColor("main").grayscale(3).toHsl(),
                    color: getColor("main").grayscale(3).front().toHsl()
                  }
                }
              },
              [
                m("",
                  {
                    style: {
                      fontSize: "" + size.getSize(4) + "rem",
                      lineHeight: "" + size.getSize(5) + "rem",
                      color: getColor("main").grayscale(3).front().alpha(0.75).toHsl()
                    }
                  },
                  "切换后界面主题与布局参数将立即生效，支持桌面端与移动端自适应。"
                ),
                m("",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "flex-end",
                      gap: "" + size.getSize(1.5) + "rem"
                    }
                  },
                  [
                    m(Button, { size: "small", color: "gray", variant: "soft", onclick: () => { data.logText = "取消" } }, "取消"),
                    m(Button, { size: "small", color: "main", bordered: true, onclick: () => { data.logText = "应用配置" } }, "应用配置")
                  ]
                )
              ]
            ),
            m(Card,
              {
                interactive: true,
                onclick: () => { data.logText = "进入默认预设" }
              },
              m("",
                {
                  style: {
                    width: "" + size.getSize(64) + "rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "" + size.getSize(2) + "rem"
                  }
                },
                [
                  m("", [
                    m("", { style: { fontSize: "" + size.getSize(4) + "rem", fontWeight: 500 } }, "1. 默认预设"),
                    m("", { style: { fontSize: "" + size.getSize(3) + "rem", opacity: 0.7 } }, "自动保存配置")
                  ]),
                  m(Icon, { name: "chevron_right", size: 5 })
                ]
              )
            ),
            m(Card,
              {
                interactive: true,
                onclick: () => { data.logText = "查看系统状态检查" }
              },
              m("",
                {
                  style: {
                    width: "" + size.getSize(64) + "rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "" + size.getSize(2) + "rem"
                  }
                },
                [
                  m("", [
                    m("", { style: { fontSize: "" + size.getSize(4) + "rem", fontWeight: 500 } }, "系统状态检查"),
                    m("", { style: { fontSize: "" + size.getSize(3) + "rem", color: getColor("green").toHsl() } }, "32 项指标 · 已完成")
                  ]),
                  m(Icon, { name: "check_circle", size: 5, color: getColor("green").toHsl() })
                ]
              )
            )
          ]
        )
      ])
    ]
  )
}
