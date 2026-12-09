import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import Surface from "../surface/Surface.js"
import Checkbox from "../checkbox/Checkbox.js"
import Icon from "../icon/Icon.js"

// 数据表格组件：无浓重网格框线，依托表头/表体明度差与极轻行线区分层次，支持可选复选框列
export default {
  view: vnode => {
    const {
      columns = [],
      rows = [],
      selectable = false,
      selectedKeys = [],
      onSelectChange = null,
      level = 3,
      ext = {}
    } = vnode.attrs

    const wrapTone = getColor("main").grayscale(level)
    const headTone = getColor("main")
    const hoverTone = getColor("main").grayscale(Math.min(4, level + 1))
    const lineTone = wrapTone.front().alpha(0.1)
    const mainTone = getColor("main")
    const allChecked = rows.length > 0 && rows.every(row => selectedKeys.includes(row.key))

    return m(Surface,
      {
        level,
        padding: 0,
        style: {
          width: "100%",
          overflowX: "auto"
        },
        ext
      },
      m("table",
        {
          style: {
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "" + size.getSize(4) + "rem",
            lineHeight: "" + size.getSize(5) + "rem"
          }
        },
        [
          m("thead",
            m("tr",
              {
                style: {
                  background: headTone.toHsl(),
                  color: headTone.front().toHsl()
                }
              },
              [
                selectable
                  ? m("th",
                    {
                      scope: "col",
                      style: {
                        padding: "" + size.getSize(3) + "rem " + size.getSize(4) + "rem",
                        textAlign: "left",
                        width: "" + size.getSize(10) + "rem"
                      }
                    },
                    m(
                      Checkbox,
                      {
                        checked: allChecked,
                        onchange: event => {
                          if (!onSelectChange) return
                          onSelectChange(event.target.checked ? rows.map(r => r.key) : [])
                        }
                      }
                    )
                  )
                  : null,
                ...columns.map(col => m("th",
                  {
                    scope: "col",
                    style: {
                      padding: "" + size.getSize(3) + "rem " + size.getSize(4) + "rem",
                      textAlign: "left",
                      fontSize: "" + size.getSize(3) + "rem",
                      fontWeight: 600,
                      whiteSpace: "nowrap"
                    }
                  },
                  m("span",
                    {
                      style: {
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "" + size.getSize(1) + "rem"
                      }
                    },
                    [
                      m("span", col.title),
                      col.sortable ? m(Icon, { name: "arrow_upward", size: 3 }) : null
                    ]
                  )
                ))
              ]
            )
          ),
          m("tbody",
            rows.map(row => {
              const checked = selectedKeys.includes(row.key)
              return m("tr",
                {
                  style: {
                    borderTop: "" + size.getSize(0.25) + "rem solid " + lineTone.toHsl(),
                    background: checked ? mainTone.alpha(0.14).toHsl() : "none",
                    transition: "background-color 200ms ease"
                  },
                  onpointerenter: event => {
                    if (checked) return
                    event.currentTarget.style.background = hoverTone.toHsl()
                  },
                  onpointerleave: event => {
                    if (checked) return
                    event.currentTarget.style.background = "none"
                  }
                },
                [
                  selectable
                    ? m("td",
                      {
                        style: {
                          padding: "" + size.getSize(3) + "rem " + size.getSize(4) + "rem"
                        }
                      },
                      m(
                        Checkbox,
                        {
                          checked,
                          onchange: event => {
                            if (!onSelectChange) return
                            onSelectChange(
                              event.target.checked
                                ? [...selectedKeys, row.key]
                                : selectedKeys.filter(k => k !== row.key)
                            )
                          }
                        }
                      )
                    )
                    : null,
                  ...columns.map(col => m("td",
                    {
                      style: {
                        padding: "" + size.getSize(3) + "rem " + size.getSize(4) + "rem",
                        whiteSpace: "nowrap"
                      }
                    },
                    col.render ? col.render(row) : row[col.key]
                  ))
                ]
              )
            })
          )
        ]
      )
    )
  }
}
