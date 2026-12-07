import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import InputField from "../common/inputField/InputField.js"
import data from "./inputFieldData.js"

export default {
  view: () => pageShell(
    "输入框 Input Field",
    "覆盖常规文本、密码显隐、报错校验、禁用态与前置图标五项变体；定高 36px、圆角 32px，聚焦态 2px 主色零跳动高亮，报错态转向 red 语义色。",
    [
      group(
        "五项标准变体",
        "text / password / error / disabled / icon",
        [
          m("",
            {
              style: {
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(" + size.getSize(68) + "rem, 1fr))",
                gap: "" + size.getSize(4) + "rem"
              }
            },
            [
              m(InputField,
                {
                  label: "项目名称",
                  value: data.textValue,
                  placeholder: "请输入工作区名称...",
                  oninput: val => {
                    data.textValue = val
                  }
                }
              ),
              m(InputField,
                {
                  label: "访问密钥（密码显隐）",
                  type: "password",
                  icon: "lock",
                  value: data.passwordValue,
                  placeholder: "请输入访问密钥...",
                  oninput: val => {
                    data.passwordValue = val
                  }
                }
              ),
              m(InputField,
                {
                  label: "联系邮箱（报错态）",
                  value: data.errorValue,
                  placeholder: "name@example.com",
                  error: "邮箱地址格式不正确，请核查后重新输入。",
                  oninput: val => {
                    data.errorValue = val
                  }
                }
              ),
              m(InputField,
                {
                  label: "系统路径（禁用态）",
                  value: data.disabledValue,
                  disabled: true
                }
              ),
              m(InputField,
                {
                  label: "快速检索（前置图标）",
                  value: data.searchValue,
                  placeholder: "搜索组件或设计令牌...",
                  icon: "search",
                  oninput: val => {
                    data.searchValue = val
                  }
                }
              )
            ]
          )
        ]
      )
    ]
  )
}
