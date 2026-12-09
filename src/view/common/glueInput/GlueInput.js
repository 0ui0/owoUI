import { getSize } from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"

const sizePresets = {
  mini: {
    heightK: 6,
    inlinePadding: 2
  },
  small: {
    heightK: 8,
    inlinePadding: 3
  },
  medium: {
    heightK: 9,
    inlinePadding: 4
  },
  large: {
    heightK: 11,
    inlinePadding: 6
  }
}

// 输入槽胶水容器：承接四档定高外框、前后缀插槽与自动聚焦/报错高亮，内部嵌入 bare=true 的 Input 或 Textarea 原子
export default () => {
  let focusedBool = false

  return {
    view(vnode) {
      const {
        size = "medium",
        prefix = null,
        suffix = null,
        multiline = false,
        error = false,
        disabled = false,
        style = {},
        ext = {}
      } = vnode.attrs

      if (ext && ext.style) {
        console.warn("[owoUI GlueInput] 请勿在 ext 中传入 style，请使用声明式接口（内部组合请用 attrs.style）")
      }

      const preset = sizePresets[size] || sizePresets.medium
      const fieldTone = getColor("main").grayscale(4)
      const borderColor = error
        ? getColor("red")
        : focusedBool
          ? getColor("main")
          : fieldTone.border(true)
      const rightPaddingK = suffix
        ? Math.min(2, preset.inlinePadding)
        : preset.inlinePadding

      return m(
        "",
        {
          style: {
            boxSizing: "border-box",
            display: "flex",
            flexDirection: multiline ? "column" : "row",
            alignItems: multiline ? "stretch" : "center",
            gap: "" + getSize(2) + "rem",
            width: "100%",
            height: multiline ? "auto" : "" + getSize(preset.heightK) + "rem",
            padding: multiline
              ? "" + getSize(4) + "rem"
              : "0 " + getSize(rightPaddingK) + "rem 0 " + getSize(preset.inlinePadding) + "rem",
            borderRadius: "" + getSize(8) + "rem",
            background: fieldTone.toHsl(),
            color: fieldTone.front().toHsl(),
            border: "" + getSize(0.25) + "rem solid " + borderColor.toHsl(),
            boxShadow: disabled
              ? "none"
              : error || focusedBool
                ? "inset 0 0 0 " + getSize(0.25) + "rem " + borderColor.toHsl() + ", inset 0 " + getSize(0.5) + "rem " + getSize(2) + "rem " + fieldTone.shadow().alpha(0.3).toHsl()
                : "inset 0 " + getSize(0.5) + "rem " + getSize(2) + "rem " + fieldTone.shadow().alpha(0.3).toHsl(),
            opacity: disabled ? 0.5 : 1,
            transition: "border-color 200ms ease, box-shadow 200ms ease",
            ...style
          },
          onfocusin: () => {
            if (!disabled) focusedBool = true
          },
          onfocusout: event => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              focusedBool = false
            }
          },
          ...ext
        },
        [
          prefix,
          vnode.children,
          suffix
        ]
      )
    }
  }
}
