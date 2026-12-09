import { getSize } from "../../../core/size.js"
import Surface from "../surface/Surface.js"
import Divider from "../divider/Divider.js"
import Typography from "../typography/Typography.js"

// 表单分组胶水容器：iOS 风格分组卡片，承接可选顶部组标题、Level 3 圆角卡片、行间自动 1px 分隔线与底部说明
export default {
  view(vnode) {
    const {
      title = "",
      extra = null,
      footer = "",
      level = 3,
      divider = true,
      bordered = false,
      gap = 2,
      style = {},
      ext = {}
    } = vnode.attrs

    if (ext && ext.style) {
      console.warn("[owoUI GlueFormGroup] 请勿在 ext 中传入 style，请使用声明式接口（内部组合请用 attrs.style）")
    }

    const itemsArr = (Array.isArray(vnode.children) ? vnode.children : [vnode.children])
      .flat()
      .filter(item => item !== null && item !== undefined && item !== false)
    const cardChildren = divider
      ? itemsArr.flatMap((item, idx) => idx === 0
        ? [item]
        : [
          m(
            Divider,
            {
              spacing: 0
            }
          ),
          item
        ]
      )
      : itemsArr

    return m(
      "",
      {
        role: "group",
        style: {
          display: "flex",
          flexDirection: "column",
          gap: "" + getSize(2) + "rem",
          width: "100%",
          ...style
        },
        ...ext
      },
      [
        title || extra
          ? m(
            "",
            {
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "" + getSize(2) + "rem",
                padding: "0 " + getSize(4) + "rem"
              }
            },
            [
              title
                ? m(
                  Typography,
                  {
                    scale: "labelSm",
                    muted: true
                  },
                  title
                )
                : null,
              extra
            ]
          )
          : null,
        m(
          Surface,
          {
            level,
            padding: [3, 4],
            radius: true,
            bordered,
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "" + getSize(gap) + "rem",
              width: "100%"
            }
          },
          cardChildren
        ),
        footer
          ? m(
            "",
            {
              style: {
                padding: "0 " + getSize(4) + "rem"
              }
            },
            m(
              Typography,
              {
                scale: "labelSm",
                muted: true
              },
              footer
            )
          )
          : null
      ]
    )
  }
}
