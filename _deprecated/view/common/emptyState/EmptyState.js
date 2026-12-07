import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import { getSurfaceTone, isDark } from "../../../core/theme.js"
import Button from "../button/Button.js"

// 空状态占位：柔和无框容器 + 居中引导说明 + 明确操作按钮
export default {
  view: vnode => {
    const {
      title = "暂无内容",
      description = "",
      actionText = "",
      actionColor = "main",
      onAction = null,
      ext = {}
    } = vnode.attrs

    const boxTone = getSurfaceTone(1)
    const badgeTone = getColor(actionColor)

    return m("",
      {
        style: {
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "" + size.getSize(3) + "rem",
          padding: "" + size.getSize(8) + "rem " + size.getSize(6) + "rem",
          borderRadius: "" + size.getSize(8) + "rem",
          background: boxTone.toHsl(),
          color: boxTone.front().toHsl(),
          textAlign: "center"
        },
        ...ext
      },
      [
        m("",
          {
            style: {
              width: "" + size.getSize(12) + "rem",
              height: "" + size.getSize(12) + "rem",
              borderRadius: "50%",
              background: badgeTone.alpha(0.2).toHsl(),
              color: badgeTone.with({ l: isDark() ? 78 : 35 }).toHsl(),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "" + size.getSize(5) + "rem"
            }
          },
          "◌"
        ),
        m("",
          {
            style: {
              fontSize: "" + size.getSize(4.5) + "rem",
              lineHeight: 1.5,
              fontWeight: 600
            }
          },
          title
        ),
        description
          ? m("",
            {
              style: {
                maxWidth: "" + size.getSize(90) + "rem",
                fontSize: "" + size.getSize(3.5) + "rem",
                lineHeight: 1.7,
                color: boxTone.front({ l: isDark() ? 64 : 42 }).toHsl()
              }
            },
            description
          )
          : null,
        actionText
          ? m(Button,
            {
              color: actionColor,
              framed: true,
              onclick: onAction
            },
            actionText
          )
          : null
      ]
    )
  }
}
