import getColor from "../../../core/colorTable.js"
import { getSize } from "../../../core/size.js"
import Button from "../button/Button.js"
import Icon from "../icon/Icon.js"
import openControlPanel from "./openControlPanel.js"

export default function () {
  let isMoving = false
  let moveStartX = 0
  let moveStartY = 0
  let moveStartWinX = 0
  let moveStartWinY = 0
  let capsuleDom = null

  const handleCapsuleDown = (event, win, attrs, isHostWindow) => {
    if (event.target.closest('[data-owo-notice-btn="1"], .win-btn')) return
    if (isHostWindow) return

    event.preventDefault()
    if (attrs.onActivate) attrs.onActivate()

    const target = event.currentTarget
    target.setPointerCapture(event.pointerId)

    isMoving = true
    moveStartX = event.clientX
    moveStartY = event.clientY
    moveStartWinX = win.x
    moveStartWinY = win.y

    const onMove = moveEvent => {
      if (!isMoving) return
      win.x = moveStartWinX + (moveEvent.clientX - moveStartX)
      win.y = moveStartWinY + (moveEvent.clientY - moveStartY)
      m.redraw()
    }

    const onUp = upEvent => {
      isMoving = false
      target.releasePointerCapture(upEvent.pointerId)
      document.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerup", onUp)
      if (attrs.onWindowUpdate) attrs.onWindowUpdate(win)
    }

    document.addEventListener("pointermove", onMove)
    document.addEventListener("pointerup", onUp)
  }

  const handleMenuBtnDown = (event, win, attrs) => {
    event.preventDefault()
    event.stopPropagation()
    if (attrs.onActivate) attrs.onActivate()

    let hasMoved = false
    const startX = event.clientX
    const startY = event.clientY
    const startWinX = win.x
    const startWinY = win.y
    let lastScreenX = event.screenX
    let lastScreenY = event.screenY

    const target = event.currentTarget
    target.setPointerCapture(event.pointerId)

    const onMove = moveEvent => {
      const dx = moveEvent.clientX - startX
      const dy = moveEvent.clientY - startY
      if (Math.hypot(dx, dy) >= 4) {
        hasMoved = true
      }
      if (hasMoved) {
        if (window.opener) {
          window.moveBy(moveEvent.screenX - lastScreenX, moveEvent.screenY - lastScreenY)
          lastScreenX = moveEvent.screenX
          lastScreenY = moveEvent.screenY
        } else {
          win.x = startWinX + dx
          win.y = startWinY + dy
          m.redraw()
        }
      }
    }

    const onUp = upEvent => {
      target.releasePointerCapture(upEvent.pointerId)
      document.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerup", onUp)

      if (!hasMoved) {
        openControlPanel({
          anchorDom: capsuleDom,
          winId: win.id
        })
      } else if (attrs.onWindowUpdate) {
        attrs.onWindowUpdate(win)
      }
    }

    document.addEventListener("pointermove", onMove)
    document.addEventListener("pointerup", onUp)
  }

  return {
    view(vnode) {
      const attrs = vnode.attrs
      const win = attrs.windowData
      const realTabs = attrs.tabs || []
      const activeTab = realTabs.find(item => item.sign === win.activeSign) || realTabs[0]
      if (!activeTab) return null

      const isHostWindow = win.isMain || m.route.param("winId") === win.id
      const showTrafficLight = isHostWindow &&
        /electron/i.test(navigator.userAgent) &&
        /macintosh|mac os x/i.test(navigator.userAgent)
      const mainColor = getColor("main")
      const resolvedIconUrl = attrs.config.resolveIconUrl(activeTab.appType, activeTab.icon)

      return m(
        "",
        {
          "data-owo-notice-floatball": "1",
          oncreate(createVnode) {
            capsuleDom = createVnode.dom
          },
          onupdate(updateVnode) {
            capsuleDom = updateVnode.dom
          },
          style: {
            touchAction: "none",
            background: mainColor.toHsl(),
            color: mainColor.front().toHsl(),
            borderRadius: "" + getSize(8) + "rem",
            opacity: attrs.isActiveWindow === false ? 0.8 : 1,
            transition: "opacity 0.3s",
            display: "inline-flex",
            alignItems: "center",
            flexShrink: 0,
            userSelect: "none",
            padding: "3px 6px 3px 4px",
            height: "26px",
            boxSizing: "border-box",
            position: "absolute",
            top: "0px",
            left: "0px",
            zIndex: 10,
            boxShadow: "0 " + getSize(0.5) + "rem " + getSize(2) + "rem " + mainColor.shadow().alpha(0.3).toHsl(),
            "-webkit-app-region": isHostWindow ? "drag" : "no-drag"
          },
          onpointerdown: event => handleCapsuleDown(event, win, attrs, isHostWindow)
        },
        [
          showTrafficLight
            ? m(
              "",
              {
                style: {
                  width: "70px",
                  height: "20px",
                  background: mainColor.shadow().alpha(0.25).toHsl(),
                  borderRadius: "" + getSize(8) + "rem",
                  marginRight: "6px",
                  flexShrink: 0,
                  pointerEvents: "none"
                }
              }
            )
            : null,

          m(
            Button,
            {
              color: mainColor.shadow(),
              variant: "soft",
              bordered: false,
              size: "mini",
              style: {
                height: "" + getSize(5) + "rem",
                padding: "0 " + getSize(2) + "rem",
                color: mainColor.front().toHsl(),
                flexShrink: 0,
                "-webkit-app-region": "no-drag"
              },
              ext: {
                "data-owo-notice-btn": "1",
                title: "控制菜单",
                onpointerdown: event => handleMenuBtnDown(event, win, attrs)
              }
            },
            resolvedIconUrl
              ? m(
                "img",
                {
                  src: resolvedIconUrl,
                  onerror: event => {
                    event.target.style.display = "none"
                  },
                  style: {
                    width: "" + getSize(3) + "rem",
                    height: "" + getSize(3) + "rem",
                    borderRadius: "22%",
                    flexShrink: 0,
                    objectFit: "contain",
                    pointerEvents: "none"
                  }
                }
              )
              : m(
                Icon,
                {
                  name: activeTab.icon || "more_horiz",
                  size: 3.5,
                  style: {
                    pointerEvents: "none"
                  }
                }
              )
          )
        ]
      )
    }
  }
}
