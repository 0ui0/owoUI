import getColor from "../../../core/colorTable.js"
import { getSize } from "../../../core/size.js"
import Icon from "../icon/Icon.js"
import materialize from "./materialize.js"
import PinBtn from "./PinBtn.js"
import WebWindowBtn from "./WebWindowBtn.js"
import HeaderButtons from "./HeaderButtons.js"
import ConfirmBtn from "./ConfirmBtn.js"
import MinimizeBtn from "./MinimizeBtn.js"
import MaximizeBtn from "./MaximizeBtn.js"
import CloseBtn from "./CloseBtn.js"

// ---------------- 可复用窗口头部：标题栏 + 菜单栏（正常窗口与悬浮球迷你控制窗共用） ----------------
// 只负责「画」，不负责「算」；所有动作由外部注入，不依赖某个渲染上下文
export default function () {
  let isMoving = false
  let moveStartX = 0
  let moveStartY = 0
  let moveStartWinX = 0
  let moveStartWinY = 0
  let lastTitleTap = null

  const handleTitleDown = (event, win, attrs, isHostWindow) => {
    if (
      event.target.closest('[data-owo-notice-btn="1"], .win-btn') ||
      event.target.closest('[data-owo-notice-tab="1"], .tab-item')
    ) return

    const now = Date.now()
    if (lastTitleTap) {
      const elapsed = now - lastTitleTap.time
      const dist = Math.hypot(event.clientX - lastTitleTap.x, event.clientY - lastTitleTap.y)
      if (elapsed < 300 && dist < 15) {
        lastTitleTap = null
        event.preventDefault()
        if (attrs.onMaximize) attrs.onMaximize(event)
        return
      }
    }
    lastTitleTap = {
      time: now,
      x: event.clientX,
      y: event.clientY
    }

    if (isHostWindow || attrs.disableTitleDrag) return

    event.preventDefault()
    if (attrs.onActivate) attrs.onActivate()

    const target = event.currentTarget
    const winDom = event.target.closest('[data-owo-notice="window"], .window-box')
    const titleDom = target.getBoundingClientRect()

    target.setPointerCapture(event.pointerId)
    if (!win.isMaximized) materialize(winDom, win)

    isMoving = true
    moveStartX = event.clientX
    moveStartY = event.clientY
    moveStartWinX = win.x
    moveStartWinY = win.y

    const maxState = {
      maximized: win.isMaximized,
      ratio: (event.clientX - titleDom.left) / titleDom.width,
      top: event.clientY - titleDom.top
    }

    const onMove = moveEvent => {
      if (!isMoving) return
      const dx = moveEvent.clientX - moveStartX
      const dy = moveEvent.clientY - moveStartY

      if (Math.abs(dx) >= 4 || Math.abs(dy) >= 4) {
        lastTitleTap = null
      }

      if (maxState.maximized) {
        if (Math.abs(dx) < 4 && Math.abs(dy) < 4) return
        lastTitleTap = null
        const { ratio, top } = maxState
        maxState.maximized = false
        win.isMaximized = false
        win.x = Math.round(moveEvent.clientX - win.width * ratio)
        win.y = Math.round(moveEvent.clientY - top)
        moveStartX = moveEvent.clientX
        moveStartY = moveEvent.clientY
        moveStartWinX = win.x
        moveStartWinY = win.y
        if (attrs.onWindowUpdate) attrs.onWindowUpdate(win)
        m.redraw()
        return
      }

      let newX = moveStartWinX + dx
      let newY = moveStartWinY + dy

      const screenW = window.innerWidth
      const screenH = window.innerHeight
      const winW = win.width || 200
      const winH = win.height || 150

      const minVisibleW = 100
      const minVisibleH = 30

      if (newX < minVisibleW - winW) {
        newX = minVisibleW - winW
      } else if (newX > screenW - minVisibleW) {
        newX = screenW - minVisibleW
      }

      if (newY < 0) {
        newY = 0
      } else if (newY > screenH - minVisibleH) {
        newY = screenH - minVisibleH
      }

      win.x = newX
      win.y = newY
      m.redraw()
    }

    const onUp = upEvent => {
      isMoving = false
      target.releasePointerCapture(upEvent.pointerId)
      document.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerup", onUp)
      if (Date.now() - (lastTitleTap?.time || 0) > 300) {
        lastTitleTap = null
      }
      if (attrs.onWindowUpdate) attrs.onWindowUpdate(win)
    }

    document.addEventListener("pointermove", onMove)
    document.addEventListener("pointerup", onUp)
  }

  return {
    view(vnode) {
      const attrs = vnode.attrs
      const win = attrs.windowData
      const realTabs = attrs.tabs || []
      const activeTab = attrs.activeTab || realTabs.find(item => item.sign === win.activeSign) || realTabs[0]
      if (!activeTab) return null

      const isHostWindow = win.isMain || m.route.param("winId") === win.id
      const hideBtn = activeTab.hideBtn || 0
      const isMini = attrs.isMini !== undefined ? attrs.isMini : !!activeTab.isMini
      const isActiveWindow = attrs.isActiveWindow
      const isWide = (isHostWindow || win.isMaximized || win.width === 0)
        ? window.innerWidth >= 700
        : win.width >= 700
      const hasSecondRow = Boolean(activeTab.titleBar && (isMini || !isWide))
      const showTrafficLight = !attrs.hideTrafficLight &&
        isHostWindow &&
        /electron/i.test(navigator.userAgent) &&
        /macintosh|mac os x/i.test(navigator.userAgent)
      const mainColor = getColor("main")
      const resolvedIconUrl = attrs.config.resolveIconUrl(activeTab.appType, activeTab.icon)

      return m(
        "",
        {
          style: {
            touchAction: "none",
            background: mainColor.toHsl(),
            color: mainColor.front().toHsl(),
            borderRadius: win.isMaximized ? "0" : "" + getSize(8) + "rem",
            opacity: isActiveWindow === false ? 0.6 : 1,
            transition: "opacity 0.3s",
            display: "flex",
            flexDirection: "column",
            gap: isMini ? "" + getSize(1) + "rem" : "" + getSize(2) + "rem",
            flexShrink: 0,
            userSelect: "none",
            padding: isMini ? "" + getSize(2) + "rem" : "" + getSize(3) + "rem",
            "-webkit-app-region": isActiveWindow ? (isHostWindow ? "drag" : "no-drag") : "none",
            position: "relative",
            zIndex: 5
          },
          onpointerdown: event => handleTitleDown(event, win, attrs, isHostWindow)
        },
        [
          // macOS Electron 原生红绿灯专属毛玻璃避让底座（普通 Mac 浏览器不渲染）
          showTrafficLight
            ? m(
              "",
              {
                style: {
                  position: "absolute",
                  left: "0",
                  top: "0",
                  height: isMini ? "" + getSize(9) + "rem" : "" + getSize(13) + "rem",
                  width: isMini ? "88px" : "108px",
                  background: "linear-gradient(to right, " +
                    mainColor.shadow().alpha(0.28).toHsl() + " 0%, " +
                    mainColor.shadow().alpha(0.2).toHsl() + " 50%, " +
                    mainColor.shadow().alpha(0).toHsl() + " 100%)",
                  borderRadius: win.isMaximized ? "0" : "" + getSize(8) + "rem",
                  backdropFilter: "blur(" + getSize(3) + "rem)",
                  "-webkit-backdrop-filter": "blur(" + getSize(3) + "rem)",
                  maskImage: "linear-gradient(to right, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 95%)",
                  "-webkit-mask-image": "linear-gradient(to right, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 95%)",
                  pointerEvents: "none",
                  zIndex: 1
                }
              }
            )
            : null,

          // 第一行：左侧(红绿灯占位 + 图标底座 + 标题 + Pin + WebWindow) + 中间(宽屏 titleBar) + 右侧按钮组
          m(
            "",
            {
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: isMini ? "" + getSize(1) + "rem" : "" + getSize(2) + "rem",
                position: "relative",
                zIndex: 2
              }
            },
            [
              // 左侧组：严格对齐 Card(variant:"window") 的图标正圆底座 + 标题 + Pin
              m(
                "",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "" + getSize(1) + "rem",
                    minWidth: 0,
                    flexShrink: 0,
                    maxWidth: "55%"
                  }
                },
                [
                  showTrafficLight
                    ? m(
                      "",
                      {
                        style: {
                          width: isMini ? "66px" : "74px",
                          flexShrink: 0,
                          pointerEvents: "none"
                        }
                      }
                    )
                    : null,

                  resolvedIconUrl
                    ? m(
                      "span",
                      {
                        style: {
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: isMini ? "" + getSize(5) + "rem" : "" + getSize(7) + "rem",
                          height: isMini ? "" + getSize(5) + "rem" : "" + getSize(7) + "rem",
                          borderRadius: "" + getSize(8) + "rem",
                          background: mainColor.shadow().alpha(0.18).toHsl(),
                          flexShrink: 0,
                          overflow: "hidden",
                          pointerEvents: "none"
                        }
                      },
                      m(
                        "img",
                        {
                          src: resolvedIconUrl,
                          onerror: event => {
                            event.target.style.display = "none"
                          },
                          style: {
                            width: isMini ? "" + getSize(3.5) + "rem" : "" + getSize(5) + "rem",
                            height: isMini ? "" + getSize(3.5) + "rem" : "" + getSize(5) + "rem",
                            borderRadius: "22%",
                            objectFit: "cover",
                            pointerEvents: "none"
                          }
                        }
                      )
                    )
                    : activeTab.icon
                      ? m(
                        "span",
                        {
                          style: {
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: isMini ? "" + getSize(5) + "rem" : "" + getSize(7) + "rem",
                            height: isMini ? "" + getSize(5) + "rem" : "" + getSize(7) + "rem",
                            borderRadius: "" + getSize(8) + "rem",
                            background: mainColor.shadow().alpha(0.18).toHsl(),
                            color: mainColor.front().toHsl(),
                            flexShrink: 0,
                            pointerEvents: "none"
                          }
                        },
                        m(
                          Icon,
                          {
                            name: activeTab.icon,
                            size: isMini ? 3 : 4,
                            style: {
                              pointerEvents: "none"
                            }
                          }
                        )
                      )
                      : null,

                  m(
                    "span",
                    {
                      style: {
                        fontSize: isMini ? "" + getSize(3) + "rem" : "" + getSize(4) + "rem",
                        lineHeight: isMini ? "" + getSize(4) + "rem" : "" + getSize(5) + "rem",
                        fontWeight: 600,
                        marginRight: "" + getSize(1) + "rem",
                        color: mainColor.front().toHsl(),
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        userSelect: "none",
                        cursor: "default",
                        "-webkit-app-region": isActiveWindow ? (isHostWindow ? "drag" : "no-drag") : "none"
                      }
                    },
                    activeTab.tip || "提示"
                  ),

                  m(
                    PinBtn,
                    {
                      win,
                      isMini,
                      onPin: attrs.onPin
                    }
                  ),
                  m(
                    WebWindowBtn,
                    {
                      win,
                      activeTab,
                      isMini,
                      config: attrs.config,
                      onWebWindowOpen: attrs.onWebWindowOpen
                    }
                  )
                ]
              ),

              // 宽屏时：标题栏内的菜单栏占位
              activeTab.titleBar && !isMini && isWide
                ? m(
                  "",
                  {
                    style: {
                      flex: 1,
                      display: "flex",
                      alignItems: "center",
                      minWidth: 0
                    }
                  },
                  [
                    m(activeTab.titleBar)
                  ]
                )
                : null,

              // 右侧操作按钮组（gap 统一 getSize(1)rem）
              m(
                "",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "" + getSize(1) + "rem",
                    flexShrink: 0
                  }
                },
                [
                  m(
                    HeaderButtons,
                    {
                      activeTab,
                      isMini
                    }
                  ),
                  m(
                    ConfirmBtn,
                    {
                      activeTab,
                      isMini,
                      hideBtn,
                      onConfirm: attrs.onConfirm
                    }
                  ),
                  m(
                    MinimizeBtn,
                    {
                      activeTab,
                      isMini,
                      onMinimize: attrs.onMinimize
                    }
                  ),
                  m(
                    MaximizeBtn,
                    {
                      activeTab,
                      isMini,
                      onMaximize: attrs.onMaximize
                    }
                  ),
                  m(
                    CloseBtn,
                    {
                      activeTab,
                      isMini,
                      hideBtn,
                      onClose: attrs.onCancel
                    }
                  )
                ]
              )
            ]
          ),

          // 第二行（在标题栏胶囊内部）：窄窗时独立圆角胶囊容器包裹菜单栏，严格对齐 Card.js
          hasSecondRow
            ? m(
              "",
              {
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: "" + getSize(1) + "rem",
                  padding: "" + getSize(1) + "rem",
                  borderRadius: "" + getSize(8) + "rem",
                  boxSizing: "border-box",
                  background: mainColor.shadow().alpha(0.16).toHsl()
                }
              },
              [
                m(activeTab.titleBar)
              ]
            )
            : null
        ]
      )
    }
  }
}
