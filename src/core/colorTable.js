import newColor from "./newColor.js"

// 基础色表：每一项都是颜色对象实例
const colorTable = {
  main: newColor("#937374"),
  red: newColor("#a75e5e"),
  orange: newColor("#d27a45"),
  yellow: newColor("#a0751f"),
  green: newColor("#50815b"),
  cyan: newColor("#468e91"),
  blue: newColor("#5a6f8c"),
  purple: newColor("#6c607a"),
  gray: newColor("#7a7a7a"),
  white: newColor("#eeeeee"),
  black: newColor("#1c1917")
}

// 色名清单，给需要遍历的地方用
export const colorNames = Object.keys(colorTable)

// 同步初始明暗标记
newColor.isLight = colorTable.black.l > 50

// 换主题或定制：直接换掉某个色名对应的颜色对象
export const setColor = (name, cssValue) => {
  colorTable[name] = newColor(cssValue)
  if (name === "black") {
    newColor.isLight = colorTable.black.l > 50
  }
  return colorTable[name]
}

// getColor("颜色名") → 颜色对象
export default function (name) {
  const color = colorTable[name]

  if (!color) {
    throw new Error("getColor: 未定义的颜色名 " + name)
  }

  return color
}
