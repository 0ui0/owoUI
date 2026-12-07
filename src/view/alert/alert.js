import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Alert from "../common/alert/Alert.js"
import data from "./alertData.js"

export default {
  view: () => pageShell(
    "行内提示横幅 Alert",
    "1:1 复刻 Stitch 原稿实底语义横幅，搭配 20px Material Symbols 图标、可选行内动作胶囊与深色压边关闭键。",
    [
      group("语义变体 (info / success / warning / error)", data.feedback, [
        m("",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "" + size.getSize(3) + "rem",
              maxWidth: "" + size.getSize(170) + "rem"
            }
          },
          data.items.map(item => m(Alert,
            {
              color: item.color,
              text: item.text,
              actionText: item.actionText,
              onAction: item.actionText ? () => { data.feedback = "触发了操作：" + item.actionText } : null,
              onClose: item.closable ? () => { data.feedback = "点击了关闭提示 (" + item.color + ")" } : null
            }
          ))
        )
      ])
    ]
  )
}
