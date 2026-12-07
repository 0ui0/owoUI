import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
// 滑动条组件：支持连续、禁用、离散刻度与双端范围调节
export default {
  view: vnode => {
    const {
      label = "",
      min = 0,
      max = 100,
      step = 1,
      value = 50,
      unit = "",
      range = false,
      startValue = 25,
      endValue = 75,
      marks = [],
      disabled = false,
      color = "main",
      onchange = null,
      ext = {}
    } = vnode.attrs

    const activeTone = getColor(color)
    const trackTone = getColor("main").grayscale(1)
    const clamp = v => Math.max(min, Math.min(max, Math.round(v / step) * step))
    const pct = v => ((v - min) / (max - min || 1)) * 100

    const updateFromClientX = (trackDom, clientX, handleWhich) => {
      if (disabled) return
      const rect = trackDom.getBoundingClientRect()
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / (rect.width || 1)))
      const nextVal = clamp(min + ratio * (max - min))
      if (!onchange) return
      if (range) {
        if (handleWhich === "start") {
          onchange([Math.min(nextVal, endValue), endValue])
        } else {
          onchange([startValue, Math.max(nextVal, startValue)])
        }
      } else {
        onchange(nextVal)
      }
    }

    const startPct = range ? pct(startValue) : 0
    const endPct = range ? pct(endValue) : pct(value)

    return m("",
      {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: "" + size.getSize(2) + "rem",
          width: "100%",
          opacity: disabled ? 0.48 : 1
        },
        ...ext
      },
      [
        label
          ? m("",
            {
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontSize: "" + size.getSize(3) + "rem",
                lineHeight: "" + size.getSize(4) + "rem"
              }
            },
            [
              m("span",
                {
                  style: {
                    fontWeight: 500,
                    color: "inherit"
                  }
                },
                label
              ),
              m("span",
                {
                  style: {
                    color: "inherit",
                    opacity: 0.7
                  }
                },
                range ? "" + startValue + unit + " – " + endValue + unit : "" + value + unit
              )
            ]
          )
          : null,

        m("",
          {
            style: {
              position: "relative",
              height: "" + size.getSize(6) + "rem",
              display: "flex",
              alignItems: "center",
              cursor: disabled ? "not-allowed" : "pointer",
              userSelect: "none",
              touchAction: "none"
            },
            onpointerdown: event => {
              if (disabled) return
              const trackDom = event.currentTarget
              const rect = trackDom.getBoundingClientRect()
              const ratio = (event.clientX - rect.left) / (rect.width || 1)
              const clickVal = min + ratio * (max - min)
              const which = range && Math.abs(clickVal - startValue) <= Math.abs(clickVal - endValue) ? "start" : "end"
              updateFromClientX(trackDom, event.clientX, which)
              const onMove = moveEvent => {
                updateFromClientX(trackDom, moveEvent.clientX, which)
                m.redraw()
              }
              const onUp = () => {
                window.removeEventListener("pointermove", onMove)
                window.removeEventListener("pointerup", onUp)
              }
              window.addEventListener("pointermove", onMove)
              window.addEventListener("pointerup", onUp)
            }
          },
          [
            // 底层轨道
            m("",
              {
                style: {
                  position: "relative",
                  width: "100%",
                  height: "" + size.getSize(2) + "rem",
                  borderRadius: "" + size.getSize(8) + "rem",
                  background: trackTone.toHsl(),
                  border: "" + size.getSize(0.25) + "rem solid " + trackTone.border().toHsl(),
                  boxShadow: disabled
                    ? "none"
                    : "inset 0 " + size.getSize(0.5) + "rem " + size.getSize(2) + "rem " + trackTone.shadow().alpha(0.3).toHsl()
                }
              },
              m("",
                {
                  style: {
                    position: "absolute",
                    left: startPct + "%",
                    width: Math.max(0, endPct - startPct) + "%",
                    top: 0,
                    bottom: 0,
                    borderRadius: "" + size.getSize(8) + "rem",
                    background: activeTone.toHsl()
                  }
                }
              )
            ),
            // 起点手柄（仅范围模式）
            range
              ? m("span",
                {
                  style: {
                    position: "absolute",
                    left: startPct + "%",
                    transform: "translateX(-50%)",
                    width: "" + size.getSize(5) + "rem",
                    height: "" + size.getSize(5) + "rem",
                    borderRadius: "50%",
                    background: activeTone.toHsl(),
                    border: "" + size.getSize(0.25) + "rem solid " + activeTone.shadow().toHsl(),
                    boxShadow: disabled
                      ? "none"
                      : "0 0 " + size.getSize(2) + "rem " + activeTone.shadow().alpha(0.3).toHsl(),
                    pointerEvents: "none"
                  }
                }
              )
              : null,
            // 主手柄 / 终点手柄
            m("span",
              {
                style: {
                  position: "absolute",
                  left: endPct + "%",
                  transform: "translateX(-50%)",
                  width: "" + size.getSize(5) + "rem",
                  height: "" + size.getSize(5) + "rem",
                  borderRadius: "50%",
                  background: activeTone.toHsl(),
                  border: "" + size.getSize(0.25) + "rem solid " + activeTone.shadow().toHsl(),
                  boxShadow: disabled
                    ? "none"
                    : "0 0 " + size.getSize(2) + "rem " + activeTone.shadow().alpha(0.3).toHsl(),
                  pointerEvents: "none"
                }
              }
            )
          ]
        ),

        marks.length > 0
          ? m("",
            {
              style: {
                display: "flex",
                justifyContent: "space-between",
                fontSize: "" + size.getSize(3) + "rem",
                color: "inherit",
                opacity: 0.6
              }
            },
            marks.map(mark => m("span", String(mark)))
          )
          : null
      ]
    )
  }
}
