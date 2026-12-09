import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import GlueFormItem from "../glueFormItem/GlueFormItem.js"
import Card from "../card/Card.js"
import Calendar from "../calendar/Calendar.js"
import Divider from "../divider/Divider.js"
import InputNumber from "../inputNumber/InputNumber.js"
import Button from "../button/Button.js"
import Icon from "../icon/Icon.js"

const pad2Fn = num => (num < 10 ? "0" + num : "" + num)

const splitDateTimeFn = rawStr => {
  const textStr = String(rawStr || "").trim()
  const partsArr = textStr.split(/\s+/)
  const datePartStr = partsArr[0] || ""
  const timeMatchArr = /^(\d{2}):(\d{2})$/.exec(partsArr[1] || "")
  return {
    dateStr: datePartStr,
    hourNum: timeMatchArr ? Number(timeMatchArr[1]) : 9,
    minuteNum: timeMatchArr ? Number(timeMatchArr[2]) : 0
  }
}

const formatDisplayFn = (modeStr, valueVal, placeholderStr) => {
  if (modeStr === "range") {
    if (valueVal && typeof valueVal === "object" && valueVal.start) {
      return valueVal.start + (valueVal.end ? " ~ " + valueVal.end : " ~ 请选结束日")
    }
    return placeholderStr
  }
  return valueVal ? String(valueVal) : placeholderStr
}

