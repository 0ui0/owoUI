import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import Surface from "../surface/Surface.js"
import Avatar from "../avatar/Avatar.js"
import Button from "../button/Button.js"
import Icon from "../icon/Icon.js"

// 空状态占位组件：由 Surface + Avatar + Button 原子组合而成
export default {
  view: vnode => {
    const {
      icon = "folder_open",
      title = "暂无内容",
      description = "",
      actionText = "",
      actionIcon = "",
      actionColor = "main",
      onAction = null,
      ext = {}
    } = vnode.attrs

    const boxTone = getColor("main").grayscale(3)

    return m(Surface,
      {
        level: 3,
        padding: [8, 6],
        style: {
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "" + size.getSize(3) + "rem",
          textAlign: "center"
        },
        ext
      },
      [
        m(Avatar, { size: "large", icon, color: actionColor }),
        m("",
          {
            style: {
              fontSize: "" + size.getSize(5) + "rem",
              lineHeight: "" + size.getSize(6) + "rem",
              fontWeight: 600
            }
          },
          title
        ),
        description
          ? m("",
            {
              style: {
                maxWidth: "" + size.getSize(92) + "rem",
                fontSize: "" + size.getSize(4) + "rem",
                lineHeight: "" + size.getSize(5) + "rem",
                color: boxTone.front().alpha(0.7).toHsl()
              }
            },
            description
          )
          : null,
        actionText
          ? m(Button,
            {
              color: actionColor,
              onclick: onAction
            },
            [
              actionIcon ? m(Icon, { name: actionIcon, size: 4 }) : null,
              m("span", actionText)
            ]
          )
          : null
      ]
    )
  }
}
