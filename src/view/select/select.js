import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Select from "../common/select/Select.js"
import data from "./selectData.js"

export default {
  view: () => pageShell(
    "下拉选择 Select",
    "遵循「所有弹出层统一采用窗口实现」铁律：36px 定高触发器与输入框绝对齐平，点击后展开迷你窗口（Card variant=\"mini\"）承接选项列表。",
    [
      group("迷你窗口下拉选择变体", "标准态 / 禁用态 / 自定义窗口标题", [
        m("",
          {
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(" + size.getSize(64) + "rem, 1fr))",
              gap: "" + size.getSize(4) + "rem",
              alignItems: "start"
            }
          },
          [
            m(Select,
              {
                label: "界面语言",
                options: data.langOptions,
                value: data.nativeValue,
                onchange: val => { data.nativeValue = val }
              }
            ),
            m(Select,
              {
                label: "默认通道（禁用态）",
                disabled: true,
                options: data.langOptions,
                value: "zh"
              }
            ),
            m(Select,
              {
                label: "控件密度",
                title: "选择界面密度",
                options: data.densityOptions,
                value: data.customValue,
                onchange: val => { data.customValue = val }
              }
            )
          ]
        )
      ])
    ]
  )
}
