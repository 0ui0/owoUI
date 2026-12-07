import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import Surface from "../surface/Surface.js"
import Button from "../button/Button.js"
import Icon from "../icon/Icon.js"

const ICON_BY_COLOR = {
  blue: "info",
  green: "check_circle",
  orange: "warning",
  yellow: "warning",
  red: "error"
}

// 行内提示横幅：由 Surface + Icon + Button 原子组合而成
export default {
  view: vnode => {
    const {
      color = "blue",
      icon = "",
      text = "",
      actionText = "",
      onAction = null,
      onClose = null,
      ext = {}
    } = vnode.attrs

    const tone = getColor(color)
    const fg = tone.front()
    const iconName = icon || ICON_BY_COLOR[color] || "info"

    return m(Surface,
      {
        color,
        padding: [3, 4],
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "" + size.getSize(2) + "rem"
        },
        ext: {
          role: color === "red" || color === "orange" ? "alert" : "status",
          ...ext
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
            m(Icon, { name: iconName, size: 5, color: fg.toHsl() }),
            m("span",
              {
                style: {
                  fontSize: "" + size.getSize(4) + "rem",
                  lineHeight: "" + size.getSize(5) + "rem",
                  fontWeight: 500
                }
              },
              text || vnode.children
            )
          ]
        ),
        (actionText || onClose)
          ? m("",
            {
              style: {
                display: "flex",
                alignItems: "center",
                gap: "" + size.getSize(1) + "rem",
                flexShrink: 0
              }
            },
            [
              actionText
                ? m(Button,
                  {
                    size: "mini",
                    color,
                    variant: "solid",
                    bordered: true,
                    onclick: onAction
                  },
                  actionText
                )
                : null,
              onClose
                ? m(Button,
                  {
                    size: "mini",
                    round: true,
                    color,
                    variant: "solid",
                    bordered: true,
                    onclick: onClose,
                    ext: { "aria-label": "关闭提示" }
                  },
                  m(Icon, { name: "close", size: 4, color: fg.toHsl() })
                )
                : null
            ]
          )
          : null
      ]
    )
  }
}
