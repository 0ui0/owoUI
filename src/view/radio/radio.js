import { pageShell, group } from "../pageBase.js"
import Radio from "../common/radio/Radio.js"
import data from "./radioData.js"

export default {
  view: () => pageShell(
    "单选组 Radio",
    "覆盖标准纵排、水平横排与卡片式单选三项变体，选定态采用主色圆环与内芯锚定焦点。",
    [
      group("standard · 标准纵排单选", "当前选中：" + data.standardValue, [
        m(Radio, { options: data.modeOptions, value: data.standardValue, onchange: v => { data.standardValue = v } })
      ]),
      group("horizontal · 水平横排单选", "当前选中：" + data.horizontalValue, [
        m(Radio, { direction: "horizontal", options: data.sizeOptions, value: data.horizontalValue, onchange: v => { data.horizontalValue = v } })
      ]),
      group("card · 卡片式单选", "当前选中：" + data.cardValue, [
        m(Radio, { direction: "horizontal", card: true, options: data.storageOptions, value: data.cardValue, onchange: v => { data.cardValue = v } })
      ])
    ]
  )
}
