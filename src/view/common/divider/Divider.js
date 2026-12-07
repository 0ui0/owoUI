import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"

// 分割线原子组件：统一 1px（0.25 模数）动态派生线条，支持横向、竖向与横向文字标签
export default {
  view: vnode => {
    const {
      vertical = false,
      label = "",
      align = "center",
      spacing = 2,
      color = "",
      ext = {}
    } = vnode.attrs

    const hasCustomColorBool = Boolean(color)

    if (vertical) {
      return m("span",
        {
          role: "separator",
          "aria-orientation": "vertical",
          style: {
            display: "inline-block",
            width: "" + size.getSize(0.25) + "rem",
            minHeight: "" + size.getSize(4) + "rem",
            alignSelf: "stretch",
            margin: "0 " + size.getSize(spacing) + "rem",
            background: hasCustomColorBool ? getColor(color).alpha(0.35).toHsl() : "currentColor",
            opacity: hasCustomColorBool ? 1 : 0.16,
            flexShrink: 0
          },
          ...ext
        }
      )
    }

    if (!label) {
      return m("",
        {
          role: "separator",
          "aria-orientation": "horizontal",
          style: {
            width: "100%",
            height: "" + size.getSize(0.25) + "rem",
            margin: "" + size.getSize(spacing) + "rem 0",
            background: hasCustomColorBool ? getColor(color).alpha(0.35).toHsl() : "currentColor",
            opacity: hasCustomColorBool ? 1 : 0.16
          },
          ...ext
        }
      )
    }

    const leftFlex = align === "left" ? "0 0 " + size.getSize(6) + "rem" : "1 1 0"
    const rightFlex = align === "right" ? "0 0 " + size.getSize(6) + "rem" : "1 1 0"

    return m("",
      {
        role: "separator",
        "aria-orientation": "horizontal",
        style: {
          display: "flex",
          alignItems: "center",
          gap: "" + size.getSize(3) + "rem",
          width: "100%",
          margin: "" + size.getSize(spacing) + "rem 0"
        },
        ...ext
      },
      [
        m("",
          {
            style: {
              flex: leftFlex,
              height: "" + size.getSize(0.25) + "rem",
              background: hasCustomColorBool ? getColor(color).alpha(0.35).toHsl() : "currentColor",
              opacity: hasCustomColorBool ? 1 : 0.16
            }
          }
        ),
        m("span",
          {
            style: {
              fontSize: "" + size.getSize(3) + "rem",
              lineHeight: "" + size.getSize(4) + "rem",
              fontWeight: 500,
              color: "inherit",
              opacity: 0.62,
              whiteSpace: "nowrap"
            }
          },
          label
        ),
        m("",
          {
            style: {
              flex: rightFlex,
              height: "" + size.getSize(0.25) + "rem",
              background: hasCustomColorBool ? getColor(color).alpha(0.35).toHsl() : "currentColor",
              opacity: hasCustomColorBool ? 1 : 0.16
            }
          }
        )
      ]
    )
  }
}
