import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Badge from "../common/badge/Badge.js"
import data from "./badgeData.js"

export default {
  view: () => pageShell(
    "徽章与状态 Badge & Status",
    "承载计数提醒与运行状态，严格遵循无边框原则，通过实底与柔底色块配合前置圆点呈现信息。",
    [
      group("计数徽章与纯圆点指示", "数字计数、告警高优计数与状态圆点", [
        m("",
          {
            style: {
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "" + size.getSize(2.5) + "rem"
            }
          },
          [
            m(Badge, { color: "gray" }, "12"),
            m(Badge, { color: "main" }, "99+"),
            m(Badge, { color: "red" }, "3 条告警"),
            m(Badge, { color: "green", onlyDot: true }),
            m(Badge, { color: "yellow", onlyDot: true }),
            m(Badge, { color: "red", onlyDot: true })
          ]
        )
      ]),

      group("语义状态标签（带前置圆点）", "柔底色块配同色相文字与高对比状态圆点", [
        m("",
          {
            style: {
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "" + size.getSize(2) + "rem"
            }
          },
          data.statuses.map(item => m(Badge,
            {
              color: item.color,
              variant: "soft",
              dot: true
            },
            item.text
          ))
        )
      ])
    ]
  )
}
