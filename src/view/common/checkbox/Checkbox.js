import { getSize } from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"

const buildCheckSvgUrl = strokeColor => {
  const svgStr = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="none" stroke="' + strokeColor + '" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>'
  return 'url("data:image/svg+xml,' + encodeURIComponent(svgStr) + '")'
}

// 复选框原生原子：严格单层原生 <input type="checkbox">，配文或卡片外框通过 GlueLabel 组合；事件 100% 沿用原生 Event 签名
export default initialVnode => {
  let innerCheckedBool = Boolean(initialVnode.attrs.defaultChecked)

  return {
    view(vnode) {
      const {
        checked,
        defaultChecked = false,
        name = "",
        value = "",
        error = false,
        disabled = false,
        color = "main",
        onchange = null,
        onfocus = null,
        onblur = null,
        style = {},
        ext = {}
      } = vnode.attrs

      if (ext && ext.style) {
        console.warn("[owoUI Checkbox] 请勿在 ext 中传入 style，请使用声明式接口（内部组合请用 attrs.style）")
      }

      const isCheckedBool = checked !== undefined
        ? Boolean(checked)
        : innerCheckedBool
      const boxTone = getColor("main").grayscale(4)
      const activeTone = error
        ? getColor("red")
        : typeof color === "object"
          ? color
          : getColor(color)
      const borderColor = error
        ? getColor("red")
        : isCheckedBool
          ? activeTone.border()
          : boxTone.border(true)

      return m(
        "input",
        {
          type: "checkbox",
          disabled,
          "aria-invalid": error ? "true" : "false",
          ...(checked !== undefined
            ? {
              checked: isCheckedBool
            }
            : {}),
          ...(name
            ? {
              name
            }
            : {}),
          ...(value !== ""
            ? {
              value
            }
            : {}),
          style: {
            appearance: "none",
            WebkitAppearance: "none",
            boxSizing: "border-box",
            width: "" + getSize(5) + "rem",
            height: "" + getSize(5) + "rem",
            margin: 0,
            padding: 0,
            borderRadius: "" + getSize(8) + "rem",
            border: "" + getSize(0.25) + "rem solid " + borderColor.toHsl(),
            backgroundColor: isCheckedBool
              ? activeTone.toHsl()
              : boxTone.toHsl(),
            backgroundImage: isCheckedBool
              ? buildCheckSvgUrl(activeTone.front().toHsl())
              : "none",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: "75% 75%",
            boxShadow: disabled
              ? "none"
              : isCheckedBool
                ? "0 0 " + getSize(2) + "rem " + activeTone.shadow().alpha(0.3).toHsl()
                : "inset 0 " + getSize(0.5) + "rem " + getSize(2) + "rem " + boxTone.shadow().alpha(0.3).toHsl(),
            opacity: disabled ? 0.48 : 1,
            cursor: disabled ? "not-allowed" : "pointer",
            outline: "none",
            transition: "background-color 200ms ease, border-color 200ms ease, box-shadow 200ms ease",
            flexShrink: 0,
            ...style
          },
          oncreate: elVnode => {
            if (checked === undefined && defaultChecked) {
              elVnode.dom.checked = true
            }
          },
          onchange: event => {
            innerCheckedBool = event.target.checked
            if (onchange) onchange(event)
          },
          ...(onfocus
            ? {
              onfocus
            }
            : {}),
          ...(onblur
            ? {
              onblur
            }
            : {}),
          ...ext
        }
      )
    }
  }
}
