import getColor from "../../core/colorTable.js"
import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Typography from "../common/typography/Typography.js"
import data from "./typographyData.js"

export default {
  view: () => pageShell(
    "排版标尺 Typography",
    "遵循离散 4px 字号阶梯（12px 至 64px），行高严格高出一档，前景色完全由当前基底色对象自动推算。",
    [
      group("字号与字重阶梯", "每一档均由 Typography 组件统一调度 size.getSize(k)", [
        m("",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "" + size.getSize(3) + "rem"
            }
          },
          data.samples.map(item => m("",
            {
              style: {
                display: "flex",
                flexDirection: "column",
                gap: "" + size.getSize(1) + "rem",
                padding: "" + size.getSize(3) + "rem " + size.getSize(4) + "rem",
                borderRadius: "" + size.getSize(8) + "rem",
                background: getColor("main").grayscale(3).toHsl()
              }
            },
            [
              m(Typography, { scale: "labelSm", muted: true }, item.name),
              m(Typography, { scale: item.scale }, item.sample)
            ]
          ))
        )
      ])
    ]
  )
}
