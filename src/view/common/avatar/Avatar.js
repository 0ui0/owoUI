import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import Icon from "../icon/Icon.js"

const SIZE_MAP = {
  mini: { boxK: 6, fontK: 3, iconK: 4, dotK: 2 },
  small: { boxK: 8, fontK: 3, iconK: 4, dotK: 2 },
  medium: { boxK: 10, fontK: 4, iconK: 5, dotK: 3 },
  large: { boxK: 14, fontK: 5, iconK: 7, dotK: 3 }
}

const getInitials = name => {
  const clean = String(name || "").trim()
  if (!clean) return ""
  const parts = clean.split(/\s+/)
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase()
  }
  return clean.slice(0, 2).toUpperCase()
}

// 正圆头像原子组件：50% 圆角，支持图片、姓名首字回退、图标回退与可选在线状态角标
export default {
  view: vnode => {
    const {
      src = "",
      alt = "",
      name = "",
      icon = "person",
      size: sizeName = "medium",
      sizeK = null,
      color = "main",
      bordered = false,
      status = "",
      ext = {}
    } = vnode.attrs

    const spec = SIZE_MAP[sizeName] || SIZE_MAP.medium
    const boxK = sizeK !== null ? sizeK : spec.boxK
    const tone = getColor(color)
    const surfaceBg = getColor("main").grayscale(2)
    const initials = getInitials(name)

    return m("span",
      {
        style: {
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: "" + size.getSize(boxK) + "rem",
          height: "" + size.getSize(boxK) + "rem",
          flexShrink: 0
        },
        ...ext
      },
      [
        m("span",
          {
            style: {
              boxSizing: "border-box",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              overflow: "hidden",
              background: tone.toHsl(),
              color: tone.front().toHsl(),
              fontSize: "" + size.getSize(spec.fontK) + "rem",
              lineHeight: "" + size.getSize(spec.fontK + 1) + "rem",
              fontWeight: 600,
              userSelect: "none",
              ...(bordered ? { border: "" + size.getSize(0.25) + "rem solid " + tone.shadow().toHsl() } : {})
            }
          },
          src
            ? m("img",
              {
                src,
                alt: alt || name || "头像",
                style: {
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block"
                }
              }
            )
            : initials
              ? initials
              : m(Icon, { name: icon, size: spec.iconK, color: tone.front().toHsl() })
        ),
        status
          ? m("span",
            {
              "aria-label": "状态指示",
              style: {
                boxSizing: "border-box",
                position: "absolute",
                right: 0,
                bottom: 0,
                width: "" + size.getSize(spec.dotK) + "rem",
                height: "" + size.getSize(spec.dotK) + "rem",
                borderRadius: "50%",
                background: getColor(status).toHsl(),
                border: "" + size.getSize(0.25) + "rem solid " + surfaceBg.toHsl()
              }
            }
          )
          : null
      ]
    )
  }
}
