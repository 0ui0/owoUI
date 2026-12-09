import getColor from "../../../core/colorTable.js"
import { getSize } from "../../../core/size.js"
import Icon from "../icon/Icon.js"

// ---------------- Tab 拖拽逻辑 ----------------
export default function () {
  let physicalMidPoints = []
  let draggingState = {
    isDragging: false,
    dragTabSign: null,
    visualTabs: [],
    startX: 0,
    dragTarget: null,
    offsetX: 0
  }

  const handleTabDown = (event, tab, tabs, onSetTabOrder) => {
    event.preventDefault()
    event.stopPropagation()
    const target = event.currentTarget
    target.setPointerCapture(event.pointerId)

    draggingState.isDragging = true
    draggingState.dragTabSign = tab.sign
    draggingState.visualTabs = [...tabs]
    draggingState.dragTarget = target

    const parent = target.parentElement
    const children = Array.from(parent.children)
    physicalMidPoints = children.map(child => {
      const rect = child.getBoundingClientRect()
      const computedStyle = window.getComputedStyle(child)
      const matrix = new WebKitCSSMatrix(computedStyle.transform)
      return rect.left - matrix.m41 + rect.width / 2
    })

    const rect = target.getBoundingClientRect()
    draggingState.startX = event.clientX
    draggingState.offsetX = event.clientX - rect.left

    target.style.zIndex = 1000
    target.style.opacity = 0.9
    target.style.position = "relative"
    target.style.transition = "none"

    const onMove = moveEvent => {
      const currentLayoutLeft = target.offsetLeft + target.offsetParent.getBoundingClientRect().left
      const desiredLeft = moveEvent.clientX - draggingState.offsetX
      target.style.transform = "translate3d(" + (desiredLeft - currentLayoutLeft) + "px, 0, 0)"

      const draggingCenter = moveEvent.clientX
      let newVisualIndex = -1
      for (let i = 0; i < physicalMidPoints.length; i++) {
        if (draggingCenter < physicalMidPoints[i]) {
          newVisualIndex = i
          break
        }
      }
      if (newVisualIndex === -1) newVisualIndex = physicalMidPoints.length - 1

      const physicalIndex = tabs.findIndex(item => item.sign === draggingState.dragTabSign)
      const newOrderSign = []
      for (let i = 0; i < tabs.length; i++) {
        if (i === physicalIndex) continue
        newOrderSign.push(tabs[i].sign)
      }
      newOrderSign.splice(newVisualIndex, 0, draggingState.dragTabSign)

      const currentOrderSigns = draggingState.visualTabs.map(item => item.sign)
      if (JSON.stringify(newOrderSign) === JSON.stringify(currentOrderSigns)) {
        return
      }

      draggingState.visualTabs = newOrderSign.map(sign => tabs.find(item => item.sign === sign))
      m.redraw()
    }

    const onUp = upEvent => {
      target.releasePointerCapture(upEvent.pointerId)
      document.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerup", onUp)

      target.style.zIndex = ""
      target.style.opacity = ""
      target.style.position = ""
      target.style.transform = ""
      target.style.transition = ""

      if (onSetTabOrder && draggingState.isDragging) {
        const finalOrder = draggingState.visualTabs.map(item => item.sign)
        const originalOrder = tabs.map(item => item.sign)
        if (JSON.stringify(finalOrder) !== JSON.stringify(originalOrder)) {
          onSetTabOrder(finalOrder)
        }
      }

      draggingState.isDragging = false
      draggingState.dragTabSign = null
      draggingState.visualTabs = []
      draggingState.dragTarget = null
      m.redraw()
    }

    document.addEventListener("pointermove", onMove)
    document.addEventListener("pointerup", onUp)
  }

  return {
    view(vnode) {
      const attrs = vnode.attrs
      const win = attrs.windowData
      const realTabs = attrs.tabs || []
      if (!(realTabs.length > 1)) return null
      if (realTabs.some(item => item.group === "main_system_group" || item.hideTabBar)) return null

      const mainColor = getColor("main")
      const barTone = mainColor.grayscale(2)
      const idleTone = mainColor.grayscale(3)

      return m(
        "",
        {
          style: {
            height: "" + getSize(9) + "rem",
            background: barTone.toHsl(),
            color: barTone.front().toHsl(),
            borderRadius: win.isMaximized ? "0" : "" + getSize(8) + "rem",
            display: "flex",
            flexWrap: "nowrap",
            alignItems: "center",
            gap: "" + getSize(1) + "rem",
            padding: "" + getSize(1) + "rem",
            overflowX: "auto",
            flexShrink: 0,
            scrollBehavior: "smooth"
          },
          onwheel: event => {
            event.currentTarget.scrollLeft += event.deltaY
            event.preventDefault()
          }
        },
        realTabs.map((tab, physicalIndex) => {
          const isActive = tab.sign === win.activeSign
          const isDraggingThis = draggingState.isDragging && tab.sign === draggingState.dragTabSign
          const tabTone = isActive ? mainColor : idleTone

          let translateX = 0
          if (draggingState.isDragging && draggingState.visualTabs.length === realTabs.length) {
            const visualIndex = draggingState.visualTabs.findIndex(item => item.sign === tab.sign)
            if (visualIndex !== -1 && visualIndex !== physicalIndex && !isDraggingThis) {
              const parent = draggingState.dragTarget?.parentElement
              if (parent) {
                const children = Array.from(parent.children)
                const targetChild = children[visualIndex]
                const currentChild = children[physicalIndex]
                if (targetChild && currentChild) {
                  translateX = targetChild.offsetLeft - currentChild.offsetLeft
                }
              }
            }
          }

          return m(
            "",
            {
              key: tab.sign,
              "data-owo-notice-tab": "1",
              style: {
                display: "flex",
                alignItems: "center",
                padding: "0 " + getSize(3) + "rem",
                height: "100%",
                cursor: "pointer",
                fontSize: "" + getSize(3) + "rem",
                lineHeight: "" + getSize(4) + "rem",
                background: tabTone.toHsl(),
                color: tabTone.front().toHsl(),
                borderRadius: "" + getSize(8) + "rem",
                border: "" + getSize(0.25) + "rem solid " + (isActive ? tabTone.border().toHsl() : "transparent"),
                userSelect: "none",
                touchAction: "none",
                flex: "0 1 " + getSize(45) + "rem",
                minWidth: "" + getSize(15) + "rem",
                maxWidth: "" + getSize(45) + "rem",
                transform: "translate3d(" + translateX + "px, 0, 0)",
                transition: isDraggingThis ? "none" : "transform 0.2s cubic-bezier(0.2, 0, 0, 1)",
                zIndex: isDraggingThis ? 1000 : 1
              },
              onpointerdown: event => {
                handleTabDown(event, tab, realTabs, attrs.onSetTabOrder)
              },
              onclick: () => {
                if (!draggingState.isDragging) {
                  attrs.onSwitchTab(tab.sign)
                }
              }
            },
            [
              m(
                "span",
                {
                  style: {
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    flex: 1,
                    pointerEvents: "none"
                  }
                },
                tab.tip || "未命名"
              ),
              m(
                "span",
                {
                  "data-owo-notice-tab-close": "1",
                  style: {
                    marginLeft: "" + getSize(2) + "rem",
                    padding: "" + getSize(0.5) + "rem",
                    borderRadius: "50%",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: 0.72
                  },
                  onpointerdown: event => event.stopPropagation(),
                  onclick: event => {
                    event.stopPropagation()
                    attrs.onCloseTab(tab.sign)
                  }
                },
                m(
                  Icon,
                  {
                    name: "close",
                    size: 3
                  }
                )
              )
            ]
          )
        })
      )
    }
  }
}
