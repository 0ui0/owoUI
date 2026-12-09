import { getSize } from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Checkbox from "../common/checkbox/Checkbox.js"
import GlueLabel from "../common/glueLabel/GlueLabel.js"
import data from "./checkboxData.js"

export default {
  view() {
    return pageShell(
      "复选框 Checkbox",
      "严格单层原生 <input type=\"checkbox\"> 原子；搭配 GlueLabel 组合文字标签、错误态与卡片式多选。",
      [
        group(
          "基础四态（Standard / Checked / Error / Disabled）",
          "点击勾选框或标签文字均可真实切换状态",
          [
            m(
              "",
              {
                style: {
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "" + getSize(4) + "rem"
                }
              },
              [
                m(
                  GlueLabel,
                  {
                    label: "标准未选"
                  },
                  m(
                    Checkbox,
                    {
                      checked: data.standard,
                      onchange: event => {
                        data.standard = event.target.checked
                      }
                    }
                  )
                ),
                m(
                  GlueLabel,
                  {
                    label: "已选中态"
                  },
                  m(
                    Checkbox,
                    {
                      checked: data.checked,
                      onchange: event => {
                        data.checked = event.target.checked
                      }
                    }
                  )
                ),
                m(
                  GlueLabel,
                  {
                    label: "必须勾选此协议（报错态）",
                    error: true
                  },
                  m(
                    Checkbox,
                    {
                      checked: data.error,
                      error: true,
                      onchange: event => {
                        data.error = event.target.checked
                      }
                    }
                  )
                ),
                m(
                  GlueLabel,
                  {
                    label: "禁用已选",
                    disabled: true
                  },
                  m(
                    Checkbox,
                    {
                      checked: true,
                      disabled: true
                    }
                  )
                )
              ]
            )
          ]
        ),
        group(
          "分组多选（GlueLabel + Checkbox）",
          "已选：" + (data.groupValues.join(" / ") || "无"),
          [
            m(
              "",
              {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  gap: "" + getSize(2.5) + "rem"
                }
              },
              data.groupOptions.map(opt => m(
                GlueLabel,
                {
                  label: opt.label
                },
                m(
                  Checkbox,
                  {
                    checked: data.groupValues.includes(opt.key),
                    onchange: event => {
                      data.groupValues = event.target.checked
                        ? [...data.groupValues, opt.key]
                        : data.groupValues.filter(k => k !== opt.key)
                    }
                  }
                )
              ))
            )
          ]
        ),
        group(
          "卡片式多选（GlueLabel card 自动感知选中）",
          "无需手传 selected，卡片自动感知内部 Checkbox 选中态",
          [
            m(
              "",
              {
                style: {
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "" + getSize(3) + "rem"
                }
              },
              data.groupOptions.map(opt => m(
                GlueLabel,
                {
                  card: true,
                  label: opt.label,
                  description: "勾选后自动点亮卡片边框",
                  style: {
                    flex: "1 1 " + getSize(50) + "rem"
                  }
                },
                m(
                  Checkbox,
                  {
                    checked: data.groupValues.includes(opt.key),
                    onchange: event => {
                      data.groupValues = event.target.checked
                        ? [...data.groupValues, opt.key]
                        : data.groupValues.filter(k => k !== opt.key)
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
