import { getSize } from "./core/size.js"
import newColor from "./core/newColor.js"
import getColor, { setColor, colorPalettes, paletteNames, getPaletteName, getPaletteBase, setPalette } from "./core/colorTable.js"
import Notice from "./view/common/notice.js"
import Nav from "./view/common/nav/Nav.js"
import MenuBar from "./view/common/menuBar/MenuBar.js"
import Scrollbar from "./view/common/scrollbar/Scrollbar.js"
import Layout from "./view/demo/Layout.js"
import surfacePage from "./view/surface/surface.js"
import dividerPage from "./view/divider/divider.js"
import avatarPage from "./view/avatar/avatar.js"
import tagPage from "./view/tag/tag.js"
import typographyPage from "./view/typography/typography.js"
import buttonPage from "./view/button/button.js"
import badgePage from "./view/badge/badge.js"
import markdownPage from "./view/markdown/markdown.js"
import formItemPage from "./view/formItem/formItem.js"
import inputFieldPage from "./view/inputField/inputField.js"
import textareaPage from "./view/textarea/textarea.js"
import inputNumberPage from "./view/inputNumber/inputNumber.js"
import dropzonePage from "./view/dropzone/dropzone.js"
import dateTimeInputPage from "./view/dateTimeInput/dateTimeInput.js"
import selectPage from "./view/select/select.js"
import checkboxPage from "./view/checkbox/checkbox.js"
import radioPage from "./view/radio/radio.js"
import togglePage from "./view/toggle/toggle.js"
import sliderPage from "./view/slider/slider.js"
import colorPickerPage from "./view/colorPicker/colorPicker.js"
import calendarPage from "./view/calendar/calendar.js"
import cardPage from "./view/card/card.js"
import tabsPage from "./view/tabs/tabs.js"
import accordionPage from "./view/accordion/accordion.js"
import dropdownMenuPage from "./view/dropdownMenu/dropdownMenu.js"
import tablePage from "./view/table/table.js"
import settingsPanelPage from "./view/settingsPanel/settingsPanel.js"
import modalPage from "./view/modal/modal.js"
import tooltipPage from "./view/tooltip/tooltip.js"
import alertPage from "./view/alert/alert.js"
import toastPage from "./view/toast/toast.js"
import progressPage from "./view/progress/progress.js"
import skeletonPage from "./view/skeleton/skeleton.js"
import emptyStatePage from "./view/emptyState/emptyState.js"

const groups = [
  {
    title: "基础与原子",
    items: [
      { key: "surface", title: "基础表面", en: "Surface", component: surfacePage },
      { key: "divider", title: "分割线", en: "Divider", component: dividerPage },
      { key: "typography", title: "排版标尺", en: "Typography", component: typographyPage },
      { key: "button", title: "按钮", en: "Button", component: buttonPage }
    ]
  },
  {
    title: "表单与输入",
    items: [
      { key: "formItem", title: "表单项包装", en: "GlueFormItem", component: formItemPage },
      { key: "inputField", title: "输入框", en: "Input / GlueInput", component: inputFieldPage },
      { key: "textarea", title: "多行文本域", en: "Textarea", component: textareaPage },
      { key: "inputNumber", title: "数字步进", en: "Input Number", component: inputNumberPage },
      { key: "select", title: "下拉选择", en: "Select", component: selectPage },
      { key: "dateTimeInput", title: "日期时间", en: "DateTime Input", component: dateTimeInputPage },
      { key: "dropzone", title: "拖拽上传", en: "Dropzone", component: dropzonePage },
      { key: "checkbox", title: "复选框", en: "Checkbox", component: checkboxPage },
      { key: "radio", title: "单选组", en: "Radio", component: radioPage },
      { key: "toggle", title: "开关控件", en: "Toggle", component: togglePage },
      { key: "slider", title: "滑动条", en: "Slider", component: sliderPage },
      { key: "colorPicker", title: "颜色选择器", en: "Color Picker", component: colorPickerPage }
    ]
  },
  {
    title: "数据展示",
    items: [
      { key: "avatar", title: "正圆头像", en: "Avatar", component: avatarPage },
      { key: "tag", title: "轻量标签", en: "Tag", component: tagPage },
      { key: "badge", title: "徽章与状态", en: "Badge", component: badgePage },
      { key: "table", title: "数据表格", en: "Table", component: tablePage },
      { key: "calendar", title: "月视图日历", en: "Calendar", component: calendarPage },
      { key: "markdown", title: "Markdown 预览", en: "Markdown", component: markdownPage }
    ]
  },
  {
    title: "容器与导航",
    items: [
      { key: "card", title: "卡片与窗口", en: "Card", component: cardPage },
      { key: "tabs", title: "标签页", en: "Tabs", component: tabsPage },
      { key: "accordion", title: "折叠面板", en: "Accordion", component: accordionPage },
      { key: "dropdownMenu", title: "下拉菜单", en: "Dropdown", component: dropdownMenuPage },
      { key: "settingsPanel", title: "设置面板", en: "Settings", component: settingsPanelPage }
    ]
  },
  {
    title: "浮层与反馈",
    items: [
      { key: "modal", title: "弹窗与抽屉", en: "Modal", component: modalPage },
      { key: "tooltip", title: "提示气泡", en: "Tooltip", component: tooltipPage },
      { key: "alert", title: "行内提示", en: "Alert", component: alertPage },
      { key: "toast", title: "轻量通知", en: "Toast", component: toastPage },
      { key: "progress", title: "进度与加载", en: "Progress", component: progressPage },
      { key: "skeleton", title: "骨架屏占位", en: "Skeleton", component: skeletonPage },
      { key: "emptyState", title: "空状态占位", en: "Empty State", component: emptyStatePage }
    ]
  }
]

