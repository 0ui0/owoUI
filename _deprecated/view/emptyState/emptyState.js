import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import EmptyState from "../common/emptyState/EmptyState.js"
import data from "./emptyStateData.js"

export default {
  view: () => pageShell("空状态 EmptyState", [
    group("常规缺省与异常恢复", [
      m("",
        {
          style: {
            display: "flex",
            flexDirection: "column",
            gap: "" + size.getSize(3) + "rem",
            maxWidth: "" + size.getSize(140) + "rem"
          }
        },
        [
          m(EmptyState,
            {
              title: "工作区尚无记录",
              description: data.statusText,
              actionText: "新建项目",
              actionColor: "main",
              onAction: () => { data.statusText = "已触发「新建项目」回调" }
            }
          ),
          m(EmptyState,
            {
              title: "未能拉取远端数据",
              description: "网络请求超时，点击重试按钮可立即重新发起同步。",
              actionText: "重新加载",
              actionColor: "red",
              onAction: () => { data.statusText = "已触发「重新加载」回调" }
            }
          )
        ]
      )
    ])
  ])
}
