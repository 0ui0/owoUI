import { getSize } from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import { ensureStyleRule } from "../../../core/styleSheet.js"

// 单选框原生原子：严格单层原生 <input type="radio">，配文或卡片外框通过 GlueLabel 组合；事件 100% 沿用原生 Event 签名
export default {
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
      console.warn("[owoUI Radio] 请勿在 ext 中传入 style，请使用声明式接口（内部组合请用 attrs.style）")
    }

    const dotBase = getColor("main").grayscale(4)
    const activeTone = error
      ? getColor("red")
      : typeof color === "object"
        ? color
        : getColor(color)

    return m(
      "input",
      {
        type: "radio",
        disabled,
        "data-owo-radio": "",
        "aria-invalid": error ? "true" : "false",
        ...(checked !== undefined
          ? {
            checked: Boolean(checked)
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
          borderRadius: "50%",
          border: "" + getSize(0.25) + "rem solid " + (error ? getColor("red").toHsl() : dotBase.border(true).toHsl()),
          backgroundColor: dotBase.toHsl(),
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          boxShadow: disabled
            ? "none"
            : "inset 0 " + getSize(0.5) + "rem " + getSize(2) + "rem " + dotBase.shadow().alpha(0.3).toHsl(),
          opacity: disabled ? 0.48 : 1,
          cursor: disabled ? "not-allowed" : "pointer",
          outline: "none",
          transition: "border-color 200ms ease, background-color 200ms ease",
          flexShrink: 0,
          "--owo-radio-active": activeTone.toHsl(),
          ...style
        },
        oncreate: elVnode => {
          ensureStyleRule(
            elVnode.dom.ownerDocument,
            "radio-checked",
            "input[data-owo-radio]:checked { border-color: var(--owo-radio-active) !important; background-image: radial-gradient(circle, var(--owo-radio-active) 0%, var(--owo-radio-active) 42%, transparent 46%, transparent 100%) !important; }"
          )
          if (checked === undefined && defaultChecked) {
            elVnode.dom.checked = true
          }
        },
        ...(onchange
          ? {
            onchange
          }
          : {}),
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
