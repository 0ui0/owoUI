import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import GlueFormItem from "../glueFormItem/GlueFormItem.js"
import Card from "../card/Card.js"
import Button from "../button/Button.js"
import Icon from "../icon/Icon.js"

// 下拉选择组件：FormItem 承接标签，36px 定高触发器，弹出层采用 Card(mini) 迷你窗口 + Button 选项组合
export default () => {
  let openBool = false

  return {
    view: vnode => {
      const {
        label = "",
        title = "",
        options = [],
        value = "",
        disabled = false,
        onchange = null,
        ext = {}
      } = vnode.attrs

      const fieldTone = getColor("main").grayscale(4)
      const mainTone = getColor("main")
      const currentOption = options.find(opt => opt.value === value) || options[0] || { label: "", value: "" }
      const windowTitle = title || label || "请选择"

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
          m("button",
            {
              type: "button",
              disabled,
              "aria-expanded": String(openBool),
              "aria-haspopup": "listbox",
              style: {
                boxSizing: "border-box",
                width: "100%",
                height: "" + size.getSize(9) + "rem",
                padding: "0 " + size.getSize(4) + "rem",
                borderRadius: "" + size.getSize(8) + "rem",
                border: "" + size.getSize(0.25) + "rem solid " + (openBool ? mainTone.toHsl() : fieldTone.border(true).toHsl()),
                boxShadow: disabled
                  ? "none"
                  : openBool
                    ? "inset 0 0 0 " + size.getSize(0.25) + "rem " + mainTone.toHsl() + ", inset 0 " + size.getSize(0.5) + "rem " + size.getSize(2) + "rem " + fieldTone.shadow().alpha(0.3).toHsl()
                    : "inset 0 " + size.getSize(0.5) + "rem " + size.getSize(2) + "rem " + fieldTone.shadow().alpha(0.3).toHsl(),
                background: fieldTone.toHsl(),
                color: fieldTone.front().toHsl(),
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "" + size.getSize(2) + "rem",
                fontSize: "" + size.getSize(4) + "rem",
                lineHeight: "" + size.getSize(5) + "rem",
                fontFamily: "inherit",
                cursor: disabled ? "not-allowed" : "pointer",
                opacity: disabled ? 0.5 : 1,
                transition: "border-color 200ms ease, box-shadow 200ms ease"
              },
              onclick: () => {
                if (disabled) return
                openBool = !openBool
              }
            },
            [
              m("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, currentOption.label),
              m(Icon, { name: openBool ? "expand_less" : "expand_more", size: 5 })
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
                  title: windowTitle,
                  onClose: () => { openBool = false }
                },
                m("",
                  {
                    role: "listbox",
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      gap: "" + size.getSize(1) + "rem",
                      width: "100%"
                    }
                  },
                  options.map(opt => {
                    const selected = opt.value === value
                    return m(Button,
                      {
                        size: "medium",
                        block: true,
                        color: selected ? "main" : "gray",
                        variant: selected ? "solid" : "ghost",
                        bordered: selected,
                        onclick: () => {
                          openBool = false
                          if (onchange) onchange(opt.value)
                        },
                        ext: {
                          role: "option",
                          "aria-selected": String(selected)
                        }
                      },
                      m("span",
                        {
                          style: {
                            width: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: "" + size.getSize(2) + "rem"
                          }
                        },
                        [
                          m("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, opt.label),
                          selected ? m(Icon, { name: "check", size: 4 }) : null
                        ]
                      )
                    )
                  })
                )
              )
            )
            : null
        ]
      )

      if (!label) {
        return ext && Object.keys(ext).length ? m("", ext, controlBody) : controlBody
      }

      return m(GlueFormItem, { label, ext }, controlBody)
    }
  }
}
