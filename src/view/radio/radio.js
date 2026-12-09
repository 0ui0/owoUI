import { getSize } from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Radio from "../common/radio/Radio.js"
import GlueLabel from "../common/glueLabel/GlueLabel.js"
import data from "./radioData.js"

export default {
  view() {
    return pageShell(
      "单选框 Radio",
      "严格单层原生 <input type=\"radio\"> 原子，搭配 GlueLabel 组合纵排、横排与自动高亮卡片式单选。",
      [
        group(
          "standard · 标准纵排单选",
          "当前选中：" + data.standardValue,
          [
            m(
              "",
              {
                role: "radiogroup",
                style: {
                  display: "flex",
                  flexDirection: "column",
                  gap: "" + getSize(2) + "rem"
                }
              },
              data.modeOptions.map(opt => m(
                GlueLabel,
                {
                  label: opt.label,
                  description: opt.description || "",
                  disabled: Boolean(opt.disabled)
                },
                m(
                  Radio,
                  {
                    name: "demo-standard",
                    value: opt.value,
                    checked: data.standardValue === opt.value,
                    disabled: Boolean(opt.disabled),
                    onchange: event => {
                      data.standardValue = event.target.value
                    }
                  }
                )
              ))
            )
          ]
        ),
        group(
          "horizontal · 水平横排单选",
          "当前选中：" + data.horizontalValue,
          [
            m(
              "",
              {
                role: "radiogroup",
                style: {
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "" + getSize(3) + "rem"
                }
              },
              data.sizeOptions.map(opt => m(
                GlueLabel,
                {
                  label: opt.label,
                  disabled: Boolean(opt.disabled)
                },
                m(
                  Radio,
                  {
                    name: "demo-horizontal",
                    value: opt.value,
                    checked: data.horizontalValue === opt.value,
                    disabled: Boolean(opt.disabled),
                    onchange: event => {
                      data.horizontalValue = event.target.value
                    }
                  }
                )
              ))
            )
          ]
        ),
        group(
          "card · 卡片式单选（自动感知选中）",
          "当前选中：" + data.cardValue,
          [
            m(
              "",
              {
                role: "radiogroup",
                style: {
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "" + getSize(3) + "rem"
                }
              },
              data.storageOptions.map(opt => m(
                GlueLabel,
                {
                  card: true,
                  label: opt.label,
                  description: opt.description || "",
                  disabled: Boolean(opt.disabled),
                  style: {
                    flex: "1 1 " + getSize(54) + "rem"
                  }
                },
                m(
                  Radio,
                  {
                    name: "demo-card",
                    value: opt.value,
                    checked: data.cardValue === opt.value,
                    disabled: Boolean(opt.disabled),
                    onchange: event => {
                      data.cardValue = event.target.value
                    }
                  }
                )
              ))
            )
          ]
        )
      ]
    )
  }
}
