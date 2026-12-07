import size from "../../core/size.js"
import Surface from "../common/surface/Surface.js"
import { COLOR_NAMES, group, pageShell } from "../pageBase.js"

const LEVELS = [
  { level: 0, label: "grayscale(0) · 最底层画布" },
  { level: 1, label: "grayscale(1) · 主底板 / 窗口外框 / 凹陷底轨" },
  { level: 2, label: "grayscale(2) · 分组底板 / 窗口内容底" },
  { level: 3, label: "grayscale(3) · 内容卡片 / 文字父容器" },
  { level: 4, label: "grayscale(4) · 最顶层输入槽 / 浮泡 / 悬停高亮" }
]

export default {
  view: () => pageShell(
    "基础表面 Surface",
    "无结构纯容器原语：统一承接五档灰阶表面、11 语义底色、32px 圆角、三档嵌套内边距（1 / 3 / 4）、可选 1px 描边与布尔同色相投影。",
    [
      group(
        "五档灰阶阶梯",
        "level = 0..4 自动随浅色/暗色主题反转，零手写色值",
        [
          m("",
            {
              style: {
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(" + size.getSize(44) + "rem, 1fr))",
                gap: "" + size.getSize(3) + "rem"
              }
            },
            LEVELS.map(item => m(Surface,
              {
                level: item.level,
                padding: 4,
                bordered: true
              },
              [
                m("", { style: { fontSize: "" + size.getSize(4) + "rem", lineHeight: "" + size.getSize(5) + "rem", fontWeight: 600 } }, "Level " + item.level),
                m("", { style: { fontSize: "" + size.getSize(3) + "rem", lineHeight: "" + size.getSize(4) + "rem", opacity: 0.72 } }, item.label)
              ]
            ))
          )
        ]
      ),
      group(
        "三档嵌套内边距与布尔阴影",
        "单子容器 0.4rem（1） · 多子容器 1.2rem（3） · 文本容器 1.6rem（4）",
        [
          m("",
            {
              style: {
                display: "flex",
                flexWrap: "wrap",
                gap: "" + size.getSize(4) + "rem",
                alignItems: "flex-start"
              }
            },
            [
              m(Surface,
                {
                  level: 3,
                  padding: 1
                },
                m(Surface,
                  {
                    level: 4,
                    padding: 4
                  },
                  "外层 padding=1 同心套内层 padding=4"
                )
              ),
              m(Surface,
                {
                  level: 3,
                  padding: 3,
                  style: {
                    display: "flex",
                    gap: "" + size.getSize(2) + "rem"
                  }
                },
                [
                  m(Surface,
                    {
                      level: 4,
                      padding: 3
                    },
                    "子块 A"
                  ),
                  m(Surface,
                    {
                      level: 4,
                      padding: 3
                    },
                    "子块 B"
                  )
                ]
              ),
              m(Surface,
                {
                  level: 3,
                  padding: 4,
                  shadow: true,
                  bordered: true
                },
                "开启投影 shadow: true + 1px 描边"
              )
            ]
          )
        ]
      ),
      group(
        "11 语义色表面",
        "传入 color 属性即可自动匹配同族前景色 front()",
        [
          m("",
            {
              style: {
                display: "flex",
                flexWrap: "wrap",
                gap: "" + size.getSize(2) + "rem"
              }
            },
            COLOR_NAMES.map(name => m(Surface,
              { color: name, padding: [2, 4] },
              name
            ))
          )
        ]
      )
    ]
  )
}
