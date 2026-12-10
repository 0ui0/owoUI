import getColor from "../../../core/colorTable.js"
import Button from "../button/Button.js"
import Icon from "../icon/Icon.js"

// 1. 置顶按钮
// Pin / 置顶按钮 (跟随在 Tip 标题右侧)
export default function () {
  return {
    view(vnode) {
      const {
        win,
        isMini,
        onPin
      } = vnode.attrs

      return m(
        Button,
        {
          color: win.isPinned ? "yellow" : getColor("main").grayscale(0),
          variant: "solid",
          bordered: true,
          round: true,
          diameter: isMini ? 5 : 7,
          style: {
            flexShrink: 0,
            "-webkit-app-region": "no-drag"
          },
          onclick: onPin,
          ext: {
            "data-owo-notice-btn": "1",
            title: win.isPinned ? "取消置顶" : "窗口置顶",
            "aria-label": win.isPinned ? "取消置顶" : "窗口置顶",
            onpointerdown: event => event.stopPropagation()
          }
        },
        m(
          Icon,
          {
            name: "push_pin",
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
