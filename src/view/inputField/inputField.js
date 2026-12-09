import { getSize } from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import GlueFormItem from "../common/glueFormItem/GlueFormItem.js"
import GlueInput from "../common/glueInput/GlueInput.js"
import Input from "../common/input/Input.js"
import Button from "../common/button/Button.js"
import Icon from "../common/icon/Icon.js"
import data from "./inputFieldData.js"

export default () => {
  let revealedBool = false

  return {
    view() {
      return pageShell(
        "输入框 Input & GlueInput",
        "单层原生 <input> 原子与四档按钮严格齐平；需要前置图标、后置按钮（密码显隐/清空）等组合外饰时套一层 GlueInput 胶水。",
        [
          group(
            "五项标准变体（Input 与 GlueInput 组合）",
            "text / password / error / disabled / prefix icon",
            [
              m(
                "",
                {
                  style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(" + getSize(68) + "rem, 1fr))",
                    gap: "" + getSize(4) + "rem"
                  }
                },
                [
                  m(
                    GlueFormItem,
                    {
                      label: "项目名称（纯原子 Input）"
                    },
                    m(
                      Input,
                      {
                        value: data.textValue,
                        placeholder: "请输入工作区名称...",
                        oninput: event => {
                          data.textValue = event.target.value
                        }
                      }
                    )
                  ),
                  m(
                    GlueFormItem,
                    {
                      label: "访问密钥（GlueInput + 密码显隐）"
                    },
                    m(
                      GlueInput,
                      {
                        prefix: m(
                          Icon,
                          {
                            name: "lock",
                            size: 5
                          }
                        ),
                        suffix: m(
                          Button,
                          {
                            size: "mini",
                            round: true,
                            color: "gray",
                            variant: "ghost",
                            bordered: false,
                            onclick: () => {
                              revealedBool = !revealedBool
                            },
                            ext: {
                              "aria-label": revealedBool ? "隐藏密码" : "显示密码"
                            }
                          },
                          m(
                            Icon,
                            {
                              name: revealedBool ? "visibility_off" : "visibility",
                              size: 4
                            }
                          )
                        )
                      },
                      m(
                        Input,
                        {
                          bare: true,
                          type: revealedBool ? "text" : "password",
                          value: data.passwordValue,
                          placeholder: "请输入访问密钥...",
                          oninput: event => {
                            data.passwordValue = event.target.value
                          }
                        }
                      )
                    )
                  ),
                  m(
                    GlueFormItem,
                    {
                      label: "联系邮箱（报错态）",
                      error: "邮箱地址格式不正确，请核查后重新输入。"
                    },
                    m(
                      Input,
                      {
                        value: data.errorValue,
                        placeholder: "name@example.com",
                        error: true,
                        oninput: event => {
                          data.errorValue = event.target.value
                        }
                      }
                    )
                  ),
                  m(
                    GlueFormItem,
                    {
                      label: "系统路径（禁用态）"
                    },
                    m(
                      Input,
                      {
                        value: data.disabledValue,
                        disabled: true
                      }
                    )
                  ),
                  m(
                    GlueFormItem,
                    {
                      label: "快速检索（GlueInput + 前置图标）"
                    },
                    m(
                      GlueInput,
                      {
                        prefix: m(
                          Icon,
                          {
                            name: "search",
                            size: 5
                          }
                        )
                      },
                      m(
                        Input,
                        {
                          bare: true,
                          value: data.searchValue,
                          placeholder: "搜索组件或设计令牌...",
                          oninput: event => {
                            data.searchValue = event.target.value
                          }
                        }
                      )
                    )
                  )
                ]
              )
            ]
          ),
          group(
            "四档定高与按钮齐平（mini / small / medium / large）",
            "与 Button 四档高度像素级对齐（24 / 32 / 36 / 44px）",
            [
              m(
                "",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: "" + getSize(3) + "rem",
                    maxWidth: "" + getSize(120) + "rem"
                  }
                },
                ["mini", "small", "medium", "large"].map(sizeName => m(
                  "",
                  {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: "" + getSize(2) + "rem"
                    }
                  },
                  [
                    m(
                      Input,
                      {
                        size: sizeName,
                        placeholder: "size: " + sizeName
                      }
                    ),
                    m(
                      Button,
                      {
                        size: sizeName
                      },
                      sizeName
                    )
                  ]
                ))
              )
            ]
          )
        ]
      )
    }
  }
}
