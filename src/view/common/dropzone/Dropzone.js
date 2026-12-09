import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import GlueFormItem from "../glueFormItem/GlueFormItem.js"
import Surface from "../surface/Surface.js"
import Button from "../button/Button.js"
import Icon from "../icon/Icon.js"

const formatBytesFn = bytesNum => {
  const num = Math.max(0, Number(bytesNum) || 0)
  if (num < 1024) return "" + num + " B"
  if (num < 1024 * 1024) return "" + (num / 1024).toFixed(1) + " KB"
  return "" + (num / (1024 * 1024)).toFixed(2) + " MB"
}

// 拖拽上传区：基于 Surface + Button + Icon 原子组合，支持拖拽高亮、体积校验与已选文件管理
export default () => {
  let dragOverBool = false
  let rejectMsgStr = ""
  let fileInputDom = null

  return {
    view: vnode => {
      const {
        label = "",
        required = false,
        hint = "",
        extra = null,
        title = "将文件拖拽到此处，或点击下方按钮选择",
        description = "支持常见文档、图片与压缩包格式",
        accept = "",
        multiple = true,
        maxSizeBytes = null,
        files = [],
        error = "",
        disabled = false,
        onchange = null,
        ext = {}
      } = vnode.attrs

      const fieldTone = getColor("main").grayscale(4)
      const mainTone = getColor("main")
      const errTone = getColor("red")
      const mergedErrorStr = String(error || rejectMsgStr || "").trim()
      const highlightColor = mergedErrorStr
        ? errTone
        : dragOverBool
          ? mainTone
          : fieldTone.border(true)

      const ingestFilesFn = rawList => {
        if (disabled || !rawList || !rawList.length) return
        const incomingArr = Array.from(rawList)
        const limitBytesNum = maxSizeBytes !== null && maxSizeBytes !== undefined
          ? Math.max(0, Number(maxSizeBytes) || 0)
          : 0
        const acceptedArr = []
        const rejectedNamesArr = []

        incomingArr.forEach(fileObj => {
          if (limitBytesNum > 0 && fileObj.size > limitBytesNum) {
            rejectedNamesArr.push(fileObj.name)
          } else {
            acceptedArr.push({
              name: fileObj.name,
              size: fileObj.size,
              type: fileObj.type || "",
              raw: fileObj
            })
          }
        })

        rejectMsgStr = rejectedNamesArr.length
          ? "以下文件超出体积限制（" + formatBytesFn(limitBytesNum) + "）：" + rejectedNamesArr.join("、")
          : ""

        if (acceptedArr.length && onchange) {
          const nextFilesArr = multiple
            ? files.concat(acceptedArr)
            : [acceptedArr[0]]
          onchange(nextFilesArr)
        }
      }

      const dropzoneBody = m("",
        {
          style: {
            display: "flex",
            flexDirection: "column",
            gap: "" + size.getSize(3) + "rem",
            width: "100%"
          }
        },
        [
          m("input",
            {
              type: "file",
              multiple,
              accept: accept || undefined,
              disabled,
              style: {
                display: "none"
              },
              oncreate: elVnode => {
                fileInputDom = elVnode.dom
              },
              onremove: () => {
                fileInputDom = null
              },
              onchange: event => {
                ingestFilesFn(event.target.files)
                event.target.value = ""
              }
            }
          ),
          m(Surface,
            {
              level: 4,
              padding: 4,
              radius: true,
              fill: true,
              style: {
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "" + size.getSize(2) + "rem",
                textAlign: "center",
                background: dragOverBool
                  ? mainTone.alpha(0.12).toHsl()
                  : fieldTone.toHsl(),
                border: "" + size.getSize(0.25) + "rem " + (dragOverBool || mergedErrorStr ? "solid " : "dashed ") + highlightColor.toHsl(),
                boxShadow: disabled
                  ? "none"
                  : dragOverBool || mergedErrorStr
                    ? "inset 0 0 0 " + size.getSize(0.25) + "rem " + highlightColor.toHsl() + ", inset 0 " + size.getSize(0.5) + "rem " + size.getSize(2) + "rem " + fieldTone.shadow().alpha(0.3).toHsl()
                    : "inset 0 " + size.getSize(0.5) + "rem " + size.getSize(2) + "rem " + fieldTone.shadow().alpha(0.3).toHsl(),
                opacity: disabled ? 0.5 : 1,
                cursor: disabled ? "not-allowed" : "pointer",
                transition: "border-color 200ms ease, box-shadow 200ms ease, background-color 200ms ease"
              },
              ext: {
                role: "button",
                tabindex: disabled ? -1 : 0,
                "aria-disabled": disabled ? "true" : "false",
                onclick: () => {
                  if (!disabled && fileInputDom) fileInputDom.click()
                },
                onkeydown: event => {
                  if (!disabled && (event.key === "Enter" || event.key === " ")) {
                    event.preventDefault()
                    if (fileInputDom) fileInputDom.click()
                  }
                },
                ondragenter: event => {
                  event.preventDefault()
                  if (!disabled) dragOverBool = true
                },
                ondragover: event => {
                  event.preventDefault()
                  if (!disabled) dragOverBool = true
                },
                ondragleave: event => {
                  event.preventDefault()
                  dragOverBool = false
                },
                ondrop: event => {
                  event.preventDefault()
                  dragOverBool = false
                  if (event.dataTransfer) ingestFilesFn(event.dataTransfer.files)
                }
              }
            },
            [
              m(Surface,
                {
                  color: mainTone.alpha(0.16),
                  padding: 3,
                  radius: true,
                  style: {
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: mainTone.toHsl()
                  }
                },
                m(Icon,
                  {
                    name: "cloud_upload",
                    size: 6,
                    color: mainTone.toHsl()
                  }
                )
              ),
              m("",
                {
                  style: {
                    fontSize: "" + size.getSize(4) + "rem",
                    lineHeight: "" + size.getSize(5) + "rem",
                    fontWeight: 500,
                    color: fieldTone.front().toHsl()
                  }
                },
                title
              ),
              m("",
                {
                  style: {
                    fontSize: "" + size.getSize(3) + "rem",
                    lineHeight: "" + size.getSize(4) + "rem",
                    color: fieldTone.front().alpha(0.62).toHsl()
                  }
                },
                description
              ),
              m(Button,
                {
                  size: "small",
                  color: "main",
                  variant: "soft",
                  bordered: true,
                  disabled,
                  onclick: event => {
                    event.stopPropagation()
                    if (!disabled && fileInputDom) fileInputDom.click()
                  }
                },
                [
                  m(Icon,
                    {
                      name: "upload_file",
                      size: 4
                    }
                  ),
                  m("span", "选择文件")
                ]
              )
            ]
          ),
          files.length
            ? m("",
              {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  gap: "" + size.getSize(2) + "rem"
                }
              },
              files.map((fileItem, idxNum) => m(Surface,
                {
                  key: fileItem.name + "-" + idxNum,
                  level: 3,
                  padding: [2, 3],
                  radius: true,
                  fill: true,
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
                        gap: "" + size.getSize(2) + "rem",
                        minWidth: 0,
                        flex: 1
                      }
                    },
                    [
                      m(Icon,
                        {
                          name: "description",
                          size: 5,
                          color: mainTone.toHsl()
                        }
                      ),
                      m("span",
                        {
                          style: {
                            fontSize: "" + size.getSize(4) + "rem",
                            lineHeight: "" + size.getSize(5) + "rem",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap"
                          }
                        },
                        fileItem.name
                      )
                    ]
                  ),
                  m("",
                    {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "" + size.getSize(2) + "rem",
                        flexShrink: 0
                      }
                    },
                    [
                      m("span",
                        {
                          style: {
                            fontFamily: '"Spline Sans Mono", monospace',
                            fontSize: "" + size.getSize(3) + "rem",
                            lineHeight: "" + size.getSize(4) + "rem",
                            opacity: 0.65
                          }
                        },
                        formatBytesFn(fileItem.size)
                      ),
                      m(Button,
                        {
                          size: "mini",
                          round: true,
                          color: "gray",
                          variant: "ghost",
                          bordered: false,
                          disabled,
                          onclick: () => {
                            if (disabled || !onchange) return
                            rejectMsgStr = ""
                            onchange(files.filter((_, iNum) => iNum !== idxNum))
                          },
                          ext: {
                            "aria-label": "移除文件 " + fileItem.name
                          }
                        },
                        m(Icon,
                          {
                            name: "close",
                            size: 4
                          }
                        )
                      )
                    ]
                  )
                ]
              ))
            )
            : null
        ]
      )

      if (!label && !mergedErrorStr && !hint && !extra) {
        return ext && Object.keys(ext).length ? m("", ext, dropzoneBody) : dropzoneBody
      }

      return m(GlueFormItem,
        {
          label,
          required,
          hint,
          extra,
          error: mergedErrorStr,
          ext
        },
        dropzoneBody
      )
    }
  }
}
