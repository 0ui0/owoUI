import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import Surface from "../surface/Surface.js"
import Button from "../button/Button.js"
import Icon from "../icon/Icon.js"

const WEEKDAYS_ARR = ["一", "二", "三", "四", "五", "六", "日"]

const pad2Fn = num => (num < 10 ? "0" + num : "" + num)

const formatDateFn = (yearNum, monthNum, dayNum) => "" + yearNum + "-" + pad2Fn(monthNum) + "-" + pad2Fn(dayNum)

const parseDateFn = dateStr => {
  if (!dateStr || typeof dateStr !== "string") return null
  const matchArr = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim())
  if (!matchArr) return null
  return {
    year: Number(matchArr[1]),
    month: Number(matchArr[2]),
    day: Number(matchArr[3])
  }
}

const getTodayStrFn = () => {
  const nowDate = new Date()
  return formatDateFn(nowDate.getFullYear(), nowDate.getMonth() + 1, nowDate.getDate())
}

const buildMonthCellsFn = (yearNum, monthNum) => {
  const firstDayDate = new Date(yearNum, monthNum - 1, 1)
  const startOffsetNum = (firstDayDate.getDay() + 6) % 7
  const daysInMonthNum = new Date(yearNum, monthNum, 0).getDate()
  const prevMonthDaysNum = new Date(yearNum, monthNum - 1, 0).getDate()
  const prevYearNum = monthNum === 1 ? yearNum - 1 : yearNum
  const prevMonthNum = monthNum === 1 ? 12 : monthNum - 1
  const nextYearNum = monthNum === 12 ? yearNum + 1 : yearNum
  const nextMonthNum = monthNum === 12 ? 1 : monthNum + 1
  const cellsArr = []

  for (let i = startOffsetNum - 1; i >= 0; i -= 1) {
    const dayNum = prevMonthDaysNum - i
    cellsArr.push({
      dateStr: formatDateFn(prevYearNum, prevMonthNum, dayNum),
      dayNum,
      inCurrentMonthBool: false
    })
  }

  for (let dayNum = 1; dayNum <= daysInMonthNum; dayNum += 1) {
    cellsArr.push({
      dateStr: formatDateFn(yearNum, monthNum, dayNum),
      dayNum,
      inCurrentMonthBool: true
    })
  }

  let nextDayNum = 1
  while (cellsArr.length < 42) {
    cellsArr.push({
      dateStr: formatDateFn(nextYearNum, nextMonthNum, nextDayNum),
      dayNum: nextDayNum,
      inCurrentMonthBool: false
    })
    nextDayNum += 1
  }

  return cellsArr
}

