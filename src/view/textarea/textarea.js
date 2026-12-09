import { getSize } from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import GlueFormItem from "../common/glueFormItem/GlueFormItem.js"
import GlueInput from "../common/glueInput/GlueInput.js"
import Textarea from "../common/textarea/Textarea.js"
import Typography from "../common/typography/Typography.js"

export default () => {
  let noteStr = "暖灰粉棕与 32px 统一圆角让长文本编辑区同样保持柔和触感。"
  let limitStr = "用于记录发布变更摘要，支持实时等宽字数统计。"
  let autoStr = "试着在这里多敲几行回车，\n输入区会随着内容自动平滑增高，\n无需手动拖拽右下角。"
  let errStr = "仅两字"

  return {
    view: () => pageShell(
      "多行文本域 Textarea",
      "单层原生 <textarea> 原子，严格采用 32px 圆角与 1.6rem（16px）全向安全内边距；复杂外饰（如底部字数统计）通过 GlueInput(multiline) 组合拼装。",
      [
        group(
          "标准形态与功能变体",
          "独立原生原子 / GlueInput 组合字数统计 / 自动增高 / 报错与禁用",
          [
            m(
              "",
              {
                style: {
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(" + getSize(76) + "rem, 1fr))",
                  gap: "" + getSize(4) + "rem"
                }
              },
              [
                m(
                  GlueFormItem,
                  {
                    label: "基础多行输入"
                  },
                  m(
                    Textarea,
                    {
                      value: noteStr,
                      placeholder: "请输入补充说明...",
                      rows: 4,
                      oninput: event => {
                        noteStr = event.target.value
                      }
                    }
                  )
                ),
                m(
                  GlueFormItem,
                  {
                    label: "发布说明（GlueInput + 字数统计）",
                    required: true
                  },
                  m(
                    GlueInput,
                    {
                      multiline: true,
                      suffix: m(
                        "",
                        {
                          style: {
                            display: "flex",
                            justifyContent: "flex-end"
                          }
                        },
                        m(
                          Typography,
                          {
                            scale: "monoMd",
                            color: limitStr.length >= 80 ? "red" : "",
                            muted: limitStr.length < 80
                          },
                          "" + limitStr.length + " / 80"
                        )
                      )
                    },
                    m(
                      Textarea,
                      {
                        bare: true,
                        value: limitStr,
                        placeholder: "最多输入 80 字...",
                        rows: 4,
                        maxlength: 80,
                        oninput: event => {
                          limitStr = event.target.value
                        }
                      }
                    )
                  )
                ),
                m(
                  GlueFormItem,
                  {
                    label: "自动增高模式（autoResize）",
                    hint: "随内容行数自动伸缩，避免出现内部滚动条"
                  },
                  m(
                    Textarea,
                    {
                      value: autoStr,
                      rows: 3,
                      autoResize: true,
                      oninput: event => {
                        autoStr = event.target.value
                      }
                    }
                  )
                ),
                m(
                  GlueFormItem,
                  {
                    label: "故障复盘（报错态）",
                    error: "复盘描述不得少于 10 个字符，请补充根因与处理步骤。"
                  },
                  m(
                    Textarea,
                    {
                      value: errStr,
                      rows: 3,
                      error: true,
                      oninput: event => {
                        errStr = event.target.value
                      }
                    }
                  )
                ),
                m(
                  GlueFormItem,
                  {
                    label: "归档备注（禁用态）"
                  },
                  m(
                    Textarea,
                    {
                      value: "该版本已锁定归档，当前仅允许只读查阅。",
                      rows: 3,
                      disabled: true
                    }
                  )
                )
              ]
            )
          ]
        )
      ]
    )
  }
}
