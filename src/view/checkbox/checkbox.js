import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Checkbox from "../common/checkbox/Checkbox.js"
import data from "./checkboxData.js"

export default {
  view: () => pageShell(
    "复选框 Checkbox",
    "覆盖标准未选、已选中、报错态、禁用态与分组多选五项变体；未选态依赖显性表单边框界定热区，选中态灌入主色并搭配 check 图标。",
    [
      group("基础四态（Standard / Checked / Error / Disabled）", "点击可真实切换勾选状态", [
        m("",
          {
            style: {
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "" + size.getSize(4) + "rem"
            }
          },
          [
            m(Checkbox, { label: "标准未选", checked: data.standard, onchange: v => { data.standard = v } }),
            m(Checkbox, { label: "已选中态", checked: data.checked, onchange: v => { data.checked = v } }),
            m(Checkbox, { label: "必须勾选此协议（报错态）", checked: data.error, error: true, onchange: v => { data.error = v } }),
            m(Checkbox, { label: "禁用已选", checked: true, disabled: true })
          ]
        )
      ]),

      group("分组多选（Checkbox Group）", "已选：" + (data.groupValues.join(" / ") || "无"), [
        m("",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "" + size.getSize(2.5) + "rem"
            }
          },
          data.groupOptions.map(opt => m(Checkbox,
            {
              label: opt.label,
              checked: data.groupValues.includes(opt.key),
              onchange: next => {
                data.groupValues = next
                  ? [...data.groupValues, opt.key]
                  : data.groupValues.filter(k => k !== opt.key)
              }
            }
          ))
        )
      ])
    ]
  )
}
