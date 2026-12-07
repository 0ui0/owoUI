import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Toggle from "../common/toggle/Toggle.js"
import data from "./toggleData.js"

export default {
  view: () => pageShell(
    "开关控件 Toggle Switch",
    "覆盖独立关闭、独立开启、禁用态、单行标签与附带辅助说明五项变体，滑块采用 200ms ease 顺滑位移动画。",
    [
      group("独立开关（Off / On / Disabled）", "点击可即时切换布尔状态", [
        m("",
          {
            style: {
              display: "flex",
              alignItems: "center",
              gap: "" + size.getSize(4) + "rem"
            }
          },
          [
            m(Toggle, { checked: data.off, onchange: v => { data.off = v } }),
            m(Toggle, { checked: data.on, onchange: v => { data.on = v } }),
            m(Toggle, { checked: true, disabled: true })
          ]
        )
      ]),

      group("标签与说明组合（Label / Description）", "常见于设置面板中的单项开关行", [
        m("",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "" + size.getSize(3.5) + "rem"
            }
          },
          [
            m(Toggle, { label: "启用硬件加速渲染", checked: data.labelSwitch, onchange: v => { data.labelSwitch = v } }),
            m(Toggle, {
              label: "自动跟随主色微染背景",
              description: "开启后界面所有中性平面将沿主色原色相低饱和微染，保持全站气韵一体。",
              checked: data.descSwitch,
              onchange: v => { data.descSwitch = v }
            })
          ]
        )
      ])
    ]
  )
}
