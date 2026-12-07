import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
// 开关控件：原生 role="switch"，滑块位移动效固定 200ms ease，支持独立、单行标签与附带辅助说明
export default {
  view: vnode => {
    const {
      checked = false,
      label = "",
      description = "",
      disabled = false,
      color = "main",
      onchange = null,
      ext = {}
    } = vnode.attrs

    const activeTone = getColor(color)
    const offTrack = getColor("main").grayscale(1)
    const knobColor = getColor("white")

    const switchBtn = m("button",
      {
        type: "button",
        role: "switch",
        disabled,
        "aria-checked": String(checked),
        style: {
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          width: "" + size.getSize(12) + "rem",
          height: "" + size.getSize(7) + "rem",
          padding: "" + size.getSize(0.5) + "rem",
          borderRadius: "" + size.getSize(8) + "rem",
          border: "" + size.getSize(0.25) + "rem solid " + (checked ? activeTone.shadow().toHsl() : offTrack.border(true).toHsl()),
          background: checked ? activeTone.toHsl() : offTrack.toHsl(),
          boxShadow: disabled
            ? "none"
            : "inset 0 " + size.getSize(0.5) + "rem " + size.getSize(2) + "rem " + (checked ? activeTone : offTrack).shadow().alpha(0.3).toHsl(),
          cursor: disabled ? "not-allowed" : "pointer",
          opacity: disabled ? 0.45 : 1,
          transition: "background-color 200ms ease, border-color 200ms ease, box-shadow 200ms ease",
          flexShrink: 0
        },
        onclick: () => {
          if (disabled) return
          if (onchange) onchange(!checked)
        }
      },
      m("span",
        {
          style: {
            width: "" + size.getSize(5) + "rem",
            height: "" + size.getSize(5) + "rem",
            borderRadius: "50%",
            background: knobColor.toHsl(),
            boxShadow: "0 0 " + size.getSize(2) + "rem " + knobColor.shadow().alpha(0.3).toHsl(),
            transform: checked ? "translateX(" + size.getSize(5) + "rem)" : "translateX(0)",
            transition: "transform 200ms ease"
          }
        }
      )
    )

    if (!label && !description) {
      return switchBtn
    }

    return m("",
      {
        style: {
          display: "flex",
          alignItems: description ? "flex-start" : "center",
          justifyContent: "space-between",
          gap: "" + size.getSize(4) + "rem",
          width: "100%"
        },
        ...ext
      },
      [
        m("",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "" + size.getSize(0.5) + "rem"
            }
          },
          [
            label
              ? m("span",
                {
                  style: {
                    fontSize: "" + size.getSize(4) + "rem",
                    lineHeight: "" + size.getSize(5) + "rem",
                    fontWeight: 500,
                    color: "inherit"
                  }
                },
                label
              )
              : null,
            description
              ? m("span",
                {
                  style: {
                    fontSize: "" + size.getSize(3) + "rem",
                    lineHeight: "" + size.getSize(4) + "rem",
                    color: "inherit",
                    opacity: 0.68
                  }
                },
                description
              )
              : null
          ]
        ),
        switchBtn
      ]
    )
  }
}
