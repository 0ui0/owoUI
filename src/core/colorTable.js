import newColor from "./newColor.js"

// 多套官方配色表：每一项直接保存颜色对象实例，全程以颜色对象流转
export const colorPalettes = {
  morandi: {
    label: "平静",
    toneMode: "cozy",
    colors: {
      main: newColor("#937374"),
      red: newColor("#a75e5e"),
      orange: newColor("#d27a45"),
      yellow: newColor("#a0751f"),
      green: newColor("#50815b"),
      cyan: newColor("#468e91"),
      blue: newColor("#5a6f8c"),
      purple: newColor("#6c607a"),
      gray: newColor("#7a7a7a"),
      white: newColor("#f0ece8"),
      black: newColor("#1c1917")
    }
  },
  miao: {
    label: "活力",
    toneMode: "bright",
    colors: {
      main: newColor("#ffdb66"),
      red: newColor("#F06258"),
      orange: newColor("#ff9e44"),
      yellow: newColor("#ffdb66"),
      green: newColor("#23D4B2"),
      cyan: newColor("#38c4e8"),
      blue: newColor("#53A6FF"),
      purple: newColor("#675FC0"),
      gray: newColor("#8c8c8c"),
      white: newColor("#f5f7fa"),
      black: newColor("#1f2329")
    }
  }
}

export const paletteNames = Object.keys(colorPalettes)

let currentPaletteName = "morandi"

const resolveColorObj = value => (
  value && typeof value === "object" && typeof value.with === "function"
    ? value
    : newColor(value)
)

// 基础色表：每一项都是颜色对象实例
const colorTable = {}
Object.entries(colorPalettes[currentPaletteName].colors).forEach(([name, colorObj]) => {
  colorTable[name] = colorObj
})

// 色名清单，给需要遍历的地方用
export const colorNames = Object.keys(colorTable)

// 同步初始明暗与灰阶档位
newColor.isLight = colorTable.black.l > 50
newColor.toneMode = colorPalettes[currentPaletteName].toneMode

export const getPaletteName = () => currentPaletteName

export const getPaletteBase = (name = currentPaletteName) => colorPalettes[name] || colorPalettes.morandi

// 换主题或定制：支持直接传入颜色对象或 CSS 字符串
export const setColor = (name, value) => {
  colorTable[name] = resolveColorObj(value)
  if (name === "black") {
    newColor.isLight = colorTable.black.l > 50
  }
  return colorTable[name]
}

// 整套切换配色表（默认保留当前明暗模式，并同步配套灰阶档位）
export const setPalette = (paletteName, options = {}) => {
  const target = colorPalettes[paletteName]
  if (!target) {
    throw new Error("setPalette: 未定义的配色表 " + paletteName)
  }
  const keepLight = options.preserveMode !== false && newColor.isLight
  currentPaletteName = paletteName
  Object.entries(target.colors).forEach(([name, colorObj]) => {
    if (name === "black" && keepLight) {
      colorTable[name] = colorObj.with({ l: 96 })
    } else {
      colorTable[name] = colorObj
    }
  })
  newColor.isLight = colorTable.black.l > 50
  if (options.syncTone !== false && target.toneMode) {
    newColor.toneMode = target.toneMode
  }
  return colorTable
}

// getColor("颜色名") → 颜色对象
export default function (name) {
  const color = colorTable[name]

  if (!color) {
    throw new Error("getColor: 未定义的颜色名 " + name)
  }

  return color
}
