import size from "../../core/size.js"
import GlueFormItem from "../common/glueFormItem/GlueFormItem.js"
import Surface from "../common/surface/Surface.js"
import Divider from "../common/divider/Divider.js"
import SettingsPanel from "../common/settingsPanel/SettingsPanel.js"
import Input from "../common/input/Input.js"
import Select from "../common/select/Select.js"
import InputNumber from "../common/inputNumber/InputNumber.js"
import Textarea from "../common/textarea/Textarea.js"
import Toggle from "../common/toggle/Toggle.js"
import Button from "../common/button/Button.js"
import Radio from "../common/radio/Radio.js"
import GlueLabel from "../common/glueLabel/GlueLabel.js"
import Tag from "../common/tag/Tag.js"
import { group, pageShell } from "../pageBase.js"

export default () => {
  let workspaceName = "owoUI"
  let regionVal = "cn-sh"
  let concurrencyNum = 4
  let deployEnv = "prod"
  let emailVal = "invalid-mail"
  let remarkStr = "本次发布同步更新表单家族组件与设置面板卡片层次。"
  let autoRollbackBool = true
  let projectCodeStr = "owo-ui-core"
  let retryNum = 3
  let checkTipStr = "可用"
  let narrowDemoBool = false

  return {
    view: () => pageShell(
      "表单项包装器 GlueFormItem",
      "默认使用 iOS 单行排布；当窗口收窄导致单行排不下时，右侧控件自动折到下一行并继续保持右对齐（纯 CSS Flex 零抖动）。",
      [
        group(
          "自适应 iOS 表单行（宽屏单行 · 窄屏自动折行右对齐）",
          "点击下方切换宽度按钮，或直接拖拽浏览器窗口观察右侧控件自动折行右对齐",
          [
            m("",
              {
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: "" + size.getSize(2) + "rem",
                  marginBottom: "" + size.getSize(3) + "rem"
                }
              },
              [
                m(Button,
                  {
                    size: "small",
                    color: narrowDemoBool ? "gray" : "main",
                    variant: narrowDemoBool ? "soft" : "solid",
                    bordered: !narrowDemoBool,
                    onclick: () => {
                      narrowDemoBool = false
                    }
                  },
                  "宽窗（624px · iOS 单行）"
                ),
                m(Button,
                  {
                    size: "small",
                    color: narrowDemoBool ? "main" : "gray",
                    variant: narrowDemoBool ? "solid" : "soft",
                    bordered: narrowDemoBool,
                    onclick: () => {
                      narrowDemoBool = true
                    }
                  },
                  "窄窗（340px · 自动折行右对齐）"
                )
              ]
            ),
            m("",
              {
                style: {
                  width: "100%",
                  maxWidth: "" + size.getSize(narrowDemoBool ? 85 : 156) + "rem",
                  transition: "max-width 300ms ease"
                }
              },
              m(SettingsPanel,
                {
                  title: "工作区表单",
                  sectionTitle: "基础信息与发布策略",
                  sectionDesc: "宽屏保持 iOS 单行排布，收窄排不下时控件自动落至下一行并右对齐。",
                  saveText: "保存配置",
                  onCancel: () => {
                    workspaceName = "owoUI"
                    regionVal = "cn-sh"
                    concurrencyNum = 4
                    emailVal = "invalid-mail"
                    remarkStr = "本次发布同步更新表单家族组件与设置面板卡片层次。"
                    autoRollbackBool = true
                    checkTipStr = "已重置"
                  },
                  onSave: () => {
                    checkTipStr = "已保存"
                  }
                },
                [
                  m("",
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
                          fill: true
                        },
                        m(GlueFormItem,
                          {
                            layout: "auto",
                            label: "工作区名称",
                            required: true,
                            status: m(Tag,
                              {
                                color: "green",
                                variant: "soft",
                                size: "mini",
                                icon: "check_circle"
                              },
                              checkTipStr
                            ),
                            controlWidth: 64
                          },
                          [
                            m("",
                              {
                                style: {
                                  flex: "1 1 0",
                                  minWidth: 0
                                }
                              },
                              m(
                                Input,
                                {
                                  value: workspaceName,
                                  placeholder: "输入名称",
                                  oninput: event => {
                                    workspaceName = event.target.value
                                  }
                                }
                              )
                            ),
                            m(Button,
                              {
                                color: "gray",
                                variant: "soft",
                                bordered: false,
                                onclick: () => {
                                  checkTipStr = workspaceName.trim().length >= 2 ? "可用" : "太短"
                                }
                              },
                              "校验"
                            )
                          ]
                        )
                      ),
                      m("",
                        {
                          style: {
                            padding: "0 " + size.getSize(4) + "rem",
                            fontSize: "" + size.getSize(3) + "rem",
                            lineHeight: "" + size.getSize(4) + "rem",
                            opacity: 0.6
                          }
                        },
                        "支持中英文、数字与连字符，长度 2–32 字；点击右侧「校验」实时检查重名。"
                      )
                    ]
                  ),
                  m("",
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
                        [
                          m(GlueFormItem,
                            {
                              layout: "auto",
                              label: "部署地域",
                              required: true,
                              controlWidth: 56
                            },
                            m(Select,
                              {
                                title: "选择部署地域",
                                value: regionVal,
                                options: [
                                  { value: "cn-sh", label: "华东 · 上海节点" },
                                  { value: "cn-sz", label: "华南 · 深圳节点" },
                                  { value: "us-west", label: "美西 · 硅谷节点" }
                                ],
                                onchange: val => {
                                  regionVal = val
                                }
                              }
                            )
                          ),
                          m(Divider),
                          m(GlueFormItem,
                            {
                              layout: "auto",
                              label: "最大并发任务",
                              controlWidth: 36
                            },
                            m(InputNumber,
                              {
                                value: concurrencyNum,
                                min: 1,
                                max: 16,
                                onchange: val => {
                                  concurrencyNum = val
                                }
                              }
                            )
                          ),
                          m(Divider),
                          m(GlueFormItem,
                            {
                              layout: "auto",
                              label: "告警通知邮箱",
                              required: true,
                              error: emailVal.includes("@") ? "" : "请输入有效的电子邮箱地址（需包含 @ 符号）",
                              controlWidth: 56
                            },
                            m(
                              Input,
                              {
                                value: emailVal,
                                error: !emailVal.includes("@"),
                                oninput: event => {
                                  emailVal = event.target.value
                                }
                              }
                            )
                          )
                        ]
                      ),
                      m("",
                        {
                          style: {
                            padding: "0 " + size.getSize(4) + "rem",
                            fontSize: "" + size.getSize(3) + "rem",
                            lineHeight: "" + size.getSize(4) + "rem",
                            opacity: 0.6
                          }
                        },
                        "就近选择节点可降低构建延迟；最大并发上限 16，构建异常将立即发送至告警邮箱。"
                      )
                    ]
                  ),
                  m("",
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
                          fill: true
                        },
                        m(GlueFormItem,
                          {
                            layout: "auto",
                            label: "健康检查失败时自动回滚"
                          },
                          m(Toggle,
                            {
                              checked: autoRollbackBool,
                              onchange: val => {
                                autoRollbackBool = val
                              }
                            }
                          )
                        )
                      ),
                      m("",
                        {
                          style: {
                            padding: "0 " + size.getSize(4) + "rem",
                            fontSize: "" + size.getSize(3) + "rem",
                            lineHeight: "" + size.getSize(4) + "rem",
                            opacity: 0.6
                          }
                        },
                        "开启后，连续 3 次探针超时将自动切回上一稳定版本，保障线上服务可用性。"
                      )
                    ]
                  ),
                  m("",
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
                          fill: true
                        },
                        m(GlueFormItem,
                          {
                            layout: "vertical",
                            label: "变更说明",
                            extra: "选填"
                          },
                          m(
                            Textarea,
                            {
                              value: remarkStr,
                              rows: 3,
                              maxlength: 120,
                              placeholder: "填写本次变更摘要...",
                              oninput: event => {
                                remarkStr = event.target.value
                              }
                            }
                          )
                        )
                      ),
                      m("",
                        {
                          style: {
                            padding: "0 " + size.getSize(4) + "rem",
                            fontSize: "" + size.getSize(3) + "rem",
                            lineHeight: "" + size.getSize(4) + "rem",
                            opacity: 0.6
                          }
                        },
                        "变更说明将随本次部署快照一并归档，方便后续版本追溯与审计。"
                      )
                    ]
                  )
                ]
              )
            )
          ]
        ),
        group(
          "横向排布多行对齐（labelWidthK = 24）",
          "多个横向表单项叠放时，左侧标签列等宽对齐、右侧控件自然撑满",
          [
            m(Surface,
              {
                level: 3,
                padding: 4,
                radius: true,
                style: {
                  width: "100%",
                  maxWidth: "" + size.getSize(156) + "rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "" + size.getSize(4) + "rem"
                }
              },
              [
                m(GlueFormItem,
                  {
                    layout: "horizontal",
                    label: "项目代号",
                    required: true,
                    hint: "仅允许小写字母与连字符"
                  },
                  m(
                    Input,
                    {
                      value: projectCodeStr,
                      placeholder: "例如 owo-ui-core",
                      oninput: event => {
                        projectCodeStr = event.target.value
                      }
                    }
                  )
                ),
                m(GlueFormItem,
                  {
                    layout: "horizontal",
                    label: "发布环境",
                    required: true,
                    hint: "生产环境变更将自动生成回滚快照"
                  },
                  m(
                    "",
                    {
                      role: "radiogroup",
                      style: {
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "" + size.getSize(3) + "rem"
                      }
                    },
                    [
                      {
                        value: "dev",
                        label: "开发环境"
                      },
                      {
                        value: "staging",
                        label: "预发环境"
                      },
                      {
                        value: "prod",
                        label: "生产环境"
                      }
                    ].map(opt => m(
                      GlueLabel,
                      {
                        label: opt.label
                      },
                      m(
                        Radio,
                        {
                          name: "formitem-deploy-env",
                          value: opt.value,
                          checked: deployEnv === opt.value,
                          onchange: event => {
                            deployEnv = event.target.value
                          }
                        }
                      )
                    ))
                  )
                ),
                m(GlueFormItem,
                  {
                    layout: "horizontal",
                    label: "失败重试次数",
                    hint: "设为 0 表示失败后立即中止"
                  },
                  m(InputNumber,
                    {
                      value: retryNum,
                      min: 0,
                      max: 10,
                      onchange: val => {
                        retryNum = val
                      }
                    }
                  )
                )
              ]
            )
          ]
        )
      ]
    )
  }
}
