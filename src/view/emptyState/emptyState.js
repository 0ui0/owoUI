import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import EmptyState from "../common/emptyState/EmptyState.js"
import data from "./emptyStateData.js"

export default {
  view: () => pageShell(
    "空状态占位 Empty State",
    "覆盖默认缺省、检索无果与异常报错三项变体，搭配 folder_open / search_off / cloud_off 图标与深色压边恢复按钮。",
    [
      group("default / search / error · 三态缺省画面", data.logText, [
        m("",
          {
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(" + size.getSize(72) + "rem, 1fr))",
              gap: "" + size.getSize(3) + "rem"
            }
          },
          [
            m(EmptyState, {
              icon: "folder_open",
              title: "尚无工作区记录",
              description: "新建首个项目即可开启可视化编辑与实时预览。",
              actionText: "新建项目",
              actionIcon: "add",
              actionColor: "main",
              onAction: () => { data.logText = "触发了新建项目" }
            }),
            m(EmptyState, {
              icon: "search_off",
              title: "未检索到匹配结果",
              description: "尝试放宽筛选关键词或恢复默认分组浏览。",
              actionText: "清空筛选",
              actionIcon: "refresh",
              actionColor: "blue",
              onAction: () => { data.logText = "触发了清空筛选" }
            }),
            m(EmptyState, {
              icon: "cloud_off",
              title: "远端同步暂时中断",
              description: "未能连接至同步节点，请核查网络状态后重试。",
              actionText: "重新加载",
              actionIcon: "refresh",
              actionColor: "red",
              onAction: () => { data.logText = "触发了重新加载" }
            })
          ]
        )
      ])
    ]
  )
}
