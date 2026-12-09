import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import GlueFormItem from "../glueFormItem/GlueFormItem.js"
import Button from "../button/Button.js"
import Icon from "../icon/Icon.js"

// 单行输入框：36px 定高、1px 边框 + 1px 内阴影零跳动 2px 聚焦/报错框；支持密码显隐切换；标签与报错统一委托 FormItem
export default () => {
  let focusedBool = false
  let revealedBool = false

  return {
    view: vnode => {
      const {
        label = "",
        required = false,
        hint = "",
        extra = null,
        type = "text",
        showPasswordToggle = true,
        value = "",
        placeholder = "",
        icon = "",
        error = "",
        disabled = false,
        oninput = null,
        ext = {}
      } = vnode.attrs

      const fieldTone = getColor("main").grayscale(4)
      const mainTone = getColor("main")
      const errTone = getColor("red")
      const isPasswordBool = type === "password"
      const hasToggleBool = isPasswordBool && showPasswordToggle
      const borderColor = error
        ? errTone
        : focusedBool
          ? mainTone
          : fieldTone.border(true)

      const inputBox = m("",
        {
          style: {
            position: "relative",
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            gap: "" + size.getSize(2) + "rem",
            width: "100%",
            height: "" + size.getSize(9) + "rem",
            padding: hasToggleBool
              ? "0 " + size.getSize(2) + "rem 0 " + size.getSize(4) + "rem"
              : "0 " + size.getSize(4) + "rem",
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
          icon
            ? m(Icon,
              {
                name: icon,
                size: 5,
                color: fieldTone.front().alpha(0.62).toHsl()
              }
            )
            : null,
          m("input",
            {
              type: isPasswordBool && revealedBool ? "text" : type,
              value,
              disabled,
              "aria-invalid": error ? "true" : "false",
              style: {
                flex: 1,
                minWidth: 0,
                padding: 0,
                border: "transparent",
                outline: "none",
                background: "none",
                color: fieldTone.front().toHsl(),
                fontSize: "" + size.getSize(4) + "rem",
                lineHeight: "" + size.getSize(5) + "rem",
                fontFamily: "inherit",
                cursor: disabled ? "not-allowed" : "text"
              },
              onfocus: () => {
                focusedBool = true
              },
              onblur: () => {
                focusedBool = false
              },
              oninput: event => {
                if (oninput) oninput(event.target.value)
              }
            }
          ),
          !value && placeholder
            ? m("span",
              {
                style: {
                  position: "absolute",
                  left: "" + size.getSize(icon ? 11 : 4) + "rem",
                  right: "" + size.getSize(hasToggleBool ? 10 : 4) + "rem",
                  pointerEvents: "none",
                  fontSize: "" + size.getSize(4) + "rem",
                  color: fieldTone.front().alpha(0.42).toHsl(),
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis"
                }
              },
              placeholder
            )
            : null,
          hasToggleBool
            ? m(Button,
              {
                size: "mini",
                round: true,
                color: "gray",
                variant: "ghost",
                bordered: false,
                disabled,
                onclick: () => {
                  revealedBool = !revealedBool
                },
                ext: {
                  "aria-label": revealedBool ? "隐藏密码" : "显示密码"
                }
              },
              m(Icon,
                {
                  name: revealedBool ? "visibility_off" : "visibility",
                  size: 4
                }
              )
            )
            : null
        ]
      )

      const trimmedError = String(error || "").trim()
      if (!label && !trimmedError && !hint && !extra) {
        return ext && Object.keys(ext).length ? m("", ext, inputBox) : inputBox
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
        inputBox
      )
    }
  }
}
