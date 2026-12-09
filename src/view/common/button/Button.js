import { getSize } from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"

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

// 按钮原子组件：全色均由 colorTable 派生，零表外杂色，零色相偏离
// bordered 默认为 true，开启时施加同色相 shadow() 深色压边（深浅模式皆沉稳不泛白）
const resolvePalette = (color, variant, bordered) => {
  const baseColor = typeof color === "object"
    ? color
    : getColor(color)
  const isLightBase = getColor("black").l > 50
  const softText = isLightBase
    ? baseColor.with({
      l: Math.min(34, baseColor.l)
    })
    : baseColor.with({
      l: Math.max(76, baseColor.l)
    })
  const shadow = baseColor.shadow()

  if (variant === "soft") {
    return {
      background: baseColor.alpha(0.18),
      color: softText,
      borderColor: bordered ? shadow : null,
      shadow
    }
  }

  if (variant === "outline") {
    return {
      background: null,
      color: softText,
      borderColor: baseColor,
      shadow
    }
  }

  if (variant === "ghost") {
    return {
      background: null,
      color: color === "gray" ? null : softText,
      borderColor: null,
      shadow
    }
  }

  return {
    background: baseColor,
    color: baseColor.front(),
    borderColor: bordered ? shadow : null,
    shadow
  }
}

export default {
  view(vnode) {
    const {
      type = "button",
      size = "medium",
      color = "main",
      variant = "solid",
      bordered = true,
      block = false,
      round = false,
      align = "center",
      diameter = null,
      disabled = false,
      fontSize = null,
      lineHeight = null,
      onclick = null,
      style = {},
      ext = {}
    } = vnode.attrs

    if (ext && ext.style) {
      console.warn("[owoUI Button] 请使用顶层 attrs.style 覆盖样式，避免使用 ext.style")
    }

    const preset = sizePresets[size] || sizePresets.medium
    const actualFontSize = fontSize === null ? preset.fontSize : fontSize
    const resolvedLineHeight = lineHeight === null
      ? "" + getSize(actualFontSize + 1) + "rem"
      : typeof lineHeight === "number"
        ? "" + getSize(lineHeight) + "rem"
        : lineHeight
    const palette = resolvePalette(color, variant, bordered)
    const roundSize = diameter === null ? preset.heightK : diameter
    const shadowCss = palette.borderColor !== null
      ? "0 0 " + getSize(2) + "rem " + palette.shadow.alpha(0.3).toHsl()
      : "none"

    return m(
      "button",
      {
        type,
        disabled,
        style: {
          boxSizing: "border-box",
          fontSize: "" + getSize(actualFontSize) + "rem",
          lineHeight: resolvedLineHeight,
          display: block || round ? "flex" : "inline-flex",
          alignItems: "center",
          justifyContent: align === "left" ? "flex-start" : "center",
          gap: "" + getSize(1) + "rem",
          width: round
            ? "" + getSize(roundSize) + "rem"
            : block
              ? "100%"
              : "auto",
          height: "" + getSize(round ? roundSize : preset.heightK) + "rem",
          margin: 0,
          padding: round
            ? 0
            : "0 " + getSize(preset.inlinePadding) + "rem",
          border: "" + getSize(0.25) + "rem solid " + (palette.borderColor === null ? "transparent" : palette.borderColor.toHsl()),
          borderRadius: round ? "50%" : "" + getSize(8) + "rem",
          background: palette.background === null ? "none" : palette.background.toHsl(),
          boxShadow: disabled ? "none" : shadowCss,
          color: palette.color === null ? "inherit" : palette.color.toHsl(),
          fontWeight: 500,
          cursor: disabled ? "not-allowed" : "pointer",
          opacity: disabled ? 0.45 : 1,
          userSelect: "none",
          whiteSpace: "nowrap",
          transition: "opacity 200ms ease, background-color 200ms ease, box-shadow 150ms ease",
          ...style
        },
        onclick: disabled ? null : onclick,
        onpointerdown: event => {
          if (disabled) return
          event.currentTarget.style.opacity = "0.82"
          event.currentTarget.style.boxShadow = "none"
        },
        onpointerup: event => {
          if (disabled) return
          event.currentTarget.style.opacity = "1"
          event.currentTarget.style.boxShadow = shadowCss
        },
        onpointerleave: event => {
          if (disabled) return
          event.currentTarget.style.opacity = "1"
          event.currentTarget.style.boxShadow = shadowCss
        },
        ...ext
      },
      vnode.children
    )
  }
}