const sections = groups.flatMap(groupItem => groupItem.items)

window.Notice = Notice

const MainWorkspace = {
  view() {
    const activeSection = sections.find(section => "/" + section.key === m.route.get()) || sections[0]

    return m(
      Layout,
      {
        groups,
        activeKey: activeSection.key,
        content: sections.map(section => m(
          "",
          {
            key: section.key,
            style: {
              display: section.key === activeSection.key ? "block" : "none",
              height: "100%",
              borderRadius: "" + getSize(8) + "rem",
              overflowY: "auto"
            }
          },
          m(
            "",
            {
              style: {
                padding: "" + getSize(4) + "rem",
                boxSizing: "border-box"
              }
            },
            m(section.component)
          )
        )),
        onSelect: key => m.route.set("/" + key)
      }
    )
  }
}

const defaultNavItems = [
  { key: "surface", name: "基础表面", icon: "home" },
  { key: "button", name: "按钮与色表", icon: "palette" },
  { key: "modal", name: "弹窗与 Notice", icon: "widgets" },
  { key: "markdown", name: "Markdown", icon: "editor" },
  { key: "settingsPanel", name: "设置面板", icon: "settings" }
]

const githubRepoUi = "https://github.com/0ui0/owoUI"
const githubRepoTerminal = "https://github.com/0ui0/owo_terminal_public"

const githubSvgHtml = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style="display:block"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>'

const openAboutWindow = () => {
  Notice.launch({
    sign: "owo_ui_about",
    tip: "关于 owoUI",
    icon: "palette",
    hideBtn: 2,
    useMinus: false,
    content: {
      view() {
        const palette = colorPalettes[getPaletteName()]
        const linkCardTone = getColor("main").grayscale(3)
        const linkAccent = getColor("blue")
        const repos = [
          { label: "宅喵 UI（owoUI）", url: githubRepoUi },
          { label: "宅喵终端（owo_terminal）", url: githubRepoTerminal }
        ]

        return m(
          "",
          {
            style: {
              padding: "" + getSize(4) + "rem",
              width: "" + getSize(86) + "rem",
              maxWidth: "100%",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              gap: "" + getSize(2.5) + "rem",
              fontSize: "" + getSize(3.5) + "rem",
              lineHeight: "" + getSize(5) + "rem"
            }
          },
          [
            m("", { style: { fontWeight: 600, fontSize: "" + getSize(4) + "rem" } }, "owoUI · 色表纯函数组件库"),
            m("", { style: { opacity: 0.78 } }, "当前色表：" + (palette ? palette.label : "平静") + " · " + (newColor.isLight ? "浅色" : "暗色") + " · " + (newColor.toneMode === "bright" ? "清透" : "护眼")),
            m("", { style: { opacity: 0.68 } }, "纯 Mithril 函数式组件、全色表对象流转与 Notice 浮窗桌面体系。"),
            m(
              "",
              {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  gap: "" + getSize(2) + "rem",
                  marginTop: "" + getSize(1) + "rem"
                }
              },
              repos.map(repo => m(
                "a",
                {
                  href: repo.url,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: "" + getSize(0.5) + "rem",
                    padding: "" + getSize(2.5) + "rem " + getSize(3) + "rem",
                    borderRadius: "" + getSize(8) + "rem",
                    background: linkCardTone.toHsl(),
                    color: linkCardTone.front().toHsl(),
                    textDecoration: "none"
                  }
                },
                [
                  m(
                    "span",
                    {
                      style: {
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "" + getSize(1.5) + "rem",
                        fontWeight: 600
                      }
                    },
                    [
                      m.trust(githubSvgHtml),
                      m("span", repo.label)
                    ]
                  ),
                  m(
                    "span",
                    {
                      style: {
                        fontSize: "" + getSize(3) + "rem",
                        lineHeight: "" + getSize(4) + "rem",
                        color: linkAccent.toHsl(),
                        wordBreak: "break-all"
                      }
                    },
                    repo.url
                  )
                ]
              ))
            )
          ]
        )
      }
    }
  })
}

