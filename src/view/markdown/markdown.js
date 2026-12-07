import size from "../../core/size.js"
import getColor from "../../core/colorTable.js"
import { pageShell, group } from "../pageBase.js"
import Markdown from "../common/markdown/Markdown.js"
import data from "./markdownData.js"

const MONO_FONT = "\"Spline Sans Mono\", Menlo, Monaco, Consolas, monospace"

export default {
  view: () => {
    const inputTone = getColor("main").grayscale(1)

    return pageShell(
      "Markdown 预览卡片",
      "零外部依赖纯函数格式化引擎，直接输出行内样式 Mithril 虚拟节点，明暗与主色切换全域同步换肤。",
      [
        group("preview · 完整语法预览卡片", "涵盖标题阶梯、引用块、任务清单、表格、行内代码与可复制代码块", [
          m(Markdown, { content: data.sampleDoc })
        ]),

        group("live · 实时编辑与即时格式化对照", "编辑左侧 Markdown 原文，右侧预览卡片零延迟刷新", [
          m("",
            {
              style: {
                display: "flex",
                flexWrap: "wrap",
                alignItems: "stretch",
                gap: "" + size.getSize(4) + "rem"
              }
            },
            [
              m("textarea",
                {
                  value: data.liveSource,
                  rows: 12,
                  "aria-label": "Markdown 源码输入框",
                  style: {
                    flex: "1 1 " + size.getSize(72) + "rem",
                    minWidth: 0,
                    boxSizing: "border-box",
                    padding: "" + size.getSize(4) + "rem",
                    borderRadius: "" + size.getSize(8) + "rem",
                    border: "" + size.getSize(0.25) + "rem solid " + inputTone.border(true).toHsl(),
                    background: inputTone.toHsl(),
                    color: inputTone.front().toHsl(),
                    fontFamily: MONO_FONT,
                    fontSize: "" + size.getSize(3.5) + "rem",
                    lineHeight: "" + size.getSize(5) + "rem",
                    resize: "vertical",
                    outline: "none"
                  },
                  oninput: event => {
                    data.liveSource = event.target.value
                  }
                }
              ),
              m("",
                {
                  style: {
                    flex: "1 1 " + size.getSize(72) + "rem",
                    minWidth: 0
                  }
                },
                m(Markdown, { content: data.liveSource })
              )
            ]
          )
        ])
      ]
    )
  }
}
