import size from "../../core/size.js"
import Avatar from "../common/avatar/Avatar.js"
import { COLOR_NAMES, group, pageShell } from "../pageBase.js"

export default {
  view: () => pageShell(
    "头像 Avatar",
    "严格遵循 50% 正圆规范，支持四档尺寸（mini / small / medium / large）、姓名首字回退、图标回退与在线状态圆点。",
    [
      group(
        "四档尺寸与状态角标",
        "mini (24px) · small (32px) · medium (40px) · large (56px)",
        [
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
              m(Avatar, { size: "mini", name: "啦", color: "main" }),
              m(Avatar, { size: "small", name: "达木", color: "blue", status: "green" }),
              m(Avatar, { size: "medium", name: "Lambda", color: "purple", status: "orange", bordered: true }),
              m(Avatar, { size: "large", name: "OWO", color: "green", status: "green", bordered: true }),
              m(Avatar, { size: "medium", icon: "smart_toy", color: "cyan", status: "red" }),
              m(Avatar, { size: "large", icon: "palette", color: "orange" })
            ]
          )
        ]
      ),
      group(
        "11 语义色卡文字头像",
        "自动按 colorTable 配对同族高对比前景色",
        [
          m("",
            {
              style: {
                display: "flex",
                flexWrap: "wrap",
                gap: "" + size.getSize(3) + "rem"
              }
            },
            COLOR_NAMES.map(name => m(Avatar, { name, color: name, bordered: true }))
          )
        ]
      )
    ]
  )
}
