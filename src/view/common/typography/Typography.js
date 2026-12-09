import { getSize } from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"

const scalePresets = {
  display: {
    fontSize: 16,
    lineHeight: 17,
    fontWeight: 700,
    tag: "h1"
  },
  headlineLg: {
    fontSize: 7,
    lineHeight: 8,
    fontWeight: 700,
    tag: "h2"
  },
  headlineMd: {
    fontSize: 6,
    lineHeight: 7,
    fontWeight: 600,
    tag: "h3"
  },
  titleMd: {
    fontSize: 5,
    lineHeight: 6,
    fontWeight: 600,
    tag: "h4"
  },
  bodyMd: {
    fontSize: 4,
    lineHeight: 5,
    fontWeight: 400,
    tag: "p"
  },
  labelLg: {
    fontSize: 4,
    lineHeight: 5,
    fontWeight: 500,
    tag: "span"
  },
  labelSm: {
    fontSize: 3,
    lineHeight: 4,
    fontWeight: 500,
    tag: "span"
  },
  monoMd: {
    fontSize: 3.5,
    lineHeight: 5,
    fontWeight: 400,
    tag: "code",
    mono: true
  }
}

// 排版标尺组件：严格 4px 字号阶梯（行高恒定 +4px），前景色完全基于基底色推算
export default {
  view(vnode) {
    const {
      scale = "bodyMd",
      muted = false,
      color = "",
      style = {},
      ext = {}
    } = vnode.attrs

    if (ext && ext.style) {
      console.warn("[owoUI Typography] 请使用顶层 attrs.style 覆盖样式，避免使用 ext.style")
    }

    const preset = scalePresets[scale] || scalePresets.bodyMd

    return m(
      preset.tag,
      {
        style: {
          margin: 0,
          fontSize: "" + getSize(preset.fontSize) + "rem",
          lineHeight: "" + getSize(preset.lineHeight) + "rem",
          fontWeight: preset.fontWeight,
          color: typeof color === "object"
            ? color.toHsl()
            : color
              ? getColor(color).toHsl()
              : "inherit",
          opacity: muted ? 0.66 : 1,
          fontFamily: preset.mono
            ? 'ui-monospace, "SF Mono", Menlo, Monaco, Consolas, monospace'
            : "inherit",
          ...style
        },
        ...ext
      },
      vnode.children
    )
  }
}
