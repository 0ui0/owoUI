import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Dropzone from "../common/dropzone/Dropzone.js"

export default () => {
  let multiFilesArr = [
    {
      name: "design-tokens-v2.json",
      size: 18432
    },
    {
      name: "release-notes.md",
      size: 4620
    }
  ]
  let singleFilesArr = []

  return {
    view: () => pageShell(
      "拖拽上传区 Dropzone",
      "支持拖拽悬停零跳动高亮、文件体积校验、多文件/单文件模式与已选清单快捷移除。",
      [
        group(
          "多文件与单文件限制",
          "可直接拖入本地文件或点击按钮选择",
          [
            m("",
              {
                style: {
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(" + size.getSize(84) + "rem, 1fr))",
                  gap: "" + size.getSize(4) + "rem"
                }
              },
              [
                m(Dropzone,
                  {
                    label: "附件上传（多文件）",
                    hint: "支持同时添加多个文件，单个不超过 5 MB",
                    maxSizeBytes: 5 * 1024 * 1024,
                    files: multiFilesArr,
                    onchange: nextArr => {
                      multiFilesArr = nextArr
                    }
                  }
                ),
                m(Dropzone,
                  {
                    label: "封面图上传（单文件 · 限 2 MB）",
                    title: "拖拽 PNG / JPG / WebP 到此处",
                    description: "仅保留最新选中的单个图片文件",
                    accept: "image/*",
                    multiple: false,
                    maxSizeBytes: 2 * 1024 * 1024,
                    files: singleFilesArr,
                    onchange: nextArr => {
                      singleFilesArr = nextArr
                    }
                  }
                )
              ]
            )
          ]
        ),
        group(
          "禁用态",
          "只读归档场景下阻止点击与拖拽投放",
          [
            m("",
              {
                style: {
                  maxWidth: "" + size.getSize(110) + "rem"
                }
              },
              m(Dropzone,
                {
                  label: "归档附件（禁用态）",
                  title: "当前目录已锁定，暂不支持上传",
                  description: "请联系项目维护者解除只读状态",
                  disabled: true
                }
              )
            )
          ]
        )
      ]
    )
  }
}
