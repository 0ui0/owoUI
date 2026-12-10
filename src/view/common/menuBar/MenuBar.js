import { getSize } from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import Button from "../button/Button.js"
import Divider from "../divider/Divider.js"
import Icon from "../icon/Icon.js"
import Notice from "../notice.js"
import { renderMenuList } from "../dropdownMenu/DropdownMenu.js"

// Notice 标题栏菜单栏通用组件：顶栏以胶囊按钮横向排布，点击按按钮坐标弹出 Notice 迷你菜单浮窗（支持多级下钻）
const createPopupMenuContent = menu => ({
  oninit(vnode) {
    vnode.state.stack = []
  },
  view(vnode) {
    const stack = vnode.state.stack
    const rootItems = typeof menu.getItems === "function"
      ? menu.getItems()
      : (menu.items || [])
    const currentNode = stack.length > 0 ? stack[stack.length - 1] : null
    const currentItems = currentNode
      ? (typeof currentNode.getChildren === "function" ? currentNode.getChildren() : (currentNode.children || []))
      : rootItems
    const closePopup = () => {
      if (vnode.attrs && typeof vnode.attrs.delete === "function") {
        vnode.attrs.delete()
      }
    }

    return m(
      "",
      {
        style: {
          padding: "" + getSize(3) + "rem",
          minWidth: "" + getSize(52) + "rem",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          gap: "" + getSize(2) + "rem"
        }
      },
      [
        currentNode
          ? m(
            "",
            {
              style: {
                display: "flex",
                flexDirection: "column",
                gap: "" + getSize(2) + "rem"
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
                    Button,
                    {
                      round: true,
                      bordered: true,
                      diameter: 7,
                      color: getColor("main").grayscale(0),
                      variant: "solid",
                      onclick: () => {
                        vnode.state.stack = stack.slice(0, -1)
                      },
                      ext: {
                        "aria-label": "返回上级"
                      }
                    },
                    m(
                      Icon,
                      {
                        name: "chevron_left",
                        size: 4
                      }
                    )
                  ),
                  m(
                    "span",
                    {
                      style: {
                        fontSize: "" + getSize(3.5) + "rem",
                        lineHeight: "" + getSize(5) + "rem",
                        fontWeight: 600,
                        color: "inherit"
                      }
                    },
                    currentNode.label
                  )
                ]
              ),
              m(Divider, { spacing: 0 })
            ]
          )
          : null,

        renderMenuList(currentItems, {
          minWidthK: 48,
          onEnterSub: subItem => {
            vnode.state.stack = stack.concat([subItem])
          },
          onSelect: item => {
            if (item.onclick) {
              item.onclick(item)
            }
            if (!item.keepOpen) {
              closePopup()
            }
          }
        })
      ]
    )
  }
})

export default {
  view(vnode) {
    const {
      menus = [],
      right = null,
      color = "main",
      menuGroup = "owo_menubar_popup",
      style = {},
      ext = {}
    } = vnode.attrs

    if (ext && ext.style) {
      console.warn("[owoUI MenuBar] 请使用顶层 attrs.style 覆盖样式，避免使用 ext.style")
    }

    const openMenu = (menu, event) => {
      event.preventDefault()
      event.stopPropagation()

      const rect = event.currentTarget.getBoundingClientRect()
      const maxX = Math.max(8, window.innerWidth - 240)
      const x = Math.round(Math.max(8, Math.min(rect.left, maxX)))
      const y = Math.round(rect.bottom + 8)
      const group = menuGroup + "_" + (menu.key || menu.label)

      Notice.launch({
        group,
        win: { x, y },
        tip: menu.label,
        icon: menu.icon || "",
        hideBtn: 2,
        useMinus: false,
        content: createPopupMenuContent(menu)
      })
    }

    const mainTone = getColor(color)

    return m(
      "",
      {
        "data-owo-menubar": "1",
        style: {
          width: "100%",
          minWidth: 0,
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "" + getSize(1) + "rem",
          color: mainTone.front().toHsl(),
          userSelect: "none",
          ...style
        },
        ...ext
      },
      [
        ...menus.map(menu => m(
          Button,
          {
            size: "mini",
            color: mainTone.front(),
            variant: "ghost",
            style: {
              flexShrink: 0,
              "-webkit-app-region": "no-drag"
            },
            onclick: event => openMenu(menu, event),
            ext: {
              "data-owo-notice-btn": "1",
              onpointerdown: event => event.stopPropagation()
            }
          },
          menu.icon
            ? [
              m(Icon, { name: menu.icon, size: 3.5 }),
              m("span", menu.label)
            ]
            : menu.label
        )),
        right
          ? m(
            "",
            {
              style: {
                marginLeft: "auto",
                display: "inline-flex",
                alignItems: "center",
                gap: "" + getSize(1) + "rem",
                flexShrink: 0,
                "-webkit-app-region": "no-drag"
              },
              onpointerdown: event => event.stopPropagation()
            },
            right
          )
          : null
      ]
    )
  }
}
