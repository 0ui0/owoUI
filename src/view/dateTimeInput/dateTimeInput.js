import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import DateTimeInput from "../common/dateTimeInput/DateTimeInput.js"

export default () => {
  let dateStr = "2026-12-07"
  let dateTimeStr = "2026-12-07 09:30"
  let rangeObj = {
    start: "2026-12-07",
    end: "2026-12-14"
  }

  return {
    view: () => pageShell(
      "日期时间选择 DateTime Input",
      "36px 定高胶囊触发器搭配 Card(mini) 迷你窗口内嵌 Calendar，支持纯日期、日期时间组合（复用 InputNumber 时分步进）与日期范围选择。",
      [
        group(
          "三种常用模式与禁用态",
          "date / datetime / range / disabled",
          [
            m("",
              {
                style: {
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(" + size.getSize(74) + "rem, 1fr))",
                  gap: "" + size.getSize(4) + "rem",
                  alignItems: "start"
                }
              },
              [
                m(DateTimeInput,
                  {
                    label: "发布日期（单日）",
                    mode: "date",
                    value: dateStr,
                    onchange: nextVal => {
                      dateStr = nextVal
                    }
                  }
                ),
                m(DateTimeInput,
                  {
                    label: "定时触发（日期 + 时刻）",
                    mode: "datetime",
                    value: dateTimeStr,
                    onchange: nextVal => {
                      dateTimeStr = nextVal
                    }
                  }
                ),
                m(DateTimeInput,
                  {
                    label: "统计周期（日期区间）",
                    mode: "range",
                    value: rangeObj,
                    placeholder: "请选择起止日期...",
                    onchange: nextRange => {
                      rangeObj = nextRange
                    }
                  }
                ),
                m(DateTimeInput,
                  {
                    label: "锁定截止日（禁用态）",
                    mode: "date",
                    value: "2026-12-31",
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
