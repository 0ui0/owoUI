import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import Icon from "../icon/Icon.js"

const SIZE_MAP = {
  mini: { heightK: 6, padX: 2, fontK: 3, iconK: 3 },
  small: { heightK: 8, padX: 3, fontK: 3, iconK: 4 }
}

// 轻量胶囊标签原子组件：严格单行定高（24px / 32px），支持 soft / solid / outline 三变体、可关闭与点击筛选
export default {
  view: vnode => {
    const {
      color = "main",
      variant = "solid",
      size: sizeName = "mini",
      icon = "",
      closable = false,
      disabled = false,
      onclick = null,
      onClose = null,
      ext = {}
    } = vnode.attrs

    const spec = SIZE_MAP[sizeName] || SIZE_MAP.mini
    const tone = getColor(color)
    const isLightBase = getColor("black").l > 50
    const softFg = isLightBase ? tone.with({ l: Math.min(34, tone.l) }) : tone.with({ l: Math.max(76, tone.l) })

    const bg = variant === "solid"
      ? tone.toHsl()
      : variant === "outline"
        ? "none"
        : tone.alpha(0.18).toHsl()
    const fg = variant === "solid" ? tone.front().toHsl() : softFg.toHsl()
    const borderColor = variant === "outline"
      ? tone.toHsl()
      : variant === "solid"
        ? tone.shadow().toHsl()
        : "transparent"

    return m("span",
      {
        role: onclick ? "button" : undefined,
        tabindex: onclick && !disabled ? 0 : undefined,
        style: {
          boxSizing: "border-box",
          display: "inline-flex",
          alignItems: "center",
          gap: "" + size.getSize(1) + "rem",
          height: "" + size.getSize(spec.heightK) + "rem",
          padding: "0 " + size.getSize(spec.padX) + "rem",
          borderRadius: "" + size.getSize(8) + "rem",
          border: "" + size.getSize(0.25) + "rem solid " + borderColor,
          background: bg,
          color: fg,
          fontSize: "" + size.getSize(spec.fontK) + "rem",
          lineHeight: "" + size.getSize(spec.fontK + 1) + "rem",
          fontWeight: 500,
          whiteSpace: "nowrap",
          userSelect: "none",
          cursor: disabled ? "not-allowed" : onclick ? "pointer" : "default",
          opacity: disabled ? 0.45 : 1,
          transition: "opacity 200ms ease, background-color 200ms ease"
        },
        onclick: event => {
          if (disabled) return
          if (onclick) onclick(event)
        },
        ...ext
      },
      [
        icon ? m(Icon, { name: icon, size: spec.iconK, color: fg }) : null,
        m("span", vnode.children),
        closable
          ? m("button",
            {
              type: "button",
              disabled,
              "aria-label": "移除标签",
              style: {
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 0,
                border: "" + size.getSize(0.25) + "rem solid transparent",
                background: "none",
                color: fg,
                opacity: 0.72,
                cursor: disabled ? "not-allowed" : "pointer"
              },
              onclick: event => {
                event.stopPropagation()
                if (disabled) return
                if (onClose) onClose(event)
              }
            },
            m(Icon, { name: "close", size: spec.iconK, color: fg })
          )
          : null
      ]
    )
  }
}
