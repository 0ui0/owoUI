import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Skeleton from "../common/skeleton/Skeleton.js"

export default {
  view: () => pageShell(
    "骨架屏占位 Skeleton",
    "覆盖圆形头像占位、多行文本条占位与卡片占位三项变体，保持与真实组件一致的圆角与无框明度层次。",
    [
      group("circle & text · 头像与文本条占位", "零外边框，与表面阶梯柔和过渡", [
        m("",
          {
            style: {
              display: "flex",
              alignItems: "center",
              gap: "" + size.getSize(4) + "rem",
              maxWidth: "" + size.getSize(120) + "rem"
            }
          },
          [
            m(Skeleton, { variant: "circle", diameterK: 12 }),
            m("",
              {
                style: {
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: "" + size.getSize(2) + "rem"
                }
              },
              [
                m(Skeleton, { width: "60%", heightK: 4 }),
                m(Skeleton, { width: "100%", heightK: 3 }),
                m(Skeleton, { width: "80%", heightK: 3 })
              ]
            )
          ]
        )
      ]),
      group("card · 卡片骨架占位", "模拟信息流卡片加载态", [
        m(Skeleton, { variant: "card", width: 92 })
      ])
    ]
  )
}
