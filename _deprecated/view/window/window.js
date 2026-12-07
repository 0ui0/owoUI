import size from "../../core/size.js"
import { getSurfaceTone, isDark } from "../../core/theme.js"
import { pageShell, group } from "../pageBase.js"
import Window from "../common/window/Window.js"
import data from "./windowData.js"

export default {
  view: () => pageShell("浮窗与卡片 Window", [
    group("宽窗口（单行标题栏 + 深色压边圆形控制键）", [
      m("",
        {
          style: {
            maxWidth: "" + size.getSize(140) + "rem"
          }
        },
        m(Window,
          {
            title: "编辑器",
            menus: data.menus.map(item => ({
              label: item.label,
              onclick: () => { data.lastAction = "点击了菜单：" + item.label }
            })),
            onConfirm: () => { data.lastAction = "触发了确认按钮" },
            onMinimize: () => { data.lastAction = "触发了最小化按钮" },
            onClose: () => { data.lastAction = "触发了关闭按钮" }
          },
          [
            m("",
              {
                style: {
                  fontSize: "" + size.getSize(3) + "rem",
                  lineHeight: "" + size.getSize(4) + "rem",
                  color: getSurfaceTone(2).front({ l: isDark() ? 62 : 42 }).toHsl(),
                  marginBottom: "" + size.getSize(1.5) + "rem"
                }
              },
              "宽窗口布局 · 菜单胶囊与标题同处一行，控制键采用深色压边，浅色模式亦不泛白"
            ),
            m("", "当前工作区已就绪。交互状态：" + data.lastAction)
          ]
        )
      )
    ]),

    group("窄窗口（自动折出第二行圆角菜单条）", [
      m("",
        {
          style: {
            maxWidth: "" + size.getSize(84) + "rem"
          }
        },
        m(Window,
          {
            title: "编辑器",
            narrow: true,
            menus: data.menus.map(item => ({
              label: item.label,
              onclick: () => { data.lastAction = "窄窗点击：" + item.label }
            })),
            onConfirm: () => { data.lastAction = "窄窗确认" },
            onMinimize: () => { data.lastAction = "窄窗最小化" },
            onClose: () => { data.lastAction = "窄窗关闭" }
          },
          [
            m("", "窄窗口下菜单自动折行并收入圆角菜单条，外框与正文保持 4px 同心嵌套留白。")
          ]
        )
      )
    ])
  ])
}
