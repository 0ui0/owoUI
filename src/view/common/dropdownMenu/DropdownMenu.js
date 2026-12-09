import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import Card from "../card/Card.js"
import Divider from "../divider/Divider.js"
import Icon from "../icon/Icon.js"

// 渲染纯菜单列表（复用于 window / drilldown / Notice 菜单栏浮窗，严格遵循设计规范）
export const renderMenuList = (items, { onSelect, onEnterSub, minWidthK = 0 }) => {
  const hoverTone = getColor("main").grayscale(3)

  return m("",
    {
      role: "menu",
      style: {
        minWidth: minWidthK > 0 ? "" + size.getSize(minWidthK) + "rem" : "auto",
        display: "flex",
        flexDirection: "column",
        gap: "" + size.getSize(1) + "rem"
      }
    },
    items.map(item => {
      if (item.divider) {
        return m(Divider, { spacing: 1 })
      }

      const hasSub = Array.isArray(item.children) && item.children.length > 0

      return m("button",
        {
          type: "button",
          role: "menuitem",
          disabled: Boolean(item.disabled),
          style: {
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "" + size.getSize(2) + "rem",
            padding: "" + size.getSize(2) + "rem " + size.getSize(3) + "rem",
            borderRadius: "" + size.getSize(8) + "rem",
            border: "" + size.getSize(0.25) + "rem solid transparent",
            background: "none",
            color: item.danger ? getColor("red").toHsl() : "inherit",
            opacity: item.disabled ? 0.42 : 1,
            fontSize: "" + size.getSize(4) + "rem",
            lineHeight: "" + size.getSize(5) + "rem",
            cursor: item.disabled ? "not-allowed" : "pointer",
            textAlign: "left",
            transition: "background-color 200ms ease, color 200ms ease"
          },
          onpointerenter: event => {
            if (item.disabled) return
            event.currentTarget.style.background = hoverTone.toHsl()
            if (!item.danger) event.currentTarget.style.color = hoverTone.front().toHsl()
          },
          onpointerleave: event => {
            if (item.disabled) return
            event.currentTarget.style.background = "none"
            if (!item.danger) event.currentTarget.style.color = "inherit"
          },
          onclick: () => {
            if (item.disabled) return
            if (hasSub && onEnterSub) {
              onEnterSub(item)
            } else if (onSelect) {
              onSelect(item)
            }
          }
        },
        [
          m("span",
            {
              style: {
                display: "inline-flex",
                alignItems: "center",
                gap: "" + size.getSize(2) + "rem"
              }
            },
            [
              item.icon ? m(Icon, { name: item.icon, size: 5 }) : null,
              m("span", item.label)
            ]
          ),
          item.shortcut
            ? m("span",
              {
                style: {
                  fontSize: "" + size.getSize(3) + "rem",
                  lineHeight: "" + size.getSize(4) + "rem",
                  opacity: 0.65
                }
              },
              item.shortcut
            )
            : hasSub
              ? m(Icon, { name: "chevron_right", size: 5 })
              : null
        ]
      )
    })
  )
}

// 下拉菜单组件：对应 Notice 窗口形态，仅保留 window（标准浮窗菜单）与 drilldown（迷你浮窗 iOS 式层叠下钻菜单）
export default {
  oninit: vnode => {
    vnode.state.stack = Array.isArray(vnode.attrs.initialStack)
      ? vnode.attrs.initialStack.slice()
      : []
  },

  view: vnode => {
    const {
      mode = "window",
      title = "菜单",
      items = [],
      onSelect = null,
      onClose = null,
      ext = {}
    } = vnode.attrs

    // 1. drilldown：迷你浮窗式层叠下钻多级菜单（同一迷你浮窗内下钻切换，进入子级后标题栏左侧自动出现返回按钮）
    if (mode === "drilldown") {
      const stack = vnode.state.stack
      const currentNode = stack.length > 0 ? stack[stack.length - 1] : null
      const currentTitle = currentNode ? currentNode.label : title
      const currentItems = currentNode ? currentNode.children : items

      return m(Card,
        {
          variant: "mini",
          title: currentTitle,
          onBack: stack.length > 0
            ? () => { vnode.state.stack = stack.slice(0, -1) }
            : null,
          onPin: () => {},
          onClose: onClose || (() => {}),
          ext
        },
        renderMenuList(currentItems, {
          minWidthK: 52,
          onSelect,
          onEnterSub: subItem => {
            vnode.state.stack = stack.concat([subItem])
          }
        })
      )
    }

    // 2. window：浮窗式标准操作菜单（外框 32px + 4px 嵌套 + 1.2rem 菜单内边距）
    return m("",
      {
        style: {
          width: "" + size.getSize(68) + "rem"
        },
        ...ext
      },
      m(Card,
        {
          variant: "window",
          title,
          icon: "",
          bodyPadding: 3,
          onPin: () => {},
          onConfirm: () => {},
          onMinimize: () => {},
          onClose: onClose || (() => {})
        },
        renderMenuList(items, { onSelect, onEnterSub: null })
      )
    )
  }
}
