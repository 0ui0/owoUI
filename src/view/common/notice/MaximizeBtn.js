import Button from "../button/Button.js"
import Icon from "../icon/Icon.js"

// 6. 最大化按钮
// Maximize
export default function () {
  return {
    view(vnode) {
      const {
        activeTab,
        isMini,
        onMaximize
      } = vnode.attrs

      if (!activeTab.useMaximize) return null

      return m(
        Button,
        {
          color: "yellow",
          bordered: true,
          round: true,
          diameter: isMini ? 5 : 7,
          style: {
            flexShrink: 0,
            "-webkit-app-region": "no-drag"
          },
          onclick: onMaximize,
          ext: {
            "data-owo-notice-btn": "1",
            "aria-label": "最大化",
            onpointerdown: event => event.stopPropagation()
          }
        },
        m(
          Icon,
          {
            name: "crop_square",
            size: isMini ? 3 : 4,
            style: {
              pointerEvents: "none"
            }
          }
        )
      )
    }
  }
}
