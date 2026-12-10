import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"

// 徽章与状态指示：遵循边框三原则，无多余外框，纯靠语义色块与前置圆点传递状态
export default {
  view: vnode => {
    const {
      color = "main",
      variant = "solid",
      dot = false,
      onlyDot = false,
      ext = {}
    } = vnode.attrs

    const tone = getColor(color)

    if (onlyDot) {
      return m("span",
        {
          style: {
            display: "inline-block",
            width: "" + size.getSize(2) + "rem",
            height: "" + size.getSize(2) + "rem",
            borderRadius: "50%",
            background: tone.toHsl()
          },
          ...ext
        }
      )
    }

    const softTone = tone.with({
      s: tone.s > 40 ? tone.s * 0.8 : tone.s,
      l: tone.l > 85
        ? tone.l - 6
        : Math.min(86, tone.l + (100 - tone.l) * 0.32)
    })
    const bgColor = variant === "soft" ? softTone : tone
    const fgColor = bgColor.front()

    return m("span",
      {
        style: {
          display: "inline-flex",
          alignItems: "center",
          gap: "" + size.getSize(2) + "rem",
          padding: "" + size.getSize(0.5) + "rem " + size.getSize(2) + "rem",
          borderRadius: "" + size.getSize(8) + "rem",
          background: bgColor.toHsl(),
          color: fgColor.toHsl(),
          fontSize: "" + size.getSize(3) + "rem",
          lineHeight: "" + size.getSize(4) + "rem",
          fontWeight: 500,
          whiteSpace: "nowrap"
        },
        ...ext
      },
      [
        dot
          ? m("span",
            {
              style: {
                width: "" + size.getSize(2) + "rem",
                height: "" + size.getSize(2) + "rem",
                borderRadius: "50%",
                background: variant === "soft" ? tone.toHsl() : fgColor.toHsl(),
                flexShrink: 0
              }
            }
          )
          : null,
        vnode.children
      ]
    )
  }
}
