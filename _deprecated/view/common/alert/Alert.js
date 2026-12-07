import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import { isDark } from "../../../core/theme.js"

// 行内提示横幅：遵循边框三原则，无外框，纯粹依托语义柔底色块与同族文字承载信息
export default {
  view: vnode => {
    const {
      color = "blue",
      title = "",
      description = "",
      ext = {}
    } = vnode.attrs

    const tone = getColor(color)
    const bgColor = tone.alpha(isDark() ? 0.2 : 0.16)
    const fgColor = tone.with({ l: isDark() ? 82 : 30 })

    return m("",
      {
        role: color === "red" ? "alert" : "status",
        style: {
          display: "flex",
          alignItems: "flex-start",
          gap: "" + size.getSize(3) + "rem",
          padding: "" + size.getSize(3) + "rem " + size.getSize(4) + "rem",
          borderRadius: "" + size.getSize(8) + "rem",
          background: bgColor.toHsl(),
          color: fgColor.toHsl()
        },
        ...ext
      },
      [
        m("",
          {
            style: {
              width: "" + size.getSize(2.5) + "rem",
              height: "" + size.getSize(2.5) + "rem",
              borderRadius: "50%",
              background: tone.toHsl(),
              marginTop: "" + size.getSize(1.5) + "rem",
              flexShrink: 0
            }
          }
        ),
        m("",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "" + size.getSize(0.5) + "rem",
              minWidth: 0
            }
          },
          [
            title
              ? m("",
                {
                  style: {
                    fontSize: "" + size.getSize(3.5) + "rem",
                    lineHeight: 1.6,
                    fontWeight: 600
                  }
                },
                title
              )
              : null,
            description
              ? m("",
                {
                  style: {
                    fontSize: "" + size.getSize(3.25) + "rem",
                    lineHeight: 1.6,
                    opacity: 0.88
                  }
                },
                description
              )
              : null,
            vnode.children
          ]
        )
      ]
    )
  }
}
