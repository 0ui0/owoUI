import size from "../../core/size.js"
import Divider from "../common/divider/Divider.js"
import Surface from "../common/surface/Surface.js"
import { group, pageShell } from "../pageBase.js"

export default {
  view: () => pageShell(
    "分割线 Divider",
    "全站统一 1px（size.getSize(0.25)）动态派生分隔线，支持横向基础线、带文字标签的左中右对齐以及行内竖向分割。",
    [
      group(
        "横向基础与文字标签",
        "align 支持 center / left / right",
        [
          m(Surface,
            { level: 3, padding: 4, style: { display: "flex", flexDirection: "column", gap: "" + size.getSize(2) + "rem" } },
            [
              m("", "上方内容区块：默认横向无文字分割线"),
              m(Divider),
              m("", "中间内容区块：带居中文字标签"),
              m(Divider, { label: "更多高级设置", align: "center" }),
              m("", "左对齐与右对齐标签"),
              m(Divider, { label: "左侧标题", align: "left", color: "main" }),
              m(Divider, { label: "右侧注释", align: "right", color: "blue" })
            ]
          )
        ]
      ),
      group(
        "行内竖向分割",
        "vertical = true 自动拉伸匹配父行高度",
        [
          m(Surface,
            { level: 3, padding: [3, 4], style: { display: "inline-flex", alignItems: "center" } },
            [
              m("span", "概览"),
              m(Divider, { vertical: true }),
              m("span", "组件规范"),
              m(Divider, { vertical: true }),
              m("span", "变更日志"),
              m(Divider, { vertical: true, color: "main" }),
              m("span", "关于")
            ]
          )
        ]
      )
    ]
  )
}
