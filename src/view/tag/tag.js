import size from "../../core/size.js"
import Tag from "../common/tag/Tag.js"
import Button from "../common/button/Button.js"
import { COLOR_NAMES, group, pageShell } from "../pageBase.js"

const INITIAL_TAGS = [
  { id: "ui", label: "胶囊规范", color: "main", icon: "palette" },
  { id: "mithril", label: "Mithril.js", color: "blue", icon: "code" },
  { id: "grid", label: "4px 整数网格", color: "green", icon: "grid_4x4" },
  { id: "theme", label: "深浅自适应", color: "purple", icon: "contrast" },
  { id: "warn", label: "实验特性", color: "orange", icon: "science" }
]

export default () => {
  let activeTags = INITIAL_TAGS.slice()
  let selectedId = "ui"

  return {
    view: () => pageShell(
      "轻量标签 Tag",
      "严格单行定高（mini 24px / small 32px），专攻分类标记、可关闭筛选条件与前置图标胶囊，与状态徽章 Badge 职责分明。",
      [
        group(
          "三种变体与两档定高",
          "soft（默认浅底） · solid（实心） · outline（1px 描边）",
          [
            m("",
              { style: { display: "flex", flexWrap: "wrap", gap: "" + size.getSize(2) + "rem", alignItems: "center" } },
              [
                m(Tag, { variant: "soft", color: "main" }, "浅底迷你 24px"),
                m(Tag, { variant: "solid", color: "main" }, "实心迷你 24px"),
                m(Tag, { variant: "outline", color: "main" }, "描边迷你 24px"),
                m(Tag, { variant: "soft", size: "small", color: "blue", icon: "sell" }, "浅底小号 32px"),
                m(Tag, { variant: "solid", size: "small", color: "green", icon: "verified" }, "实心小号 32px"),
                m(Tag, { variant: "outline", size: "small", color: "red", disabled: true }, "禁用标签")
              ]
            )
          ]
        ),
        group(
          "可关闭与点选筛选交互",
          "点击标签切换选中态，点击右侧 × 移除标签",
          [
            m("",
              { style: { display: "flex", flexWrap: "wrap", gap: "" + size.getSize(2) + "rem", alignItems: "center" } },
              [
                m("",
                  { style: { display: "contents" } },
                  activeTags.map(item => m(Tag,
                    {
                      key: item.id,
                      size: "small",
                      color: item.color,
                      icon: item.icon,
                      variant: selectedId === item.id ? "solid" : "soft",
                      closable: true,
                      onclick: () => { selectedId = item.id },
                      onClose: () => {
                        activeTags = activeTags.filter(t => t.id !== item.id)
                      }
                    },
                    item.label
                  ))
                ),
                activeTags.length < INITIAL_TAGS.length
                  ? m(Button,
                    {
                      size: "mini",
                      variant: "soft",
                      color: "gray",
                      onclick: () => { activeTags = INITIAL_TAGS.slice() }
                    },
                    "恢复全部"
                  )
                  : null
              ]
            )
          ]
        ),
        group(
          "11 语义色全览",
          "默认实心（solid）配同族高对比前景色，并附浅底（soft）对照",
          [
            m("",
              { style: { display: "flex", flexWrap: "wrap", gap: "" + size.getSize(2) + "rem" } },
              COLOR_NAMES.map(name => m(Tag, { color: name, variant: "solid" }, name))
            ),
            m("",
              { style: { display: "flex", flexWrap: "wrap", gap: "" + size.getSize(2) + "rem" } },
              COLOR_NAMES.map(name => m(Tag, { color: name, variant: "soft" }, name))
            )
          ]
        )
      ]
    )
  }
}