// 日期时间选择器：36px 定高胶囊触发器 + Card(mini) 迷你窗口内嵌 Calendar，支持 date / datetime / range 三种模式
export default () => {
  let openBool = false

  return {
    view: vnode => {
      const {
        label = "",
        required = false,
        hint = "",
        extra = null,
        title = "",
        mode = "date",
        value = "",
        placeholder = "请选择日期...",
        minDate = "",
        maxDate = "",
        clearable = true,
        error = "",
        disabled = false,
        onchange = null,
        ext = {}
      } = vnode.attrs

      const fieldTone = getColor("main").grayscale(4)
      const mainTone = getColor("main")
      const errTone = getColor("red")
      const borderColor = error
        ? errTone
        : openBool
          ? mainTone
          : fieldTone.border(true)

      const hasValueBool = mode === "range"
        ? Boolean(value && typeof value === "object" && (value.start || value.end))
        : Boolean(value)
      const parsedDtObj = mode === "datetime" ? splitDateTimeFn(value) : null
      const windowTitleStr = title || label || (mode === "datetime" ? "选择日期与时间" : mode === "range" ? "选择日期区间" : "选择日期")

      const emitDateTimeFn = (nextDateStr, nextHourNum, nextMinuteNum) => {
        if (!onchange) return
        const resolvedDateStr = nextDateStr || (new Date().toISOString().slice(0, 10))
        onchange(resolvedDateStr + " " + pad2Fn(nextHourNum) + ":" + pad2Fn(nextMinuteNum))
      }

      const controlBody = m("",
        {
          style: {
            position: "relative",
            display: "flex",
            flexDirection: "column",
            width: "100%"
          }
        },
        [
          m("",
            {
              role: "button",
              tabindex: disabled ? -1 : 0,
              "aria-expanded": String(openBool),
              "aria-haspopup": "dialog",
              "aria-disabled": disabled ? "true" : "false",
              style: {
                boxSizing: "border-box",
                width: "100%",
                height: "" + size.getSize(9) + "rem",
                padding: "0 " + size.getSize(3) + "rem 0 " + size.getSize(4) + "rem",
                borderRadius: "" + size.getSize(8) + "rem",
                border: "" + size.getSize(0.25) + "rem solid " + borderColor.toHsl(),
                boxShadow: disabled
                  ? "none"
                  : error || openBool
                    ? "inset 0 0 0 " + size.getSize(0.25) + "rem " + borderColor.toHsl() + ", inset 0 " + size.getSize(0.5) + "rem " + size.getSize(2) + "rem " + fieldTone.shadow().alpha(0.3).toHsl()
                    : "inset 0 " + size.getSize(0.5) + "rem " + size.getSize(2) + "rem " + fieldTone.shadow().alpha(0.3).toHsl(),
                background: fieldTone.toHsl(),
                color: fieldTone.front().toHsl(),
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "" + size.getSize(2) + "rem",
                cursor: disabled ? "not-allowed" : "pointer",
                opacity: disabled ? 0.5 : 1,
                transition: "border-color 200ms ease, box-shadow 200ms ease"
              },
              onclick: () => {
                if (disabled) return
                openBool = !openBool
              },
              onkeydown: event => {
                if (disabled) return
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault()
                  openBool = !openBool
                } else if (event.key === "Escape") {
                  openBool = false
                }
              }
            },
            [
              m("",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "" + size.getSize(2) + "rem",
                    minWidth: 0,
                    flex: 1
                  }
                },
                [
                  m(Icon,
                    {
                      name: mode === "datetime" ? "schedule" : "calendar_today",
                      size: 5,
                      color: fieldTone.front().alpha(0.62).toHsl()
                    }
                  ),
                  m("span",
                    {
                      style: {
                        fontFamily: hasValueBool ? '"Spline Sans Mono", monospace' : "inherit",
                        fontSize: "" + size.getSize(4) + "rem",
                        lineHeight: "" + size.getSize(5) + "rem",
                        color: hasValueBool
                          ? fieldTone.front().toHsl()
                          : fieldTone.front().alpha(0.42).toHsl(),
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap"
                      }
                    },
                    formatDisplayFn(mode, value, placeholder)
                  )
                ]
              ),
              m("",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "" + size.getSize(1) + "rem",
                    flexShrink: 0
                  }
                },
                [
                  clearable && hasValueBool && !disabled
                    ? m(Button,
                      {
                        size: "mini",
                        round: true,
                        color: "gray",
                        variant: "ghost",
                        bordered: false,
                        onclick: event => {
                          event.stopPropagation()
                          if (onchange) {
                            onchange(mode === "range" ? { start: "", end: "" } : "")
                          }
                        },
                        ext: {
                          "aria-label": "清空已选日期"
                        }
                      },
                      m(Icon,
                        {
                          name: "close",
                          size: 4
                        }
                      )
                    )
                    : null,
                  m(Icon,
                    {
                      name: openBool ? "expand_less" : "expand_more",
                      size: 5
                    }
                  )
                ]
              )
            ]
          ),
          openBool
            ? m("",
              {
                style: {
                  marginTop: "" + size.getSize(1) + "rem",
                  width: "100%",
                  zIndex: 20
                }
              },
              m(Card,
                {
                  variant: "mini",
                  title: windowTitleStr,
                  bodyPadding: 3,
                  onClose: () => {
                    openBool = false
                  }
                },
                m("",
                  {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      gap: "" + size.getSize(3) + "rem",
                      width: "100%"
                    }
                  },
                  [
                    m(Calendar,
                      {
                        mode: mode === "range" ? "range" : "single",
                        level: 3,
                        value: mode === "datetime" ? parsedDtObj.dateStr : value,
                        minDate,
                        maxDate,
                        onchange: nextVal => {
                          if (mode === "datetime") {
                            emitDateTimeFn(nextVal, parsedDtObj.hourNum, parsedDtObj.minuteNum)
                            return
                          }
                          if (onchange) onchange(nextVal)
                          if (mode === "date" || (mode === "range" && nextVal && nextVal.start && nextVal.end)) {
                            openBool = false
                          }
                        }
                      }
                    ),
                    mode === "datetime"
                      ? [
                          m(Divider,
                            {
                              label: "选择时刻"
                            }
                          ),
                          m("",
                            {
                              style: {
                                display: "grid",
                                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                                gap: "" + size.getSize(3) + "rem"
                              }
                            },
                            [
                              m(InputNumber,
                                {
                                  label: "小时（00–23）",
                                  value: parsedDtObj.hourNum,
                                  min: 0,
                                  max: 23,
                                  onchange: nextHourNum => {
                                    emitDateTimeFn(parsedDtObj.dateStr, nextHourNum, parsedDtObj.minuteNum)
                                  }
                                }
                              ),
                              m(InputNumber,
                                {
                                  label: "分钟（00–59）",
                                  value: parsedDtObj.minuteNum,
                                  min: 0,
                                  max: 59,
                                  onchange: nextMinuteNum => {
                                    emitDateTimeFn(parsedDtObj.dateStr, parsedDtObj.hourNum, nextMinuteNum)
                                  }
                                }
                              )
                            ]
                          ),
                          m("",
                            {
                              style: {
                                display: "flex",
                                justifyContent: "flex-end",
                                gap: "" + size.getSize(2) + "rem"
                              }
                            },
                            [
                              m(Button,
                                {
                                  size: "small",
                                  color: "gray",
                                  variant: "soft",
                                  bordered: false,
                                  onclick: () => {
                                    if (onchange) onchange("")
                                    openBool = false
                                  }
                                },
                                "清空选择"
                              ),
                              m(Button,
                                {
                                  size: "small",
                                  color: "main",
                                  variant: "solid",
                                  bordered: true,
                                  onclick: () => {
                                    if (!parsedDtObj.dateStr) {
                                      emitDateTimeFn("", parsedDtObj.hourNum, parsedDtObj.minuteNum)
                                    }
                                    openBool = false
                                  }
                                },
                                "应用时间"
                              )
                            ]
                          )
                        ]
                      : null
                  ]
                )
              )
            )
            : null
        ]
      )

      const trimmedError = String(error || "").trim()
      if (!label && !trimmedError && !hint && !extra) {
        return ext && Object.keys(ext).length ? m("", ext, controlBody) : controlBody
      }

      return m(GlueFormItem,
        {
          label,
          required,
          hint,
          extra,
          error: trimmedError,
          ext
        },
        controlBody
      )
    }
  }
}
