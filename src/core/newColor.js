// 颜色对象模块
// 入参：合法 CSS 颜色值（#rgb / #rrggbb / rgb(r,g,b) / hsl(h,s%,l%)）
// 出参：颜色对象；程序里一路传对象，只有输出时才调 toHsl / toRgb / toHex

const newColor = function (cssValue) {
  const color = {
    // ---- 字段 ----
    hue: 0,
    s: 0,
    l: 0,
    opacity: 1,

    // ---- 构造方法自己 ----
    newColor,

    // ---- 内部方法 ----
    round(value) {
      return Math.round(value * 100) / 100
    },

    fromRgb(red, green, blue) {
      const r = red / 255
      const g = green / 255
      const b = blue / 255
      const max = Math.max(r, g, b)
      const min = Math.min(r, g, b)
      const delta = max - min
      const lightness = (max + min) / 2

      this.opacity = 1
      this.l = lightness * 100

      if (delta === 0) {
        this.hue = 0
        this.s = 0
        return this
      }

      this.s = (delta / (1 - Math.abs(2 * lightness - 1))) * 100
      this.hue = max === r
        ? 60 * (((g - b) / delta) % 6)
        : max === g
          ? 60 * ((b - r) / delta + 2)
          : 60 * ((r - g) / delta + 4)
      this.hue = (this.hue + 360) % 360

      return this
    },

    parse(cssValue) {
      const cssText = String(cssValue).trim()

      if (cssText.startsWith("#")) {
        const hex = cssText.replace("#", "")
        const full = hex.length === 3
          ? hex.split("").map(character => character + character).join("")
          : hex

        if (!/^[0-9a-fA-F]{6}$/.test(full)) {
          throw new Error("newColor: 十六进制颜色格式不正确 " + cssValue)
        }

        return this.fromRgb(
          parseInt(full.slice(0, 2), 16),
          parseInt(full.slice(2, 4), 16),
          parseInt(full.slice(4, 6), 16)
        )
      }

      const rgbMatch = /^rgb\(\s*(-?[\d.]+)\s*[, ]\s*(-?[\d.]+)\s*[, ]\s*(-?[\d.]+)\s*\)$/i.exec(cssText)
      if (rgbMatch) {
        return this.fromRgb(Number(rgbMatch[1]), Number(rgbMatch[2]), Number(rgbMatch[3]))
      }

      const hslMatch = /^hsl\(\s*(-?[\d.]+)(?:deg)?\s*[, ]\s*([\d.]+)%\s*[, ]\s*([\d.]+)%\s*(?:\/\s*([\d.]+))?\s*\)$/i.exec(cssText)
      if (hslMatch) {
        this.hue = Number(hslMatch[1])
        this.s = Number(hslMatch[2])
        this.l = Number(hslMatch[3])
        this.opacity = hslMatch[4] === undefined ? 1 : Number(hslMatch[4])
        return this
      }

      throw new Error("newColor: 无法识别的颜色 " + cssValue)
    },

    channels() {
      const saturation = this.s / 100
      const lightness = this.l / 100
      const amount = saturation * Math.min(lightness, 1 - lightness)

      return [0, 8, 4].map(offset => {
        const k = (offset + this.hue / 30) % 12
        return lightness - amount * Math.max(-1, Math.min(k - 3, 9 - k, 1))
      })
    },

    // WCAG 相对亮度
    luminance() {
      return this.channels()
        .map(channel => channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
        .reduce((total, channel, index) => total + channel * [0.2126, 0.7152, 0.0722][index], 0)
    },

    contrastTo(other) {
      const first = this.luminance()
      const second = other.luminance()
      return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05)
    },

    // ---- 对外方法 ----
    // 背景色：就是自己
    back() {
      return this
    },

    // 前景色：基于 WCAG 相对亮度与饱和度分区判定黑白方向，保留同族基准色混色韵味（不继承透明度）
    front(manualFront = null) {
      const threshold = this.s > 70
        ? 0.55
        : this.s <= 35
          ? 0.12
          : 0.165
      const isLightBg = this.l >= 74 || this.luminance() > threshold
      // 深色候选：保留同族色相混色，亮底给温润深灰而非死黑
      const dark = this.with({
        s: manualFront?.s ?? (this.s === 0 ? 0 : this.s > 50 ? this.s * 0.35 : Math.min(24, Math.max(12, this.s * 1.2))),
        l: manualFront?.l ?? (this.l > 80 ? 24 : 14)
      })
      // 亮色候选：保留基准色温润混色，同时确保暗色高阶底板（如 46%）仍保持亮字可读
      const light = this.with({
        s: manualFront?.s ?? (this.s === 0 ? 0 : Math.min(34, Math.max(18, this.s * 1.8))),
        l: manualFront?.l ?? Math.min(90, Math.max(72, this.l + 48))
      })

      let chosen = isLightBg ? dark : light

      // 对比度不足时温和外推，亮色封顶 92%、暗色封底 10%，始终留住基准色混色感
      for (let index = 0; index < 6 && chosen.contrastTo(this) < 3; index += 1) {
        chosen = chosen.with({
          l: Math.max(10, Math.min(92, chosen.l + (chosen.l > 50 ? 3 : -3)))
        })
      }

      return chosen.solid()
    },

    // 边框色：模拟主题前景色以 0.5 透明度叠在自身背景上的纯色效果（highlight 为 0.65），纯色输出不透明
    border(highlight = false) {
      const base = newColor.mainColor || this
      const target = base.front()
      const ratio = highlight ? 0.65 : 0.5
      const baseChannels = this.channels()
      const targetChannels = target.channels()
      const mixed = targetChannels.map((channel, index) => (
        Math.round((channel * ratio + baseChannels[index] * (1 - ratio)) * 255)
      ))
      return this.newColor("rgb(" + mixed.join(", ") + ")").solid()
    },

    // 阴影色：同色相压暗，浅色温润 l*0.4，暗色压深至近黑确保暗底板下阴影可见
    shadow() {
      return this.with({
        l: newColor.isLight ? this.l * 0.4 : Math.min(4, this.l * 0.1)
      }).solid()
    },

    // 灰阶派生（支持 cozy 护眼步距 8 与 bright 清透步距 4 两套对称明暗阶梯；支持 none / flat / shift 色相策略）：
    grayscale(level = 0, isLight = newColor.isLight) {
      const idx = Math.max(0, Math.min(4, Math.round(level)))
      const isReversedBool = isLight ? newColor.lightReverse : newColor.darkReverse
      const isBrightTone = newColor.toneMode === "bright"
      const lightAsc = isBrightTone
        ? [84, 88, 92, 96, 99]
        : [66, 74, 82, 90, 98]
      const darkAsc = isBrightTone
        ? [8, 12, 16, 20, 25]
        : [14, 22, 30, 38, 46]
      const lightTable = isReversedBool ? [...lightAsc].reverse() : lightAsc
      const darkTable = isReversedBool ? [...darkAsc].reverse() : darkAsc
      const nextL = isLight ? lightTable[idx] : darkTable[idx]
      const lightChroma = isBrightTone ? 0.056 : 0.044
      const nextS = isLight
        ? Math.min(58, (lightChroma / Math.max(0.04, 2 * (1 - nextL / 100))) * 100)
        : Math.min(isBrightTone ? 12 : 8, this.s * 0.55)

      const resolvedHue = (() => {
        if (newColor.hueMode === "none") return this.hue
        if (newColor.hueMode === "flat") return (this.hue + 27) % 360

        const shortestDeltaFn = (fromDeg, toDeg) => ((toDeg - fromDeg + 540) % 360) - 180
        const warmStepNum = Math.max(-26, Math.min(26, shortestDeltaFn(this.hue, 45)))
        const coolStepNum = Math.max(-16, Math.min(16, shortestDeltaFn(this.hue, 240)))
        const lightIdxNum = isReversedBool ? 4 - idx : idx

        const offsetDegNum = lightIdxNum < 2
          ? coolStepNum * ((2 - lightIdxNum) / 2)
          : warmStepNum * ((lightIdxNum - 2) / 2)

        return (this.hue + offsetDegNum + 360) % 360
      })()

      return this.with({
        hue: resolvedHue,
        s: nextS,
        l: nextL
      }).solid()
    },

    // 设置透明度：返回带透明度的新颜色
    alpha(value) {
      return this.with({ alpha: value })
    },

    // 剥掉透明度：返回纯色新颜色
    solid() {
      return this.alpha(1)
    },

    // 派生新颜色，未传的字段沿用自身
    with(options = {}) {
      return this.newColor(
        "hsl(" + (options.hue ?? this.hue) + " " + (options.s ?? this.s) + "% " + (options.l ?? this.l) + "% / " + (options.alpha ?? this.opacity) + ")"
      )
    },

    // ---- 格式互转 ----
    toHsl() {
      const body = this.round(this.hue) + " " + this.round(this.s) + "% " + this.round(this.l) + "%"

      return this.opacity >= 1
        ? "hsl(" + body + ")"
        : "hsl(" + body + " / " + this.round(this.opacity) + ")"
    },

    toRgb() {
      const channels = this.channels().map(channel => Math.round(channel * 255))

      return this.opacity >= 1
        ? "rgb(" + channels.join(", ") + ")"
        : "rgba(" + channels.join(", ") + ", " + this.round(this.opacity) + ")"
    },

    toHex() {
      return "#" + this.channels()
        .map(channel => Math.round(channel * 255).toString(16).padStart(2, "0"))
        .join("")
    }
  }

  return color.parse(cssValue)
}

