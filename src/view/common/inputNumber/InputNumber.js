import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import GlueFormItem from "../glueFormItem/GlueFormItem.js"
import Button from "../button/Button.js"
import Icon from "../icon/Icon.js"

const getDecimalsFn = (stepNum, precisionVal) => {
  if (precisionVal !== null && precisionVal !== undefined) {
    return Math.max(0, Math.floor(Number(precisionVal) || 0))
  }
  const stepStr = String(stepNum)
  const dotIndexNum = stepStr.indexOf(".")
  return dotIndexNum === -1 ? 0 : stepStr.length - dotIndexNum - 1
}

const clampAndRoundFn = (rawNum, minVal, maxVal, decimalsNum) => {
  const boundedLowNum = minVal !== null && minVal !== undefined ? Math.max(minVal, rawNum) : rawNum
  const boundedNum = maxVal !== null && maxVal !== undefined ? Math.min(maxVal, boundedLowNum) : boundedLowNum
  return Number(boundedNum.toFixed(decimalsNum))
}

// 数字步进框：36px 定高胶囊框 + 圆形 mini 加减按钮，支持键盘上下步进、边界钳位与浮点精度防漂移
export default () => {
  let focusedBool = false
  let draftStr = null

  return {
    view: vnode => {
      const {
        label = "",
        required = false,
        hint = "",
        extra = null,
        value = 0,
        min = null,
        max = null,
        step = 1,
        precision = null,
        error = "",
        disabled = false,
        onchange = null,
        ext = {}
      } = vnode.attrs

      const stepNum = Number(step) || 1
      const decimalsNum = getDecimalsFn(stepNum, precision)
      const currentNum = Number.isFinite(Number(value)) ? Number(value) : 0
      const formattedStr = currentNum.toFixed(decimalsNum)
      const atMinBool = min !== null && min !== undefined && currentNum <= min
      const atMaxBool = max !== null && max !== undefined && currentNum >= max

      const fieldTone = getColor("main").grayscale(4)
      const mainTone = getColor("main")
      const errTone = getColor("red")
      const borderColor = error
        ? errTone
        : focusedBool
          ? mainTone
          : fieldTone.border(true)

      const applyNextFn = targetNum => {
        if (disabled) return
        const resolvedNum = clampAndRoundFn(targetNum, min, max, decimalsNum)
        draftStr = null
        if (onchange) onchange(resolvedNum)
      }

      const stepperBox = m("",
        {
          style: {
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "" + size.getSize(2) + "rem",
            width: "100%",
            height: "" + size.getSize(9) + "rem",
            padding: "0 " + size.getSize(1) + "rem",
            borderRadius: "" + size.getSize(8) + "rem",
            background: fieldTone.toHsl(),
            border: "" + size.getSize(0.25) + "rem solid " + borderColor.toHsl(),
            boxShadow: disabled
              ? "none"
              : error || focusedBool
                ? "inset 0 0 0 " + size.getSize(0.25) + "rem " + borderColor.toHsl() + ", inset 0 " + size.getSize(0.5) + "rem " + size.getSize(2) + "rem " + fieldTone.shadow().alpha(0.3).toHsl()
                : "inset 0 " + size.getSize(0.5) + "rem " + size.getSize(2) + "rem " + fieldTone.shadow().alpha(0.3).toHsl(),
            opacity: disabled ? 0.5 : 1,
            transition: "border-color 200ms ease, box-shadow 200ms ease"
          }
        },
        [
          m(Button,
            {
              size: "mini",
              round: true,
              color: "main",
              variant: "solid",
              bordered: true,
              disabled: disabled || atMinBool,
              onclick: () => {
                applyNextFn(currentNum - stepNum)
              },
              ext: {
                "aria-label": "减少数值"
              }
            },
            m(Icon,
              {
                name: "remove",
                size: 4
              }
            )
          ),
          m("input",
            {
              type: "text",
              inputmode: decimalsNum > 0 ? "decimal" : "numeric",
              role: "spinbutton",
              "aria-valuenow": String(currentNum),
              "aria-valuemin": min !== null && min !== undefined ? String(min) : undefined,
              "aria-valuemax": max !== null && max !== undefined ? String(max) : undefined,
              "aria-invalid": error ? "true" : "false",
              disabled,
              value: draftStr !== null ? draftStr : formattedStr,
              style: {
                flex: 1,
                minWidth: 0,
                padding: 0,
                border: "transparent",
                outline: "none",
                background: "none",
                textAlign: "center",
                color: fieldTone.front().toHsl(),
                fontFamily: '"Spline Sans Mono", monospace',
                fontSize: "" + size.getSize(4) + "rem",
                lineHeight: "" + size.getSize(5) + "rem",
                cursor: disabled ? "not-allowed" : "text"
              },
              onfocus: () => {
                focusedBool = true
                draftStr = formattedStr
              },
              onblur: () => {
                focusedBool = false
                const parsedNum = Number(draftStr)
                draftStr = null
                if (Number.isFinite(parsedNum)) {
                  applyNextFn(parsedNum)
                }
              },
              oninput: event => {
                draftStr = event.target.value
              },
              onkeydown: event => {
                if (event.key === "ArrowUp") {
                  event.preventDefault()
                  applyNextFn(currentNum + stepNum)
                } else if (event.key === "ArrowDown") {
                  event.preventDefault()
                  applyNextFn(currentNum - stepNum)
                } else if (event.key === "Enter") {
                  const parsedNum = Number(draftStr)
                  draftStr = null
                  if (Number.isFinite(parsedNum)) {
                    applyNextFn(parsedNum)
                  }
                }
              }
            }
          ),
          m(Button,
            {
              size: "mini",
              round: true,
              color: "main",
              variant: "solid",
              bordered: true,
              disabled: disabled || atMaxBool,
              onclick: () => {
                applyNextFn(currentNum + stepNum)
              },
              ext: {
                "aria-label": "增加数值"
              }
            },
            m(Icon,
              {
                name: "add",
                size: 4
              }
            )
          )
        ]
      )

      const trimmedError = String(error || "").trim()
      if (!label && !trimmedError && !hint && !extra) {
        return ext && Object.keys(ext).length ? m("", ext, stepperBox) : stepperBox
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
        stepperBox
      )
    }
  }
}
