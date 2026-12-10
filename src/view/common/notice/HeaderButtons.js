import getColor, { colorNames } from "../../../core/colorTable.js"
import Button from "../button/Button.js"

// 3. 自定义按钮组
// 第三方自定义按钮
export default function () {
  return {
    view(vnode) {
      const {
        activeTab,
        isMini
      } = vnode.attrs
      const headerControlTone = getColor("main").grayscale(0)

      return (activeTab.headerButtons || []).map(btn => m(
        Button,
        {
          color: !btn.color || btn.color === "gray"
            ? headerControlTone
            : typeof btn.color === "object" || colorNames.includes(btn.color)
              ? btn.color
              : headerControlTone,
          variant: btn.variant || "solid",
          bordered: true,
          round: true,
          diameter: isMini ? 5 : 7,
          style: {
            flexShrink: 0,
            "-webkit-app-region": "no-drag",
            ...(typeof btn.color === "string" && !colorNames.includes(btn.color)
              ? {
                background: btn.color
              }
              : {})
          },
          onclick: btn.onclick,
          ext: {
            "data-owo-notice-btn": "1",
            title: btn.title || "",
            onpointerdown: event => event.stopPropagation()
          }
        },
        m(
          "",
          {
            style: {
              pointerEvents: "none",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center"
            }
          },
          [
            typeof btn.icon === "string" && btn.icon.startsWith("<")
              ? m.trust(btn.icon)
              : typeof btn.icon === "function"
                ? m.trust(btn.icon())
                : btn.icon || "⚓"
          ]
        )
      ))
    }
  }
}
