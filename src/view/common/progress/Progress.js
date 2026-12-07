import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
// 进度与加载组件：支持线性进度、语义线性进度、SVG 环形进度与旋转加载圈
export default {
  view: vnode => {
    const {
      variant = "linear",
      value = 60,
      color = "main",
      label = "",
      diameterK = 14,
      ext = {}
    } = vnode.attrs

    const pct = Math.max(0, Math.min(100, Number(value) || 0))
    const activeTone = getColor(color)
    const trackTone = getColor("main").grayscale(1)

    if (variant === "circular" || variant === "spinner") {
      const r = 18
      const circ = 2 * Math.PI * r
      const dashOffset = variant === "spinner" ? circ * 0.7 : circ * (1 - pct / 100)

      return m("",
        {
          role: "progressbar",
          "aria-valuenow": variant === "spinner" ? undefined : pct,
          style: {
            position: "relative",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "" + size.getSize(diameterK) + "rem",
            height: "" + size.getSize(diameterK) + "rem"
          },
          ...ext
        },
        [
          m("svg",
            {
              viewBox: "0 0 44 44",
              style: {
                width: "100%",
                height: "100%",
                transform: "rotate(-90deg)"
              }
            },
            [
              m("circle",
                {
                  cx: 22,
                  cy: 22,
                  r,
                  fill: "none",
                  stroke: trackTone.toHsl(),
                  strokeWidth: 4
                }
              ),
              m("circle",
                {
                  cx: 22,
                  cy: 22,
                  r,
                  fill: "none",
                  stroke: activeTone.toHsl(),
                  strokeWidth: 4,
                  strokeLinecap: "round",
                  strokeDasharray: String(circ),
                  strokeDashoffset: String(dashOffset)
                }
              )
            ]
          ),
          variant === "circular"
            ? m("span",
              {
                style: {
                  position: "absolute",
                  fontSize: "" + size.getSize(3) + "rem",
                  fontWeight: 600,
                  color: "inherit"
                }
              },
              pct + "%"
            )
            : null
        ]
      )
    }

    return m("",
      {
        role: "progressbar",
        "aria-valuenow": pct,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        style: {
          display: "flex",
          flexDirection: "column",
          gap: "" + size.getSize(2) + "rem",
          width: "100%",
          maxWidth: "" + size.getSize(130) + "rem"
        },
        ...ext
      },
      [
        label
          ? m("",
            {
              style: {
                display: "flex",
                justifyContent: "space-between",
                fontSize: "" + size.getSize(3) + "rem",
                lineHeight: "" + size.getSize(4) + "rem"
              }
            },
            [
              m("span",
                {
                  style: {
                    color: "inherit"
                  }
                },
                label
              ),
              m("span",
                {
                  style: {
                    color: "inherit",
                    opacity: 0.68
                  }
                },
                pct + "%"
              )
            ]
          )
          : null,
        m("",
          {
            style: {
              width: "100%",
              height: "" + size.getSize(2) + "rem",
              borderRadius: "" + size.getSize(8) + "rem",
              background: trackTone.toHsl(),
              overflow: "hidden"
            }
          },
          m("",
            {
              style: {
                width: pct + "%",
                height: "100%",
                borderRadius: "" + size.getSize(8) + "rem",
                background: activeTone.toHsl(),
                transition: "width 300ms ease"
              }
            }
          )
        )
      ]
    )
  }
}
