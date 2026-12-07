import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import Card from "../card/Card.js"

// 弹窗与侧边抽屉组件：复用浮窗深色压边结构，搭配纯半透遮罩（严禁 backdrop-filter 高斯模糊）
export default {
  view: vnode => {
    const {
      open = false,
      title = "窗口",
      icon = "",
      color = "main",
      drawer = false,
      widthK = 110,
      bodyPadding = 4,
      onConfirm = null,
      onClose = null,
      ext = {}
    } = vnode.attrs

    if (!open) return null

    return m("",
      {
        role: "dialog",
        "aria-modal": "true",
        style: {
          position: "fixed",
          inset: 0,
          zIndex: 99,
          background: getColor("black").alpha(0.45).toHsl(),
          display: "flex",
          alignItems: drawer ? "stretch" : "center",
          justifyContent: drawer ? "flex-end" : "center",
          padding: "" + size.getSize(4) + "rem"
        },
        onclick: event => {
          if (event.target === event.currentTarget && onClose) {
            onClose()
          }
        },
        ...ext
      },
      m("",
        {
          style: {
            width: "100%",
            maxWidth: "" + size.getSize(drawer ? 88 : widthK) + "rem",
            display: "flex",
            flexDirection: "column"
          }
        },
        m(Card,
          {
            variant: "window",
            title,
            icon,
            color,
            bodyPadding,
            onConfirm,
            onClose
          },
          vnode.children
        )
      )
    )
  }
}
