import size from "../../core/size.js"
import { pageShell, group } from "../pageBase.js"
import SettingsPanel from "../common/settingsPanel/SettingsPanel.js"
import Surface from "../common/surface/Surface.js"
import Divider from "../common/divider/Divider.js"
import FormItem from "../common/formItem/FormItem.js"
import InputField from "../common/inputField/InputField.js"
import Select from "../common/select/Select.js"
import Toggle from "../common/toggle/Toggle.js"
import Slider from "../common/slider/Slider.js"
import Checkbox from "../common/checkbox/Checkbox.js"
import data from "./settingsPanelData.js"

const settingsCardFn = (rowsArr, footerStr) => m("",
  {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "" + size.getSize(2) + "rem"
    }
  },
  [
    m(Surface,
      {
        level: 3,
        padding: [3, 4],
        radius: true,
        fill: true,
        style: {
          display: "flex",
          flexDirection: "column",
          gap: "" + size.getSize(2) + "rem"
        }
      },
      rowsArr.flatMap((rowVnode, idxNum) => (
        idxNum === 0
          ? [rowVnode]
          : [m(Divider), rowVnode]
      ))
    ),
    footerStr
      ? m("",
        {
          style: {
            padding: "0 " + size.getSize(4) + "rem",
            fontSize: "" + size.getSize(3) + "rem",
            lineHeight: "" + size.getSize(4) + "rem",
            opacity: 0.6
          }
        },
        footerStr
      )
      : null
  ]
)

export default {
  view: () => pageShell(
    "设置面板 Settings Panel & Form",
    "综合整合浮窗、Flyme 4 原地展开导航轨与统一 FormItem(layout=\"auto\") iOS 分组卡片（宽屏单行、窄屏自动折行右对齐、描述归于卡下脚注）。",
    [
      group(
        "settings-panel · 综合设置中心范例",
        data.savedTip,
        [
          m("",
            {
              style: {
                width: "100%",
                maxWidth: "" + size.getSize(185) + "rem"
              }
            },
            m(SettingsPanel,
              {
                title: "系统设置",
                sectionTitle: "常规与工作区",
                sectionDesc: "管理默认工作目录、界面语言以及自动化行为，修改后点击右下角应用配置。",
                tabs: data.tabs,
                activeTab: data.activeTab,
                onTabChange: key => {
                  data.activeTab = key
                },
                onReset: () => {
                  data.workspaceName = "默认工作区"
                  data.lang = "zh"
                  data.autoSave = true
                  data.volume = 64
                  data.savedTip = "已恢复默认配置"
                },
                onCancel: () => {
                  data.savedTip = "已取消本次修改"
                },
                onSave: () => {
                  data.savedTip = "已应用配置：" + data.workspaceName + " / 音量 " + data.volume + "%"
                }
              },
              [
                settingsCardFn(
                  [
                    m(FormItem,
                      {
                        layout: "auto",
                        label: "工作区名称",
                        controlWidthK: 56
                      },
                      m(InputField,
                        {
                          value: data.workspaceName,
                          placeholder: "请输入工作区名称",
                          oninput: v => {
                            data.workspaceName = v
                          }
                        }
                      )
                    ),
                    m(FormItem,
                      {
                        layout: "auto",
                        label: "界面语言",
                        controlWidthK: 56
                      },
                      m(Select,
                        {
                          title: "界面语言",
                          options: data.langOptions,
                          value: data.lang,
                          onchange: v => {
                            data.lang = v
                          }
                        }
                      )
                    )
                  ],
                  "工作区名称与界面语言将应用于新建项目与默认菜单文案。"
                ),
                settingsCardFn(
                  [
                    m(FormItem,
                      {
                        layout: "auto",
                        label: "自动保存更改"
                      },
                      m(Toggle,
                        {
                          checked: data.autoSave,
                          onchange: v => {
                            data.autoSave = v
                          }
                        }
                      )
                    ),
                    m(FormItem,
                      {
                        layout: "auto",
                        label: "提示音音量",
                        extra: "" + data.volume + "%",
                        controlWidthK: 56
                      },
                      m(Slider,
                        {
                          value: data.volume,
                          min: 0,
                          max: 100,
                          onchange: v => {
                            data.volume = v
                          }
                        }
                      )
                    )
                  ],
                  "开启自动保存后，编辑停止 1.5 秒自动写入本地配置文件；提示音音量调节实时生效。"
                )
              ]
            )
          )
        ]
      ),

      group(
        "form · 独立单栏表单卡片",
        data.formTip,
        [
          m("",
            {
              style: {
                width: "100%",
                maxWidth: "" + size.getSize(124) + "rem"
              }
            },
            m(SettingsPanel,
              {
                title: "环境变量配置",
                sectionTitle: "新建环境变量",
                sectionDesc: "添加后将立即注入当前运行时上下文。",
                saveText: "确认添加",
                onCancel: () => {
                  data.envKey = ""
                  data.envValue = ""
                  data.formTip = "已清空表单输入"
                },
                onSave: () => {
                  data.formTip = "已添加环境变量：" + (data.envKey || "(未命名)")
                }
              },
              settingsCardFn(
                [
                  m(FormItem,
                    {
                      layout: "auto",
                      label: "变量键名",
                      required: true,
                      controlWidthK: 56
                    },
                    m(InputField,
                      {
                        value: data.envKey,
                        placeholder: "例如 API_ENDPOINT",
                        oninput: v => {
                          data.envKey = v
                        }
                      }
                    )
                  ),
                  m(FormItem,
                    {
                      layout: "auto",
                      label: "变量值",
                      controlWidthK: 56
                    },
                    m(InputField,
                      {
                        value: data.envValue,
                        placeholder: "输入配置值",
                        oninput: v => {
                          data.envValue = v
                        }
                      }
                    )
                  ),
                  m(FormItem,
                    {
                      layout: "auto",
                      label: "敏感掩码"
                    },
                    m(Checkbox,
                      {
                        checked: data.envSecret,
                        label: "掩码显示",
                        onchange: v => {
                          data.envSecret = v
                        }
                      }
                    )
                  )
                ],
                "开启敏感掩码后，变量值将在日志输出与界面预览中隐藏显示。"
              )
            )
          )
        ]
      )
    ]
  )
}
