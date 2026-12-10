import size from "../../core/size.js"
import getColor from "../../core/colorTable.js"
import { pageShell, group, colorNames } from "../pageBase.js"
import Button from "../common/button/Button.js"
import Icon from "../common/icon/Icon.js"
import data from "./buttonData.js"

export default {
  view: () => pageShell(
    "按钮 Button",
    "全站统一 32px 胶囊圆角与 50% 圆形图标键；图标采用 Material Symbols Outlined，bordered 控制深色压边。",
    [
      group("核心变体（Primary / Secondary / Destructive / Disabled / With Icon）", data.clickLog, [
        m("",
          {
            style: {
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "" + size.getSize(2) + "rem"
            }
          },
          [
            m(Button, { color: "main", onclick: () => { data.clickLog = "点击了主操作按钮" } }, "保存更改"),
            m(Button, { color: "main", size: "large", bordered: true, onclick: () => { data.clickLog = "点击了大号压边按钮" } }, [m(Icon, { name: "add", size: 5 }), m("span", "新建项目")]),
            m(Button, { color: getColor("main").grayscale(3), variant: "solid", onclick: () => { data.clickLog = "点击了次级按钮" } }, "检查更新"),
            m(Button, { color: "red", bordered: true, onclick: () => { data.clickLog = "点击了危险操作按钮" } }, [m(Icon, { name: "delete", size: 4 }), m("span", "删除项目")]),
            m(Button, { color: "main", disabled: true }, "不可用态")
          ]
        )
      ]),

      group("圆形图标控制键（边框 bordered: true）", "与标题栏控制键 1:1 同源，暗浅模式均以 color.border() 描边", [
        m("",
          {
            style: {
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "" + size.getSize(2) + "rem"
            }
          },
          [
            m(Button, { round: true, bordered: true, diameter: 7, color: getColor("main").grayscale(3), variant: "solid", onclick: () => { data.clickLog = "点击了置顶" } }, m(Icon, { name: "push_pin", size: 4 })),
            m(Button, { round: true, bordered: true, diameter: 7, color: getColor("main").grayscale(3), variant: "solid", onclick: () => { data.clickLog = "点击了折叠" } }, m(Icon, { name: "close_fullscreen", size: 4 })),
            m(Button, { round: true, bordered: true, diameter: 7, color: "blue", onclick: () => { data.clickLog = "点击了引用" } }, m(Icon, { name: "format_quote", size: 4 })),
            m(Button, { round: true, bordered: true, diameter: 7, color: "green", onclick: () => { data.clickLog = "点击了确认" } }, m(Icon, { name: "check", size: 4 })),
            m(Button, { round: true, bordered: true, diameter: 7, color: "purple", onclick: () => { data.clickLog = "点击了最小化" } }, m(Icon, { name: "remove", size: 4 })),
            m(Button, { round: true, bordered: true, diameter: 7, color: "yellow", onclick: () => { data.clickLog = "点击了最大化" } }, m(Icon, { name: "crop_square", size: 4 })),
            m(Button, { round: true, bordered: true, diameter: 7, color: "red", onclick: () => { data.clickLog = "点击了关闭" } }, m(Icon, { name: "close", size: 4 }))
          ]
        )
      ]),

      group("四种视觉形态与全色表十二色", "实底 / 淡底 / 描边 / 幽灵 + 十二种基础纯色成对配比", [
        m("",
          {
            style: {
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "" + size.getSize(2) + "rem"
            }
          },
          [
            m(Button, { variant: "solid", color: "main" }, "实底 solid"),
            m(Button, { variant: "soft", color: "main" }, "淡底 soft"),
            m(Button, { variant: "outline", color: getColor("main").grayscale(2).front() }, "描边 outline"),
            m(Button, { variant: "ghost", color: getColor("main").grayscale(2).front() }, "幽灵 ghost")
          ]
        ),
        m("",
          {
            style: {
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "" + size.getSize(2) + "rem"
            }
          },
          colorNames.map(name => m(Button,
            {
              size: "small",
              color: name,
              bordered: true,
              onclick: () => { data.clickLog = "当前点击色名：" + name }
            },
            name
          ))
        )
      ])
    ]
  )
}
