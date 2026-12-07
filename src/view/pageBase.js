import size from "../core/size.js"
import { colorNames } from "../core/colorTable.js"
import Divider from "./common/divider/Divider.js"

// 预览页统一色名顺序，直接取色表全集
export const COLOR_NAMES = colorNames

export const group = (title, description, children) => m("",
  {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "" + size.getSize(3) + "rem"
    }
  },
  [
    m(Divider,
      {
        spacing: 0
      }
    ),
    m("",
      {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: "" + size.getSize(1) + "rem"
        }
      },
      [
        m("",
          {
            style: {
              fontSize: "" + size.getSize(5) + "rem",
              lineHeight: "" + size.getSize(6) + "rem",
              fontWeight: 600,
              color: "inherit"
            }
          },
          title
        ),
        description
          ? m("",
            {
              style: {
                fontSize: "" + size.getSize(3) + "rem",
                lineHeight: "" + size.getSize(4) + "rem",
                color: "inherit",
                opacity: 0.68
              }
            },
            description
          )
          : null
      ]
    ),
    ...children
  ]
)

export const pageShell = (title, subtitle, groups) => m("",
  {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "" + size.getSize(6) + "rem"
    }
  },
  [
    m("",
      {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: "" + size.getSize(2) + "rem"
        }
      },
      [
        m("",
          {
            style: {
              fontSize: "" + size.getSize(7) + "rem",
              lineHeight: "" + size.getSize(8) + "rem",
              fontWeight: 700,
              color: "inherit"
            }
          },
          title
        ),
        subtitle
          ? m("",
            {
              style: {
                fontSize: "" + size.getSize(4) + "rem",
                lineHeight: "" + size.getSize(5) + "rem",
                color: "inherit",
                opacity: 0.72
              }
            },
            subtitle
          )
          : null
      ]
    ),
    ...groups
  ]
)
