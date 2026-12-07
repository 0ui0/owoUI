import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Progress from "../common/progress/Progress.js"
import Button from "../common/button/Button.js"
import data from "./progressData.js"

export default {
  view: () => pageShell(
    "进度与加载 Progress",
    "覆盖线性进度条、语义线性进度、SVG 环形进度与加载圈四项变体，轨道保持无框纯明度阶梯。",
    [
      group("linear & semantic · 线性进度与语义进度", "可点击按钮实时增减百分比", [
        m("",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "" + size.getSize(3.5) + "rem"
            }
          },
          [
            m(Progress, { label: "主进度（main）", value: data.percent, color: "main" }),
            m(Progress, { label: "校验完成（green）", value: 100, color: "green" }),
            m(Progress, { label: "磁盘水位提醒（orange）", value: 82, color: "orange" }),
            m(Progress, { label: "任务异常中断（red）", value: 35, color: "red" }),
            m("",
              {
                style: {
                  display: "flex",
                  gap: "" + size.getSize(2) + "rem"
                }
              },
              [
                m(Button, { size: "small", color: "gray", variant: "soft", onclick: () => { data.percent = Math.max(0, data.percent - 10) } }, "减少 10%"),
                m(Button, { size: "small", color: "main", onclick: () => { data.percent = Math.min(100, data.percent + 10) } }, "增加 10%")
              ]
            )
          ]
        )
      ]),
      group("circular & spinner · 环形进度与加载圈", "SVG 圆头端点描边", [
        m("",
          {
            style: {
              display: "flex",
              alignItems: "center",
              gap: "" + size.getSize(5) + "rem"
            }
          },
          [
            m(Progress, { variant: "circular", value: data.percent, color: "main" }),
            m(Progress, { variant: "circular", value: 92, color: "green" }),
            m(Progress, { variant: "spinner", color: "blue", diameterK: 10 })
          ]
        )
      ])
    ]
  )
}
