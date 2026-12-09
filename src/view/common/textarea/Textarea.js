import { getSize } from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import { ensureStyleRule } from "../../../core/styleSheet.js"

// 多行文本域原生原子：单层 <textarea> 无多余外壳，事件 100% 沿用原生 Event 签名；bare=true 供 GlueInput(multiline) 内嵌使用
export default () => {
  let focusedBool = false

  const syncAutoHeight = (textareaDom, autoResizeBool) => {
    if (!autoResizeBool || !textareaDom) return
    textareaDom.style.height = "auto"
    const borderExtraPx = textareaDom.offsetHeight - textareaDom.clientHeight
    textareaDom.style.height = "" + ((textareaDom.scrollHeight + borderExtraPx) / 10) + "rem"
  }

  return {
    view(vnode) {
      const {
        rows = 4,
        value,
        placeholder = "",
        name = "",
        maxlength = 0,
        autoResize = false,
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
        console.warn("[owoUI Textarea] 请勿在 ext 中传入 style，请使用声明式接口（内部组合请用 attrs.style）")
      }

      const fieldTone = getColor("main").grayscale(4)
      const borderColor = error
        ? getColor("red")
        : focusedBool
          ? getColor("main")
          : fieldTone.border(true)
      const limitNum = Math.max(0, Number(maxlength) || 0)

      return m(
        "textarea",
        {
          rows,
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
          ...(limitNum > 0
            ? {
              maxlength: limitNum
            }
            : {}),
          style: bare
            ? {
              boxSizing: "border-box",
              display: "block",
              width: "100%",
              minHeight: "" + getSize(rows * 5) + "rem",
              margin: 0,
              padding: 0,
              border: "0 solid transparent",
              borderRadius: 0,
              background: "transparent",
              boxShadow: "none",
              outline: "none",
              color: fieldTone.front().toHsl(),
              fontSize: "" + getSize(4) + "rem",
              lineHeight: "" + getSize(5) + "rem",
              fontFamily: "inherit",
              resize: autoResize ? "none" : "vertical",
              overflow: autoResize ? "hidden" : "auto",
              cursor: disabled ? "not-allowed" : "text",
              "--owo-ph": fieldTone.front().alpha(0.42).toHsl(),
              ...style
            }
            : {
              boxSizing: "border-box",
              display: "block",
              width: "100%",
              minHeight: "" + getSize(rows * 5 + 8) + "rem",
              margin: 0,
              padding: "" + getSize(4) + "rem",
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
              fontSize: "" + getSize(4) + "rem",
              lineHeight: "" + getSize(5) + "rem",
              fontFamily: "inherit",
              resize: autoResize ? "none" : "vertical",
              overflow: autoResize ? "hidden" : "auto",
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
            syncAutoHeight(elVnode.dom, autoResize)
          },
          onupdate: elVnode => {
            syncAutoHeight(elVnode.dom, autoResize)
          },
          onfocus: event => {
            focusedBool = true
            if (onfocus) onfocus(event)
          },
          onblur: event => {
            focusedBool = false
            if (onblur) onblur(event)
          },
          oninput: event => {
            syncAutoHeight(event.target, autoResize)
            if (oninput) oninput(event)
          },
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
