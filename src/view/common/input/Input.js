import { getSize } from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import { ensureStyleRule } from "../../../core/styleSheet.js"

const sizePresets = {
  mini: {
    heightK: 6,
    inlinePadding: 2,
    fontSize: 3
  },
  small: {
    heightK: 8,
    inlinePadding: 3,
    fontSize: 3
  },
  medium: {
    heightK: 9,
    inlinePadding: 4,
    fontSize: 4
  },
  large: {
    heightK: 11,
    inlinePadding: 6,
    fontSize: 4
  }
}

// 单行输入框原生原子：单层 <input> 无多余外壳，事件 100% 沿用原生 Event 签名；bare=true 供 GlueInput 等槽容器内嵌使用
export default () => {
  let focusedBool = false

  return {
    view(vnode) {
      const {
        type = "text",
        size = "medium",
        value,
        placeholder = "",
        name = "",
        disabled = false,
        readonly = false,
        error = false,
        bare = false,
        oninput = null,
        onchange = null,
        onfocus = null,
        onblur = null,
        onkeydown = null,
        style = {},
        ext = {}
      } = vnode.attrs

      if (ext && ext.style) {
        console.warn("[owoUI Input] 请勿在 ext 中传入 style，请使用声明式接口（内部组合请用 attrs.style）")
      }

      const preset = sizePresets[size] || sizePresets.medium
      const fieldTone = getColor("main").grayscale(4)
      const borderColor = error
        ? getColor("red")
        : focusedBool
          ? getColor("main")
          : fieldTone.border(true)

      return m(
        "input",
        {
          type,
          disabled,
          readOnly: readonly,
          "data-owo-ph": "",
          "aria-invalid": error ? "true" : "false",
          ...(value !== undefined
            ? {
              value
            }
            : {}),
          ...(placeholder
            ? {
              placeholder
            }
            : {}),
          ...(name
            ? {
              name
            }
            : {}),
          style: bare
            ? {
              boxSizing: "border-box",
              flex: 1,
              minWidth: 0,
              width: "100%",
              height: "100%",
              margin: 0,
              padding: 0,
              border: "0 solid transparent",
              borderRadius: 0,
              background: "transparent",
              boxShadow: "none",
              outline: "none",
              color: fieldTone.front().toHsl(),
              fontSize: "" + getSize(preset.fontSize) + "rem",
              lineHeight: "" + getSize(preset.fontSize + 1) + "rem",
              fontFamily: "inherit",
              cursor: disabled ? "not-allowed" : "text",
              "--owo-ph": fieldTone.front().alpha(0.42).toHsl(),
              ...style
            }
            : {
              boxSizing: "border-box",
              width: "100%",
              height: "" + getSize(preset.heightK) + "rem",
              margin: 0,
              padding: "0 " + getSize(preset.inlinePadding) + "rem",
              borderRadius: "" + getSize(8) + "rem",
              background: fieldTone.toHsl(),
              border: "" + getSize(0.25) + "rem solid " + borderColor.toHsl(),
              boxShadow: disabled
                ? "none"
                : error || focusedBool
                  ? "inset 0 0 0 " + getSize(0.25) + "rem " + borderColor.toHsl() + ", inset 0 " + getSize(0.5) + "rem " + getSize(2) + "rem " + fieldTone.shadow().alpha(0.3).toHsl()
                  : "inset 0 " + getSize(0.5) + "rem " + getSize(2) + "rem " + fieldTone.shadow().alpha(0.3).toHsl(),
              outline: "none",
              color: fieldTone.front().toHsl(),
              fontSize: "" + getSize(preset.fontSize) + "rem",
              lineHeight: "" + getSize(preset.fontSize + 1) + "rem",
              fontFamily: "inherit",
              opacity: disabled ? 0.5 : 1,
              cursor: disabled ? "not-allowed" : "text",
              transition: "border-color 200ms ease, box-shadow 200ms ease",
              "--owo-ph": fieldTone.front().alpha(0.42).toHsl(),
              ...style
            },
          oncreate: elVnode => {
            ensureStyleRule(
              elVnode.dom.ownerDocument,
              "placeholder",
              "[data-owo-ph]::placeholder { color: var(--owo-ph); opacity: 1; }"
            )
          },
          onfocus: event => {
            focusedBool = true
            if (onfocus) onfocus(event)
          },
          onblur: event => {
            focusedBool = false
            if (onblur) onblur(event)
          },
          ...(oninput
            ? {
              oninput
            }
            : {}),
          ...(onchange
            ? {
              onchange
            }
            : {}),
          ...(onkeydown
            ? {
              onkeydown
            }
            : {}),
          ...ext
        }
      )
    }
  }
}
