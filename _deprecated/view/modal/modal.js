import size from "../../core/size.js"
import getColor from "../../core/colorTable.js"
import { pageShell, group, rowStyle } from "../pageBase.js"
import Button from "../common/button/Button.js"
import Window from "../common/window/Window.js"
import data from "./modalData.js"

const renderBackdrop = (opened, onBackdropClose, children) => {
  if (!opened) return null
  return m("",
    {
      role: "dialog",
      "aria-modal": "true",
      style: {
        position: "fixed",
        inset: 0,
        zIndex: 99,
        background: getColor("black").alpha(0.45).toHsl(),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "" + size.getSize(4) + "rem"
      },
      onclick: event => {
        if (event.target === event.currentTarget && onBackdropClose) {
          onBackdropClose()
        }
      }
    },
    children
  )
}

export default {
  view: () => pageShell("弹窗 Modal", [
    group("复用 Window 浮窗结构（纯半透遮罩，禁用高斯模糊）", [
      m("",
        {
          style: rowStyle()
        },
        [
          m(Button,
            {
              color: "main",
              framed: true,
              onclick: () => { data.standardOpen = true }
            },
            "打开标准弹窗"
          ),
          m(Button,
            {
              color: "red",
              framed: true,
              onclick: () => { data.dangerOpen = true }
            },
            "打开警示确认框"
          ),
          m("",
            {
              style: {
                fontSize: "" + size.getSize(3.25) + "rem",
                opacity: 0.78
              }
            },
            "反馈：" + data.lastResult
          )
        ]
      ),

      renderBackdrop(data.standardOpen, () => { data.standardOpen = false },
        m("",
          {
            style: {
              width: "100%",
              maxWidth: "" + size.getSize(110) + "rem"
            }
          },
          m(Window,
            {
              title: "新建工作区",
              onConfirm: () => {
                data.standardOpen = false
                data.lastResult = "确认了标准弹窗"
              },
              onClose: () => {
                data.standardOpen = false
                data.lastResult = "关闭了标准弹窗"
              }
            },
            [
              m("", "弹窗标题栏复用深色压边圆形控制键，外框与正文区遵循 4px 同心圆角嵌套规约。"),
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
                  m(Button,
                    {
                      color: "gray",
                      variant: "soft",
                      onclick: () => {
                        data.standardOpen = false
                        data.lastResult = "取消了操作"
                      }
                    },
                    "暂不创建"
                  ),
                  m(Button,
                    {
                      color: "main",
                      framed: true,
                      onclick: () => {
                        data.standardOpen = false
                        data.lastResult = "已执行创建工作区"
                      }
                    },
                    "立即创建"
                  )
                ]
              )
            ]
          )
        )
      ),

      renderBackdrop(data.dangerOpen, () => { data.dangerOpen = false },
        m("",
          {
            style: {
              width: "100%",
              maxWidth: "" + size.getSize(100) + "rem"
            }
          },
          m(Window,
            {
              title: "清除本地缓存",
              color: "red",
              onClose: () => {
                data.dangerOpen = false
                data.lastResult = "关闭了警示确认框"
              }
            },
            [
              m("", "此操作将清空当前预览台保存的临时状态，是否继续执行？"),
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
                  m(Button,
                    {
                      color: "gray",
                      variant: "soft",
                      onclick: () => {
                        data.dangerOpen = false
                        data.lastResult = "保留了本地缓存"
                      }
                    },
                    "保留现状"
                  ),
                  m(Button,
                    {
                      color: "red",
                      framed: true,
                      onclick: () => {
                        data.dangerOpen = false
                        data.lastResult = "已确认清除本地缓存"
                      }
                    },
                    "确认清除"
                  )
                ]
              )
            ]
          )
        )
      )
    ])
  ])
}
