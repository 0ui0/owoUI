import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import InputNumber from "../common/inputNumber/InputNumber.js"

export default () => {
  let countNum = 3
  let boundedNum = 10
  let decimalNum = 1.25
  let errorNum = 0

  return {
    view: () => pageShell(
      "数字步进框 Input Number",
      "与单行输入框和默认按钮严格齐平（36px 定高），内置圆形 mini 步进按钮、键盘上下微调、范围边界禁用与小数精度防漂移。",
      [
        group(
          "常见步进场景",
          "基础计数 / 范围限幅 / 小数精度 / 报错与禁用",
          [
            m("",
              {
                style: {
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(" + size.getSize(64) + "rem, 1fr))",
                  gap: "" + size.getSize(4) + "rem"
                }
              },
              [
                m(InputNumber,
                  {
                    label: "并发任务数（基础）",
                    value: countNum,
                    min: 1,
                    max: 32,
                    onchange: nextVal => {
                      countNum = nextVal
                    }
                  }
                ),
                m(InputNumber,
                  {
                    label: "重试次数（范围 0–10）",
                    hint: "到达上下限时自动禁用对应按钮",
                    value: boundedNum,
                    min: 0,
                    max: 10,
                    onchange: nextVal => {
                      boundedNum = nextVal
                    }
                  }
                ),
                m(InputNumber,
                  {
                    label: "缩放倍率（步进 0.25）",
                    value: decimalNum,
                    min: 0.5,
                    max: 3,
                    step: 0.25,
                    precision: 2,
                    onchange: nextVal => {
                      decimalNum = nextVal
                    }
                  }
                ),
                m(InputNumber,
                  {
                    label: "最小副本数（报错态）",
                    value: errorNum,
                    min: 0,
                    max: 16,
                    error: errorNum < 1 ? "生产环境副本数至少为 1。" : "",
                    onchange: nextVal => {
                      errorNum = nextVal
                    }
                  }
                ),
                m(InputNumber,
                  {
                    label: "固定配额（禁用态）",
                    value: 8,
                    disabled: true
                  }
                )
              ]
            )
          ]
        )
      ]
    )
  }
}
