import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"

// 基础表面容器原语：承接五档灰阶或 11 语义色底板、统一 32px 圆角、三档嵌套内边距、可选 1px 描边与同色相阴影，内置原子化 flex 捷径
export default {
  view(vnode) {
    const {
      tag = "",
      level = 2,
      color = "",
      padding = 3,
      radius = true,
      bordered = false,
      shadow = false,
      fill = false,
      row = false,
      col = false,
      center = false,
      between = false,
      wrap = false,
      gap = "",
      align = "",
      justify = "",
      style = {},
      ext = {}
    } = vnode.attrs

    if (ext && ext.style) {
      console.warn("[owoUI] <Surface> 不建议在 ext 中传入 style，请使用 attrs.style")
    }

    const base = typeof color === "object"
      ? color
      : color
        ? getColor(color)
        : getColor("main").grayscale(Math.max(0, Math.min(4, Number(level) || 0)))
    const useFlexBool = row || col || center || between || wrap || gap !== "" || Boolean(align) || Boolean(justify)
    const alignStr = align || (center || between || row ? "center" : "")
    const justifyStr = justify || (between ? "space-between" : center ? "center" : "")

    return m(tag,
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
          ...(useFlexBool
            ? {
                display: "flex",
                flexDirection: col ? "column" : "row"
              }
            : {}),
          ...(alignStr
            ? {
                alignItems: alignStr
              }
            : {}),
          ...(justifyStr
            ? {
                justifyContent: justifyStr
              }
            : {}),
          ...(wrap
            ? {
                flexWrap: "wrap"
              }
            : {}),
          ...(gap !== ""
            ? {
                gap: typeof gap === "number"
                  ? "" + size.getSize(gap) + "rem"
                  : gap
              }
            : {}),
          ...(bordered
            ? {
                border: "" + size.getSize(0.25) + "rem solid " + base.border().toHsl()
              }
            : {}),
          ...(shadow
            ? {
                boxShadow: "0 0 " + size.getSize(2) + "rem " + base.shadow().alpha(0.3).toHsl()
              }
            : {}),
          ...style
        },
        ...ext
      },
      vnode.children
    )
  }
}
