import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import Icon from "../icon/Icon.js"

// 复选框组件：支持标准未选、已选中、报错态与禁用态，勾选图标使用 Material Symbols check
export default {
  view: vnode => {
    const {
      checked = false,
      label = "",
      error = false,
      disabled = false,
      color = "main",
      onchange = null,
      ext = {}
    } = vnode.attrs

    const boxTone = getColor("main").grayscale(4)
    const activeTone = error ? getColor("red") : getColor(color)
    const borderColor = error
      ? getColor("red")
      : checked
        ? activeTone.shadow()
        : boxTone.border(true)

    return m("label",
      {
        style: {
          display: "inline-flex",
          alignItems: "center",
          gap: "" + size.getSize(2) + "rem",
          cursor: disabled ? "not-allowed" : "pointer",
          opacity: disabled ? 0.48 : 1,
          userSelect: "none"
        },
        ...ext
      },
      [
        m("button",
          {
            type: "button",
            role: "checkbox",
            disabled,
            "aria-checked": String(checked),
            style: {
              boxSizing: "border-box",
              width: "" + size.getSize(5) + "rem",
              height: "" + size.getSize(5) + "rem",
              padding: 0,
              borderRadius: "" + size.getSize(8) + "rem",
              border: "" + size.getSize(0.25) + "rem solid " + borderColor.toHsl(),
              background: checked ? activeTone.toHsl() : boxTone.toHsl(),
              boxShadow: disabled
                ? "none"
                : checked
                  ? "0 0 " + size.getSize(2) + "rem " + activeTone.shadow().alpha(0.3).toHsl()
                  : "inset 0 " + size.getSize(0.5) + "rem " + size.getSize(2) + "rem " + boxTone.shadow().alpha(0.3).toHsl(),
              color: checked ? activeTone.front().toHsl() : "transparent",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: disabled ? "not-allowed" : "pointer",
              transition: "background-color 200ms ease, border-color 200ms ease, box-shadow 200ms ease",
              flexShrink: 0
            },
            onclick: () => {
              if (disabled) return
              if (onchange) onchange(!checked)
            }
          },
          checked ? m(Icon, { name: "check", size: 4 }) : null
        ),
        label
          ? m("span",
            {
              style: {
                fontSize: "" + size.getSize(4) + "rem",
                lineHeight: "" + size.getSize(5) + "rem",
                color: error ? getColor("red").toHsl() : "inherit"
              }
            },
            label
          )
          : null
      ]
    )
  }
}
