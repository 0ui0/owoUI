import getColor from "../../../core/colorTable.js"
import { getSize } from "../../../core/size.js"
import Button from "../button/Button.js"
import Icon from "../icon/Icon.js"
import Notice from "../notice.js"
import NavItem from "./NavItem.js"

// Mac Dock 风格通用导航与窗口任务栏（作为 Notice 的配套组件）
export default function () {
  let pointerX = null
  let isTouchScrubbing = false
  let hoveredKey = ""
  let resizeObserver = null
  let resizeHandler = null
  let dockDom = null
  let lastInsetPx = -1
  const itemDomMap = new Map()

  const syncNavInset = () => {
    if (!dockDom) return
    const remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 10
    const gapPx = Math.round(getSize(3) * remPx)
    const rect = dockDom.getBoundingClientRect()
    const insetPx = Math.max(0, Math.ceil(window.innerHeight - rect.top)) + gapPx
    if (insetPx === lastInsetPx) return
    lastInsetPx = insetPx
    Notice.setNavInset(insetPx)
  }

  const updatePointerFocus = clientX => {
    pointerX = clientX
    let nearestKey = ""
    let nearestDist = Infinity
    itemDomMap.forEach((dom, key) => {
      const rect = dom.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const dist = Math.abs(clientX - centerX)
      if (dist < nearestDist) {
        nearestDist = dist
        nearestKey = key
      }
    })
    hoveredKey = nearestDist <= 42 ? nearestKey : ""
    m.redraw()
  }

  const resetWave = () => {
    if (pointerX === null && hoveredKey === "") return
    pointerX = null
    hoveredKey = ""
    isTouchScrubbing = false
    m.redraw()
  }

  const calcWaveScale = (itemKey, maxScale, radiusPx) => {
    if (pointerX === null) return 1
    const dom = itemDomMap.get(itemKey)
    if (!dom) return 1
    const rect = dom.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const dist = Math.abs(pointerX - centerX)
    if (dist >= radiusPx) return 1
    const factor = 0.5 * (1 + Math.cos((Math.PI * dist) / radiusPx))
    return 1 + (maxScale - 1) * factor
  }

  const bindDockDom = dom => {
    if (!dom || dockDom === dom) return
    dockDom = dom
    syncNavInset()
    if (typeof ResizeObserver !== "undefined") {
      if (resizeObserver) resizeObserver.disconnect()
      resizeObserver = new ResizeObserver(() => {
        syncNavInset()
      })
      resizeObserver.observe(dockDom)
    }
  }

  return {
    oncreate() {
      resizeHandler = () => syncNavInset()
      window.addEventListener("resize", resizeHandler)
    },
    onremove() {
      if (resizeObserver) {
        resizeObserver.disconnect()
        resizeObserver = null
      }
      if (resizeHandler) {
        window.removeEventListener("resize", resizeHandler)
        resizeHandler = null
      }
      dockDom = null
      itemDomMap.clear()
      lastInsetPx = -1
      Notice.setNavInset(0)
    },
    view(vnode) {
      const {
        items = [],
        activeKey = "",
        onSelect = null,
        showBack = false,
        onBack = null,
        isMini = false,
        useFloatBall = false,
        showMainWindow = false,
        showLawn = true,
        lawnUrl = "./statics/lawn.svg"
      } = vnode.attrs

      const effectiveItems = window.opener ? [] : items

      // 聚合当前所有 Notice 窗口
      const windowsMap = new Map()
      Notice.data.dataArr.forEach(entry => {
        const winConfig = entry._winConfig
        if (!winConfig) return
        if (!showMainWindow && winConfig.isMain) return
        if (!windowsMap.has(winConfig)) {
          windowsMap.set(winConfig, [])
        }
        windowsMap.get(winConfig).push(entry)
      })

      const programItems = Array.from(windowsMap.entries())
        .map(([winConfig, tabs]) => {
          const activeTab = tabs.find(tab => tab.sign === winConfig.activeSign) || tabs[0]
          if (!activeTab) return null
          return {
            key: "win_" + winConfig.id,
            name: activeTab.tip || "窗口",
            tip: activeTab.tip || "窗口",
            type: "program",
            icon: activeTab.icon || "program",
            appType: activeTab.appType,
            winId: winConfig.id,
            sign: activeTab.sign,
            onClick: () => {
              if (winConfig.isMain) return
              const isTop = Notice.data.activeWindowId === winConfig.id
              if (isTop && !winConfig.minimized) {
                Notice.minimizeWindow(winConfig.id)
              } else {
                Notice.activateWindow(winConfig.id)
                if (winConfig.isWindow) {
                  setTimeout(() => {
                    Notice.config.onSysWinControl("focus", winConfig.id)
                  }, 100)
                }
              }
            }
          }
        })
        .filter(Boolean)

      const totalCount = effectiveItems.length + programItems.length
      const isNarrowViewport = window.innerWidth < 640
      const shrinkRate = totalCount > 8 ? Math.max(0.68, 8 / totalCount) : 1
      const baseSizeRem = (isMini ? 2.8 : isNarrowViewport ? 3.8 : 4.4) * shrinkRate
      const maxScale = isMini ? 1.24 : isNarrowViewport ? 1.32 : 1.48
      const waveRadiusPx = isMini ? 76 : isNarrowViewport ? 90 : 118
      const shellTone = getColor("main").grayscale(1)

      const registerDom = (key, dom) => {
        itemDomMap.set(key, dom)
      }
      const unregisterDom = key => {
        itemDomMap.delete(key)
      }

      const shouldRenderLawn = Boolean(showLawn && lawnUrl && !window.opener && !useFloatBall && !isMini)

      return m(
        "",
        {
          "data-owo-nav": "host",
          style: {
            position: "fixed",
            bottom: 0,
            left: useFloatBall ? "" + getSize(2) + "rem" : "50%",
            transform: useFloatBall ? "none" : "translateX(-50%)",
            zIndex: 1000000,
            paddingBottom: "" + getSize(2) + "rem",
            display: "inline-flex",
            alignItems: "flex-end",
            justifyContent: "center",
            pointerEvents: "none",
            overflow: "visible"
          }
        },
        [
          // 底部动态草坪背景层（仅主窗口显示，位于磨砂 Dock 底座后方）
          shouldRenderLawn
            ? m(
              "object",
              {
                "data-owo-nav": "lawn",
                type: "image/svg+xml",
                data: lawnUrl,
                style: {
                  position: "absolute",
                  left: "50%",
                  bottom: 0,
                  transform: "translateX(-50%)",
                  width: "min(100vw, 200%)",
                  minWidth: "min(100vw, 68rem)",
                  height: "auto",
                  pointerEvents: "none",
                  border: "0",
                  zIndex: 0
                }
              }
            )
            : null,

          m(
            "",
            {
              "data-owo-nav": "bar",
              oncreate: barVnode => {
                bindDockDom(barVnode.dom)
              },
              onpointerdown: event => {
                event.stopPropagation()
                if (event.pointerType !== "mouse") {
                  isTouchScrubbing = true
                  updatePointerFocus(event.clientX)
                }
              },
              onpointermove: event => {
                if (event.pointerType === "mouse" || isTouchScrubbing) {
                  updatePointerFocus(event.clientX)
                }
              },
              onpointerup: event => {
                if (event.pointerType !== "mouse") {
                  resetWave()
                }
              },
              onpointercancel: () => {
                resetWave()
              },
              onpointerleave: event => {
                if (event.pointerType === "mouse") {
                  resetWave()
                }
              },
              style: {
                position: "relative",
                zIndex: 1,
                pointerEvents: "auto",
                maxWidth: "calc(100vw - " + getSize(4) + "rem)",
                display: "inline-flex",
                alignItems: "flex-end",
                overflow: "visible",
                gap: "" + getSize(isMini ? 1 : 1.5) + "rem",
                padding: "" + getSize(isMini ? 1.5 : 2) + "rem " + getSize(isMini ? 2 : 3) + "rem " + getSize(1) + "rem",
                borderRadius: "" + getSize(8) + "rem",
                background: shellTone.alpha(0.58).toHsl(),
                color: shellTone.front().toHsl(),
                border: "" + getSize(0.25) + "rem solid " + shellTone.border(true).toHsl(),
                boxShadow: "0 " + getSize(1) + "rem " + getSize(2) + "rem " + shellTone.shadow().alpha(0.3).toHsl(),
                userSelect: "none",
                "-webkit-user-select": "none",
                touchAction: "none"
              }
            },
        [
          showBack
            ? m(
              "",
              {
                style: {
                  display: "inline-flex",
                  alignItems: "center",
                  paddingBottom: "" + getSize(2) + "rem",
                  flexShrink: 0
                }
              },
              m(
                Button,
                {
                  round: true,
                  bordered: true,
                  diameter: isMini ? 6 : 8,
                  color: "gray",
                  onclick: event => {
                    if (onBack) {
                      onBack(event)
                    } else {
                      window.history.back()
                    }
                  },
                  ext: {
                    "aria-label": "返回"
                  }
                },
                m(
                  Icon,
                  {
                    name: "arrow_back",
                    size: isMini ? 3.5 : 4.5
                  }
                )
              )
            )
            : null,

          // 静态导航项
          effectiveItems.map(item => {
            const itemKey = "nav_" + (item.key || item.url || item.name)
            return m(
              NavItem,
              {
                key: itemKey,
                itemKey,
                item,
                scale: calcWaveScale(itemKey, maxScale, waveRadiusPx),
                baseSizeRem,
                isHovered: hoveredKey === itemKey,
                isSelected: Boolean(activeKey && (item.key === activeKey || item.url === activeKey)),
                isMini,
                onSelect,
                onRegisterDom: registerDom,
                onUnregisterDom: unregisterDom
              }
            )
          }),

          // 导航区与运行窗口区的垂直分隔线
          effectiveItems.length > 0 && programItems.length > 0
            ? m(
              "",
              {
                style: {
                  width: "" + getSize(0.25) + "rem",
                  height: "" + (baseSizeRem * 0.72).toFixed(2) + "rem",
                  marginBottom: "" + getSize(2) + "rem",
                  borderRadius: "" + getSize(8) + "rem",
                  background: shellTone.border(true).toHsl(),
                  flexShrink: 0
                }
              }
            )
            : null,

          // Notice 运行中窗口任务项
          programItems.map(programItem => m(
            NavItem,
            {
              key: programItem.key,
              itemKey: programItem.key,
              item: programItem,
              scale: calcWaveScale(programItem.key, maxScale, waveRadiusPx),
              baseSizeRem,
              isHovered: hoveredKey === programItem.key,
              isSelected: false,
              isMini,
              onRegisterDom: registerDom,
              onUnregisterDom: unregisterDom
            }
          ))
        ]
          )
        ]
      )
    }
  }
}
