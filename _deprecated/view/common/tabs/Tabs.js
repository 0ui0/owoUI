import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import { getSurfaceTone, isDark } from "../../../core/theme.js"

// 胶囊标签页：轨道无边框，选定按钮带清晰边线，支持水平与垂直两种排布
export default {
  view: vnode => {
    const {
      items = [],
      value = "",
      vertical = false,
      color = "main",
      onchange = null,
      ext = {}
    } = vnode.attrs

    const trackTone = getSurfaceTone(1)
    const hoverTone = getSurfaceTone(3)
    const activeTone = getColor(color)

    return m("",
      {
        role: "tablist",
        "aria-orientation": vertical ? "vertical" : "horizontal",
        style: {
          display: vertical ? "flex" : "inline-flex",
          flexDirection: vertical ? "column" : "row",
          alignItems: vertical ? "stretch" : "center",
          gap: "" + size.getSize(1) + "rem",
          padding: "" + size.getSize(1) + "rem",
          borderRadius: "" + size.getSize(8) + "rem",
          background: trackTone.toHsl()
        },
        ...ext
      },
      items.map(item => m("button",
        {
          type: "button",
          role: "tab",
          "aria-selected": String(item.key === value),
          style: {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: vertical ? "flex-start" : "center",
            gap: "" + size.getSize(1.5) + "rem",
            padding: "" + size.getSize(1.5) + "rem " + size.getSize(3.5) + "rem",
            borderRadius: "" + size.getSize(8) + "rem",
            border: "" + size.getSize(0.25) + "rem solid " + (item.key === value ? activeTone.border(true).toHsl() : "transparent"),
            background: item.key === value ? activeTone.toHsl() : "none",
            color: item.key === value
              ? activeTone.front().toHsl()
              : trackTone.front({ l: isDark() ? 66 : 40 }).toHsl(),
            fontSize: "" + size.getSize(3.5) + "rem",
            lineHeight: 1.5,
            fontWeight: item.key === value ? 600 : 400,
            cursor: "pointer",
            whiteSpace: "nowrap",
            userSelect: "none"
          },
          onpointerenter: event => {
            if (item.key === value) return
            event.currentTarget.style.background = hoverTone.toHsl()
          },
          onpointerleave: event => {
            if (item.key === value) return
            event.currentTarget.style.background = "none"
          },
          onclick: () => {
            if (onchange) onchange(item.key)
          }
        },
        item.label
      ))
    )
  }
}
