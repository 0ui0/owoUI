import Button from "../button/Button.js"
import Icon from "../icon/Icon.js"

// 5. 最小化按钮
// Minimize
export default function () {
  return {
    view(vnode) {
      const {
        activeTab,
        isMini,
        onMinimize
      } = vnode.attrs

      if ((activeTab.useMinus ?? true) === false) return null

      return m(
        Button,
        {
          color: "purple",
          bordered: true,
          round: true,
          diameter: isMini ? 5 : 7,
          style: {
            flexShrink: 0,
            "-webkit-app-region": "no-drag"
          },
          onclick: onMinimize,
          ext: {
            "data-owo-notice-btn": "1",
            "aria-label": "最小化",
            onpointerdown: event => event.stopPropagation()
          }
        },
        m(
          Icon,
          {
            name: "remove",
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
