import Button from "../button/Button.js"
import Icon from "../icon/Icon.js"
import { getSize } from "../../../core/size.js"

// 4. 确认按钮
// Confirm Check
export default function () {
  return {
    view(vnode) {
      const {
        activeTab,
        isMini,
        hideBtn,
        onConfirm
      } = vnode.attrs

      if (hideBtn !== 0 && hideBtn !== 3) return null

      return m(
        Button,
        {
          color: "green",
          bordered: true,
          round: !activeTab.confirmWords,
          diameter: isMini ? 5 : 7,
          size: isMini ? "mini" : "small",
          fontSize: isMini ? 3 : 3.5,
          style: {
            flexShrink: 0,
            "-webkit-app-region": "no-drag",
            ...(activeTab.confirmWords
              ? {
                height: "" + getSize(isMini ? 5 : 7) + "rem",
                padding: "0 " + getSize(isMini ? 2 : 3) + "rem"
              }
              : {})
          },
          onclick: onConfirm,
          ext: {
            "data-owo-notice-btn": "1",
            "aria-label": activeTab.confirmWords || "确认",
            onpointerdown: event => event.stopPropagation()
          }
        },
        activeTab.confirmWords
          ? activeTab.confirmWords
          : m(
            Icon,
            {
              name: "check",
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
