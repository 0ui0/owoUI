import { getSize } from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"

// 分割线原子组件：统一 1px（0.25 模数）动态派生线条，支持横向、竖向与横向文字标签
export default {
  view(vnode) {
    const {
      vertical = false,
      label = "",
      align = "center",
      spacing = 2,
      color = "",
      style = {},
      ext = {}
    } = vnode.attrs

    if (ext && ext.style) {
      console.warn("[owoUI Divider] 请勿在 ext 中传入 style，请使用声明式接口（内部组合请用 attrs.style）")
    }

    const lineColor = typeof color === "object"
      ? color.alpha(0.35).toHsl()
      : color
        ? getColor(color).alpha(0.35).toHsl()
        : "currentColor"
    const lineOpacity = color ? 1 : 0.16

    if (vertical) {
      return m(
        "span",
        {
          role: "separator",
          "aria-orientation": "vertical",
          style: {
            display: "inline-block",
            width: "" + getSize(0.25) + "rem",
            minHeight: "" + getSize(4) + "rem",
            alignSelf: "stretch",
            margin: "0 " + getSize(spacing) + "rem",
            background: lineColor,
            opacity: lineOpacity,
            flexShrink: 0,
            ...style
          },
          ...ext
        }
      )
    }

    if (!label) {
      return m(
        "",
        {
          role: "separator",
          "aria-orientation": "horizontal",
          style: {
            width: "100%",
            height: "" + getSize(0.25) + "rem",
            margin: "" + getSize(spacing) + "rem 0",
            background: lineColor,
            opacity: lineOpacity,
            ...style
          },
          ...ext
        }
      )
    }

    const leftFlex = align === "left"
      ? "0 0 " + getSize(6) + "rem"
      : "1 1 0"
    const rightFlex = align === "right"
      ? "0 0 " + getSize(6) + "rem"
      : "1 1 0"

    return m(
      "",
      {
        role: "separator",
        "aria-orientation": "horizontal",
        style: {
          display: "flex",
          alignItems: "center",
          gap: "" + getSize(3) + "rem",
          width: "100%",
          margin: "" + getSize(spacing) + "rem 0",
          ...style
        },
        ...ext
      },
      [
        m(
          "",
          {
            style: {
              flex: leftFlex,
              height: "" + getSize(0.25) + "rem",
              background: lineColor,
              opacity: lineOpacity
            }
          }
        ),
        m(
          "span",
          {
            style: {
              fontSize: "" + getSize(3) + "rem",
              lineHeight: "" + getSize(4) + "rem",
              fontWeight: 500,
              color: "inherit",
              opacity: 0.62,
              whiteSpace: "nowrap"
            }
          },
          label
        ),
        m(
          "",
          {
            style: {
              flex: rightFlex,
              height: "" + getSize(0.25) + "rem",
              background: lineColor,
              opacity: lineOpacity
            }
          }
        )
      ]
    )
  }
}
