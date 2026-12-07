import getColor from "../../../core/colorTable.js"
import size from "../../../core/size.js"
import Surface from "../surface/Surface.js"
import Icon from "../icon/Icon.js"

// 折叠面板组件：底板由 Surface 原子承载，依托灰阶明度区分折叠与展开态
export default {
  view: vnode => {
    const {
      items = [],
      openKeys = [],
      ontoggle = null,
      ext = {}
    } = vnode.attrs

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
        const level = opened ? 4 : 3
        const tone = getColor("main").grayscale(level)

        return m(Surface,
          {
            level,
            padding: 0,
            style: {
              overflow: "hidden",
              transition: "background-color 200ms ease"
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
                  border: "" + size.getSize(0.25) + "rem solid transparent",
                  background: "none",
                  color: tone.front().toHsl(),
                  fontSize: "" + size.getSize(4) + "rem",
                  lineHeight: "" + size.getSize(5) + "rem",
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
                      display: "inline-flex",
                      transform: opened ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 200ms ease"
                    }
                  },
                  m(Icon, { name: "expand_more", size: 5 })
                )
              ]
            ),
            opened
              ? m("",
                {
                  style: {
                    padding: "0 " + size.getSize(4) + "rem " + size.getSize(4) + "rem",
                    fontSize: "" + size.getSize(4) + "rem",
                    lineHeight: "" + size.getSize(5) + "rem",
                    color: tone.front().alpha(0.76).toHsl()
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
