import size from "../../../core/size.js"
import Surface from "../surface/Surface.js"
import Button from "../button/Button.js"
import Icon from "../icon/Icon.js"

// 提示气泡组件：由 Surface + Button 原子组合而成
export default {
  view: vnode => {
    const {
      text = "",
      dismissible = false,
      onClose = null,
      ext = {}
    } = vnode.attrs

    return m(Surface,
      {
        level: 4,
        padding: [2, 3],
        style: {
          display: "inline-flex",
          alignItems: "center",
          gap: "" + size.getSize(2) + "rem",
          fontSize: "" + size.getSize(3) + "rem",
          lineHeight: "" + size.getSize(4) + "rem"
        },
        ext: {
          role: "tooltip",
          ...ext
        }
      },
      [
        m("span", text || vnode.children),
        dismissible
          ? m(Button,
            {
              size: "mini",
              round: true,
              diameter: 5,
              color: "gray",
              variant: "soft",
              bordered: true,
              onclick: onClose,
              ext: { "aria-label": "关闭提示气泡" }
            },
            m(Icon, { name: "close", size: 3 })
          )
          : null
      ]
    )
  }
}
