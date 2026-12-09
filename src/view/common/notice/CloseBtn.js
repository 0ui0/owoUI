import Button from "../button/Button.js"
import Icon from "../icon/Icon.js"
import { getSize } from "../../../core/size.js"

// 7. 关闭/取消按钮
// Close / Cancel
export default function () {
  return {
    view(vnode) {
      const {
        activeTab,
        isMini,
        hideBtn,
        onClose
      } = vnode.attrs

      if (hideBtn !== 0 && hideBtn !== 2) return null

      return m(
        Button,
        {
          color: "gray",
          bordered: true,
          round: !activeTab.cancelWords,
          diameter: isMini ? 5 : 7,
          size: isMini ? "mini" : "small",
          fontSize: isMini ? 3 : 3.5,
          style: {
            flexShrink: 0,
            "-webkit-app-region": "no-drag",
            ...(activeTab.cancelWords
              ? {
                height: "" + getSize(isMini ? 5 : 7) + "rem",
                padding: "0 " + getSize(isMini ? 2 : 3) + "rem"
              }
              : {})
          },
          onclick: onClose,
          ext: {
            "data-owo-notice-btn": "1",
            "aria-label": activeTab.cancelWords || "关闭",
            onpointerdown: event => event.stopPropagation()
          }
        },
        activeTab.cancelWords
          ? activeTab.cancelWords
          : m(
            Icon,
            {
              name: "close",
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
