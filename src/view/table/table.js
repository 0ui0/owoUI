import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Table from "../common/table/Table.js"
import Badge from "../common/badge/Badge.js"
import Icon from "../common/icon/Icon.js"
import data from "./tableData.js"

const COLUMNS = [
  { key: "name", title: "模块名称", sortable: true },
  { key: "category", title: "所属分类" },
  {
    key: "status",
    title: "当前状态",
    render: row => m(Badge, { color: row.statusColor, variant: "soft", dot: true }, row.statusText)
  },
  {
    key: "updated",
    title: "最近更新",
    render: row => m("span",
      {
        style: {
          display: "inline-flex",
          alignItems: "center",
          gap: "" + size.getSize(1) + "rem",
          opacity: 0.75
        }
      },
      [
        m(Icon, { name: "schedule", size: 4 }),
        m("span", row.updated)
      ]
    )
  }
]

export default {
  view: () => pageShell(
    "数据表格 Table",
    "覆盖标准数据表与可勾选数据表两项变体，复用 Checkbox 与 Badge 组件，无浓重竖向框线。",
    [
      group("standard · 标准数据表格", "清晰的列头层次与悬停行反馈", [
        m(Table, { columns: COLUMNS, rows: data.rows })
      ]),
      group("selectable · 可勾选数据表格", "已勾选行：" + (data.selectedKeys.join(", ") || "无"), [
        m(Table, {
          columns: COLUMNS,
          rows: data.rows,
          selectable: true,
          selectedKeys: data.selectedKeys,
          onSelectChange: next => { data.selectedKeys = next }
        })
      ])
    ]
  )
}
