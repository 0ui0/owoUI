import { getSize } from "../../../core/size.js"
import getColor, { colorNames } from "../../../core/colorTable.js"

// 统一线性图标原子组件（零 CSS 类名、纯内联 style）
export default {
  view(vnode) {
    const {
      name = "",
      size = 4,
      color = "currentColor",
      style = {},
      ext = {}
    } = vnode.attrs

    if (ext && ext.style) {
      console.warn("[owoUI] <Icon> 不建议在 ext 中传入 style，请使用 attrs.style")
    }

    return m("span",
      {
        "aria-hidden": "true",
        style: {
          fontFamily: '"Material Symbols Outlined"',
          fontWeight: "normal",
          fontStyle: "normal",
          fontSize: "" + getSize(size) + "rem",
          lineHeight: 1,
          letterSpacing: "normal",
          textTransform: "none",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: "1em",
          height: "1em",
          whiteSpace: "nowrap",
          wordWrap: "normal",
          direction: "ltr",
          color: typeof color === "object"
            ? color.toHsl()
            : colorNames.includes(color)
              ? getColor(color).toHsl()
              : color,
          userSelect: "none",
          flexShrink: 0,
          WebkitFontSmoothing: "antialiased",
          fontFeatureSettings: '"liga"',
          ...style
        },
        ...ext
      },
      name
    )
  }
}
