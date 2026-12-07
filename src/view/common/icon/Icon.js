import size from "../../../core/size.js"

// 统一线性图标组件（零 CSS 类名、纯内联 style，图标形态与 Stitch 原稿 1:1 一致）
export default {
  view: vnode => {
    const {
      name = "",
      size: sizeK = 4,
      color = "currentColor",
      ext = {}
    } = vnode.attrs

    return m("span",
      {
        "aria-hidden": "true",
        style: {
          fontFamily: '"Material Symbols Outlined"',
          fontWeight: "normal",
          fontStyle: "normal",
          fontSize: "" + size.getSize(sizeK) + "rem",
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
          color,
          userSelect: "none",
          flexShrink: 0,
          WebkitFontSmoothing: "antialiased",
          fontFeatureSettings: '"liga"'
        },
        ...ext
      },
      name
    )
  }
}
