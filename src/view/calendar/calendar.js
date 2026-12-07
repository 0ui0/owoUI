import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Calendar from "../common/calendar/Calendar.js"
import Tag from "../common/tag/Tag.js"

export default () => {
  let singleDateStr = "2026-12-07"
  let rangeObj = {
    start: "2026-12-07",
    end: "2026-12-15"
  }
  let boundedDateStr = "2026-12-10"

  return {
    view: () => pageShell(
      "月视图日历 Calendar",
      "归属「数据展示」分组，也可嵌入 DateTimeInput 迷你窗口复用；支持单选、范围起止高亮、今日描边与 minDate / maxDate 区间禁用。",
      [
        group(
          "单选与范围选择",
          "实时同步选中值，跨月点击自动切换至目标月份",
          [
            m("",
              {
                style: {
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(" + size.getSize(78) + "rem, 1fr))",
                  gap: "" + size.getSize(4) + "rem"
                }
              },
              [
                m("",
                  {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      gap: "" + size.getSize(2) + "rem"
                    }
                  },
                  [
                    m("",
                      {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between"
                        }
                      },
                      [
                        m("span", "单选模式"),
                        m(Tag,
                          {
                            size: "mini",
                            color: "main"
                          },
                          singleDateStr || "未选择"
                        )
                      ]
                    ),
                    m(Calendar,
                      {
                        mode: "single",
                        level: 3,
                        value: singleDateStr,
                        onchange: nextVal => {
                          singleDateStr = nextVal
                        }
                      }
                    )
                  ]
                ),
                m("",
                  {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      gap: "" + size.getSize(2) + "rem"
                    }
                  },
                  [
                    m("",
                      {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between"
                        }
                      },
                      [
                        m("span", "范围模式"),
                        m(Tag,
                          {
                            size: "mini",
                            color: "blue"
                          },
                          (rangeObj.start || "?") + " ~ " + (rangeObj.end || "待选终点")
                        )
                      ]
                    ),
                    m(Calendar,
                      {
                        mode: "range",
                        level: 3,
                        value: rangeObj,
                        onchange: nextRange => {
                          rangeObj = nextRange
                        }
                      }
                    )
                  ]
                )
              ]
            )
          ]
        ),
        group(
          "日期边界限制",
          "仅允许选择 2026-12-05 至 2026-12-20 区间",
          [
            m("",
              {
                style: {
                  maxWidth: "" + size.getSize(88) + "rem"
                }
              },
              m(Calendar,
                {
                  mode: "single",
                  level: 3,
                  value: boundedDateStr,
                  minDate: "2026-12-05",
                  maxDate: "2026-12-20",
                  onchange: nextVal => {
                    boundedDateStr = nextVal
                  }
                }
              )
            )
          ]
        )
      ]
    )
  }
}
