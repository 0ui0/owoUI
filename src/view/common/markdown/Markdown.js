import size from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"
import Surface from "../surface/Surface.js"
import Divider from "../divider/Divider.js"
import Button from "../button/Button.js"
import Icon from "../icon/Icon.js"
import Table from "../table/Table.js"

const MONO_FONT = "\"Spline Sans Mono\", Menlo, Monaco, Consolas, monospace"

// 校验外链协议，仅放行 http / https
const isSafeUrl = url => /^https?:\/\//i.test(String(url || "").trim())

// 行内 Markdown 解析器：支持行内代码、粗体、斜体、删除线与安全超链接（纯 Mithril vnode，零 XSS）
const parseInline = (text, tone) => {
  const nodes = []
  const tokenRe = /(`[^`]+`|\*\*[^*]+\*\*|~~[^~]+~~|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g
  const codeTone = getColor("main").grayscale(4)
  const linkTone = getColor("blue")
  let lastIndex = 0
  let match

  while ((match = tokenRe.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index))
    }
    const token = match[0]

    if (token.startsWith("`")) {
      nodes.push(
        m("code",
          {
            style: {
              padding: "" + size.getSize(0.5) + "rem " + size.getSize(2) + "rem",
              borderRadius: "" + size.getSize(8) + "rem",
              background: codeTone.toHsl(),
              color: codeTone.front().toHsl(),
              fontFamily: MONO_FONT,
              fontSize: "" + size.getSize(3) + "rem",
              lineHeight: "" + size.getSize(5) + "rem"
            }
          },
          token.slice(1, -1)
        )
      )
    } else if (token.startsWith("**")) {
      nodes.push(m("strong", { style: { fontWeight: 600, color: tone.front().toHsl() } }, token.slice(2, -2)))
    } else if (token.startsWith("~~")) {
      nodes.push(m("del", { style: { opacity: 0.65 } }, token.slice(2, -2)))
    } else if (token.startsWith("*")) {
      nodes.push(m("em", token.slice(1, -1)))
    } else if (token.startsWith("[")) {
      const mLink = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token)
      if (mLink && isSafeUrl(mLink[2])) {
        nodes.push(
          m("a",
            {
              href: mLink[2].trim(),
              target: "_blank",
              rel: "noopener noreferrer",
              style: {
                color: linkTone.toHsl(),
                textDecoration: "underline",
                fontWeight: 500
              }
            },
            mLink[1]
          )
        )
      } else {
        nodes.push(token)
      }
    }

    lastIndex = tokenRe.lastIndex
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex))
  }

  return nodes
}

// 块级 Markdown 解析器：将纯文本解析为结构化 AST 块数组
const parseBlocks = source => {
  const lines = String(source || "").replace(/\r\n/g, "\n").split("\n")
  const blocks = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trim()

    if (!trimmed) {
      i += 1
      continue
    }

    // 1. 围栏代码块 ```lang
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim() || "text"
      const codeLines = []
      i += 1
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i])
        i += 1
      }
      if (i < lines.length) i += 1
      blocks.push({ type: "code", lang, code: codeLines.join("\n") })
      continue
    }

    // 2. 水平分割线
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push({ type: "hr" })
      i += 1
      continue
    }

    // 3. 标题 # ~ ####
    const hMatch = /^(#{1,4})\s+(.+)$/.exec(trimmed)
    if (hMatch) {
      blocks.push({ type: "heading", level: hMatch[1].length, text: hMatch[2].trim() })
      i += 1
      continue
    }

    // 4. 引用块 >
    if (trimmed.startsWith(">")) {
      const quoteLines = []
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""))
        i += 1
      }
      blocks.push({ type: "quote", lines: quoteLines })
      continue
    }

    // 5. Markdown 表格
    if (trimmed.includes("|") && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])) {
      const splitRow = row => row.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(cell => cell.trim())
      const headers = splitRow(trimmed)
      i += 2
      const rows = []
      while (i < lines.length && lines[i].trim().includes("|")) {
        rows.push(splitRow(lines[i]))
        i += 1
      }
      blocks.push({ type: "table", headers, rows })
      continue
    }

    // 6. 无序列表 / 任务清单
    if (/^[-*+]\s+/.test(trimmed)) {
      const items = []
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        const body = lines[i].trim().replace(/^[-*+]\s+/, "")
        const taskMatch = /^\[( |x|X)\]\s+(.*)$/.exec(body)
        if (taskMatch) {
          items.push({ task: true, checked: taskMatch[1].toLowerCase() === "x", text: taskMatch[2] })
        } else {
          items.push({ task: false, text: body })
        }
        i += 1
      }
      blocks.push({ type: "ul", items })
      continue
    }

    // 7. 有序列表
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = []
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""))
        i += 1
      }
      blocks.push({ type: "ol", items })
      continue
    }

    // 8. 普通段落
    const paraLines = []
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("```") &&
      !/^(#{1,4})\s+/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith(">") &&
      !/^[-*+]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^(-{3,}|\*{3,}|_{3,})$/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim())
      i += 1
    }
    blocks.push({ type: "paragraph", text: paraLines.join(" ") })
  }

  return blocks
}

