import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
// 单选组组件：支持纵排、横排与卡片式单选三类变体
export default {
  view: vnode => {
    const {
      options = [],
      value = "",
      direction = "vertical",
      card = false,
      color = "main",
      onchange = null,
      ext = {}
    } = vnode.attrs

    const mainTone = getColor(color)
    const dotBase = getColor("main").grayscale(4)
    const cardBase = getColor("main").grayscale(3)

    return m("",
      {
        role: "radiogroup",
        style: {
          display: "flex",
          flexDirection: direction === "horizontal" ? "row" : "column",
          flexWrap: direction === "horizontal" ? "wrap" : "nowrap",
          gap: "" + size.getSize(card ? 3 : 2) + "rem"
        },
        ...ext
      },
      options.map(opt => {
        const selected = opt.value === value
        return m("button",
          {
            type: "button",
            role: "radio",
            "aria-checked": String(selected),
            disabled: Boolean(opt.disabled),
            style: card
              ? {
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "" + size.getSize(3) + "rem",
                  padding: "" + size.getSize(4) + "rem",
                  borderRadius: "" + size.getSize(8) + "rem",
                  border: "" + size.getSize(0.25) + "rem solid " + (selected ? mainTone.toHsl() : cardBase.border().toHsl()),
                  boxShadow: selected ? "inset 0 0 0 " + size.getSize(0.25) + "rem " + mainTone.toHsl() : "none",
                  background: selected ? mainTone.alpha(0.14).toHsl() : cardBase.toHsl(),
                  color: cardBase.front().toHsl(),
                  cursor: opt.disabled ? "not-allowed" : "pointer",
                  opacity: opt.disabled ? 0.48 : 1,
                  textAlign: "left",
                  flex: direction === "horizontal" ? "1 1 " + size.getSize(54) + "rem" : "none"
                }
              : {
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "" + size.getSize(2) + "rem",
                  padding: 0,
                  border: "transparent",
                  background: "none",
                  color: "inherit",
                  cursor: opt.disabled ? "not-allowed" : "pointer",
                  opacity: opt.disabled ? 0.48 : 1,
                  textAlign: "left"
                },
            onclick: () => {
              if (opt.disabled) return
              if (onchange) onchange(opt.value)
            }
          },
          [
            m("span",
              {
                style: {
                  boxSizing: "border-box",
                  width: "" + size.getSize(5) + "rem",
                  height: "" + size.getSize(5) + "rem",
                  borderRadius: "50%",
                  border: "" + size.getSize(0.25) + "rem solid " + (selected ? mainTone.toHsl() : dotBase.border(true).toHsl()),
                  background: dotBase.toHsl(),
                  boxShadow: opt.disabled
                    ? "none"
                    : "inset 0 " + size.getSize(0.5) + "rem " + size.getSize(2) + "rem " + dotBase.shadow().alpha(0.3).toHsl(),
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  marginTop: card ? "" + size.getSize(0.5) + "rem" : 0
                }
              },
              selected
                ? m("span",
                  {
                    style: {
                      width: "" + size.getSize(2) + "rem",
                      height: "" + size.getSize(2) + "rem",
                      borderRadius: "50%",
                      background: mainTone.toHsl()
                    }
                  }
                )
                : null
            ),
            m("span",
              {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  gap: "" + size.getSize(0.5) + "rem"
                }
              },
              [
                m("span",
                  {
                    style: {
                      fontSize: "" + size.getSize(4) + "rem",
                      lineHeight: "" + size.getSize(5) + "rem",
                      fontWeight: card ? 600 : 400
                    }
                  },
                  opt.label
                ),
                opt.description
                  ? m("span",
                    {
                      style: {
                        fontSize: "" + size.getSize(3) + "rem",
                        lineHeight: "" + size.getSize(4) + "rem",
                        opacity: 0.7
                      }
                    },
                    opt.description
                  )
                  : null
              ]
            )
          ]
        )
      })
    )
  }
}
