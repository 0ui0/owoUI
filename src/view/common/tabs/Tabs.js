import { getSize } from "../../../core/size.js"
import Surface from "../surface/Surface.js"
import Button from "../button/Button.js"
import Icon from "../icon/Icon.js"

// 胶囊标签页复合组件：由 Surface 轨道与 Button 胶囊组合而成
export default {
  view(vnode) {
    const {
      items = [],
      value = "",
      vertical = false,
      collapsed = false,
      level = 3,
      color = "main",
      onchange = null,
      style = {},
      ext = {}
    } = vnode.attrs

    if (ext && ext.style) {
      console.warn("[owoUI Tabs] 请勿在 ext 中传入 style，请使用声明式接口（内部组合请用 attrs.style）")
    }

    const isIconOnly = vertical && collapsed

    return m(
      Surface,
      {
        level,
        padding: vertical ? 3 : 1,
        style: {
          display: vertical ? "flex" : "inline-flex",
          flexDirection: vertical ? "column" : "row",
          alignItems: vertical ? "stretch" : "center",
          gap: "" + getSize(1) + "rem",
          ...style
        },
        ext: {
          role: "tablist",
          "aria-orientation": vertical ? "vertical" : "horizontal",
          ...ext
        }
      },
      items.map(item => {
        const active = item.key === value
        return m(
          Button,
          {
            size: "medium",
            round: isIconOnly,
            block: vertical && !isIconOnly,
            align: vertical && !isIconOnly ? "left" : "center",
            color: active ? color : "gray",
            variant: active ? "solid" : "ghost",
            bordered: active,
            onclick: () => {
              if (onchange) onchange(item.key)
            },
            ext: {
              role: "tab",
              title: isIconOnly ? item.label : "",
              "aria-label": item.label,
              "aria-selected": String(active)
            }
          },
          [
            item.icon
              ? m(
                Icon,
                {
                  name: item.icon,
                  size: 5
                }
              )
              : null,
            isIconOnly ? null : m("span", item.label)
          ]
        )
      })
    )
  }
}
