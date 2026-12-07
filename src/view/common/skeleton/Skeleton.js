import getColor from "../../../core/colorTable.js"
import size from "../../../core/size.js"
// 骨架屏占位组件：无多余外框，支持 circle / text / card 三种占位形态
export default {
  view: vnode => {
    const {
      variant = "text",
      width = "100%",
      heightK = 4,
      diameterK = 12,
      ext = {}
    } = vnode.attrs

    const boneTone = getColor("main").grayscale(1)
    const cardTone = getColor("main").grayscale(3)

    if (variant === "circle") {
      return m("",
        {
          "aria-hidden": "true",
          style: {
            width: "" + size.getSize(diameterK) + "rem",
            height: "" + size.getSize(diameterK) + "rem",
            borderRadius: "50%",
            background: boneTone.toHsl(),
            flexShrink: 0
          },
          ...ext
        }
      )
    }

    if (variant === "card") {
      return m("",
        {
          "aria-hidden": "true",
          style: {
            display: "flex",
            flexDirection: "column",
            gap: "" + size.getSize(3) + "rem",
            padding: "" + size.getSize(4) + "rem",
            borderRadius: "" + size.getSize(8) + "rem",
            background: cardTone.toHsl(),
            width: typeof width === "number" ? "" + size.getSize(width) + "rem" : width
          },
          ...ext
        },
        [
          m("",
            {
              style: {
                display: "flex",
                alignItems: "center",
                gap: "" + size.getSize(3) + "rem"
              }
            },
            [
              m("",
                {
                  style: {
                    width: "" + size.getSize(10) + "rem",
                    height: "" + size.getSize(10) + "rem",
                    borderRadius: "50%",
                    background: boneTone.toHsl(),
                    flexShrink: 0
                  }
                }
              ),
              m("",
                {
                  style: {
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: "" + size.getSize(2) + "rem"
                  }
                },
                [
                  m("", { style: { width: "55%", height: "" + size.getSize(4) + "rem", borderRadius: "" + size.getSize(8) + "rem", background: boneTone.toHsl() } }),
                  m("", { style: { width: "35%", height: "" + size.getSize(3) + "rem", borderRadius: "" + size.getSize(8) + "rem", background: boneTone.toHsl() } })
                ]
              )
            ]
          ),
          m("", { style: { width: "100%", height: "" + size.getSize(3) + "rem", borderRadius: "" + size.getSize(8) + "rem", background: boneTone.toHsl() } }),
          m("", { style: { width: "82%", height: "" + size.getSize(3) + "rem", borderRadius: "" + size.getSize(8) + "rem", background: boneTone.toHsl() } })
        ]
      )
    }

    return m("",
      {
        "aria-hidden": "true",
        style: {
          width: typeof width === "number" ? "" + size.getSize(width) + "rem" : width,
          height: "" + size.getSize(heightK) + "rem",
          borderRadius: "" + size.getSize(8) + "rem",
          background: boneTone.toHsl()
        },
        ...ext
      }
    )
  }
}
