import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import Surface from "../surface/Surface.js"
import Button from "../button/Button.js"
import Icon from "../icon/Icon.js"

const ICON_BY_TYPE = {
  success: "check_circle",
  default: "info",
  error: "error"
}

const COLOR_BY_TYPE = {
  success: "green",
  default: "blue",
  error: "red"
}

// 轻量通知条：由 Surface + Icon + Button 原子组合而成
export default {
  view: vnode => {
    const {
      type = "default",
      text = "",
      onClose = null,
      ext = {}
    } = vnode.attrs

    const accent = getColor(COLOR_BY_TYPE[type] || "blue")
    const iconName = ICON_BY_TYPE[type] || "info"

    return m(Surface,
      {
        level: 4,
        padding: [3, 4],
        style: {
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "" + size.getSize(3) + "rem",
          maxWidth: "" + size.getSize(110) + "rem"
        },
        ext: {
          role: type === "error" ? "alert" : "status",
          ...ext
        }
      },
      [
        m("",
          {
            style: {
              display: "inline-flex",
              alignItems: "center",
              gap: "" + size.getSize(2) + "rem"
            }
          },
          [
            m(Icon, { name: iconName, size: 5, color: accent.toHsl() }),
            m("span",
              {
                style: {
                  fontSize: "" + size.getSize(4) + "rem",
                  lineHeight: "" + size.getSize(5) + "rem"
                }
              },
              text || vnode.children
            )
          ]
        ),
        onClose
          ? m(Button,
            {
              size: "mini",
              round: true,
              color: "gray",
              variant: "soft",
              bordered: true,
              onclick: onClose,
              ext: { "aria-label": "关闭通知" }
            },
            m(Icon, { name: "close", size: 4 })
          )
          : null
      ]
    )
  }
}
