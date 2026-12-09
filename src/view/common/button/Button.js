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

// 按钮原子组件：全色均由 colorTable 派生，零表外杂色，零色相偏离
// bordered 默认为 true，开启时施加同色相 border() 边框色，shadow() 专用于投影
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
  const border = baseColor.border()
  const shadow = baseColor.shadow()

  if (variant === "soft") {
    return {
      background: baseColor.alpha(0.18),
      hoverBackground: baseColor.alpha(0.3),
      color: softText,
      borderColor: bordered ? border : null,
      shadow
    }
  }

  if (variant === "outline") {
    return {
      background: null,
      hoverBackground: baseColor.alpha(0.14),
      color: softText,
      borderColor: baseColor,
      shadow
    }
  }

  if (variant === "ghost") {
    return {
      background: null,
      hoverBackground: baseColor.alpha(0.14),
      color: color === "gray" ? null : softText,
      borderColor: null,
      shadow
    }
  }

  return {
    background: baseColor,
    hoverBackground: baseColor.with({
      l: isLightBase ? Math.max(12, baseColor.l - 5) : Math.min(88, baseColor.l + 6)
    }),
    color: baseColor.front(),
    borderColor: bordered ? border : null,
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
    const hoverShadowCss = palette.borderColor !== null
      ? "0 " + getSize(0.5) + "rem " + getSize(2.5) + "rem " + palette.shadow.alpha(0.38).toHsl()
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
          transition: "opacity 180ms ease, background 180ms ease, box-shadow 160ms ease, transform 160ms ease",
          "--owo-btn-hover-bg": palette.hoverBackground.toHsl(),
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
