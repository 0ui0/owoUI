import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Textarea from "../common/textarea/Textarea.js"

export default () => {
  let noteStr = "暖灰粉棕与 32px 统一圆角让长文本编辑区同样保持柔和触感。"
  let limitStr = "用于记录发布变更摘要，支持实时等宽字数统计。"
  let autoStr = "试着在这里多敲几行回车，\n输入区会随着内容自动平滑增高，\n无需手动拖拽右下角。"
  let errStr = "仅两字"

  return {
    view: () => pageShell(
      "多行文本域 Textarea",
      "严格采用 32px 圆角与 1.6rem（16px）全向文本安全内边距，支持字数统计、自动增高、报错校验与禁用态。",
      [
        group(
          "标准形态与功能变体",
          "基础多行 / 字数上限统计 / 自动增高 / 报错与禁用",
          [
            m("",
              {
                style: {
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(" + size.getSize(76) + "rem, 1fr))",
                  gap: "" + size.getSize(4) + "rem"
                }
              },
              [
                m(Textarea,
                  {
                    label: "基础多行输入",
                    value: noteStr,
                    placeholder: "请输入补充说明...",
                    rows: 4,
                    oninput: nextVal => {
                      noteStr = nextVal
                    }
                  }
                ),
                m(Textarea,
                  {
                    label: "发布说明（带字数统计）",
                    required: true,
                    value: limitStr,
                    placeholder: "最多输入 80 字...",
                    rows: 4,
                    maxLength: 80,
                    oninput: nextVal => {
                      limitStr = nextVal
                    }
                  }
                ),
                m(Textarea,
                  {
                    label: "自动增高模式（autoResize）",
                    hint: "随内容行数自动伸缩，避免出现内部滚动条",
                    value: autoStr,
                    rows: 3,
                    autoResize: true,
                    oninput: nextVal => {
                      autoStr = nextVal
                    }
                  }
                ),
                m(Textarea,
                  {
                    label: "故障复盘（报错态）",
                    value: errStr,
                    rows: 3,
                    error: "复盘描述不得少于 10 个字符，请补充根因与处理步骤。",
                    oninput: nextVal => {
                      errStr = nextVal
                    }
                  }
                ),
                m(Textarea,
                  {
                    label: "归档备注（禁用态）",
                    value: "该版本已锁定归档，当前仅允许只读查阅。",
                    rows: 3,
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
