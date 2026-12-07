import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"

// 基础表面容器原语：承接五档灰阶或 11 语义色底板、统一 32px 圆角、三档嵌套内边距、可选 1px 描边与同色相阴影
export default {
  view: vnode => {
    const {
      level = 2,
      color = "",
      tone = null,
      padding = 3,
      radius = true,
      bordered = false,
      shadow = false,
      fill = false,
      style = {},
      ext = {}
    } = vnode.attrs

    const base = tone !== null
      ? tone
      : color
        ? getColor(color)
        : getColor("main").grayscale(Math.max(0, Math.min(4, Number(level) || 0)))

    return m("",
      {
        style: {
          boxSizing: "border-box",
          width: fill ? "100%" : "auto",
          height: fill ? "100%" : "auto",
          padding: typeof padding === "string"
            ? padding
            : Array.isArray(padding)
              ? padding.map(k => "" + size.getSize(k) + "rem").join(" ")
              : "" + size.getSize(padding) + "rem",
          borderRadius: radius ? "" + size.getSize(8) + "rem" : 0,
          background: base.toHsl(),
          color: base.front().toHsl(),
          ...(bordered ? { border: "" + size.getSize(0.25) + "rem solid " + base.border().toHsl() } : {}),
          ...(shadow ? { boxShadow: "0 0 " + size.getSize(2) + "rem " + base.shadow().alpha(0.3).toHsl() } : {}),
          ...style
        },
        ...ext
      },
      vnode.children
    )
  }
}
