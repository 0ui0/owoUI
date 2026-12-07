import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import FormItem from "../formItem/FormItem.js"

// 多行文本域：32px 圆角、1.6rem 全向内边距、零跳动 2px 聚焦/报错描边，支持字数统计与自动增高
export default () => {
  let focusedBool = false

  const syncAutoHeightFn = (textareaDom, autoResizeBool) => {
    if (!autoResizeBool || !textareaDom) return
    textareaDom.style.height = "auto"
    textareaDom.style.height = "" + (textareaDom.scrollHeight / 10) + "rem"
  }

  return {
    view: vnode => {
      const {
        label = "",
        required = false,
        hint = "",
        extra = null,
        value = "",
        placeholder = "",
        rows = 4,
        maxLength = null,
        autoResize = false,
        error = "",
        disabled = false,
        oninput = null,
        ext = {}
      } = vnode.attrs

      const fieldTone = getColor("main").grayscale(4)
      const mainTone = getColor("main")
      const errTone = getColor("red")
      const textStr = String(value)
      const limitNum = maxLength === null ? 0 : Math.max(0, Number(maxLength) || 0)
      const isOverLimitBool = limitNum > 0 && textStr.length >= limitNum
      const borderColor = error
        ? errTone
        : focusedBool
          ? mainTone
          : fieldTone.border(true)

      const textareaBox = m("",
        {
          style: {
            position: "relative",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: "" + size.getSize(2) + "rem",
            width: "100%",
            padding: "" + size.getSize(4) + "rem",
            borderRadius: "" + size.getSize(8) + "rem",
            background: fieldTone.toHsl(),
            border: "" + size.getSize(0.25) + "rem solid " + borderColor.toHsl(),
            boxShadow: disabled
              ? "none"
              : error || focusedBool
                ? "inset 0 0 0 " + size.getSize(0.25) + "rem " + borderColor.toHsl() + ", inset 0 " + size.getSize(0.5) + "rem " + size.getSize(2) + "rem " + fieldTone.shadow().alpha(0.3).toHsl()
                : "inset 0 " + size.getSize(0.5) + "rem " + size.getSize(2) + "rem " + fieldTone.shadow().alpha(0.3).toHsl(),
            opacity: disabled ? 0.5 : 1,
            transition: "border-color 200ms ease, box-shadow 200ms ease"
          }
        },
        [
          m("textarea",
            {
              rows,
              value: textStr,
              disabled,
              maxlength: limitNum > 0 ? limitNum : undefined,
              "aria-invalid": error ? "true" : "false",
              style: {
                boxSizing: "border-box",
                width: "100%",
                minHeight: "" + size.getSize(rows * 5) + "rem",
                padding: 0,
                margin: 0,
                border: "transparent",
                outline: "none",
                background: "none",
                color: fieldTone.front().toHsl(),
                fontSize: "" + size.getSize(4) + "rem",
                lineHeight: "" + size.getSize(5) + "rem",
                fontFamily: "inherit",
                resize: autoResize ? "none" : "vertical",
                overflow: autoResize ? "hidden" : "auto",
                cursor: disabled ? "not-allowed" : "text"
              },
              oncreate: elVnode => {
                syncAutoHeightFn(elVnode.dom, autoResize)
              },
              onupdate: elVnode => {
                syncAutoHeightFn(elVnode.dom, autoResize)
              },
              onfocus: () => {
                focusedBool = true
              },
              onblur: () => {
                focusedBool = false
              },
              oninput: event => {
                syncAutoHeightFn(event.target, autoResize)
                if (oninput) oninput(event.target.value)
              }
            }
          ),
          !textStr && placeholder
            ? m("span",
              {
                style: {
                  position: "absolute",
                  top: "" + size.getSize(4) + "rem",
                  left: "" + size.getSize(4) + "rem",
                  right: "" + size.getSize(4) + "rem",
                  pointerEvents: "none",
                  fontSize: "" + size.getSize(4) + "rem",
                  lineHeight: "" + size.getSize(5) + "rem",
                  color: fieldTone.front().alpha(0.42).toHsl()
                }
              },
              placeholder
            )
            : null,
          limitNum > 0
            ? m("",
              {
                style: {
                  display: "flex",
                  justifyContent: "flex-end",
                  fontFamily: '"Spline Sans Mono", monospace',
                  fontSize: "" + size.getSize(3) + "rem",
                  lineHeight: "" + size.getSize(4) + "rem",
                  color: isOverLimitBool
                    ? errTone.toHsl()
                    : fieldTone.front().alpha(0.58).toHsl()
                }
              },
              "" + textStr.length + " / " + limitNum
            )
            : null
        ]
      )

      const trimmedError = String(error || "").trim()
      if (!label && !trimmedError && !hint && !extra) {
        return ext && Object.keys(ext).length ? m("", ext, textareaBox) : textareaBox
      }

      return m(FormItem,
        {
          label,
          required,
          hint,
          extra,
          error: trimmedError,
          ext
        },
        textareaBox
      )
    }
  }
}
