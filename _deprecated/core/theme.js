import getColor from "./colorTable.js"

const STORAGE_KEY = "owo-ui-theme-mode"

let modeStr = "dark"
try {
  const savedStr = localStorage.getItem(STORAGE_KEY)
  if (savedStr === "light" || savedStr === "dark") {
    modeStr = savedStr
  }
} catch (_) {}

export const isDark = () => modeStr === "dark"

export const getMode = () => modeStr

export const setMode = nextModeStr => {
  modeStr = nextModeStr === "light" ? "light" : "dark"
  try {
    localStorage.setItem(STORAGE_KEY, modeStr)
  } catch (_) {}
  if (typeof m !== "undefined" && m.redraw) {
    m.redraw()
  }
  return modeStr
}

export const toggleMode = () => setMode(modeStr === "dark" ? "light" : "dark")

// 直接基于基准纯色（black / white）仅调节 H 与 L 衍生表面阶梯，不引入中间表
// level: 0(最沉/底画布) -> 1(窗体底/凹槽) -> 2(常规面) -> 3(抬升卡片) -> 4(高亮交互)
export const getSurfaceTone = (level = 2) => {
  const black = getColor("black")
  if (modeStr === "dark") {
    const darkLevels = [13, 18, 22, 27, 33]
    const idx = Math.max(0, Math.min(darkLevels.length - 1, level))
    return black.with({ l: darkLevels[idx] })
  }

  const lightLevels = [98, 95, 92, 89, 85]
  const idx = Math.max(0, Math.min(lightLevels.length - 1, level))
  return getColor("white").with({
    hue: black.hue,
    s: Math.max(24, black.s * 4.5),
    l: lightLevels[idx]
  })
}

// 标题栏/实体按键的深色压边：无论深浅模式始终向暗处压边，绝不泛白
export const getDeepPressBorder = (baseColor = null) => {
  const target = baseColor || getColor("main")
  return target.shadow()
}
