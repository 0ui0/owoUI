import size from "../../core/size.js"
import newColor from "../../core/newColor.js"
import getColor, { setColor } from "../../core/colorTable.js"
import Button from "../common/button/Button.js"
import Surface from "../common/surface/Surface.js"
import Card from "../common/card/Card.js"
import Avatar from "../common/avatar/Avatar.js"
import Divider from "../common/divider/Divider.js"

// 初始基准色备份（首次加载时记录原色表值，绝不硬编码任何裸十六进制）
const INITIAL_BLACK = getColor("black").toHsl()
const INITIAL_MAIN = getColor("main").toHsl()
const MAIN_SWAP_NAMES = ["red", "orange", "yellow", "green", "blue", "purple"]

// 默认启用亮色主题（将 black 同色相调亮至 96，切回暗色时还原 INITIAL_BLACK）
setColor("black", getColor("black").with({ l: 96 }).toHsl())

export default {
  view: vnode => {
    const { groups, activeKey, onSelect, content } = vnode.attrs
    const base = getColor("black")
    const isLightMapped = base.l > 50
    const main = getColor("main")
    const asideTone = getColor("main").grayscale(3)

    if (typeof document !== "undefined" && document.documentElement) {
      const rootStyle = document.documentElement.style
      rootStyle.setProperty("--owo-scroll-thumb", main.alpha(0.42).toHsl())
      rootStyle.setProperty("--owo-scroll-thumb-hover", main.alpha(0.72).toHsl())
      rootStyle.setProperty("--owo-scroll-thumb-active", main.toHsl())
      rootStyle.setProperty("--owo-scroll-track", "transparent")
      rootStyle.setProperty("--owo-scroll-size", "" + size.getSize(2) + "rem")
      rootStyle.setProperty("--owo-scroll-pad", "" + size.getSize(0.5) + "rem")
    }

    return m("",
      {
        style: {
          display: "flex",
          height: "100vh",
          padding: "" + size.getSize(3) + "rem",
          boxSizing: "border-box",
          background: getColor("main").grayscale(0).toHsl(),
          color: getColor("main").grayscale(0).front().toHsl(),
          transition: "background-color 300ms ease, color 300ms ease"
        }
      },
      m(Card,
        {
          variant: "window",
          title: "owoUI · 色表纯函数组件库",
          icon: "palette",
          fill: true,
          bodyPadding: 4,
          onPin: () => {},
          onMinimize: () => {},
          onClose: () => {}
        },
        m("",
          {
            style: {
              flex: "1 1 0",
              minHeight: 0,
              display: "flex",
              alignItems: "stretch",
              gap: "" + size.getSize(4) + "rem",
              overflow: "hidden"
            }
          },
          [
            // 左侧导航卡片（level: 3，与右侧 group() 分组卡片平行同级，嵌在 level: 2 窗体内容底板上）
            m(Surface,
              {
                level: 3,
                padding: [4, 3],
                style: {
                  width: "" + size.getSize(68) + "rem",
                  flexShrink: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "" + size.getSize(3) + "rem",
                  overflowY: "auto"
                }
              },
          [
            // 顶部品牌区与明暗置换按钮
            m("",
              {
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "" + size.getSize(2) + "rem",
                  padding: "0 " + size.getSize(1) + "rem"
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
                    m(Avatar, { size: "small", name: "UI", color: "main" }),
                    m("",
                      {
                        style: {
                          display: "flex",
                          flexDirection: "column"
                        }
                      },
                      [
                        m("",
                          {
                            style: {
                              fontSize: "" + size.getSize(4) + "rem",
                              lineHeight: "" + size.getSize(5) + "rem",
                              fontWeight: 600,
                              color: asideTone.front().toHsl()
                            }
                          },
                          "owoUI"
                        ),
                        m("",
                          {
                            style: {
                              fontSize: "" + size.getSize(3) + "rem",
                              lineHeight: "" + size.getSize(4) + "rem",
                              color: asideTone.front().alpha(0.65).toHsl()
                            }
                          },
                          "色表纯函数组件库"
                        )
                      ]
                    )
                  ]
                ),

                m(Button,
                  {
                    size: "small",
                    color: "main",
                    bordered: true,
                    onclick: () => {
                      if (isLightMapped) {
                        setColor("black", INITIAL_BLACK)
                      } else {
                        setColor("black", getColor("black").with({ l: 96 }).toHsl())
                      }
                    }
                  },
                  isLightMapped ? "暗色" : "浅色"
                )
              ]
            ),

            // 色表原位映射体验条（level: 4 逐级浮在 level: 3 左侧导航卡片之上）
            m(Surface,
              {
                level: 4,
                padding: [2, 3],
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: "" + size.getSize(1) + "rem"
                }
              },
              [
                m("",
                  {
                    style: {
                      fontSize: "" + size.getSize(3) + "rem",
                      lineHeight: "" + size.getSize(4) + "rem",
                      color: "inherit",
                      opacity: 0.7,
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                      marginRight: "auto"
                    }
                  },
                  "主色"
                ),
                m("button",
                  {
                    type: "button",
                    title: "还原初始 main",
                    style: {
                      width: "" + size.getSize(5) + "rem",
                      height: "" + size.getSize(5) + "rem",
                      padding: 0,
                      borderRadius: "50%",
                      border: "" + size.getSize(0.25) + "rem solid " + main.shadow().toHsl(),
                      background: INITIAL_MAIN,
                      cursor: "pointer"
                    },
                    onclick: () => setColor("main", INITIAL_MAIN)
                  }
                ),
                ...MAIN_SWAP_NAMES.map(name => m("button",
                  {
                    type: "button",
                    title: "将 main 映射为 " + name,
                    style: {
                      width: "" + size.getSize(5) + "rem",
                      height: "" + size.getSize(5) + "rem",
                      padding: 0,
                      borderRadius: "50%",
                      border: "" + size.getSize(0.25) + "rem solid " + getColor(name).shadow().toHsl(),
                      background: getColor(name).toHsl(),
                      cursor: "pointer"
                    },
                    onclick: () => setColor("main", getColor(name).toHsl())
                  }
                ))
              ]
            ),

            // 灰阶色相策略实时三态对比条（level: 4 与主色切换条平行同级）
            m(Surface,
              {
                level: 4,
                padding: [2, 3],
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: "" + size.getSize(1) + "rem"
                }
              },
              [
                m("",
                  {
                    style: {
                      fontSize: "" + size.getSize(3) + "rem",
                      lineHeight: "" + size.getSize(4) + "rem",
                      color: "inherit",
                      opacity: 0.7,
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                      marginRight: "auto"
                    }
                  },
                  "色相"
                ),
                ...[
                  { key: "none", label: "0°" },
                  { key: "flat", label: "+27°" },
                  { key: "shift", label: "逐级" }
                ].map(modeItem => m(Button,
                  {
                    size: "mini",
                    color: newColor.hueMode === modeItem.key ? "main" : "gray",
                    variant: newColor.hueMode === modeItem.key ? "solid" : "soft",
                    bordered: newColor.hueMode === modeItem.key,
                    onclick: () => {
                      newColor.hueMode = modeItem.key
                    }
                  },
                  modeItem.label
                ))
              ]
            ),

            // 灰阶方向实时对比条（自动作用于当前浅色或暗色主题）
            m(Surface,
              {
                level: 4,
                padding: [2, 3],
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: "" + size.getSize(1) + "rem"
                }
              },
              [
                m("",
                  {
                    style: {
                      fontSize: "" + size.getSize(3) + "rem",
                      lineHeight: "" + size.getSize(4) + "rem",
                      color: "inherit",
                      opacity: 0.7,
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                      marginRight: "auto"
                    }
                  },
                  "灰阶"
                ),
                ...[
                  { reversed: false, label: "正向" },
                  { reversed: true, label: "反转" }
                ].map(optItem => m(Button,
                  {
                    size: "mini",
                    color: (isLightMapped ? newColor.lightReverse : newColor.darkReverse) === optItem.reversed ? "main" : "gray",
                    variant: (isLightMapped ? newColor.lightReverse : newColor.darkReverse) === optItem.reversed ? "solid" : "soft",
                    bordered: (isLightMapped ? newColor.lightReverse : newColor.darkReverse) === optItem.reversed,
                    onclick: () => {
                      if (isLightMapped) {
                        newColor.lightReverse = optItem.reversed
                      } else {
                        newColor.darkReverse = optItem.reversed
                      }
                    }
                  },
                  optItem.label
                ))
              ]
            ),

            m(Divider, { spacing: 0 }),

            // 分组导航（单行胶囊定高 36px，与全站默认按钮齐平）
            m("",
              {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  gap: "" + size.getSize(4) + "rem"
                }
              },
              groups.map(groupItem => m("",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: "" + size.getSize(1) + "rem"
                  }
                },
                [
                  m("",
                    {
                      style: {
                        padding: "0 " + size.getSize(3) + "rem",
                        fontSize: "" + size.getSize(3) + "rem",
                        lineHeight: "" + size.getSize(4) + "rem",
                        fontWeight: 600,
                        color: asideTone.front().alpha(0.55).toHsl()
                      }
                    },
                    groupItem.title
                  ),
                  ...groupItem.items.map(section => m("button",
                    {
                      type: "button",
                      style: {
                        boxSizing: "border-box",
                        width: "100%",
                        height: "" + size.getSize(9) + "rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "" + size.getSize(2) + "rem",
                        padding: "0 " + size.getSize(4) + "rem",
                        borderRadius: "" + size.getSize(8) + "rem",
                        border: "" + size.getSize(0.25) + "rem solid " + (section.key === activeKey ? main.shadow().toHsl() : "transparent"),
                        background: section.key === activeKey ? main.toHsl() : "none",
                        color: section.key === activeKey
                          ? main.front().toHsl()
                          : asideTone.front().alpha(0.82).toHsl(),
                        fontSize: "" + size.getSize(4) + "rem",
                        lineHeight: "" + size.getSize(5) + "rem",
                        fontWeight: section.key === activeKey ? 600 : 400,
                        cursor: "pointer",
                        textAlign: "left",
                        whiteSpace: "nowrap",
                        userSelect: "none"
                      },
                      onclick: () => onSelect(section.key)
                    },
                    [
                      m("span", { style: { overflow: "hidden", textOverflow: "ellipsis" } }, section.title),
                      m("span",
                        {
                          style: {
                            fontSize: "" + size.getSize(3) + "rem",
                            opacity: 0.72,
                            flexShrink: 0
                          }
                        },
                        section.en
                      )
                    ]
                  ))
                ]
              ))
            )
          ]
        ),

            // 右侧主内容区（直接铺在大窗体 level: 2 内容底板上，与左侧导航卡平行排布）
            m("",
              {
                style: {
                  flex: "1 1 0",
                  minWidth: 0,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden"
                }
              },
              content
            )
          ]
        )
      )
    )
  }
}
