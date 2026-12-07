import size from "../../../core/size.js"
import { getSurfaceTone, isDark } from "../../../core/theme.js"

// 折叠面板：遵循边框三原则，无冗余外框，依靠表面明度阶梯区分折叠与展开态
export default {
  view: vnode => {
    const {
      items = [],
      openKeys = [],
      ontoggle = null,
      ext = {}
    } = vnode.attrs

    const cardTone = getSurfaceTone(2)
    const activeCardTone = getSurfaceTone(3)

    return m("",
      {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: "" + size.getSize(2) + "rem"
        },
        ...ext
      },
      items.map(item => {
        const opened = openKeys.includes(item.key)
        const tone = opened ? activeCardTone : cardTone

        return m("",
          {
            style: {
              borderRadius: "" + size.getSize(8) + "rem",
              background: tone.toHsl(),
              color: tone.front().toHsl(),
              overflow: "hidden"
            }
          },
          [
            m("button",
              {
                type: "button",
                "aria-expanded": String(opened),
                style: {
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "" + size.getSize(2) + "rem",
                  padding: "" + size.getSize(3) + "rem " + size.getSize(4) + "rem",
                  border: "none",
                  background: "none",
                  color: tone.front().toHsl(),
                  fontSize: "" + size.getSize(3.5) + "rem",
                  lineHeight: 1.6,
                  fontWeight: 600,
                  cursor: "pointer",
                  textAlign: "left"
                },
                onclick: () => {
                  if (ontoggle) ontoggle(item.key)
                }
              },
              [
                m("span", item.title),
                m("span",
                  {
                    style: {
                      fontSize: "" + size.getSize(3) + "rem",
                      opacity: 0.72
                    }
                  },
                  opened ? "收起" : "展开"
                )
              ]
            ),
            opened
              ? m("",
                {
                  style: {
                    padding: "0 " + size.getSize(4) + "rem " + size.getSize(3.5) + "rem",
                    fontSize: "" + size.getSize(3.5) + "rem",
                    lineHeight: 1.8,
                    color: tone.front({ l: isDark() ? 66 : 38 }).toHsl()
                  }
                },
                item.content
              )
              : null
          ]
        )
      })
    )
  }
}
