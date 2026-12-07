import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"

const SIZE_PRESETS = {
  mini: { heightK: 6, inlinePadding: 2, fontSize: 3 },
  small: { heightK: 8, inlinePadding: 3, fontSize: 3 },
  medium: { heightK: 9, inlinePadding: 4, fontSize: 4 },
  large: { heightK: 11, inlinePadding: 6, fontSize: 4 }
}

// 按钮与标签组件：全色均由 colorTable 派生，零表外杂色，零色相偏离
// bordered 默认为 false，开启时施加 color.shadow() 深色压边（深浅模式皆沉稳不泛白）
const resolvePalette = (colorName, variant, bordered) => {
  const color = getColor(colorName)
  const isLightBase = getColor("black").l > 50
  const softText = isLightBase ? color.with({ l: Math.min(34, color.l) }) : color.with({ l: Math.max(76, color.l) })

  if (variant === "soft") {
    return {
      background: color.alpha(0.18),
      color: softText,
      borderColor: bordered ? color.shadow() : null
    }
  }

  if (variant === "outline") {
    return {
      background: null,
      color: softText,
      borderColor: color
    }
  }

  if (variant === "ghost") {
    return {
      background: null,
      color: colorName === "gray" ? null : softText,
      borderColor: null
    }
  }

  return {
    background: color,
    color: color.front(),
    borderColor: bordered ? color.shadow() : null
  }
}

export default {
  view: vnode => {
    const {
      size: sizeName = "medium",
      color: colorName = "main",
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
      ext = {}
    } = vnode.attrs

    const preset = SIZE_PRESETS[sizeName] || SIZE_PRESETS.medium
    const actualFontSize = fontSize === null ? preset.fontSize : fontSize
    const actualLineHeightK = actualFontSize + 1
    const resolvedLineHeight = lineHeight === null ? "" + size.getSize(actualLineHeightK) + "rem" : lineHeight
    const palette = resolvePalette(colorName, variant, bordered)
    const roundSize = diameter === null ? preset.heightK : diameter
    const { style: _ignoredStyle, ...restExt } = ext

    return m("button",
      {
        type: "button",
        disabled,
        style: {
          boxSizing: "border-box",
          fontSize: "" + size.getSize(actualFontSize) + "rem",
          lineHeight: resolvedLineHeight,
          display: block || round ? "flex" : "inline-flex",
          alignItems: "center",
          justifyContent: align === "left" ? "flex-start" : "center",
          gap: "" + size.getSize(1) + "rem",
          width: round
            ? "" + size.getSize(roundSize) + "rem"
            : block
              ? "100%"
              : "auto",
          height: "" + size.getSize(round ? roundSize : preset.heightK) + "rem",
          margin: 0,
          padding: round
            ? 0
            : "0 " + size.getSize(preset.inlinePadding) + "rem",
          border: "" + size.getSize(0.25) + "rem solid " + (palette.borderColor === null ? "transparent" : palette.borderColor.toHsl()),
          borderRadius: round ? "50%" : "" + size.getSize(8) + "rem",
          background: palette.background === null ? "none" : palette.background.toHsl(),
          boxShadow: palette.borderColor !== null && !disabled
            ? "0 0 " + size.getSize(2) + "rem " + getColor(colorName).shadow().alpha(0.3).toHsl()
            : "none",
          color: palette.color === null ? "inherit" : palette.color.toHsl(),
          fontWeight: 500,
          cursor: disabled ? "not-allowed" : "pointer",
          opacity: disabled ? 0.45 : 1,
          userSelect: "none",
          whiteSpace: "nowrap",
          transition: "opacity 200ms ease, background-color 200ms ease, box-shadow 150ms ease"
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
          event.currentTarget.style.boxShadow = palette.borderColor !== null
            ? "0 0 " + size.getSize(2) + "rem " + getColor(colorName).shadow().alpha(0.3).toHsl()
            : "none"
        },
        onpointerleave: event => {
          if (disabled) return
          event.currentTarget.style.opacity = "1"
          event.currentTarget.style.boxShadow = palette.borderColor !== null
            ? "0 0 " + size.getSize(2) + "rem " + getColor(colorName).shadow().alpha(0.3).toHsl()
            : "none"
        },
        ...restExt
      },
      vnode.children
    )
  }
}
