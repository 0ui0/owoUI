import { getSize } from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import Notice from "../common/notice.js"
import Button from "../common/button/Button.js"
import Icon from "../common/icon/Icon.js"
import data from "./modalData.js"

const openStandardNotice = () => {
  Notice.launch({
    sign: "demo_modal_standard",
    tip: "新建工作区",
    icon: "widgets",
    hideBtn: 0,
    useMinus: true,
    useMaximize: true,
    confirm: () => {
      data.logText = "确认新建工作区（标题栏确认键）"
    },
    cancel: () => {
      data.logText = "关闭标准弹窗"
    },
    content: {
      view(vnode) {
        return m(
          "",
          {
            style: {
              padding: "" + getSize(4) + "rem",
              maxWidth: "" + getSize(108) + "rem",
              display: "flex",
              flexDirection: "column",
              gap: "" + getSize(4) + "rem"
            }
          },
          [
            m(
              "",
              "此弹窗由真实 Notice 驱动：支持标题栏拖拽、八向边缘拉伸、置顶、最大化与最小化。"
            ),
            m(
              "",
              {
                style: {
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "" + getSize(2) + "rem"
                }
              },
              [
                m(
                  Button,
                  {
                    color: "gray",
                    variant: "soft",
                    onclick: () => {
                      data.logText = "取消新建"
                      vnode.attrs.delete()
                    }
                  },
                  "暂不创建"
                ),
                m(
                  Button,
                  {
                    color: "main",
                    onclick: () => {
                      data.logText = "已创建工作区"
                      vnode.attrs.delete()
                    }
                  },
                  "立即创建"
                )
              ]
            )
          ]
        )
      }
    }
  })
}

const openAlertNotice = () => {
  Notice.launch({
    sign: "demo_modal_alert",
    tip: "确认移除此项目",
    icon: "warning",
    hideBtn: 0,
    useMinus: false,
    confirmWords: "确认移除",
    cancelWords: "保留现状",
    confirm: () => {
      data.logText = "已确认移除（Notice confirmWords）"
    },
    cancel: () => {
      data.logText = "保留现状（Notice cancelWords）"
    },
    content: {
      view() {
        return m(
          "",
          {
            style: {
              padding: "" + getSize(4) + "rem",
              maxWidth: "" + getSize(96) + "rem"
            }
          },
          "移除后本地临时缓存将被清空且无法撤回，确认继续执行吗？可直接点击标题栏右侧的自定义文案确认或取消按钮。"
        )
      }
    }
  })
}

const openDrawerNotice = () => {
  const drawerWidth = 360
  Notice.launch({
    sign: "demo_modal_drawer",
    tip: "快速导航抽屉",
    icon: "settings",
    hideBtn: 2,
    useMinus: false,
    win: {
      x: Math.max(16, window.innerWidth - drawerWidth - 16),
      y: 16,
      width: drawerWidth,
      height: Math.max(280, window.innerHeight - 32)
    },
    cancel: () => {
      data.logText = "关闭侧边抽屉"
    },
    content: {
      view(vnode) {
        return m(
          "",
          {
            style: {
              padding: "" + getSize(4) + "rem",
              display: "flex",
              flexDirection: "column",
              gap: "" + getSize(3) + "rem"
            }
          },
          [
            m(
              "",
              "侧边抽屉同样由 Notice 窗口派生，初始停靠于视口右侧，并支持自由拖拽或调节宽度。"
            ),
            m(
              Button,
              {
                block: true,
                color: "main",
                onclick: () => {
                  data.logText = "跳转仪表盘"
                  vnode.attrs.delete()
                }
              },
              [
                m(
                  Icon,
                  {
                    name: "dashboard",
                    size: 4.5
                  }
                ),
                m("span", "概览仪表盘")
              ]
            ),
            m(
              Button,
              {
                block: true,
                color: "gray",
                variant: "soft",
                onclick: () => {
                  data.logText = "打开系统设置"
                  vnode.attrs.delete()
                }
              },
              [
                m(
                  Icon,
                  {
                    name: "settings",
                    size: 4.5
                  }
                ),
                m("span", "系统设置")
              ]
            )
          ]
        )
      }
    }
  })
}

const openMultiTabNotice = () => {
  Notice.launch({
    sign: "demo_notice_tab_1",
    group: "demo_notice_tabs",
    tip: "标签一 · 地图属性",
    icon: "map",
    hideBtn: 2,
    useMinus: true,
    useMaximize: true,
    content: {
      view() {
        return m(
          "",
          {
            style: {
              padding: "" + getSize(4) + "rem",
              minWidth: "" + getSize(90) + "rem"
            }
          },
          "这是同组第 1 个标签页，可拖动顶部标签栏进行排序或点击切换。"
        )
      }
    }
  })
  Notice.launch({
    sign: "demo_notice_tab_2",
    group: "demo_notice_tabs",
    tip: "标签二 · 事件编排",
    icon: "bolt",
    hideBtn: 2,
    useMinus: true,
    useMaximize: true,
    content: {
      view() {
        return m(
          "",
          {
            style: {
              padding: "" + getSize(4) + "rem",
              minWidth: "" + getSize(90) + "rem"
            }
          },
          "这是同组第 2 个标签页，切换标签时 DOM 保持物理稳定不销毁。"
        )
      }
    }
  })
  data.logText = "已打开多 Tab 演示窗口"
}

export default {
  view() {
    return pageShell(
      "弹窗与抽屉 Notice & Dialog",
      "所有弹出层统一由 Notice 窗口管理器驱动，支持标准浮窗、自定义文案确认框、侧边抽屉与多 Tab 拖拽重排。",
      [
        group("四项 Notice 实时触发入口", data.logText, [
          m(
            "",
            {
              style: {
                display: "flex",
                flexWrap: "wrap",
                gap: "" + getSize(2.5) + "rem"
              }
            },
            [
              m(
                Button,
                {
                  color: "main",
                  onclick: openStandardNotice
                },
                [
                  m(
                    Icon,
                    {
                      name: "widgets",
                      size: 4.5
                    }
                  ),
                  m("span", "打开标准弹窗")
                ]
              ),
              m(
                Button,
                {
                  color: "red",
                  onclick: openAlertNotice
                },
                [
                  m(
                    Icon,
                    {
                      name: "warning",
                      size: 4.5
                    }
                  ),
                  m("span", "打开警示确认框")
                ]
              ),
              m(
                Button,
                {
                  color: "blue",
                  onclick: openDrawerNotice
                },
                [
                  m(
                    Icon,
                    {
                      name: "dashboard",
                      size: 4.5
                    }
                  ),
                  m("span", "打开侧边抽屉")
                ]
              ),
              m(
                Button,
                {
                  color: "purple",
                  onclick: openMultiTabNotice
                },
                [
                  m(
                    Icon,
                    {
                      name: "tab",
                      size: 4.5
                    }
                  ),
                  m("span", "打开多 Tab 窗口")
                ]
              )
            ]
          )
        ])
      ]
    )
  }
}
