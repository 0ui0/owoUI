import getColor from "../../../core/colorTable.js"
import Button from "../button/Button.js"
import Icon from "../icon/Icon.js"
import materialize from "./materialize.js"

// 独立窗口脱壳功能在纯组件库中保留代码结构但默认关闭，回迁宿主后按需开启
const enableWebWindowOpen = false

// 2. 独立窗口脱壳按钮
// 独立窗口打开按钮 (在非主底座时始终显示，用于状态切换)
export default function () {
  return {
    view(vnode) {
      const {
        win,
        activeTab,
        isMini,
        config,
        onWebWindowOpen
      } = vnode.attrs

      if (!(enableWebWindowOpen || config.enableWebWindowOpen)) return null
      if (win.isMain || typeof activeTab?.contentPath !== "string") return null

      return m(
        Button,
        {
          color: getColor("main").grayscale(0),
          variant: "solid",
          bordered: true,
          round: true,
          diameter: isMini ? 5 : 7,
          style: {
            flexShrink: 0,
            "-webkit-app-region": "no-drag"
          },
          onclick: event => {
            const rootDom = event.target.closest('[data-owo-notice="window"], .window-box')
            materialize(rootDom, win)
            if (onWebWindowOpen) onWebWindowOpen(event)
          },
          ext: {
            "data-owo-notice-btn": "1",
            title: (win.childWin && !win.childWin.closed) || m.route.param("winId") === win.id
              ? "还原回虚拟窗口"
              : "独立窗口打开",
            onpointerdown: event => event.stopPropagation()
          }
        },
        m(
          Icon,
          {
            name: "open_in_new",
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
