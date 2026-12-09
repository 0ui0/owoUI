import Notice from "../notice.js"
import { getSize } from "../../../core/size.js"
import WindowHeader from "./WindowHeader.js"
import TabBar from "./TabBar.js"

// ---------------- 多 Tab 遥控控制面板 ----------------
export default function openControlPanel({ anchorDom, winId, x, y } = {}) {
  if (!winId) return

  const menuSign = "control_panel_" + winId
  const isOpened = Notice.data.dataArr.some(item => item.sign === menuSign)
  if (isOpened) {
    Notice.closeTab(menuSign)
    return
  }

  let posX = x
  let posY = y

  if ((posX === undefined || posY === undefined) && anchorDom) {
    const rect = anchorDom.getBoundingClientRect()
    const isBottomNav = rect.top > window.innerHeight / 2
    posX = Math.max(10, Math.min(window.innerWidth - 300, rect.left))
    posY = isBottomNav ? Math.max(10, rect.top - 150) : rect.bottom + 6
  }

  Notice.launch({
    sign: menuSign,
    tip: "遥控面板",
    isMini: true,
    useFloatBall: false,
    width: 0,
    closeOnClickOutside: true,
    win: {
      x: posX === undefined ? 20 : posX,
      y: posY === undefined ? 20 : posY
    },
    hideBtn: 2,
    content: {
      view() {
        const tabs = Notice.data.dataArr.filter(item => item._winConfig && item._winConfig.id === winId)
        if (tabs.length === 0) {
          Notice.closeTab(menuSign)
          return null
        }

        const win = tabs[0]._winConfig
        const activeTab = tabs.find(item => item.sign === win.activeSign) || tabs[0]

        const hostAttrs = {
          windowData: win,
          tabs,
          activeTab,
          config: Notice.config,
          isMini: false,
          isActiveWindow: true,
          hideTrafficLight: true,
          disableTitleDrag: true,
          onPin: event => Notice.pinWindow(winId, event),
          onWebWindowOpen: event => Notice.openWebWindow(winId, event),
          onMinimize: event => Notice.minimizeWindow(winId, event),
          onMaximize: event => Notice.maximizeWindow(winId, event),
          onConfirm: event => Notice.confirmWindow(winId, event),
          onCancel: event => Notice.cancelWindow(winId, event),
          onCloseTab: (sign, event) => Notice.requestCloseTab(sign, event),
          onSwitchTab: sign => {
            win.activeSign = sign
            m.redraw()
          },
          onSetTabOrder: newSignOrder => Notice.setTabOrder(winId, newSignOrder),
          onWindowUpdate: targetWin => Notice.handleWindowUpdate(targetWin)
        }

        return m(
          "",
          {
            "data-owo-notice-control": "1",
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "" + getSize(1) + "rem",
              minWidth: "" + getSize(40) + "rem"
            }
          },
          [
            m(WindowHeader, hostAttrs),
            tabs.length > 1 ? m(TabBar, hostAttrs) : null
          ]
        )
      }
    }
  })
}
