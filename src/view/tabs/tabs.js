import getColor from "../../core/colorTable.js"
import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Tabs from "../common/tabs/Tabs.js"
import data from "./tabsData.js"

export default {
  view: () => pageShell(
    "胶囊标签页 Tabs",
    "覆盖水平标签栏、带图标标签栏与侧边垂直导航栏三类变体；轨道本身无多余边框，仅选定态按钮保留压边。",
    [
      group("horizontal · 水平胶囊标签栏", "适用于页面顶部或卡片顶部的横向视图切换", [
        m("",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "" + size.getSize(2) + "rem"
            }
          },
          [
            m(Tabs,
              {
                items: data.horizontalItems,
                value: data.horizontalValue,
                onchange: key => { data.horizontalValue = key }
              }
            ),
            m("",
              {
                style: {
                  width: "100%",
                  padding: "" + size.getSize(4) + "rem",
                  borderRadius: "" + size.getSize(8) + "rem",
                  background: getColor("main").grayscale(3).toHsl(),
                  color: getColor("main").grayscale(3).front().toHsl(),
                  fontSize: "" + size.getSize(4) + "rem",
                  lineHeight: "" + size.getSize(5) + "rem"
                }
              },
              (data.horizontalItems.find(item => item.key === data.horizontalValue) || data.horizontalItems[0]).desc
            )
          ]
        )
      ]),

      group("with-icon · 带图标标签栏", "在标签文本前配以语义符号提升识别效率", [
        m("",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "" + size.getSize(2) + "rem"
            }
          },
          [
            m(Tabs,
              {
                items: data.iconItems,
                value: data.iconValue,
                onchange: key => { data.iconValue = key }
              }
            ),
            m("",
              {
                style: {
                  width: "100%",
                  padding: "" + size.getSize(4) + "rem",
                  borderRadius: "" + size.getSize(8) + "rem",
                  background: getColor("main").grayscale(3).toHsl(),
                  color: getColor("main").grayscale(3).front().toHsl(),
                  fontSize: "" + size.getSize(4) + "rem",
                  lineHeight: "" + size.getSize(5) + "rem"
                }
              },
              (data.iconItems.find(item => item.key === data.iconValue) || data.iconItems[0]).desc
            )
          ]
        )
      ]),

      group("vertical · 侧边垂直导航栏", "适用于设置中心或工作区侧栏", [
        m("",
          {
            style: {
              display: "flex",
              alignItems: "stretch",
              gap: "" + size.getSize(2) + "rem"
            }
          },
          [
            m("",
              {
                style: {
                  width: "" + size.getSize(40) + "rem",
                  flexShrink: 0
                }
              },
              m(Tabs,
                {
                  vertical: true,
                  items: data.verticalItems,
                  value: data.verticalValue,
                  onchange: key => { data.verticalValue = key }
                }
              )
            ),
            m("",
              {
                style: {
                  flex: 1,
                  padding: "" + size.getSize(4) + "rem",
                  borderRadius: "" + size.getSize(8) + "rem",
                  background: getColor("main").grayscale(3).toHsl(),
                  color: getColor("main").grayscale(3).front().toHsl(),
                  fontSize: "" + size.getSize(4) + "rem",
                  lineHeight: "" + size.getSize(5) + "rem"
                }
              },
              (data.verticalItems.find(item => item.key === data.verticalValue) || data.verticalItems[0]).desc
            )
          ]
        )
      ])
    ]
  )
}
