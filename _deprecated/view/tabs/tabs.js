import size from "../../core/size.js"
import { getSurfaceTone } from "../../core/theme.js"
import { pageShell, group } from "../pageBase.js"
import Tabs from "../common/tabs/Tabs.js"
import data from "./tabsData.js"

export default {
  view: () => pageShell("标签页 Tabs", [
    group("水平胶囊标签栏", [
      m("",
        {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "" + size.getSize(2) + "rem",
            maxWidth: "" + size.getSize(120) + "rem"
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
                background: getSurfaceTone(2).toHsl(),
                color: getSurfaceTone(2).front().toHsl(),
                fontSize: "" + size.getSize(3.5) + "rem",
                lineHeight: 1.8
              }
            },
            (data.horizontalItems.find(item => item.key === data.horizontalValue) || data.horizontalItems[0]).desc
          )
        ]
      )
    ]),

    group("侧边垂直标签栏", [
      m("",
        {
          style: {
            display: "flex",
            alignItems: "stretch",
            gap: "" + size.getSize(2) + "rem",
            maxWidth: "" + size.getSize(120) + "rem"
          }
        },
        [
          m("",
            {
              style: {
                width: "" + size.getSize(42) + "rem",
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
                background: getSurfaceTone(2).toHsl(),
                color: getSurfaceTone(2).front().toHsl(),
                fontSize: "" + size.getSize(3.5) + "rem",
                lineHeight: 1.8
              }
            },
            (data.verticalItems.find(item => item.key === data.verticalValue) || data.verticalItems[0]).desc
          )
        ]
      )
    ])
  ])
}
