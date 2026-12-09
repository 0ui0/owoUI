import size from "../../../core/size.js"
import Card from "../card/Card.js"
import Tabs from "../tabs/Tabs.js"
import Button from "../button/Button.js"
import Icon from "../icon/Icon.js"

const narrowThreshold = 680
const railWidth = 16
const expandedWidth = 44
const panelGap = 4

// 综合设置面板组件：复刻浮窗外框 + Flyme 4 式原地展开导航轨（窄态点击原地拓宽并向右推移右侧卡片、不显示滚动条、点外平滑收回）+ 右侧对齐表单
export default {
  oninit: vnode => {
    vnode.state.isNarrow = false
    vnode.state.expanded = false
    vnode.state.railEl = null
    vnode.state.observer = null

    vnode.state.handleOutsideClick = event => {
      if (!vnode.state.isNarrow || !vnode.state.expanded) return
      if (vnode.state.railEl && vnode.state.railEl.contains(event.target)) return
      vnode.state.expanded = false
      m.redraw()
    }
  },

  oncreate: vnode => {
    if (typeof document !== "undefined") {
      document.addEventListener("pointerdown", vnode.state.handleOutsideClick)
    }
  },

  onremove: vnode => {
    if (vnode.state.observer) {
      vnode.state.observer.disconnect()
      vnode.state.observer = null
    }
    if (typeof document !== "undefined") {
      document.removeEventListener("pointerdown", vnode.state.handleOutsideClick)
    }
  },

  view: vnode => {
    const {
      title = "设置中心",
      sectionTitle = "",
      sectionDesc = "",
      tabs = [],
      activeTab = "",
      onTabChange = null,
      onCancel = null,
      onSave = null,
      onReset = null,
      saveText = "应用配置",
      ext = {}
    } = vnode.attrs

    const { isNarrow, expanded } = vnode.state
    const hasTabsBool = Array.isArray(tabs) && tabs.length > 0
    const isCollapsedRail = hasTabsBool && isNarrow && !expanded
    const sidebarWidth = isCollapsedRail ? railWidth : expandedWidth

    return m(Card,
      {
        variant: "window",
        title,
        icon: "settings",
        onPin: () => {},
        onMinimize: () => {},
        onClose: () => {},
        ext
      },
      m("",
        {
          oncreate: bodyVnode => {
            const target = bodyVnode.dom
            const checkWidth = width => {
              const nextNarrow = width < narrowThreshold
              if (nextNarrow !== vnode.state.isNarrow) {
                vnode.state.isNarrow = nextNarrow
                if (!nextNarrow) vnode.state.expanded = false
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
          },
          style: {
            display: "flex",
            flexWrap: "nowrap",
            alignItems: "stretch",
            gap: "" + size.getSize(panelGap) + "rem",
            overflow: hasTabsBool && isNarrow ? "hidden" : "visible"
          }
        },
        [
          // 左侧分类导航：有 tabs 时渲染（支持窄屏原地拓宽），无 tabs 时自动省略为单栏设置窗口
          hasTabsBool
            ? m("",
              {
                oncreate: railVnode => { vnode.state.railEl = railVnode.dom },
                onupdate: railVnode => { vnode.state.railEl = railVnode.dom },
                onclick: () => {
                  if (isNarrow && !vnode.state.expanded) {
                    vnode.state.expanded = true
                  }
                },
                style: {
                  width: "" + size.getSize(sidebarWidth) + "rem",
                  flexShrink: 0,
                  overflow: "hidden",
                  transition: "width 300ms ease"
                }
              },
              m(Tabs,
                {
                  vertical: true,
                  collapsed: isCollapsedRail,
                  level: 3,
                  items: tabs,
                  value: activeTab,
                  onchange: key => {
                    if (isNarrow && !vnode.state.expanded) {
                      vnode.state.expanded = true
                    }
                    if (onTabChange) onTabChange(key)
                  }
                }
              )
            )
            : null,

          // 右侧内容布局区：去掉多余夹层背景，由内部下一级分组卡片承载 level: 2 底色
          m("",
            {
              style: {
                flex: hasTabsBool && isNarrow ? "0 0 auto" : "1 1 0",
                width: hasTabsBool && isNarrow
                  ? "calc(100% - " + size.getSize(railWidth + panelGap) + "rem)"
                  : "100%",
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                gap: "" + size.getSize(4) + "rem"
              }
            },
            [
              sectionTitle || sectionDesc
                ? m("",
                  {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      gap: "" + size.getSize(1) + "rem"
                    }
                  },
                  [
                    sectionTitle
                      ? m("",
                        {
                          style: {
                            fontSize: "" + size.getSize(5) + "rem",
                            lineHeight: "" + size.getSize(6) + "rem",
                            fontWeight: 600
                          }
                        },
                        sectionTitle
                      )
                      : null,
                    sectionDesc
                      ? m("",
                        {
                          style: {
                            fontSize: "" + size.getSize(3) + "rem",
                            lineHeight: "" + size.getSize(4) + "rem",
                            opacity: 0.72
                          }
                        },
                        sectionDesc
                      )
                      : null
                  ]
                )
                : null,
              m("",
                {
                  style: {
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    gap: "" + size.getSize(4) + "rem"
                  }
                },
                vnode.children
              ),
              onReset || onCancel || onSave
                ? m("",
                  {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      gap: "" + size.getSize(2) + "rem",
                      marginTop: "" + size.getSize(1) + "rem"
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
                      onReset
                        ? m(Button,
                          {
                            color: "gray",
                            variant: "soft",
                            bordered: false,
                            onclick: onReset
                          },
                          "恢复默认"
                        )
                        : null
                    ),
                    m("",
                      {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: "" + size.getSize(2) + "rem"
                        }
                      },
                      [
                        onCancel
                          ? m(Button,
                            {
                              color: "gray",
                              variant: "soft",
                              bordered: false,
                              onclick: onCancel
                            },
                            "取消"
                          )
                          : null,
                        onSave
                          ? m(Button,
                            {
                              color: "main",
                              variant: "solid",
                              bordered: true,
                              onclick: onSave
                            },
                            saveText
                          )
                          : null
                      ]
                    )
                  ]
                )
                : null
            ]
          )
        ]
      )
    )
  }
}
