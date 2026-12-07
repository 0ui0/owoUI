import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Modal from "../common/modal/Modal.js"
import Button from "../common/button/Button.js"
import Icon from "../common/icon/Icon.js"
import data from "./modalData.js"

export default {
  view: () => pageShell(
    "弹窗与抽屉 Modal & Dialog",
    "覆盖标准弹窗、警示确认框与右侧抽屉三项变体，全部采用纯半透遮罩（禁用高斯模糊）并复用深色压边浮窗结构。",
    [
      group("三项触发入口", data.logText, [
        m("",
          {
            style: {
              display: "flex",
              flexWrap: "wrap",
              gap: "" + size.getSize(2.5) + "rem"
            }
          },
          [
            m(Button, { color: "main", onclick: () => { data.standardOpen = true } }, [m(Icon, { name: "widgets", size: 4.5 }), m("span", "打开标准弹窗")]),
            m(Button, { color: "red", onclick: () => { data.alertOpen = true } }, [m(Icon, { name: "warning", size: 4.5 }), m("span", "打开警示确认框")]),
            m(Button, { color: "blue", onclick: () => { data.drawerOpen = true } }, [m(Icon, { name: "dashboard", size: 4.5 }), m("span", "打开侧边抽屉")])
          ]
        )
      ]),

      m(Modal,
        {
          open: data.standardOpen,
          title: "新建工作区",
          icon: "widgets",
          onConfirm: () => { data.standardOpen = false; data.logText = "确认新建工作区" },
          onClose: () => { data.standardOpen = false; data.logText = "关闭标准弹窗" }
        },
        [
          m("", "标准模态弹窗直接复用浮窗 4px 同心圆角嵌套与深色压边控制键。"),
          m("",
            {
              style: {
                display: "flex",
                justifyContent: "flex-end",
                gap: "" + size.getSize(2) + "rem",
                marginTop: "" + size.getSize(4) + "rem"
              }
            },
            [
              m(Button, { color: "gray", variant: "soft", onclick: () => { data.standardOpen = false; data.logText = "取消新建" } }, "暂不创建"),
              m(Button, { color: "main", onclick: () => { data.standardOpen = false; data.logText = "已创建工作区" } }, "立即创建")
            ]
          )
        ]
      ),

      m(Modal,
        {
          open: data.alertOpen,
          title: "确认移除此项目",
          icon: "warning",
          color: "red",
          widthK: 96,
          onClose: () => { data.alertOpen = false; data.logText = "关闭警示框" }
        },
        [
          m("", "移除后本地临时缓存将被清空且无法撤回，确认继续执行吗？"),
          m("",
            {
              style: {
                display: "flex",
                justifyContent: "flex-end",
                gap: "" + size.getSize(2) + "rem",
                marginTop: "" + size.getSize(4) + "rem"
              }
            },
            [
              m(Button, { color: "gray", variant: "soft", onclick: () => { data.alertOpen = false; data.logText = "保留项目" } }, "保留现状"),
              m(Button, { color: "red", onclick: () => { data.alertOpen = false; data.logText = "已确认移除" } }, "确认移除")
            ]
          )
        ]
      ),

      m(Modal,
        {
          open: data.drawerOpen,
          title: "快速导航抽屉",
          icon: "settings",
          drawer: true,
          onClose: () => { data.drawerOpen = false; data.logText = "关闭侧边抽屉" }
        },
        [
          m("", "侧边抽屉停靠于视口右侧，适合承载详情检视或次级参数面板。"),
          m("",
            {
              style: {
                display: "flex",
                flexDirection: "column",
                gap: "" + size.getSize(2) + "rem",
                marginTop: "" + size.getSize(4) + "rem"
              }
            },
            [
              m(Button, { block: true, color: "main", onclick: () => { data.drawerOpen = false; data.logText = "跳转仪表盘" } }, [m(Icon, { name: "dashboard", size: 4.5 }), m("span", "概览仪表盘")]),
              m(Button, { block: true, color: "gray", variant: "soft", onclick: () => { data.drawerOpen = false; data.logText = "打开系统设置" } }, [m(Icon, { name: "settings", size: 4.5 }), m("span", "系统设置")])
            ]
          )
        ]
      )
    ]
  )
}
