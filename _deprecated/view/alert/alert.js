import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Alert from "../common/alert/Alert.js"
import data from "./alertData.js"

export default {
  view: () => pageShell("行内提示 Alert", [
    group("四种语义横幅（纯色块无边框）", [
      m("",
        {
          style: {
            display: "flex",
            flexDirection: "column",
            gap: "" + size.getSize(2.5) + "rem",
            maxWidth: "" + size.getSize(140) + "rem"
          }
        },
        data.items.map(item => m(Alert,
          {
            color: item.color,
            title: item.title,
            description: item.description
          }
        ))
      )
    ])
  ])
}
