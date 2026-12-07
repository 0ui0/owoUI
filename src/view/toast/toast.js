import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Toast from "../common/toast/Toast.js"
import data from "./toastData.js"

export default {
  view: () => pageShell(
    "轻量通知条 Toast",
    "覆盖成功、默认与错误三态轻量通知，全胶囊浮层形态配语义图标与深色压边关闭按钮。",
    [
      group("success / default / error · 三态通知", data.logText, [
        m("",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "" + size.getSize(2.5) + "rem"
            }
          },
          data.items.map(item => m(Toast,
            {
              type: item.type,
              text: item.text,
              onClose: () => { data.logText = "关闭了通知：" + item.text }
            }
          ))
        )
      ])
    ]
  )
}