// 当前主题色引用（由 colorTable 同步，供 border() 派生主题色描边，避免循环依赖）
newColor.mainColor = null
// 全局明暗标记（默认浅色模式，保持 newColor 零外部依赖）
newColor.isLight = true
// 全局灰阶色相策略：none(0°固定) / flat(+27°整体) / shift(自然光学亮暖暗冷逐级偏转)
newColor.hueMode = "shift"
// 灰阶档位：cozy(护眼，步距 8) / bright(清透，步距 4，明暗对称配套)
newColor.toneMode = "cozy"
// 浅/暗灰阶方向开关：false(正向：低深高浅) / true(反转：低浅高深)
newColor.lightReverse = false
newColor.darkReverse = true

const validHueModes = ["none", "flat", "shift"]
const validToneModes = ["cozy", "bright"]

newColor.getConfig = () => ({
  isLight: newColor.isLight,
  hueMode: newColor.hueMode,
  toneMode: newColor.toneMode,
  lightReverse: newColor.lightReverse,
  darkReverse: newColor.darkReverse
})

newColor.setConfig = (options = {}) => {
  if (!options || typeof options !== "object") {
    return newColor.getConfig()
  }
  if (options.isLight !== undefined) {
    newColor.isLight = Boolean(options.isLight)
  }
  if (options.hueMode !== undefined) {
    if (!validHueModes.includes(options.hueMode)) {
      throw new Error("newColor.setConfig: 无效的 hueMode " + options.hueMode)
    }
    newColor.hueMode = options.hueMode
  }
  if (options.toneMode !== undefined) {
    if (!validToneModes.includes(options.toneMode)) {
      throw new Error("newColor.setConfig: 无效的 toneMode " + options.toneMode)
    }
    newColor.toneMode = options.toneMode
  }
  if (options.lightReverse !== undefined) {
    newColor.lightReverse = Boolean(options.lightReverse)
  }
  if (options.darkReverse !== undefined) {
    newColor.darkReverse = Boolean(options.darkReverse)
  }
  return newColor.getConfig()
}

export default newColor
