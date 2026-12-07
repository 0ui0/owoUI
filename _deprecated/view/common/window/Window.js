import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import { getSurfaceTone, getDeepPressBorder } from "../../../core/theme.js"
import Button from "../button/Button.js"

// 浮窗容器：[[圆角标题栏（含宽/窄自适应菜单与深色压边控制键）] 4px [内容区]] 嵌在 32px 圆角底座外框内
// 遵循边框三原则：仅外框底座与标题栏控制按钮保留边框，标题栏与正文内容区均无多余内框
export default {
  view: vnode => {
    const {
      title = "窗口",
      menus = [],
      narrow = false,
      color = "main",
      onConfirm = null,
      onMinimize = null,
      onClose = null,
      ext = {}
    } = vnode.attrs

    const shellTone = getSurfaceTone(1)
    const bodyTone = getSurfaceTone(2)
    const headerTone = getColor(color)
    const deepBorder = getDeepPressBorder(headerTone)

    return m("",
      {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: "" + size.getSize(1) + "rem",
          padding: "" + size.getSize(1) + "rem",
          borderRadius: "" + size.getSize(8) + "rem",
          background: shellTone.toHsl(),
          border: "" + size.getSize(0.25) + "rem solid " + shellTone.border().toHsl(),
          boxShadow: "0 " + size.getSize(1) + "rem " + size.getSize(4) + "rem " + getColor("black").alpha(0.15).toHsl()
        },
        ...ext
      },
      [
        // 标题栏（不设副标题，宽窗单行菜单，窄窗折出第二行圆角菜单条）
        m("",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "" + size.getSize(2) + "rem",
              padding: "" + size.getSize(2.5) + "rem " + size.getSize(3) + "rem",
              borderRadius: "" + size.getSize(8) + "rem",
              background: headerTone.toHsl(),
              color: headerTone.front().toHsl()
            }
          },
          [
            m("",
              {
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "" + size.getSize(2) + "rem"
                }
              },
              [
                m("",
                  {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: "" + size.getSize(2) + "rem",
                      minWidth: 0
                    }
                  },
                  [
                    m("",
                      {
                        style: {
                          fontSize: "" + size.getSize(4) + "rem",
                          lineHeight: "" + size.getSize(5) + "rem",
                          fontWeight: 600,
                          color: headerTone.front().toHsl(),
                          whiteSpace: "nowrap"
                        }
                      },
                      title
                    ),
                    !narrow && menus.length > 0
                      ? m("",
                        {
                          style: {
                            display: "flex",
                            alignItems: "center",
                            gap: "" + size.getSize(1) + "rem"
                          }
                        },
                        menus.map(menuItem => m("button",
                          {
                            type: "button",
                            style: {
                              padding: "" + size.getSize(0.75) + "rem " + size.getSize(2.5) + "rem",
                              borderRadius: "" + size.getSize(8) + "rem",
                              border: "" + size.getSize(0.25) + "rem solid " + deepBorder.alpha(0.35).toHsl(),
                              background: headerTone.shadow().alpha(0.18).toHsl(),
                              color: headerTone.front().toHsl(),
                              fontSize: "" + size.getSize(3) + "rem",
                              lineHeight: "" + size.getSize(4) + "rem",
                              cursor: "pointer"
                            },
                            onclick: menuItem.onclick || null
                          },
                          menuItem.label
                        ))
                      )
                      : null
                  ]
                ),

                // 右侧三枚圆形控制按钮：全部采用深色压边（framed: true）
                m("",
                  {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: "" + size.getSize(1.5) + "rem",
                      flexShrink: 0
                    }
                  },
                  [
                    onConfirm
                      ? m(Button,
                        {
                          round: true,
                          framed: true,
                          diameter: 7,
                          color: "red",
                          onclick: onConfirm,
                          ext: { "aria-label": "确认" }
                        },
                        "✓"
                      )
                      : null,
                    onMinimize
                      ? m(Button,
                        {
                          round: true,
                          framed: true,
                          diameter: 7,
                          color: "purple",
                          onclick: onMinimize,
                          ext: { "aria-label": "最小化" }
                        },
                        "−"
                      )
                      : null,
                    onClose
                      ? m(Button,
                        {
                          round: true,
                          framed: true,
                          diameter: 7,
                          color: "gray",
                          onclick: onClose,
                          ext: { "aria-label": "关闭" }
                        },
                        "×"
                      )
                      : null
                  ]
                )
              ]
            ),

            // 窄窗模式折出第二行圆角菜单条
            narrow && menus.length > 0
              ? m("",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "" + size.getSize(1) + "rem",
                    padding: "" + size.getSize(1) + "rem",
                    borderRadius: "" + size.getSize(8) + "rem",
                    background: headerTone.shadow().alpha(0.22).toHsl()
                  }
                },
                menus.map(menuItem => m("button",
                  {
                    type: "button",
                    style: {
                      padding: "" + size.getSize(0.75) + "rem " + size.getSize(2.5) + "rem",
                      borderRadius: "" + size.getSize(8) + "rem",
                      border: "" + size.getSize(0.25) + "rem solid " + deepBorder.alpha(0.35).toHsl(),
                      background: headerTone.shadow().alpha(0.22).toHsl(),
                      color: headerTone.front().toHsl(),
                      fontSize: "" + size.getSize(3) + "rem",
                      lineHeight: "" + size.getSize(4) + "rem",
                      cursor: "pointer"
                    },
                    onclick: menuItem.onclick || null
                  },
                  menuItem.label
                ))
              )
              : null
          ]
        ),

        // 内容区（满足 32px 圆角安全留白 16px，无多余内框）
        m("",
          {
            style: {
              padding: "" + size.getSize(4) + "rem",
              borderRadius: "" + size.getSize(8) + "rem",
              background: bodyTone.toHsl(),
              color: bodyTone.front().toHsl(),
              fontSize: "" + size.getSize(3.5) + "rem",
              lineHeight: 1.8
            }
          },
          vnode.children
        )
      ]
    )
  }
}