// 月视图日历组件：基于 Surface + Button + Icon 原子组合，支持单选与日期范围选择
export default initialVnode => {
  const initAnchorStr = (() => {
    const initVal = initialVnode.attrs.value
    if (typeof initVal === "string" && parseDateFn(initVal)) return initVal
    if (initVal && typeof initVal === "object" && parseDateFn(initVal.start)) return initVal.start
    return getTodayStrFn()
  })()
  const parsedInitObj = parseDateFn(initAnchorStr) || {
    year: new Date().getFullYear(),
    month: new Date().getMonth() + 1,
    day: 1
  }
  let viewYearNum = parsedInitObj.year
  let viewMonthNum = parsedInitObj.month

  return {
    view: vnode => {
      const {
        mode = "single",
        value = "",
        minDate = "",
        maxDate = "",
        level = 3,
        bordered = false,
        onchange = null,
        ext = {}
      } = vnode.attrs

      const todayStr = getTodayStrFn()
      const fgTone = getColor("main").grayscale(level).front()
      const cellsArr = buildMonthCellsFn(viewYearNum, viewMonthNum)
      const rangeStartStr = mode === "range" && value && typeof value === "object" ? value.start || "" : ""
      const rangeEndStr = mode === "range" && value && typeof value === "object" ? value.end || "" : ""

      const shiftMonthFn = deltaNum => {
        const nextDate = new Date(viewYearNum, viewMonthNum - 1 + deltaNum, 1)
        viewYearNum = nextDate.getFullYear()
        viewMonthNum = nextDate.getMonth() + 1
      }

      const handlePickFn = cellDateStr => {
        if (!onchange) return
        if (mode === "range") {
          if (!rangeStartStr || (rangeStartStr && rangeEndStr)) {
            onchange({
              start: cellDateStr,
              end: ""
            })
          } else if (cellDateStr < rangeStartStr) {
            onchange({
              start: cellDateStr,
              end: rangeStartStr
            })
          } else {
            onchange({
              start: rangeStartStr,
              end: cellDateStr
            })
          }
          return
        }
        onchange(cellDateStr)
      }

      return m(Surface,
        {
          level,
          padding: 3,
          radius: true,
          bordered,
          fill: true,
          style: {
            display: "flex",
            flexDirection: "column",
            gap: "" + size.getSize(3) + "rem"
          },
          ext
        },
        [
          m("",
            {
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "" + size.getSize(2) + "rem"
              }
            },
            [
              m("",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "" + size.getSize(1) + "rem"
                  }
                },
                [
                  m(Button,
                    {
                      size: "mini",
                      round: true,
                      color: "gray",
                      variant: "ghost",
                      bordered: false,
                      onclick: () => {
                        shiftMonthFn(-1)
                      },
                      ext: {
                        "aria-label": "上一月"
                      }
                    },
                    m(Icon,
                      {
                        name: "chevron_left",
                        size: 4
                      }
                    )
                  ),
                  m("span",
                    {
                      style: {
                        fontSize: "" + size.getSize(4) + "rem",
                        lineHeight: "" + size.getSize(5) + "rem",
                        fontWeight: 600,
                        fontFamily: '"Spline Sans Mono", monospace',
                        minWidth: "" + size.getSize(26) + "rem",
                        textAlign: "center"
                      }
                    },
                    "" + viewYearNum + " 年 " + pad2Fn(viewMonthNum) + " 月"
                  ),
                  m(Button,
                    {
                      size: "mini",
                      round: true,
                      color: "gray",
                      variant: "ghost",
                      bordered: false,
                      onclick: () => {
                        shiftMonthFn(1)
                      },
                      ext: {
                        "aria-label": "下一月"
                      }
                    },
                    m(Icon,
                      {
                        name: "chevron_right",
                        size: 4
                      }
                    )
                  )
                ]
              ),
              m(Button,
                {
                  size: "mini",
                  color: "main",
                  variant: "soft",
                  bordered: false,
                  onclick: () => {
                    const parsedTodayObj = parseDateFn(todayStr)
                    if (parsedTodayObj) {
                      viewYearNum = parsedTodayObj.year
                      viewMonthNum = parsedTodayObj.month
                    }
                  }
                },
                "回到今天"
              )
            ]
          ),
          m("",
            {
              style: {
                display: "grid",
                gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
                gap: "" + size.getSize(1) + "rem"
              }
            },
            WEEKDAYS_ARR.map(dayLabelStr => m("",
              {
                key: dayLabelStr,
                style: {
                  textAlign: "center",
                  fontSize: "" + size.getSize(3) + "rem",
                  lineHeight: "" + size.getSize(4) + "rem",
                  fontWeight: 500,
                  color: fgTone.alpha(0.56).toHsl()
                }
              },
              dayLabelStr
            ))
          ),
          m("",
            {
              style: {
                display: "grid",
                gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
                gap: "" + size.getSize(1) + "rem"
              }
            },
            cellsArr.map(cellObj => {
              const disabledBool = Boolean(
                (minDate && cellObj.dateStr < minDate) ||
                (maxDate && cellObj.dateStr > maxDate)
              )
              const isSelectedBool = mode === "range"
                ? cellObj.dateStr === rangeStartStr || cellObj.dateStr === rangeEndStr
                : cellObj.dateStr === value
              const isInRangeBool = Boolean(
                mode === "range" &&
                rangeStartStr &&
                rangeEndStr &&
                cellObj.dateStr > rangeStartStr &&
                cellObj.dateStr < rangeEndStr
              )
              const isTodayBool = cellObj.dateStr === todayStr

              return m(Button,
                {
                  key: cellObj.dateStr,
                  size: "small",
                  block: true,
                  color: isSelectedBool || isInRangeBool || isTodayBool ? "main" : "gray",
                  variant: isSelectedBool
                    ? "solid"
                    : isInRangeBool
                      ? "soft"
                      : isTodayBool
                        ? "outline"
                        : "ghost",
                  bordered: isSelectedBool || isTodayBool,
                  disabled: disabledBool,
                  onclick: () => {
                    if (disabledBool) return
                    const parsedCellObj = parseDateFn(cellObj.dateStr)
                    if (parsedCellObj && !cellObj.inCurrentMonthBool) {
                      viewYearNum = parsedCellObj.year
                      viewMonthNum = parsedCellObj.month
                    }
                    handlePickFn(cellObj.dateStr)
                  },
                  ext: {
                    "aria-label": cellObj.dateStr,
                    "aria-pressed": isSelectedBool ? "true" : "false"
                  }
                },
                m("span",
                  {
                    style: {
                      fontFamily: '"Spline Sans Mono", monospace',
                      opacity: cellObj.inCurrentMonthBool || isSelectedBool ? 1 : 0.42
                    }
                  },
                  String(cellObj.dayNum)
                )
              )
            })
          )
        ]
      )
    }
  }
}
