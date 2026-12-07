import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Accordion from "../common/accordion/Accordion.js"
import data from "./accordionData.js"

export default {
  view: () => pageShell("折叠面板 Accordion", [
    group("手风琴分组（无多余边框，明度阶梯区分展开态）", [
      m("",
        {
          style: {
            maxWidth: "" + size.getSize(140) + "rem"
          }
        },
        m(Accordion,
          {
            items: data.items,
            openKeys: data.openKeys,
            ontoggle: key => {
              data.openKeys = data.openKeys.includes(key)
                ? data.openKeys.filter(item => item !== key)
                : [...data.openKeys, key]
            }
          }
        )
      )
    ])
  ])
}
