import { getSize } from "../../../core/size.js"
import Surface from "../surface/Surface.js"
import Divider from "../divider/Divider.js"

// 按钮组胶水容器：将一组 Button 编组为同心胶囊底轨或紧凑工具条，支持横纵排布、自动换行与相邻 1px 分隔线
export default {
  view(vnode) {
    const {
      pill = true,
      level = 1,
      bordered = false,
      vertical = false,
      wrap = false,
      block = false,
      gap = 1,
      divider = false,
      style = {},
      ext = {}
    } = vnode.attrs

    if (ext && ext.style) {
      console.warn("[owoUI GlueButtonGroup] 请勿在 ext 中传入 style，请使用声明式接口（内部组合请用 attrs.style）")
    }

    const contentChildren = divider
      ? (Array.isArray(vnode.children) ? vnode.children : [vnode.children])
        .flat()
        .filter(item => item !== null && item !== undefined && item !== false)
        .flatMap((item, idx) => idx === 0
          ? [item]
          : [
            m(
              Divider,
              {
                vertical: !vertical,
                spacing: 0
              }
            ),
            item
          ]
        )
      : vnode.children

    if (pill) {
      return m(
        Surface,
        {
          level,
          padding: 1,
          radius: true,
          bordered,
          style: {
            display: block ? "flex" : "inline-flex",
            flexDirection: vertical ? "column" : "row",
            alignItems: vertical ? "stretch" : "center",
            flexWrap: wrap ? "wrap" : "nowrap",
            width: block ? "100%" : "auto",
            gap: "" + getSize(gap) + "rem",
            ...style
          },
          ext: {
            role: "group",
            ...ext
          }
        },
        contentChildren
      )
    }

    return m(
      "",
      {
        role: "group",
        style: {
          boxSizing: "border-box",
          display: block ? "flex" : "inline-flex",
          flexDirection: vertical ? "column" : "row",
          alignItems: vertical ? "stretch" : "center",
          flexWrap: wrap ? "wrap" : "nowrap",
          width: block ? "100%" : "auto",
          gap: "" + getSize(gap) + "rem",
          ...style
        },
        ...ext
      },
      contentChildren
    )
  }
}
