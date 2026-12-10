import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import Surface from "../surface/Surface.js"
import Button from "../button/Button.js"
import Icon from "../icon/Icon.js"

// 卡片与窗口组件：由 Surface + Button + Icon 原子组合而成，涵盖 window / mini / card 三种形态
export default {
  view: vnode => {
    const {
      variant = "card",
      title = "",
      icon = "edit_note",
      menus = [],
      narrow = false,
      color = "main",
      interactive = false,
      onBack = null,
      onPin = null,
      onFold = null,
      onQuote = null,
      onConfirm = null,
      onMinimize = null,
      onClose = null,
      onclick = null,
      bodyPadding = 4,
      fill = false,
      style = {},
      ext = {}
    } = vnode.attrs

    const renderMenuBtn = menuItem => m(Button,
      {
        size: "mini",
        color: getColor(color).front(),
        variant: "ghost",
        onclick: menuItem.onclick || null
      },
      menuItem.label
    )

    // 1. window 标准浮窗：[[圆角标题栏 Surface] 4px [圆角内容区 Surface]] 嵌在 32px 圆角底座 Surface 内
    if (variant === "window") {
      const headerTone = getColor(color)
      const headerFront = headerTone.front()

      return m(Surface,
        {
          level: 1,
          padding: 1,
          bordered: true,
          shadow: true,
          fill,
          style: {
            display: "flex",
            flexDirection: "column",
            gap: "" + size.getSize(1) + "rem",
            ...(fill ? { overflow: "hidden" } : {})
          },
          ext
        },
        [
          m(Surface,
            {
              color,
              padding: 3,
              style: {
                display: "flex",
                flexDirection: "column",
                gap: "" + size.getSize(2) + "rem",
                flexShrink: 0
              }
            },
            [
              m("",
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
                        display: "flex",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: "" + size.getSize(1) + "rem",
                        minWidth: 0
                      }
                    },
                    [
                      icon
                        ? m("span",
                          {
                            style: {
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              width: "" + size.getSize(7) + "rem",
                              height: "" + size.getSize(7) + "rem",
                              borderRadius: "" + size.getSize(8) + "rem",
                              background: headerFront.alpha(0.12).toHsl(),
                              color: headerFront.toHsl()
                            }
                          },
                          m(Icon, { name: icon, size: 4 })
                        )
                        : null,
                      m("span",
                        {
                          style: {
                            fontSize: "" + size.getSize(4) + "rem",
                            lineHeight: "" + size.getSize(5) + "rem",
                            fontWeight: 600,
                            marginRight: "" + size.getSize(1) + "rem",
                            color: headerTone.front().toHsl(),
                            whiteSpace: "nowrap"
                          }
                        },
                        title
                      ),
                      onPin
                        ? m(Button,
                          {
                            round: true,
                            bordered: true,
                            diameter: 7,
                            color: headerTone.grayscale(0),
                            variant: "solid",
                            onclick: onPin,
                            ext: { "aria-label": "置顶窗口" }
                          },
                          m(Icon, { name: "push_pin", size: 4 })
                        )
                        : null,
                      onFold
                        ? m(Button,
                          {
                            round: true,
                            bordered: true,
                            diameter: 7,
                            color: headerTone.grayscale(0),
                            variant: "solid",
                            onclick: onFold,
                            ext: { "aria-label": "折叠面板" }
                          },
                          m(Icon, { name: "close_fullscreen", size: 4 })
                        )
                        : null,
                      !narrow && menus.length > 0
                        ? m("",
                          {
                            style: {
                              display: "flex",
                              alignItems: "center",
                              gap: "" + size.getSize(1) + "rem",
                              marginLeft: "" + size.getSize(1) + "rem"
                            }
                          },
                          menus.map(renderMenuBtn)
                        )
                        : null
                    ]
                  ),
                  m("",
                    {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "" + size.getSize(1) + "rem",
                        flexShrink: 0
                      }
                    },
                    [
                      onQuote
                        ? m(Button,
                          {
                            round: true,
                            bordered: true,
                            diameter: 7,
                            color: "blue",
                            onclick: onQuote,
                            ext: { "aria-label": "引用" }
                          },
                          m(Icon, { name: "format_quote", size: 4 })
                        )
                        : null,
                      onConfirm
                        ? m(Button,
                          {
                            round: true,
                            bordered: true,
                            diameter: 7,
                            color: "green",
                            onclick: onConfirm,
                            ext: { "aria-label": "确认" }
                          },
                          m(Icon, { name: "check", size: 4 })
                        )
                        : null,
                      onMinimize
                        ? m(Button,
                          {
                            round: true,
                            bordered: true,
                            diameter: 7,
                            color: "purple",
                            onclick: onMinimize,
                            ext: { "aria-label": "最小化" }
                          },
                          m(Icon, { name: "remove", size: 4 })
                        )
                        : null,
                      onClose
                        ? m(Button,
                          {
                            round: true,
                            bordered: true,
                            diameter: 7,
                            color: "red",
                            onclick: onClose,
                            ext: { "aria-label": "关闭" }
                          },
                          m(Icon, { name: "close", size: 4 })
                        )
                        : null
                    ]
                  )
                ]
              ),
              narrow && menus.length > 0
                ? m("",
                  {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: "" + size.getSize(1) + "rem",
                      padding: "" + size.getSize(1) + "rem",
                      borderRadius: "" + size.getSize(8) + "rem",
                      background: headerFront.alpha(0.1).toHsl()
                    }
                  },
                  menus.map(renderMenuBtn)
                )
                : null
            ]
          ),
          m(Surface,
            {
              level: 2,
              padding: bodyPadding,
              style: {
                fontSize: "" + size.getSize(4) + "rem",
                lineHeight: "" + size.getSize(5) + "rem",
                ...(fill
                  ? {
                      flex: "1 1 0",
                      minHeight: 0,
                      display: "flex",
                      flexDirection: "column",
                      overflow: "hidden"
                    }
                  : {})
              }
            },
            vnode.children
          )
        ]
      )
    }

    // 2. mini 迷你浮窗：32px 标题栏向上溢出底部外框上边 50%，外壳与内容区均由 Surface 承载
    if (variant === "mini") {
      return m(Surface,
        {
          level: 1,
          padding: [0, 1, 1],
          bordered: true,
          shadow: true,
          style: {
            width: "fit-content",
            marginTop: "" + size.getSize(4) + "rem",
            display: "flex",
            flexDirection: "column",
            gap: "" + size.getSize(1) + "rem"
          },
          ext
        },
        [
          m(Surface,
            {
              color,
              padding: [0, 3],
              style: {
                position: "relative",
                marginTop: "-" + size.getSize(4) + "rem",
                height: "" + size.getSize(8) + "rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "" + size.getSize(3) + "rem"
              }
            },
            [
              m("",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "" + size.getSize(1) + "rem"
                  }
                },
                [
                  onBack
                    ? m(Button,
                      {
                        round: true,
                        bordered: true,
                        diameter: 5,
                        color: getColor(color).grayscale(0),
                        variant: "solid",
                        onclick: onBack,
                        ext: { "aria-label": "返回上级" }
                      },
                      m(Icon, { name: "chevron_left", size: 3 })
                    )
                    : null,
                  m("span",
                    {
                      style: {
                        fontSize: "" + size.getSize(3) + "rem",
                        lineHeight: "" + size.getSize(4) + "rem",
                        fontWeight: 600,
                        whiteSpace: "nowrap"
                      }
                    },
                    title
                  ),
                  onPin
                    ? m(Button,
                      {
                        round: true,
                        bordered: true,
                        diameter: 5,
                        color: getColor(color).grayscale(0),
                        variant: "solid",
                        onclick: onPin,
                        ext: { "aria-label": "置顶浮窗" }
                      },
                      m(Icon, { name: "push_pin", size: 3 })
                    )
                    : null
                ]
              ),
              (onConfirm || onClose)
                ? m("",
                  {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: "" + size.getSize(1) + "rem",
                      flexShrink: 0
                    }
                  },
                  [
                    onConfirm
                      ? m(Button,
                        {
                          round: true,
                          bordered: true,
                          diameter: 5,
                          color: "green",
                          onclick: onConfirm,
                          ext: { "aria-label": "确认" }
                        },
                        m(Icon, { name: "check", size: 3 })
                      )
                      : null,
                    onClose
                      ? m(Button,
                        {
                          round: true,
                          bordered: true,
                          diameter: 5,
                          color: "red",
                          onclick: onClose,
                          ext: { "aria-label": "关闭" }
                        },
                        m(Icon, { name: "close", size: 3 })
                      )
                      : null
                  ]
                )
                : null
            ]
          ),
          m(Surface,
            {
              level: 2,
              padding: 3
            },
            vnode.children
          )
        ]
      )
    }

    // 3. 常规/操作/交互卡片（由 Surface 原子承载，遵循无边框原则）
    const cardTone = getColor("main").grayscale(3)
    const hoverTone = getColor("main").grayscale(4)

    return m(Surface,
      {
        level: 3,
        padding: 4,
        style: {
          display: "flex",
          flexDirection: "column",
          gap: "" + size.getSize(2) + "rem",
          cursor: interactive ? "pointer" : "default",
          transition: "background-color 200ms ease",
          ...style
        },
        ext: {
          onpointerenter: event => {
            if (!interactive) return
            event.currentTarget.style.background = hoverTone.toHsl()
            event.currentTarget.style.color = hoverTone.front().toHsl()
          },
          onpointerleave: event => {
            if (!interactive) return
            event.currentTarget.style.background = cardTone.toHsl()
            event.currentTarget.style.color = cardTone.front().toHsl()
          },
          onclick: interactive ? onclick : null,
          ...ext
        }
      },
      [
        title
          ? m("",
            {
              style: {
                fontSize: "" + size.getSize(4) + "rem",
                lineHeight: "" + size.getSize(5) + "rem",
                fontWeight: 600,
                color: cardTone.front().toHsl()
              }
            },
            title
          )
          : null,
        vnode.children
      ]
    )
  }
}
