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
    const isLightBase = getColor("black").l > 50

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

    const bgColor = variant === "soft" ? tone.alpha(0.18) : tone
    const fgColor = variant === "soft"
      ? (isLightBase ? tone.with({ l: Math.min(34, tone.l) }) : tone.with({ l: Math.max(76, tone.l) }))
      : tone.front()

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
