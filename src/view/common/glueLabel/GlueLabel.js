import { getSize } from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import { ensureStyleRule } from "../../../core/styleSheet.js"

// 选项标签胶水容器：原生 <label> 包裹单个表单原子（Checkbox / Radio / Toggle 等）与文案，支持描述、左右反转与卡片式自动选中高亮
export default {
  view(vnode) {
    const {
      label = "",
      description = "",
      card = false,
      reverse = false,
      color = "main",
      error = false,
      disabled = false,
      style = {},
      ext = {}
    } = vnode.attrs

    if (ext && ext.style) {
      console.warn("[owoUI GlueLabel] 请勿在 ext 中传入 style，请使用声明式接口（内部组合请用 attrs.style）")
    }

    const activeTone = error
      ? getColor("red")
      : typeof color === "object"
        ? color
        : getColor(color)
    const cardBase = getColor("main").grayscale(3)
    const hasTextBool = Boolean(label || description)

    return m(
      "label",
      {
        ...(card
          ? {
            "data-owo-card": ""
          }
          : {}),
        oncreate: elVnode => {
          if (!card) return
          ensureStyleRule(
            elVnode.dom.ownerDocument,
            "card-checked",
            '[data-owo-card]:has(> input:checked, > [aria-checked="true"]) { border-color: var(--owo-card-border) !important; box-shadow: var(--owo-card-shadow) !important; background: var(--owo-card-bg) !important; }'
          )
        },
        style: card
          ? {
            boxSizing: "border-box",
            display: "flex",
            flexDirection: reverse ? "row-reverse" : "row",
            alignItems: description ? "flex-start" : "center",
            gap: "" + getSize(3) + "rem",
            padding: "" + getSize(4) + "rem",
            borderRadius: "" + getSize(8) + "rem",
            border: "" + getSize(0.25) + "rem solid " + (error ? getColor("red").toHsl() : cardBase.border().toHsl()),
            boxShadow: error
              ? "inset 0 0 0 " + getSize(0.25) + "rem " + getColor("red").toHsl()
              : "none",
            background: cardBase.toHsl(),
            color: cardBase.front().toHsl(),
            cursor: disabled ? "not-allowed" : "pointer",
            userSelect: "none",
            transition: "border-color 200ms ease, background-color 200ms ease, box-shadow 200ms ease",
            "--owo-card-border": activeTone.toHsl(),
            "--owo-card-shadow": "inset 0 0 0 " + getSize(0.25) + "rem " + activeTone.toHsl(),
            "--owo-card-bg": activeTone.alpha(0.14).toHsl(),
            ...style
          }
          : {
            display: "inline-flex",
            flexDirection: reverse ? "row-reverse" : "row",
            alignItems: description ? "flex-start" : "center",
            gap: "" + getSize(2) + "rem",
            cursor: disabled ? "not-allowed" : "pointer",
            userSelect: "none",
            ...style
          },
        ...ext
      },
      [
        vnode.children,
        hasTextBool
          ? m(
            "span",
            {
              style: {
                display: "flex",
                flexDirection: "column",
                gap: "" + getSize(0.5) + "rem",
                opacity: disabled ? 0.48 : 1
              }
            },
            [
              label
                ? m(
                  "span",
                  {
                    style: {
                      fontSize: "" + getSize(4) + "rem",
                      lineHeight: "" + getSize(5) + "rem",
                      fontWeight: card ? 600 : 400,
                      color: error ? getColor("red").toHsl() : "inherit"
                    }
                  },
                  label
                )
                : null,
              description
                ? m(
                  "span",
                  {
                    style: {
                      fontSize: "" + getSize(3) + "rem",
                      lineHeight: "" + getSize(4) + "rem",
                      opacity: 0.7
                    }
                  },
                  description
                )
                : null
            ]
          )
          : null
      ]
    )
  }
}
