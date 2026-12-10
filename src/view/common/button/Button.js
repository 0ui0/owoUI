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

// 按钮原子组件：
// 1. 原子结构开关：bordered（边框）、rounded（圆角）、round（正圆）、shadow（阴影）
// 2. color 仅接收 colorTable 合法色名或 newColor 对象，全色均由颜色对象派生
// 3. variant 仅负责调色策略：solid（原色）/ soft（调浅）/ outline（背景透明、前景与边框继承父级）/ ghost（背景与边框透明、前景继承父级）
const resolvePalette = (color, variant) => {
  const baseColor = typeof color === "object"
    ? color
    : getColor(color)
  const border = baseColor.border()
  const shadow = baseColor.shadow()

  if (variant === "soft") {
    const softBg = baseColor.with({
      s: baseColor.s > 40 ? baseColor.s * 0.8 : baseColor.s,
      l: baseColor.l > 85
        ? baseColor.l - 6
        : Math.min(86, baseColor.l + (100 - baseColor.l) * 0.32)
    })
    const softHover = softBg.with({
      l: Math.max(12, softBg.l - 5)
    })

    return {
      backgroundCss: softBg.toHsl(),
      hoverBackgroundCss: softHover.toHsl(),
      colorCss: softBg.front().toHsl(),
      borderCss: softBg.border().toHsl(),
      shadowColorCss: softBg.shadow().alpha(0.3).toHsl(),
      hoverShadowColorCss: softBg.shadow().alpha(0.38).toHsl()
    }
  }

  if (variant === "outline") {
    return {
      backgroundCss: "transparent",
      hoverBackgroundCss: baseColor.alpha(0.14).toHsl(),
      colorCss: baseColor.toHsl(),
      borderCss: baseColor.toHsl(),
      shadowColorCss: shadow.alpha(0.3).toHsl(),
      hoverShadowColorCss: shadow.alpha(0.38).toHsl()
    }
  }

  if (variant === "ghost") {
    return {
      backgroundCss: "transparent",
      hoverBackgroundCss: baseColor.alpha(0.14).toHsl(),
      colorCss: baseColor.toHsl(),
      borderCss: "transparent",
      shadowColorCss: null,
      hoverShadowColorCss: null
    }
  }

  return {
    backgroundCss: baseColor.toHsl(),
    hoverBackgroundCss: baseColor.with({
      l: baseColor.l > 50 ? Math.max(12, baseColor.l - 5) : Math.min(88, baseColor.l + 6)
    }).toHsl(),
    colorCss: baseColor.front().toHsl(),
    borderCss: border.toHsl(),
    shadowColorCss: shadow.alpha(0.3).toHsl(),
    hoverShadowColorCss: shadow.alpha(0.38).toHsl()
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
      rounded = true,
      shadow = true,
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
    const palette = resolvePalette(color, variant)
    const roundSize = diameter === null ? preset.heightK : diameter
    const borderColorCss = bordered ? palette.borderCss : "transparent"
    const borderRadiusCss = round
      ? "50%"
      : rounded
        ? "" + getSize(8) + "rem"
        : "0"
    const shadowCss = shadow && !disabled && palette.shadowColorCss !== null
      ? "0 0 " + getSize(2) + "rem " + palette.shadowColorCss
      : "none"
    const hoverShadowCss = shadow && palette.hoverShadowColorCss !== null
      ? "0 " + getSize(0.5) + "rem " + getSize(2.5) + "rem " + palette.hoverShadowColorCss
      : "none"

    return m(
      "button",
      {
        type,
        disabled,
        "data-owo-btn": "",
        oncreate: elVnode => {
          ensureStyleRule(
            elVnode.dom.ownerDocument,
            "btn-interact",
            "@media (hover: hover) { [data-owo-btn]:not(:disabled):hover { background: var(--owo-btn-hover-bg) !important; box-shadow: var(--owo-btn-hover-shadow) !important; transform: translateY(-0.15rem); } }\n[data-owo-btn]:not(:disabled):active { opacity: 0.82 !important; box-shadow: none !important; transform: translateY(0); }"
          )
        },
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
          ...(round ? { flexShrink: 0 } : {}),
          margin: 0,
          padding: round
            ? 0
            : "0 " + getSize(preset.inlinePadding) + "rem",
          border: "" + getSize(0.25) + "rem solid " + borderColorCss,
          borderRadius: borderRadiusCss,
          background: palette.backgroundCss,
          boxShadow: shadowCss,
          color: palette.colorCss,
          fontWeight: 500,
          cursor: disabled ? "not-allowed" : "pointer",
          opacity: disabled ? 0.45 : 1,
          userSelect: "none",
          whiteSpace: "nowrap",
          transition: "opacity 180ms ease, background 180ms ease, box-shadow 160ms ease, transform 160ms ease",
          "--owo-btn-hover-bg": palette.hoverBackgroundCss,
          "--owo-btn-hover-shadow": hoverShadowCss,
          ...style
        },
        onclick: disabled ? null : onclick,
        ...ext
      },
      vnode.children
    )
  }
}