const MainTitleBar = {
  view() {
    const isLightMapped = getColor("black").l > 50
    const activePalette = getPaletteName()

    return m(
      MenuBar,
      {
        menus: [
          {
            key: "theme",
            label: "主题",
            getItems: () => [
              ...paletteNames.map(pName => ({
                label: colorPalettes[pName].label + "色表" + (activePalette === pName ? " ✓" : ""),
                icon: "palette",
                onclick: () => setPalette(pName)
              })),
              { divider: true },
              {
                label: isLightMapped ? "切换到暗色模式" : "切换到浅色模式",
                icon: isLightMapped ? "dark_mode" : "light_mode",
                onclick: () => {
                  const darkBase = getPaletteBase().colors.black
                  setColor("black", isLightMapped ? darkBase : darkBase.with({ l: 96 }))
                }
              },
              {
                label: newColor.toneMode === "cozy" ? "灰阶：切换到清透" : "灰阶：切换到护眼",
                icon: "contrast",
                onclick: () => {
                  newColor.toneMode = newColor.toneMode === "cozy" ? "bright" : "cozy"
                }
              },
              {
                label: "灰阶色相策略",
                icon: "tune",
                children: [
                  { key: "none", label: "0° 固定色相" },
                  { key: "flat", label: "+27° 整体偏移" },
                  { key: "shift", label: "逐级自然偏转" }
                ].map(item => ({
                  label: item.label + (newColor.hueMode === item.key ? " ✓" : ""),
                  onclick: () => {
                    newColor.hueMode = item.key
                  }
                }))
              }
            ]
          },
          {
            key: "view",
            label: "视图",
            getItems: () => groups.map(groupItem => ({
              label: groupItem.title,
              children: groupItem.items.map(section => ({
                label: section.title,
                shortcut: section.en,
                onclick: () => m.route.set("/" + section.key)
              }))
            }))
          },
          {
            key: "window",
            label: "窗口",
            getItems: () => [
              {
                label: "弹窗与 Notice 示例",
                icon: "open_in_new",
                onclick: () => m.route.set("/modal")
              },
              {
                label: "颜色选择器",
                icon: "colorize",
                onclick: () => m.route.set("/colorPicker")
              },
              { divider: true },
              {
                label: "关于 owoUI",
                icon: "info",
                onclick: () => openAboutWindow()
              }
            ]
          }
        ]
      }
    )
  }
}

const ensureMainWindow = () => {
  const mainEntry = Notice.data.dataArr.find(item => item.sign === "owo_ui_main")
  if (!mainEntry) {
    Notice.launch({
      sign: "owo_ui_main",
      group: "main_system_group",
      isMain: true,
      isWindow: true,
      tip: "owoUI · 色表纯函数组件库",
      icon: "palette",
      titleBar: MainTitleBar,
      headerButtons: [
        {
          color: "gray",
          title: "GitHub · 宅喵 UI (owoUI)",
          icon: githubSvgHtml,
          onclick: () => window.open(githubRepoUi, "_blank", "noopener,noreferrer")
        }
      ],
      hideBtn: 2,
      useMinus: true,
      content: MainWorkspace
    })
    return
  }
  if (mainEntry._winConfig && mainEntry._winConfig.minimized) {
    Notice.activateWindow(mainEntry._winConfig.id)
  }
}

const App = {
  oninit() {
    ensureMainWindow()
  },
  view() {
    const desktopTone = getColor("main").grayscale(0)
    const activeSection = sections.find(section => "/" + section.key === m.route.get()) || sections[0]

    return m(
      "",
      {
        style: {
          position: "relative",
          width: "100vw",
          height: "100vh",
          overflow: "hidden",
          background: desktopTone.toHsl(),
          color: desktopTone.front().toHsl(),
          transition: "background-color 300ms ease, color 300ms ease"
        }
      },
      [
        m(Scrollbar),
        m(Notice),
        m(
          Nav,
          {
            items: defaultNavItems,
            activeKey: activeSection.key,
            onSelect: item => {
              ensureMainWindow()
              if (item && item.key) {
                m.route.set("/" + item.key)
              }
            }
          }
        )
      ]
    )
  }
}

const rootElement = document.createElement("div")
document.body.appendChild(rootElement)

m.route.prefix = "#"
m.route(rootElement, "/surface", Object.fromEntries(sections.map(section => ["/" + section.key, App])))
