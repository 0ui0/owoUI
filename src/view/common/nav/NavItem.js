import getColor from "../../../core/colorTable.js"
import { getSize } from "../../../core/size.js"
import Notice from "../notice.js"
import openControlPanel from "../notice/openControlPanel.js"
import { getPresetIconUrl } from "./presetIcons.js"

// 生成苹果连续曲率超椭圆（Squircle）SVG 遮罩，power = 3.6 兼顾大圆角顺滑与图标饱满度
const buildSquircleMask = (power = 3.6, steps = 96) => {
  const exp = 2 / power
  const points = []
  for (let i = 0; i < steps; i += 1) {
    const angle = (i / steps) * Math.PI * 2
    const cosA = Math.cos(angle)
    const sinA = Math.sin(angle)
    const x = 50 + 50 * Math.sign(cosA) * Math.pow(Math.abs(cosA), exp)
    const y = 50 + 50 * Math.sign(sinA) * Math.pow(Math.abs(sinA), exp)
    points.push((i === 0 ? "M" : "L") + x.toFixed(2) + " " + y.toFixed(2))
  }
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="' + points.join(" ") + ' Z" fill="#000"/></svg>'
  return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")'
}

const squircleMaskUrl = buildSquircleMask(3.6)

// 单个 Dock 图标项：支持平滑放大、全端 Pointer 交互、长按/右键遥控面板与窗口运行指示条
export default function () {
  let longPressTimer = null
  let isLongPress = false
  let pointerMoved = false
  let startX = 0
  let startY = 0
  let itemDom = null

  const clearLongPress = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer)
      longPressTimer = null
    }
  }

  return {
    oncreate(vnode) {
      itemDom = vnode.dom
      if (vnode.attrs.onRegisterDom) {
        vnode.attrs.onRegisterDom(vnode.attrs.itemKey, vnode.dom)
      }
    },
    onupdate(vnode) {
      itemDom = vnode.dom
      if (vnode.attrs.onRegisterDom) {
        vnode.attrs.onRegisterDom(vnode.attrs.itemKey, vnode.dom)
      }
    },
    onremove(vnode) {
      clearLongPress()
      if (vnode.attrs.onUnregisterDom) {
        vnode.attrs.onUnregisterDom(vnode.attrs.itemKey)
      }
    },
    view(vnode) {
      const {
        item,
        scale = 1,
        baseSizeRem = 4.4,
        isHovered = false,
        isSelected = false,
        isMini = false,
        onSelect = null
      } = vnode.attrs

      const isProgram = item.type === "program"
      const tab = isProgram
        ? Notice.data.dataArr.find(entry => entry.sign === item.sign)
        : null
      const winConfig = tab ? tab._winConfig : null
      const isMinimized = Boolean(winConfig && winConfig.minimized)
      const isActiveWin = Boolean(winConfig && !isMinimized && Notice.data.activeWindowId === winConfig.id)

      const resolvedUrl = isProgram
        ? (Notice.config.resolveIconUrl(item.appType, item.icon) || getPresetIconUrl(item.icon))
        : getPresetIconUrl(item.icon)

      const displaySizeRem = Number((baseSizeRem * scale).toFixed(3))
      const liftRem = Number(((scale - 1) * (isMini ? 1.0 : 1.8)).toFixed(3))
      const labelText = isProgram
        ? String(item.tip || item.name || "程序").replace(/^\[app_[^\]]+\]/, "")
        : (item.name || "")
      const showBubble = isHovered && Boolean(labelText)
      const bubbleTone = getColor("main").grayscale(4)
      const activeDotTone = isMinimized
        ? getColor("yellow")
        : isActiveWin
          ? getColor("green")
          : getColor("gray")

      return m(
        "",
        {
          "data-owo-nav-item": "1",
          style: {
            position: "relative",
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-end",
            flexShrink: 0,
            userSelect: "none",
            "-webkit-user-select": "none",
            touchAction: "none",
            padding: "0 " + getSize(isMini ? 0.5 : 1) + "rem"
          },
          onpointerdown: event => {
            if (event.button === 2) return
            isLongPress = false
            pointerMoved = false
            startX = event.clientX
            startY = event.clientY
            clearLongPress()

            if (isProgram && winConfig) {
              const anchorDom = itemDom || event.currentTarget
              const winId = winConfig.id
              longPressTimer = setTimeout(() => {
                longPressTimer = null
                isLongPress = true
                openControlPanel({
                  anchorDom,
                  winId
                })
              }, 300)
            }
          },
          onpointermove: event => {
            if (Math.hypot(event.clientX - startX, event.clientY - startY) > 10) {
              pointerMoved = true
              clearLongPress()
            }
          },
          onpointerup: () => {
            clearLongPress()
          },
          onpointercancel: () => {
            clearLongPress()
            pointerMoved = false
          },
          oncontextmenu: event => {
            if (!isProgram || !winConfig) return
            event.preventDefault()
            event.stopPropagation()
            if (isLongPress) return
            openControlPanel({
              anchorDom: itemDom || event.currentTarget,
              winId: winConfig.id
            })
          },
          onclick: event => {
            if (isLongPress) {
              isLongPress = false
              return
            }
            if (pointerMoved) {
              pointerMoved = false
              return
            }
            if (item.onClick) {
              item.onClick(event)
              return
            }
            if (isProgram && item.winId) {
              Notice.activateWindow(item.winId)
              return
            }
            if (onSelect) {
              onSelect(item)
            }
          }
        },
        [
          // 固定高度的图标占位槽（横向平滑推开邻近图标，纵向锁定底座高度，图标向上溢出）
          m(
            "",
            {
              style: {
                position: "relative",
                width: "" + displaySizeRem + "rem",
                height: "" + Number(baseSizeRem.toFixed(3)) + "rem",
                overflow: "visible",
                flexShrink: 0,
                transition: "width 160ms cubic-bezier(0.22, 1, 0.36, 1)",
                willChange: "width"
              }
            },
            [
              // 上方悬浮胶囊提示气泡（随放大后图标顶部定位）
              showBubble
                ? m(
                  "",
                  {
                    style: {
                      position: "absolute",
                      bottom: "calc(" + Number((displaySizeRem + liftRem).toFixed(3)) + "rem + " + getSize(isMini ? 2 : 3) + "rem)",
                      left: "50%",
                      transform: "translateX(-50%)",
                      padding: "" + getSize(1) + "rem " + getSize(2.5) + "rem",
                      borderRadius: "" + getSize(8) + "rem",
                      background: bubbleTone.toHsl(),
                      color: bubbleTone.front().toHsl(),
                      border: "" + getSize(0.25) + "rem solid " + bubbleTone.border(true).toHsl(),
                      boxShadow: "0 " + getSize(0.5) + "rem " + getSize(2) + "rem " + bubbleTone.shadow().alpha(0.3).toHsl(),
                      fontSize: "" + getSize(3) + "rem",
                      lineHeight: "" + getSize(4) + "rem",
                      fontWeight: 500,
                      whiteSpace: "nowrap",
                      maxWidth: "" + getSize(40) + "rem",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      pointerEvents: "none",
                      zIndex: 20
                    }
                  },
                  labelText
                )
                : null,

              // 图标主体（贴底绝对定位，外层承接贴合超椭圆的投影，内层使用苹果连续曲率超椭圆遮罩）
              m(
                "",
                {
                  style: {
                    position: "absolute",
                    left: 0,
                    bottom: 0,
                    width: "" + displaySizeRem + "rem",
                    height: "" + displaySizeRem + "rem",
                    cursor: "pointer",
                    opacity: isMinimized ? 0.55 : 1,
                    transform: "translate3d(0, -" + liftRem + "rem, 0)",
                    transition: "width 160ms cubic-bezier(0.22, 1, 0.36, 1), height 160ms cubic-bezier(0.22, 1, 0.36, 1), transform 160ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease",
                    filter: "drop-shadow(0 " + getSize(0.5) + "rem " + getSize(1.5) + "rem " + getColor("main").shadow().alpha(0.28).toHsl() + ")",
                    willChange: "width, height, transform"
                  }
                },
                m(
                  "img",
                  {
                    src: resolvedUrl,
                    alt: labelText,
                    draggable: false,
                    onerror: event => {
                      event.target.src = getPresetIconUrl("program")
                    },
                    style: {
                      display: "block",
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      maskImage: squircleMaskUrl,
                      WebkitMaskImage: squircleMaskUrl,
                      maskSize: "100% 100%",
                      WebkitMaskSize: "100% 100%",
                      maskRepeat: "no-repeat",
                      WebkitMaskRepeat: "no-repeat",
                      pointerEvents: "none",
                      userSelect: "none"
                    }
                  }
                )
              )
            ]
          ),

          // 底部运行状态指示条（悬浮在下侧 1.2rem 规范留白带中，保持图标上下严格居中）
          m(
            "",
            {
              style: {
                position: "absolute",
                left: "50%",
                bottom: "-" + getSize(2) + "rem",
                transform: "translateX(-50%)",
                width: isActiveWin || isSelected
                  ? "" + getSize(3) + "rem"
                  : isProgram
                    ? "" + getSize(1) + "rem"
                    : "" + getSize(1) + "rem",
                height: "" + getSize(1) + "rem",
                borderRadius: "" + getSize(8) + "rem",
                background: isProgram
                  ? activeDotTone.toHsl()
                  : isSelected
                    ? getColor("main").toHsl()
                    : "transparent",
                opacity: isProgram || isSelected ? 1 : 0,
                transition: "width 220ms ease, background-color 220ms ease, opacity 220ms ease",
                pointerEvents: "none"
              }
            }
          )
        ]
      )
    }
  }
}
