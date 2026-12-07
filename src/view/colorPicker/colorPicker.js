import size from "../../core/size.js"
import getColor, { setColor } from "../../core/colorTable.js"
import { pageShell, group } from "../pageBase.js"
import ColorPicker from "../common/colorPicker/ColorPicker.js"
import Button from "../common/button/Button.js"
import Icon from "../common/icon/Icon.js"
import data from "./colorPickerData.js"

export default {
  view: () => pageShell(
    "颜色选择器 Color Picker",
    "仿 Photoshop 经典 HSB 二维色盘、竖向光谱色相条与透明度滑轨，默认通过浮窗弹窗（对应 Notice）交互，支持新旧色对比与一键应用至全局 main 主色。",
    [
      group("modal · 弹窗触发模式（对应 Notice 浮窗）", data.statusText, [
        m("",
          {
            style: {
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              gap: "" + size.getSize(3) + "rem"
            }
          },
          [
            m(ColorPicker, {
              label: "主题主色取色器",
              value: data.modalColor,
              showAlpha: true,
              onchange: (cssValue, colorObj) => {
                data.modalColor = cssValue
                data.statusText = "已选定颜色：" + colorObj.toHex().toUpperCase() + "（" + colorObj.toHsl() + "）"
              }
            }),
            m(Button,
              {
                color: "main",
                onclick: () => {
                  setColor("main", data.modalColor)
                  data.statusText = "已将 " + data.modalColor + " 应用为全站 main 主色"
                }
              },
              [m(Icon, { name: "format_color_fill", size: 5 }), m("span", "应用为全局主色")]
            )
          ]
        )
      ]),

      group("inline · 内嵌 PS 色盘直操模式", "无需弹窗，直接拖拽二维色盘、竖向色相条与透明度条体验实时联动", [
        m(ColorPicker, {
          inline: true,
          value: data.inlineColor,
          showAlpha: true,
          onchange: (cssValue, colorObj) => {
            data.inlineColor = cssValue
            data.statusText = "实时取色：" + colorObj.toHex().toUpperCase() + "（" + colorObj.toHsl() + "）"
          }
        })
      ])
    ]
  )
}