// Markdown 预览卡片与纯函数格式化组件（严格遵循 ui.md 五档灰阶、单一 32px 圆角与离散 4px 字号阶梯）
export default {
  oninit: vnode => {
    vnode.state.copiedIndex = -1
  },

  view: vnode => {
    const {
      content = "",
      card = true,
      ext = {}
    } = vnode.attrs

    const surfaceTone = getColor("main").grayscale(3)
    const codeTone = getColor("main").grayscale(4)
    const headTone = getColor("main").grayscale(4)
    const mainTone = getColor("main")
    const blocks = parseBlocks(content)

    const headingSpec = {
      1: { fontK: 7, lhK: 8, weight: 700 },
      2: { fontK: 6, lhK: 7, weight: 600 },
      3: { fontK: 5, lhK: 6, weight: 600 },
      4: { fontK: 4, lhK: 5, weight: 600 }
    }

    const rendered = blocks.map((block, index) => {
      if (block.type === "heading") {
        const spec = headingSpec[block.level] || headingSpec[4]
        return m("",
          {
            style: {
              fontSize: "" + size.getSize(spec.fontK) + "rem",
              lineHeight: "" + size.getSize(spec.lhK) + "rem",
              fontWeight: spec.weight,
              color: surfaceTone.front().toHsl(),
              marginTop: index === 0 ? 0 : "" + size.getSize(2) + "rem"
            }
          },
          parseInline(block.text, surfaceTone)
        )
      }

      if (block.type === "paragraph") {
        return m("",
          {
            style: {
              fontSize: "" + size.getSize(4) + "rem",
              lineHeight: "" + size.getSize(5) + "rem",
              color: surfaceTone.front().toHsl()
            }
          },
          parseInline(block.text, surfaceTone)
        )
      }

      if (block.type === "hr") {
        return m(Divider, { spacing: 1 })
      }

      if (block.type === "quote") {
        const discuzQuotePath = "M 2 21 L 2 14 C 2 7.5 5.4 3.2 11.2 1.8 L 11.2 5.4 C 8.0 6.5 6.8 8.8 6.6 12.2 L 11.2 12.2 L 11.2 21 Z"
        return m(Surface,
          {
            level: 4,
            padding: [3, 4],
            style: {
              display: "flex",
              alignItems: "flex-start",
              gap: "" + size.getSize(3) + "rem",
              fontSize: "" + size.getSize(4) + "rem",
              lineHeight: "" + size.getSize(5) + "rem"
            }
          },
          [
            m("svg",
              {
                viewBox: "0 0 28 24",
                "aria-hidden": "true",
                style: {
                  width: "" + size.getSize(6) + "rem",
                  height: "" + size.getSize(5) + "rem",
                  color: mainTone.toHsl(),
                  flexShrink: 0
                }
              },
              [
                m("path", { d: discuzQuotePath, fill: "currentColor" }),
                m("path", { d: discuzQuotePath, fill: "currentColor", transform: "translate(13.8, 0)" })
              ]
            ),
            m("",
              {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  gap: "" + size.getSize(1) + "rem",
                  minWidth: 0
                }
              },
              block.lines.map(qLine => m("span", parseInline(qLine, codeTone)))
            )
          ]
        )
      }

      if (block.type === "ul") {
        return m("",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "" + size.getSize(2) + "rem"
            }
          },
          block.items.map(item => m("",
            {
              style: {
                display: "flex",
                alignItems: "flex-start",
                gap: "" + size.getSize(2) + "rem",
                fontSize: "" + size.getSize(4) + "rem",
                lineHeight: "" + size.getSize(5) + "rem",
                color: surfaceTone.front().toHsl()
              }
            },
            [
              item.task
                ? m("span",
                  {
                    style: {
                      color: item.checked ? getColor("green").toHsl() : surfaceTone.front().alpha(0.55).toHsl(),
                      display: "inline-flex",
                      alignItems: "center",
                      flexShrink: 0
                    }
                  },
                  m(Icon, { name: item.checked ? "check_circle" : "radio_button_unchecked", size: 5 })
                )
                : m("span",
                  {
                    style: {
                      width: "" + size.getSize(2) + "rem",
                      height: "" + size.getSize(2) + "rem",
                      marginTop: "" + size.getSize(2) + "rem",
                      borderRadius: "50%",
                      background: mainTone.toHsl(),
                      flexShrink: 0
                    }
                  }
                ),
              m("span",
                {
                  style: {
                    opacity: item.task && item.checked ? 0.68 : 1,
                    textDecoration: item.task && item.checked ? "line-through" : "none"
                  }
                },
                parseInline(item.text, surfaceTone)
              )
            ]
          ))
        )
      }

      if (block.type === "ol") {
        return m("",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "" + size.getSize(2) + "rem"
            }
          },
          block.items.map((itemText, idx) => m("",
            {
              style: {
                display: "flex",
                alignItems: "flex-start",
                gap: "" + size.getSize(2) + "rem",
                fontSize: "" + size.getSize(4) + "rem",
                lineHeight: "" + size.getSize(5) + "rem",
                color: surfaceTone.front().toHsl()
              }
            },
            [
              m("span",
                {
                  style: {
                    minWidth: "" + size.getSize(5) + "rem",
                    fontWeight: 600,
                    color: mainTone.toHsl(),
                    flexShrink: 0
                  }
                },
                String(idx + 1) + "."
              ),
              m("span", parseInline(itemText, surfaceTone))
            ]
          ))
        )
      }

      if (block.type === "table") {
        const tableTone = getColor("main").grayscale(4)
        const tableHeadTone = getColor("main")
        const columnsArr = block.headers.map((headerStr, colIdxNum) => ({
          key: "c" + colIdxNum,
          title: parseInline(headerStr, tableHeadTone),
          render: rowObj => parseInline(rowObj["c" + colIdxNum] || "", tableTone)
        }))
        const rowsArr = block.rows.map((cellsArr, rowIdxNum) => {
          const rowObj = { key: "r" + rowIdxNum }
          cellsArr.forEach((cellStr, colIdxNum) => {
            rowObj["c" + colIdxNum] = cellStr
          })
          return rowObj
        })

        return m(Table,
          {
            level: 4,
            columns: columnsArr,
            rows: rowsArr
          }
        )
      }

      if (block.type === "code") {
        const isCopied = vnode.state.copiedIndex === index
        return m(Surface,
          {
            level: 4,
            padding: [3, 4],
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "" + size.getSize(2) + "rem"
            }
          },
          [
            m("",
              {
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "" + size.getSize(2) + "rem"
                }
              },
              [
                m("span",
                  {
                    style: {
                      fontFamily: MONO_FONT,
                      fontSize: "" + size.getSize(3) + "rem",
                      lineHeight: "" + size.getSize(4) + "rem",
                      fontWeight: 500,
                      color: codeTone.front().alpha(0.68).toHsl()
                    }
                  },
                  block.lang
                ),
                m(Button,
                  {
                    size: "small",
                    color: isCopied ? "green" : "gray",
                    variant: "soft",
                    onclick: () => {
                      if (typeof navigator !== "undefined" && navigator.clipboard) {
                        navigator.clipboard.writeText(block.code).catch(() => {})
                      }
                      vnode.state.copiedIndex = index
                      setTimeout(() => {
                        if (vnode.state.copiedIndex === index) {
                          vnode.state.copiedIndex = -1
                          m.redraw()
                        }
                      }, 1500)
                    }
                  },
                  [
                    m(Icon, { name: isCopied ? "check" : "content_copy", size: 4 }),
                    m("span", isCopied ? "已复制" : "复制代码")
                  ]
                )
              ]
            ),
            m("pre",
              {
                style: {
                  margin: 0,
                  overflowX: "auto",
                  fontFamily: MONO_FONT,
                  fontSize: "" + size.getSize(3) + "rem",
                  lineHeight: "" + size.getSize(5) + "rem",
                  color: codeTone.front().toHsl()
                }
              },
              m("code", block.code)
            )
          ]
        )
      }

      return null
    })

    if (!card) {
      return m("",
        {
          style: {
            display: "flex",
            flexDirection: "column",
            gap: "" + size.getSize(3) + "rem"
          },
          ...ext
        },
        rendered
      )
    }

    return m(Surface,
      {
        level: 3,
        padding: 4,
        style: {
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: "" + size.getSize(3) + "rem"
        },
        ext
      },
      rendered
    )
  }
}
