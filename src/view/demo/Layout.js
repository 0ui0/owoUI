import { getSize } from "../../core/size.js"
import newColor from "../../core/newColor.js"
import getColor, { setColor } from "../../core/colorTable.js"
import Button from "../common/button/Button.js"
import Surface from "../common/surface/Surface.js"
import Avatar from "../common/avatar/Avatar.js"
import Divider from "../common/divider/Divider.js"
import Icon from "../common/icon/Icon.js"
import renderSidebarIcon from "./sidebarIcons.js"

// 初始基准色备份（首次加载时记录原色表值，绝不硬编码任何裸十六进制）
const initialBlack = getColor("black").toHsl()
const initialMain = getColor("main").toHsl()
const mainSwapNames = ["red", "orange", "yellow", "green", "blue", "purple"]

const narrowThreshold = 720
const railWidth = 15
const expandedWidth = 68
const panelGap = 4

// 默认启用亮色主题（将 black 同色相调亮至 96，切回暗色时还原 initialBlack）
setColor("black", getColor("black").with({ l: 96 }).toHsl())

export default {
  oninit(vnode) {
    vnode.state.isNarrow = false
    vnode.state.collapsed = false
    vnode.state.asideEl = null
    vnode.state.observer = null

    vnode.state.handleOutsideClick = event => {
      if (!vnode.state.isNarrow || vnode.state.collapsed) return
      if (vnode.state.asideEl && vnode.state.asideEl.contains(event.target)) return
      vnode.state.collapsed = true
      m.redraw()
    }
  },

  oncreate(vnode) {
    const target = vnode.dom
    const checkWidth = width => {
      const nextNarrow = width < narrowThreshold
      if (nextNarrow !== vnode.state.isNarrow) {
        vnode.state.isNarrow = nextNarrow
        vnode.state.collapsed = nextNarrow
        m.redraw()
      }
    }
    checkWidth(target.getBoundingClientRect().width)
    if (typeof ResizeObserver !== "undefined") {
      vnode.state.observer = new ResizeObserver(entries => {
        for (const entry of entries) {
          checkWidth(entry.contentRect.width)
        }
      })
      vnode.state.observer.observe(target)
    }
    if (typeof document !== "undefined") {
      document.addEventListener("pointerdown", vnode.state.handleOutsideClick)
    }
  },

  onremove(vnode) {
    if (vnode.state.observer) {
      vnode.state.observer.disconnect()
      vnode.state.observer = null
    }
    if (typeof document !== "undefined") {
      document.removeEventListener("pointerdown", vnode.state.handleOutsideClick)
    }
  },

  view(vnode) {
    const {
      groups,
      activeKey,
      onSelect,
      content
    } = vnode.attrs
    const base = getColor("black")
    const isLightMapped = base.l > 50
    const main = getColor("main")
    const asideTone = getColor("main").grayscale(3)
    const { isNarrow, collapsed } = vnode.state
    const isCollapsedRail = collapsed
    const sidebarWidth = isCollapsedRail ? railWidth : expandedWidth

    return m(
      "",
      {
        style: {
          flex: "1 1 0",
          minHeight: 0,
          height: "100%",
          padding: "" + getSize(isNarrow ? 3 : 4) + "rem",
          boxSizing: "border-box",
          display: "flex",
          flexWrap: "nowrap",
          alignItems: "stretch",
          gap: "" + getSize(panelGap) + "rem",
          overflow: "hidden"
        }
      },
      [
        // 左侧导航卡片（支持按钮手动切换收起/展开，窄屏默认收起，点右侧区域自动收回）
        m(
          Surface,
          {
            level: 3,
            padding: isCollapsedRail ? [3, 2] : [4, 3],
            style: {
              width: "" + getSize(sidebarWidth) + "rem",
              flexShrink: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: isCollapsedRail ? "center" : "stretch",
              gap: "" + getSize(3) + "rem",
              overflowY: "auto",
              overflowX: "hidden",
              transition: "width 300ms ease, padding 300ms ease"
            },
            ext: {
              oncreate: asideVnode => {
                vnode.state.asideEl = asideVnode.dom
              },
              onupdate: asideVnode => {
                vnode.state.asideEl = asideVnode.dom
              },
              onclick: () => {
                if (vnode.state.collapsed) {
                  vnode.state.collapsed = false
                }
              }
            }
          },
          [
            // 顶部品牌区、收起/展开切换键与明暗置换按钮
            isCollapsedRail
              ? m(
                "",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "" + getSize(2) + "rem"
                  }
                },
                [
                  m(
                    Avatar,
                    {
                      size: "small",
                      name: "UI",
                      color: "main"
                    }
                  ),
                  m(
                    Button,
                    {
                      round: true,
                      diameter: 7,
                      color: "gray",
                      variant: "soft",
                      onclick: event => {
                        event.stopPropagation()
                        vnode.state.collapsed = false
                      },
                      ext: {
                        title: "展开侧边栏",
                        "aria-label": "展开侧边栏"
                      }
                    },
                    m(
                      Icon,
                      {
                        name: "chevron_right",
                        size: 4.5
                      }
                    )
                  )
                ]
              )
              : m(
                "",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "" + getSize(2) + "rem",
                    padding: "0 " + getSize(1) + "rem"
                  }
                },
                [
                  m(
                    "",
                    {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "" + getSize(2) + "rem"
                      }
                    },
                    [
                      m(
                        Avatar,
                        {
                          size: "small",
                          name: "UI",
                          color: "main"
                        }
                      ),
                      m(
                        "",
                        {
                          style: {
                            display: "flex",
                            flexDirection: "column"
                          }
                        },
                        [
                          m(
                            "",
                            {
                              style: {
                                fontSize: "" + getSize(4) + "rem",
                                lineHeight: "" + getSize(5) + "rem",
                                fontWeight: 600,
                                color: asideTone.front().toHsl()
                              }
                            },
                            "owoUI"
                          ),
                          m(
                            "",
                            {
                              style: {
                                fontSize: "" + getSize(3) + "rem",
                                lineHeight: "" + getSize(4) + "rem",
                                color: asideTone.front().alpha(0.65).toHsl()
                              }
                            },
                            "色表纯函数组件库"
                          )
                        ]
                      )
                    ]
                  ),

                  m(
                    "",
                    {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "" + getSize(1.5) + "rem",
                        flexShrink: 0
                      }
                    },
                    [
                      m(
                        Button,
                        {
                          size: "small",
                          color: "main",
                          bordered: true,
                          onclick: () => {
                            if (isLightMapped) {
                              setColor("black", initialBlack)
                            } else {
                              setColor("black", getColor("black").with({ l: 96 }).toHsl())
                            }
                          }
                        },
                        isLightMapped ? "暗色" : "浅色"
                      ),
                      m(
                        Button,
                        {
                          round: true,
                          diameter: 7,
                          color: "gray",
                          variant: "soft",
                          onclick: event => {
                            event.stopPropagation()
                            vnode.state.collapsed = true
                          },
                          ext: {
                            title: "收起侧边栏",
                            "aria-label": "收起侧边栏"
                          }
                        },
                        m(
                          Icon,
                          {
                            name: "chevron_left",
                            size: 4.5
                          }
                        )
                      )
                    ]
                  )
                ]
              ),

            // 色表与灰阶控制条（窄态收起时隐藏，展开后完整可用）
            isCollapsedRail
              ? null
              : m(
                Surface,
                {
                  level: 4,
                  padding: [2, 3],
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "" + getSize(1) + "rem"
                  }
                },
                [
                  m(
                    "",
                    {
                      style: {
                        fontSize: "" + getSize(3) + "rem",
                        lineHeight: "" + getSize(4) + "rem",
                        color: "inherit",
                        opacity: 0.7,
                        whiteSpace: "nowrap",
                        flexShrink: 0,
                        marginRight: "auto"
                      }
                    },
                    "主色"
                  ),
                  m(
                    "button",
                    {
                      type: "button",
                      title: "还原初始 main",
                      style: {
                        width: "" + getSize(5) + "rem",
                        height: "" + getSize(5) + "rem",
                        padding: 0,
                        borderRadius: "50%",
                        border: "" + getSize(0.25) + "rem solid " + main.shadow().toHsl(),
                        background: initialMain,
                        cursor: "pointer"
                      },
                      onclick: () => setColor("main", initialMain)
                    }
                  ),
                  ...mainSwapNames.map(name => m(
                    "button",
                    {
                      type: "button",
                      title: "将 main 映射为 " + name,
                      style: {
                        width: "" + getSize(5) + "rem",
                        height: "" + getSize(5) + "rem",
                        padding: 0,
                        borderRadius: "50%",
                        border: "" + getSize(0.25) + "rem solid " + getColor(name).shadow().toHsl(),
                        background: getColor(name).toHsl(),
                        cursor: "pointer"
                      },
                      onclick: () => setColor("main", getColor(name).toHsl())
                    }
                  ))
                ]
              ),

            isCollapsedRail
              ? null
              : m(
                Surface,
                {
                  level: 4,
                  padding: [2, 3],
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "" + getSize(1) + "rem"
                  }
                },
                [
                  m(
                    "",
                    {
                      style: {
                        fontSize: "" + getSize(3) + "rem",
                        lineHeight: "" + getSize(4) + "rem",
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
                  ].map(modeItem => m(
                    Button,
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

            isCollapsedRail
              ? null
              : m(
                Surface,
                {
                  level: 4,
                  padding: [2, 3],
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "" + getSize(1) + "rem"
                  }
                },
                [
                  m(
                    "",
                    {
                      style: {
                        fontSize: "" + getSize(3) + "rem",
                        lineHeight: "" + getSize(4) + "rem",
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
                  ].map(optItem => m(
                    Button,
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

            m(
              Divider,
              {
                spacing: 0
              }
            ),

            // 分组导航（全量矢量 SVG 图标，收起态为纯图标圆轨，展开态为图标 + 中英文标签）
            m(
              "",
              {
                style: {
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: isCollapsedRail ? "center" : "stretch",
                  gap: "" + getSize(isCollapsedRail ? 2 : 4) + "rem"
                }
              },
              groups.map((groupItem, groupIndex) => m(
                "",
                {
                  style: {
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: isCollapsedRail ? "center" : "stretch",
                    gap: "" + getSize(1) + "rem"
                  }
                },
                [
                  isCollapsedRail
                    ? (groupIndex > 0 ? m(Divider, { spacing: 1 }) : null)
                    : m(
                      "",
                      {
                        style: {
                          padding: "0 " + getSize(3) + "rem",
                          fontSize: "" + getSize(3) + "rem",
                          lineHeight: "" + getSize(4) + "rem",
                          fontWeight: 600,
                          color: asideTone.front().alpha(0.55).toHsl()
                        }
                      },
                      groupItem.title
                    ),
                  ...groupItem.items.map(section => {
                    const active = section.key === activeKey
                    return m(
                      "button",
                      {
                        type: "button",
                        title: isCollapsedRail ? section.title + " · " + section.en : "",
                        "aria-label": section.title,
                        style: {
                          boxSizing: "border-box",
                          width: isCollapsedRail ? "" + getSize(9) + "rem" : "100%",
                          height: "" + getSize(9) + "rem",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: isCollapsedRail ? "center" : "space-between",
                          gap: "" + getSize(2) + "rem",
                          padding: isCollapsedRail ? 0 : "0 " + getSize(3) + "rem",
                          borderRadius: isCollapsedRail ? "50%" : "" + getSize(8) + "rem",
                          border: "" + getSize(0.25) + "rem solid " + (active ? main.shadow().toHsl() : "transparent"),
                          background: active ? main.toHsl() : "none",
                          color: active
                            ? main.front().toHsl()
                            : asideTone.front().alpha(0.82).toHsl(),
                          fontSize: "" + getSize(4) + "rem",
                          lineHeight: "" + getSize(5) + "rem",
                          fontWeight: active ? 600 : 400,
                          cursor: "pointer",
                          textAlign: "left",
                          whiteSpace: "nowrap",
                          userSelect: "none",
                          flexShrink: 0
                        },
                        onclick: event => {
                          event.stopPropagation()
                          if (vnode.state.collapsed) {
                            vnode.state.collapsed = false
                          }
                          onSelect(section.key)
                        }
                      },
                      isCollapsedRail
                        ? renderSidebarIcon(section.key, 4.5)
                        : [
                          m(
                            "span",
                            {
                              style: {
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "" + getSize(2) + "rem",
                                minWidth: 0,
                                overflow: "hidden"
                              }
                            },
                            [
                              renderSidebarIcon(section.key, 4.5),
                              m(
                                "span",
                                {
                                  style: {
                                    overflow: "hidden",
                                    textOverflow: "ellipsis"
                                  }
                                },
                                section.title
                              )
                            ]
                          ),
                          m(
                            "span",
                            {
                              style: {
                                fontSize: "" + getSize(3) + "rem",
                                opacity: 0.72,
                                flexShrink: 0
                              }
                            },
                            section.en
                          )
                        ]
                    )
                  })
                ]
              ))
            )
          ]
        ),

        // 右侧主内容区（窄屏锁定宽度为 100% - 导航轨宽度，避免侧边栏展开时挤压正文重排）
        m(
          "",
          {
            style: {
              flex: isNarrow ? "0 0 auto" : "1 1 0",
              width: isNarrow
                ? "calc(100% - " + getSize(railWidth + panelGap) + "rem)"
                : "100%",
              minWidth: 0,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              borderRadius: "" + getSize(8) + "rem",
              overflow: "hidden"
            }
          },
          content
        )
      ]
    )
  }
}
