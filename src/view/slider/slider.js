import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Slider from "../common/slider/Slider.js"
import data from "./sliderData.js"

export default {
  view: () => pageShell(
    "滑动条 Slider",
    "覆盖连续滑动、禁用态、离散刻度步进与双端范围调节四项变体，支持指针点击与拖拽实时调节。",
    [
      group("四项标准变体", "continuous / disabled / discrete / range", [
        m("",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "" + size.getSize(5) + "rem"
            }
          },
          [
            m(Slider, { label: "背景微染浓度（连续）", value: data.continuous, onchange: v => { data.continuous = v } }),
            m(Slider, { label: "锁定缩放比例（禁用态）", value: 40, disabled: true }),
            m(Slider, { label: "界面缩放档位（离散步进 25）", step: 25, value: data.discrete, marks: ["0%", "25%", "50%", "75%", "100%"], onchange: v => { data.discrete = v } }),
            m(Slider, {
              label: "亮度安全区间（双端范围）",
              range: true,
              startValue: data.rangeStart,
              endValue: data.rangeEnd,
              onchange: ([s, e]) => {
                data.rangeStart = s
                data.rangeEnd = e
              }
            })
          ]
        )
      ])
    ]
  )
}
