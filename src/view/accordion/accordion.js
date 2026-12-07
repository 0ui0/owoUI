import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Accordion from "../common/accordion/Accordion.js"
import data from "./accordionData.js"

const toggleKey = (arr, key) => arr.includes(key) ? arr.filter(k => k !== key) : [...arr, key]

export default {
  view: () => pageShell(
    "折叠面板 Accordion",
    "覆盖单项展开、单项收起与手风琴分组三项变体，搭配 expand_more 旋转图标与无框明度分层。",
    [
      group("single & collapsed · 单项展开与收起", "点击标题行可自由展开或折叠", [
        m("",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "" + size.getSize(2.5) + "rem",
              maxWidth: "" + size.getSize(150) + "rem"
            }
          },
          [
            m(Accordion, { items: data.singleItems, openKeys: data.singleOpen, ontoggle: k => { data.singleOpen = toggleKey(data.singleOpen, k) } }),
            m(Accordion, { items: data.collapsedItems, openKeys: data.collapsedOpen, ontoggle: k => { data.collapsedOpen = toggleKey(data.collapsedOpen, k) } })
          ]
        )
      ]),
      group("group · 分组手风琴", "支持多项同时展开或单选展开", [
        m("",
          {
            style: {
              maxWidth: "" + size.getSize(150) + "rem"
            }
          },
          m(Accordion, { items: data.groupItems, openKeys: data.groupOpen, ontoggle: k => { data.groupOpen = toggleKey(data.groupOpen, k) } })
        )
      ])
    ]
  )
}
