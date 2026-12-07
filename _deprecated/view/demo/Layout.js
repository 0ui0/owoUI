import size from "../../core/size.js"
import getColor, { setColor } from "../../core/colorTable.js"
import { getSurfaceTone, isDark, toggleMode } from "../../core/theme.js"
import Surface from "../common/surface/Surface.js"
import Button from "../common/button/Button.js"

const MAIN_PRESETS = [
  { name: "粉棕", hex: "#927273" },
  { name: "琥珀", hex: "#d29d38" },
  { name: "晴蓝", hex: "#5a6f8c" },
  { name: "青翠", hex: "#4f825b" }
]

export default {
  view: vnode => {
    const { sections, activeKey, onSelect, content } = vnode.attrs

    const pageTone = getSurfaceTone(0)
    const asideTone = getSurfaceTone(1)
    const activeTone = getColor("main")

    return m("",
      {
        style: {
          display: "flex",
          height: "100vh",
          background: pageTone.toHsl(),
          color: pageTone.front().toHsl(),
          transition: "background-color 300ms ease, color 300ms ease"
        }
      },
      [
        // 左侧导航浮岛（窗体底座保留 1px 底座边框）
        m("aside",
          {
            style: {
              width: "" + size.getSize(60) + "rem",
              flexShrink: 0,
              display: "flex",
              flexDirection: "column",
              margin: "" + size.getSize(3) + "rem",
              marginRight: 0
            }
          },
          [
            m(Surface,
              {
                tone: asideTone,
                bordered: true,
                padding: 0,
                fill: true
              },
              [
                m("",
                  {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      gap: "" + size.getSize(2) + "rem",
                      height: "100%",
                      overflowY: "auto"
                    }
                  },
                  [
                    // 顶部品牌标识与深浅模式切换
                    m("",
                      {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "" + size.getSize(2) + "rem",
                          margin: "" + size.getSize(4) + "rem " + size.getSize(3) + "rem 0"
                        }
                      },
                      [
                        m("",
                          {
                            style: {
                              display: "flex",
                              alignItems: "center",
                              gap: "" + size.getSize(2) + "rem"
                            }
                          },
                          [
                            m("",
                              {
                                style: {
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  flexShrink: 0,
                                  width: "" + size.getSize(7) + "rem",
                                  height: "" + size.getSize(7) + "rem",
                                  borderRadius: "" + size.getSize(2) + "rem",
                                  background: activeTone.toHsl(),
                                  color: activeTone.front().toHsl()
                                }
                              },
                              m("svg",
                                {
                                  width: "" + size.getSize(4) + "rem",
                                  height: "" + size.getSize(4) + "rem",
                                  viewBox: "0 0 12 12"
                                },
                                [
                                  m("circle",
                                    {
                                      cx: 4,
                                      cy: 6,
                                      r: 2.2,
                                      fill: "none",
                                      stroke: "currentColor",
                                      strokeWidth: 1.4
                                    }
                                  ),
                                  m("circle",
                                    {
                                      cx: 8.6,
                                      cy: 3.8,
                                      r: 1.1,
                                      fill: "currentColor"
                                    }
                                  ),
                                  m("circle",
                                    {
                                      cx: 8.6,
                                      cy: 8.2,
                                      r: 1.1,
                                      fill: "currentColor"
                                    }
                                  )
                                ]
                              )
                            ),
                            m("",
                              {
                                style: {
                                  fontSize: "" + size.getSize(4) + "rem",
                                  lineHeight: "" + size.getSize(5) + "rem",
                                  color: asideTone.front().toHsl()
                                }
                              },
                              "owoUI"
                            )
                          ]
                        ),

                        m(Button,
                          {
                            size: "small",
                            color: "main",
                            variant: "soft",
                            framed: true,
                            onclick: () => toggleMode()
                          },
                          isDark() ? "浅色" : "深色"
                        )
                      ]
                    ),

                    // 品牌主色实时换肤条（演示基准色表实时重算）
                    m("",
                      {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: "" + size.getSize(1.5) + "rem",
                          margin: "0 " + size.getSize(3) + "rem " + size.getSize(1) + "rem",
                          padding: "" + size.getSize(1.5) + "rem " + size.getSize(2) + "rem",
                          borderRadius: "" + size.getSize(8) + "rem",
                          background: getSurfaceTone(0).toHsl()
                        }
                      },
                      [
                        m("",
                          {
                            style: {
                              fontSize: "" + size.getSize(3) + "rem",
                              lineHeight: "" + size.getSize(4) + "rem",
                              color: asideTone.front({ l: isDark() ? 64 : 42 }).toHsl(),
                              marginRight: "auto"
                            }
                          },
                          "主色"
                        ),
                        ...MAIN_PRESETS.map(preset => m("button",
                          {
                            type: "button",
                            title: preset.name,
                            style: {
                              width: "" + size.getSize(4.5) + "rem",
                              height: "" + size.getSize(4.5) + "rem",
                              padding: 0,
                              borderRadius: "50%",
                              border: "" + size.getSize(0.25) + "rem solid " + (activeTone.toHex().toLowerCase() === preset.hex ? asideTone.front().toHsl() : activeTone.shadow().toHsl()),
                              background: preset.hex,
                              cursor: "pointer"
                            },
                            onclick: () => {
                              setColor("main", preset.hex)
                              m.redraw()
                            }
                          }
                        ))
                      ]
                    ),

                    // 导航列表（选定按钮带清晰边线，其余无边框）
                    m("",
                      {
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          gap: "" + size.getSize(1) + "rem",
                          marginBottom: "" + size.getSize(4) + "rem"
                        }
                      },
                      sections.map(section => m("",
                        {
                          style: {
                            margin: "0 " + size.getSize(3) + "rem",
                            padding: "" + size.getSize(1.5) + "rem " + size.getSize(2.5) + "rem",
                            borderRadius: "" + size.getSize(8) + "rem",
                            border: "" + size.getSize(0.25) + "rem solid " + (section.key === activeKey ? activeTone.border(true).toHsl() : "transparent"),
                            fontSize: "" + size.getSize(3.5) + "rem",
                            lineHeight: 1.6,
                            cursor: "pointer",
                            background: section.key === activeKey ? activeTone.toHsl() : "none",
                            color: section.key === activeKey
                              ? activeTone.front().toHsl()
                              : asideTone.front({ s: 6, l: isDark() ? 68 : 38 }).toHsl(),
                            userSelect: "none"
                          },
                          onclick: () => onSelect(section.key)
                        },
                        section.title
                      ))
                    )
                  ]
                )
              ]
            )
          ]
        ),

        // 右侧主内容区
        m("main",
          {
            style: {
              flex: 1,
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              margin: "" + size.getSize(3) + "rem",
              marginLeft: "" + size.getSize(2) + "rem",
              borderRadius: "" + size.getSize(8) + "rem",
              background: "none",
              overflow: "hidden"
            }
          },
          content
        )
      ]
    )
  }
}
