import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Tooltip from "../common/tooltip/Tooltip.js"
import Button from "../common/button/Button.js"
import Icon from "../common/icon/Icon.js"
import data from "./tooltipData.js"

export default {
  view: () => pageShell(
    "提示气泡 Tooltip",
    "覆盖标准提示气泡与可关闭说明气泡两项变体，依托高明度差与轻量阴影脱离底层，不加冗余边框。",
    [
      group("standard & dismissible · 静态与可关闭气泡", "支持一键关闭与重新唤起", [
        m("",
          {
            style: {
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "" + size.getSize(3) + "rem"
            }
          },
          [
            m(Button, { round: true, diameter: 7, color: "gray" }, m(Icon, { name: "help", size: 4 })),
            m(Tooltip, { text: "快捷键 ⌘K 可快速打开命令面板" }),
            data.showDismissible
              ? m(Tooltip, { text: "新功能：现已支持主色微染联动", dismissible: true, onClose: () => { data.showDismissible = false } })
              : m(Button, { size: "small", color: "main", onclick: () => { data.showDismissible = true } }, "重新显示气泡")
          ]
        )
      ])
    ]
  )
}
