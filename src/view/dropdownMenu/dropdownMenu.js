import size from "../../core/size.js"
import getColor from "../../core/colorTable.js"
import { pageShell, group } from "../pageBase.js"
import DropdownMenu from "../common/dropdownMenu/DropdownMenu.js"
import data from "./dropdownMenuData.js"

export default {
  view: () => pageShell(
    "下拉菜单 Dropdown Menu",
    "对应 Notice 浮窗体系，展示浮窗式标准操作菜单以及迷你浮窗 iOS 式原地层叠下钻多级菜单。",
    [
      group("standard · 浮窗式标准操作菜单", data.logText, [
        m(DropdownMenu,
          {
            mode: "window",
            title: "文件",
            items: data.standardItems,
            onSelect: item => { data.logText = "执行了标准菜单：" + item.label }
          }
        )
      ]),

      group("with-submenu · 迷你浮窗式下钻多级菜单", "点击「分享方式 ›」原地切入二级菜单，标题栏左侧自动出现「<」返回上级按钮", [
        m("",
          {
            style: {
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-start",
              gap: "" + size.getSize(6) + "rem"
            }
          },
          [
            m("",
              {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  gap: "" + size.getSize(2) + "rem"
                }
              },
              [
                m("span",
                  {
                    style: {
                      fontSize: "" + size.getSize(3) + "rem",
                      lineHeight: "" + size.getSize(4) + "rem",
                      color: "inherit",
                      opacity: 0.68
                    }
                  },
                  "交互实操（点击「分享方式」原地进入二级）"
                ),
                m(DropdownMenu,
                  {
                    mode: "drilldown",
                    title: "更多",
                    items: data.drillItems,
                    onSelect: item => { data.logText = "执行了下钻菜单：" + item.label }
                  }
                )
              ]
            ),
            m("",
              {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  gap: "" + size.getSize(2) + "rem"
                }
              },
              [
                m("span",
                  {
                    style: {
                      fontSize: "" + size.getSize(3) + "rem",
                      lineHeight: "" + size.getSize(4) + "rem",
                      color: "inherit",
                      opacity: 0.68
                    }
                  },
                  "二级菜单态对照（点击标题栏左侧「<」返回根级）"
                ),
                m(DropdownMenu,
                  {
                    mode: "drilldown",
                    title: "更多",
                    items: data.drillItems,
                    initialStack: [data.drillItems[1]],
                    onSelect: item => { data.logText = "执行了二级菜单：" + item.label }
                  }
                )
              ]
            )
          ]
        )
      ])
    ]
  )
}
