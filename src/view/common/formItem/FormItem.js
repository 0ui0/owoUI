import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"

// 表单项包装器原子组件：支持 vertical（上下排布）与 auto/row/horizontal（宽屏 iOS 单行，窄屏自动折行且右侧控件继续右对齐）
export default {
  view: vnode => {
    const {
      label = "",
      required = false,
      status = null,
      hint = "",
      error = "",
      extra = null,
      layout = "vertical",
      controlWidthK = null,
      ext = {}
    } = vnode.attrs

    const errTone = getColor("red")
    const isAutoRowBool = layout === "auto" || layout === "row" || layout === "horizontal"

    if (isAutoRowBool) {
      return m("",
        {
          style: {
            display: "flex",
            flexDirection: "column",
            gap: "" + size.getSize(1) + "rem",
            width: "100%"
          },
          ...ext
        },
        [
          m("",
            {
              style: {
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "" + size.getSize(2) + "rem " + size.getSize(3) + "rem",
                width: "100%",
                minHeight: "" + size.getSize(9) + "rem"
              }
            },
            [
              m("",
                {
                  style: {
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "" + size.getSize(2) + "rem",
                    flexShrink: 0,
                    maxWidth: "100%"
                  }
                },
                [
                  label
                    ? m("label",
                      {
                        style: {
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "" + size.getSize(1) + "rem",
                          fontSize: "" + size.getSize(4) + "rem",
                          lineHeight: "" + size.getSize(5) + "rem",
                          fontWeight: 500,
                          color: "inherit",
                          whiteSpace: "nowrap"
                        }
                      },
                      [
                        m("span", label),
                        required
                          ? m("span",
                            {
                              "aria-hidden": "true",
                              style: {
                                color: errTone.toHsl(),
                                fontWeight: 700
                              }
                            },
                            "*"
                          )
                          : null
                      ]
                    )
                    : null,
                  status || null
                ]
              ),
              m("",
                {
                  style: {
                    flex: controlWidthK ? "0 1 " + size.getSize(controlWidthK) + "rem" : "0 1 auto",
                    width: controlWidthK ? "" + size.getSize(controlWidthK) + "rem" : "auto",
                    maxWidth: "100%",
                    marginLeft: "auto",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    gap: "" + size.getSize(2) + "rem"
                  }
                },
                [
                  extra
                    ? m("span",
                      {
                        style: {
                          fontSize: "" + size.getSize(3) + "rem",
                          lineHeight: "" + size.getSize(4) + "rem",
                          color: "inherit",
                          opacity: 0.56,
                          whiteSpace: "nowrap"
                        }
                      },
                      extra
                    )
                    : null,
                  vnode.children
                ]
              )
            ]
          ),
          error
            ? m("",
              {
                role: "alert",
                style: {
                  fontSize: "" + size.getSize(3) + "rem",
                  lineHeight: "" + size.getSize(4) + "rem",
                  color: errTone.toHsl(),
                  textAlign: "right"
                }
              },
              error
            )
            : hint
              ? m("",
                {
                  style: {
                    fontSize: "" + size.getSize(3) + "rem",
                    lineHeight: "" + size.getSize(4) + "rem",
                    color: "inherit",
                    opacity: 0.58
                  }
                },
                hint
              )
              : null
        ]
      )
    }

    const labelNode = (label || status || extra)
      ? m("",
        {
          style: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "" + size.getSize(2) + "rem"
          }
        },
        [
          m("",
            {
              style: {
                display: "inline-flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "" + size.getSize(2) + "rem",
                minWidth: 0
              }
            },
            [
              label
                ? m("label",
                  {
                    style: {
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "" + size.getSize(1) + "rem",
                      fontSize: "" + size.getSize(3) + "rem",
                      lineHeight: "" + size.getSize(4) + "rem",
                      fontWeight: 500,
                      color: "inherit",
                      opacity: 0.84
                    }
                  },
                  [
                    m("span", label),
                    required
                      ? m("span",
                        {
                          "aria-hidden": "true",
                          style: {
                            color: errTone.toHsl(),
                            fontWeight: 700
                          }
                        },
                        "*"
                      )
                      : null
                  ]
                )
                : null,
              status || null
            ]
          ),
          extra
            ? m("",
              {
                style: {
                  fontSize: "" + size.getSize(3) + "rem",
                  lineHeight: "" + size.getSize(4) + "rem",
                  color: "inherit",
                  opacity: 0.62,
                  flexShrink: 0
                }
              },
              extra
            )
            : null
        ]
      )
      : null

    const controlNode = m("",
      {
        style: {
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          gap: "" + size.getSize(1) + "rem"
        }
      },
      [
        vnode.children,
        error
          ? m("",
            {
              role: "alert",
              style: {
                fontSize: "" + size.getSize(3) + "rem",
                lineHeight: "" + size.getSize(4) + "rem",
                color: errTone.toHsl()
              }
            },
            error
          )
          : hint
            ? m("",
              {
                style: {
                  fontSize: "" + size.getSize(3) + "rem",
                  lineHeight: "" + size.getSize(4) + "rem",
                  color: "inherit",
                  opacity: 0.62
                }
              },
              hint
            )
            : null
      ]
    )

    return m("",
      {
        style: {
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          gap: "" + size.getSize(2) + "rem",
          width: "100%"
        },
        ...ext
      },
      [
        labelNode,
        controlNode
      ]
    )
  }
}
