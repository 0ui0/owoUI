import { getSize } from "../../../core/size.js"
import newColor from "../../../core/newColor.js"
import getColor, { colorNames } from "../../../core/colorTable.js"
import Surface from "../surface/Surface.js"
import Notice from "../notice.js"
import Icon from "../icon/Icon.js"

const monoFont = "\"Spline Sans Mono\", Menlo, Monaco, Consolas, monospace"
let pickerUid = 0

// HSV (h: 0..360, s: 0..1, v: 0..1) -> RGB (0..255)
const hsvToRgb = (h, s, v) => {
  const c = v * s
  const hh = ((h % 360) + 360) % 360 / 60
  const x = c * (1 - Math.abs(hh % 2 - 1))
  const m = v - c
  let r = 0
  let g = 0
  let b = 0
  if (hh < 1) { r = c; g = x }
  else if (hh < 2) { r = x; g = c }
  else if (hh < 3) { g = c; b = x }
  else if (hh < 4) { g = x; b = c }
  else if (hh < 5) { r = x; b = c }
  else { r = c; b = x }
  return [
    Math.round((r + m) * 255),
    Math.round((g + m) * 255),
    Math.round((b + m) * 255)
  ]
}

// HSV -> newColor 实例
const hsvToColor = (h, s, v, alpha = 1) => {
  const l = v * (1 - s / 2)
  const sl = (l === 0 || l === 1) ? 0 : (v - l) / Math.min(l, 1 - l)
  const hh = Math.round(((h % 360) + 360) % 360 * 100) / 100
  const ss = Math.round(sl * 10000) / 100
  const ll = Math.round(l * 10000) / 100
  const aa = Math.round(Math.max(0, Math.min(1, alpha)) * 100) / 100
  return newColor("hsl(" + hh + " " + ss + "% " + ll + "% / " + aa + ")")
}

// newColor 实例 -> HSV + alpha
const colorToHsv = colorObj => {
  const s = colorObj.s / 100
  const l = colorObj.l / 100
  const v = l + s * Math.min(l, 1 - l)
  const sv = v === 0 ? 0 : 2 * (1 - l / v)
  return {
    h: ((colorObj.hue % 360) + 360) % 360,
    s: Math.max(0, Math.min(1, sv)),
    v: Math.max(0, Math.min(1, v)),
    a: Math.max(0, Math.min(1, colorObj.opacity))
  }
}

// 绘制二维 S × V 色盘（纯像素计算，零裸色字符串）
const drawSvCanvas = (canvas, hue) => {
  if (!canvas) return
  const w = canvas.width
  const h = canvas.height
  const ctx = canvas.getContext("2d")
  if (!ctx) return
  const img = ctx.createImageData(w, h)
  const data = img.data
  for (let y = 0; y < h; y += 1) {
    const v = 1 - y / Math.max(1, h - 1)
    for (let x = 0; x < w; x += 1) {
      const s = x / Math.max(1, w - 1)
      const [r, g, b] = hsvToRgb(hue, s, v)
      const idx = (y * w + x) * 4
      data[idx] = r
      data[idx + 1] = g
      data[idx + 2] = b
      data[idx + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
}

// 绘制竖向 0°–360° 全光谱色相条
const drawHueCanvas = canvas => {
  if (!canvas) return
  const w = canvas.width
  const h = canvas.height
  const ctx = canvas.getContext("2d")
  if (!ctx) return
  const img = ctx.createImageData(w, h)
  const data = img.data
  for (let y = 0; y < h; y += 1) {
    const hue = (y / Math.max(1, h - 1)) * 360
    const [r, g, b] = hsvToRgb(hue, 1, 1)
    for (let x = 0; x < w; x += 1) {
      const idx = (y * w + x) * 4
      data[idx] = r
      data[idx + 1] = g
      data[idx + 2] = b
      data[idx + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
}

// 绘制竖向透明度棋盘格 + 当前色渐变条
const drawAlphaCanvas = (canvas, hue, s, v) => {
  if (!canvas) return
  const w = canvas.width
  const h = canvas.height
  const ctx = canvas.getContext("2d")
  if (!ctx) return
  const img = ctx.createImageData(w, h)
  const data = img.data
  const [cr, cg, cb] = hsvToRgb(hue, s, v)
  const cell = 6
  for (let y = 0; y < h; y += 1) {
    const alpha = 1 - y / Math.max(1, h - 1)
    for (let x = 0; x < w; x += 1) {
      const isLightCell = (Math.floor(x / cell) + Math.floor(y / cell)) % 2 === 0
      const bg = isLightCell ? 235 : 190
      const idx = (y * w + x) * 4
      data[idx] = Math.round(cr * alpha + bg * (1 - alpha))
      data[idx + 1] = Math.round(cg * alpha + bg * (1 - alpha))
      data[idx + 2] = Math.round(cb * alpha + bg * (1 - alpha))
      data[idx + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
}

// 解析输入色值，异常时回退到当前 main
const safeParseColor = cssValue => {
  try {
    return newColor(cssValue)
  } catch (_) {
    return getColor("main")
  }
}

// 仿 Photoshop 色盘颜色选择器：支持 Notice 浮窗触发模式与内嵌直操模式，输出标准 newColor 对象
export default {
  oninit(vnode) {
    const initial = safeParseColor(vnode.attrs.value || getColor("main").toHex())
    const hsv = colorToHsv(initial)
    pickerUid += 1
    vnode.state.noticeSign = "owo_color_picker_" + pickerUid
    vnode.state.closeNotice = null
    vnode.state.open = false
    vnode.state.h = hsv.h
    vnode.state.s = hsv.s
    vnode.state.v = hsv.v
    vnode.state.a = hsv.a
    vnode.state.hexInput = initial.toHex()
    vnode.state.originCss = initial.toHsl()
    vnode.state.lastPropValue = vnode.attrs.value || ""
    vnode.state.svCanvas = null
    vnode.state.hueCanvas = null
    vnode.state.alphaCanvas = null
    vnode.state.lastDrawnHue = -1
    vnode.state.lastDrawnAlphaKey = ""
    vnode.state.latestAttrs = vnode.attrs
  },

  onbeforeupdate(vnode) {
    vnode.state.latestAttrs = vnode.attrs
    const incoming = vnode.attrs.value || ""
    if (incoming && incoming !== vnode.state.lastPropValue && !vnode.state.open) {
      const parsed = safeParseColor(incoming)
      const hsv = colorToHsv(parsed)
      vnode.state.h = hsv.h
      vnode.state.s = hsv.s
      vnode.state.v = hsv.v
      vnode.state.a = hsv.a
      vnode.state.hexInput = parsed.toHex()
      vnode.state.originCss = parsed.toHsl()
      vnode.state.lastPropValue = incoming
    }
  },

  onremove(vnode) {
    if (vnode.state.closeNotice) {
      const closeFn = vnode.state.closeNotice
      vnode.state.closeNotice = null
      vnode.state.open = false
      closeFn()
    }
  },

  view(vnode) {
    const state = vnode.state
    state.latestAttrs = vnode.attrs
    const {
      label = "",
      inline = false,
      disabled = false,
      title = "颜色选择器",
      ext = {}
    } = vnode.attrs

    const getCurrentColor = () => {
      const useAlpha = state.latestAttrs.showAlpha !== false
      return hsvToColor(state.h, state.s, state.v, useAlpha ? state.a : 1)
    }

    const emitChange = colorObj => {
      const out = colorObj.opacity < 1 ? colorObj.toHsl() : colorObj.toHex()
      state.lastPropValue = out
      if (state.latestAttrs.onchange) {
        state.latestAttrs.onchange(out, colorObj)
      }
    }

    const syncFromHsv = (nextH, nextS, nextV, nextA, emitLive) => {
      state.h = nextH
      state.s = nextS
      state.v = nextV
      state.a = nextA
      const nextColor = getCurrentColor()
      state.hexInput = nextColor.toHex()
      if (emitLive) emitChange(nextColor)
    }

    const applyColorObj = (colorObj, emitLive) => {
      const hsv = colorToHsv(colorObj)
      syncFromHsv(hsv.h, hsv.s, hsv.v, hsv.a, emitLive)
    }

    const bindDrag = handler => ({
      onpointerdown: event => {
        if (state.latestAttrs.disabled) return
        event.preventDefault()
        const target = event.currentTarget
        if (target.setPointerCapture) target.setPointerCapture(event.pointerId)
        handler(event, target)
      },
      onpointermove: event => {
        if (state.latestAttrs.disabled || event.buttons === 0) return
        handler(event, event.currentTarget)
      }
    })

    const handleSvDrag = (event, el) => {
      const rect = el.getBoundingClientRect()
      const sx = Math.max(0, Math.min(1, (event.clientX - rect.left) / Math.max(1, rect.width)))
      const vy = 1 - Math.max(0, Math.min(1, (event.clientY - rect.top) / Math.max(1, rect.height)))
      syncFromHsv(state.h, sx, vy, state.a, Boolean(state.latestAttrs.inline))
    }

    const handleHueDrag = (event, el) => {
      const rect = el.getBoundingClientRect()
      const ratio = Math.max(0, Math.min(1, (event.clientY - rect.top) / Math.max(1, rect.height)))
      syncFromHsv(ratio * 360, state.s, state.v, state.a, Boolean(state.latestAttrs.inline))
    }

    const handleAlphaDrag = (event, el) => {
      const rect = el.getBoundingClientRect()
      const ratio = 1 - Math.max(0, Math.min(1, (event.clientY - rect.top) / Math.max(1, rect.height)))
      syncFromHsv(state.h, state.s, state.v, ratio, Boolean(state.latestAttrs.inline))
    }

    const redrawCanvases = () => {
      if (state.svCanvas && state.lastDrawnHue !== state.h) {
        drawSvCanvas(state.svCanvas, state.h)
        state.lastDrawnHue = state.h
      }
      const alphaKey = Math.round(state.h) + ":" + Math.round(state.s * 100) + ":" + Math.round(state.v * 100)
      if (state.alphaCanvas && state.lastDrawnAlphaKey !== alphaKey) {
        drawAlphaCanvas(state.alphaCanvas, state.h, state.s, state.v)
        state.lastDrawnAlphaKey = alphaKey
      }
    }

    const renderPickerBody = () => {
      const isInline = Boolean(state.latestAttrs.inline)
      const useAlpha = state.latestAttrs.showAlpha !== false
      const isDisabled = Boolean(state.latestAttrs.disabled)
      const currentColor = getCurrentColor()
      const originColor = safeParseColor(state.originCss)
      const fieldTone = getColor("main").grayscale(4)
      const panelTone = getColor("main").grayscale(3)
      const slotTone = getColor("main").grayscale(4)
      const whiteTone = getColor("white")
      const rgbChannels = currentColor.channels().map(ch => Math.round(ch * 255))

      return m(
        "",
        {
          oncreate: () => redrawCanvases(),
          onupdate: () => redrawCanvases(),
          style: {
            display: "flex",
            flexDirection: "column",
            gap: "" + getSize(4) + "rem"
          }
        },
        [
          // 第一行：PS 三联色盘区（二维 S×V 色盘 + 竖向色相条 + 竖向透明度条）
          m(
            "",
            {
              style: {
                display: "flex",
                flexWrap: "wrap",
                alignItems: "stretch",
                gap: "" + getSize(3) + "rem"
              }
            },
            [
              // 1. 二维 S × V 色盘画布
              m(
                "",
                {
                  ...bindDrag(handleSvDrag),
                  style: {
                    position: "relative",
                    flex: "1 1 " + getSize(52) + "rem",
                    minWidth: "" + getSize(48) + "rem",
                    height: "" + getSize(48) + "rem",
                    borderRadius: "" + getSize(8) + "rem",
                    border: "" + getSize(0.25) + "rem solid " + panelTone.border(true).toHsl(),
                    overflow: "hidden",
                    cursor: isDisabled ? "not-allowed" : "crosshair",
                    userSelect: "none",
                    touchAction: "none"
                  }
                },
                [
                  m(
                    "canvas",
                    {
                      width: 180,
                      height: 150,
                      oncreate: cv => {
                        state.svCanvas = cv.dom
                        state.lastDrawnHue = -1
                        drawSvCanvas(cv.dom, state.h)
                        state.lastDrawnHue = state.h
                      },
                      onremove: () => {
                        state.svCanvas = null
                      },
                      style: {
                        width: "100%",
                        height: "100%",
                        display: "block"
                      }
                    }
                  ),
                  m(
                    "span",
                    {
                      style: {
                        position: "absolute",
                        left: (state.s * 100) + "%",
                        top: ((1 - state.v) * 100) + "%",
                        transform: "translate(-50%, -50%)",
                        width: "" + getSize(4) + "rem",
                        height: "" + getSize(4) + "rem",
                        borderRadius: "50%",
                        border: "" + getSize(0.25) + "rem solid " + whiteTone.toHsl(),
                        boxShadow: "0 0 " + getSize(2) + "rem " + whiteTone.shadow().alpha(0.3).toHsl(),
                        background: currentColor.solid().toHsl(),
                        pointerEvents: "none"
                      }
                    }
                  )
                ]
              ),

              // 2. 竖向全光谱色相条（0°–360°）
              m(
                "",
                {
                  ...bindDrag(handleHueDrag),
                  style: {
                    position: "relative",
                    width: "" + getSize(6) + "rem",
                    height: "" + getSize(48) + "rem",
                    borderRadius: "" + getSize(8) + "rem",
                    border: "" + getSize(0.25) + "rem solid " + panelTone.border(true).toHsl(),
                    overflow: "hidden",
                    cursor: isDisabled ? "not-allowed" : "ns-resize",
                    flexShrink: 0,
                    userSelect: "none",
                    touchAction: "none"
                  }
                },
                [
                  m(
                    "canvas",
                    {
                      width: 24,
                      height: 180,
                      oncreate: cv => {
                        state.hueCanvas = cv.dom
                        drawHueCanvas(cv.dom)
                      },
                      onremove: () => {
                        state.hueCanvas = null
                      },
                      style: {
                        width: "100%",
                        height: "100%",
                        display: "block"
                      }
                    }
                  ),
                  m(
                    "span",
                    {
                      style: {
                        position: "absolute",
                        left: "50%",
                        top: ((state.h / 360) * 100) + "%",
                        transform: "translate(-50%, -50%)",
                        width: "" + getSize(5) + "rem",
                        height: "" + getSize(2) + "rem",
                        borderRadius: "" + getSize(8) + "rem",
                        border: "" + getSize(0.25) + "rem solid " + whiteTone.toHsl(),
                        boxShadow: "0 0 " + getSize(2) + "rem " + whiteTone.shadow().alpha(0.3).toHsl(),
                        pointerEvents: "none"
                      }
                    }
                  )
                ]
              ),

              // 3. 竖向透明度条（可选）
              useAlpha
                ? m(
                  "",
                  {
                    ...bindDrag(handleAlphaDrag),
                    style: {
                      position: "relative",
                      width: "" + getSize(6) + "rem",
                      height: "" + getSize(48) + "rem",
                      borderRadius: "" + getSize(8) + "rem",
                      border: "" + getSize(0.25) + "rem solid " + panelTone.border(true).toHsl(),
                      overflow: "hidden",
                      cursor: isDisabled ? "not-allowed" : "ns-resize",
                      flexShrink: 0,
                      userSelect: "none",
                      touchAction: "none"
                    }
                  },
                  [
                    m(
                      "canvas",
                      {
                        width: 24,
                        height: 180,
                        oncreate: cv => {
                          state.alphaCanvas = cv.dom
                          state.lastDrawnAlphaKey = ""
                          drawAlphaCanvas(cv.dom, state.h, state.s, state.v)
                        },
                        onremove: () => {
                          state.alphaCanvas = null
                        },
                        style: {
                          width: "100%",
                          height: "100%",
                          display: "block"
                        }
                      }
                    ),
                    m(
                      "span",
                      {
                        style: {
                          position: "absolute",
                          left: "50%",
                          top: ((1 - state.a) * 100) + "%",
                          transform: "translate(-50%, -50%)",
                          width: "" + getSize(5) + "rem",
                          height: "" + getSize(2) + "rem",
                          borderRadius: "" + getSize(8) + "rem",
                          border: "" + getSize(0.25) + "rem solid " + whiteTone.toHsl(),
                          boxShadow: "0 0 " + getSize(2) + "rem " + whiteTone.shadow().alpha(0.3).toHsl(),
                          pointerEvents: "none"
                        }
                      }
                    )
                  ]
                )
                : null
            ]
          ),

          // 第二行：PS 新旧色对比双拼槽 + HEX 输入框 + RGB/HSL 实时读数
          m(
            "",
            {
              style: {
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "" + getSize(3) + "rem"
              }
            },
            [
              m(
                "",
                {
                  style: {
                    boxSizing: "border-box",
                    display: "inline-flex",
                    alignItems: "stretch",
                    height: "" + getSize(9) + "rem",
                    borderRadius: "" + getSize(8) + "rem",
                    border: "" + getSize(0.25) + "rem solid " + panelTone.border(true).toHsl(),
                    overflow: "hidden",
                    flexShrink: 0
                  }
                },
                [
                  m(
                    "span",
                    {
                      title: "新选颜色",
                      style: {
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "0 " + getSize(4) + "rem",
                        background: currentColor.toHsl(),
                        color: currentColor.front().toHsl(),
                        fontSize: "" + getSize(3) + "rem",
                        lineHeight: "" + getSize(4) + "rem",
                        fontWeight: 600
                      }
                    },
                    "新色"
                  ),
                  m(
                    "button",
                    {
                      type: "button",
                      title: "点击还原初始颜色",
                      style: {
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "0 " + getSize(4) + "rem",
                        border: "" + getSize(0.25) + "rem solid transparent",
                        background: originColor.toHsl(),
                        color: originColor.front().toHsl(),
                        fontSize: "" + getSize(3) + "rem",
                        lineHeight: "" + getSize(4) + "rem",
                        fontWeight: 500,
                        cursor: "pointer"
                      },
                      onclick: () => applyColorObj(originColor, isInline)
                    },
                    "原色"
                  )
                ]
              ),

              m(
                "input",
                {
                  type: "text",
                  value: state.hexInput,
                  "aria-label": "十六进制色值",
                  style: {
                    width: "" + getSize(32) + "rem",
                    height: "" + getSize(9) + "rem",
                    boxSizing: "border-box",
                    padding: "0 " + getSize(4) + "rem",
                    borderRadius: "" + getSize(8) + "rem",
                    border: "" + getSize(0.25) + "rem solid " + fieldTone.border(true).toHsl(),
                    boxShadow: isDisabled
                      ? "none"
                      : "inset 0 " + getSize(0.5) + "rem " + getSize(2) + "rem " + fieldTone.shadow().alpha(0.3).toHsl(),
                    background: fieldTone.toHsl(),
                    color: fieldTone.front().toHsl(),
                    fontFamily: monoFont,
                    fontSize: "" + getSize(3) + "rem",
                    lineHeight: "" + getSize(5) + "rem",
                    outline: "none"
                  },
                  oninput: event => {
                    const val = event.target.value.trim()
                    state.hexInput = val
                    if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(val)) {
                      const parsed = safeParseColor(val)
                      const hsv = colorToHsv(parsed)
                      state.h = hsv.h
                      state.s = hsv.s
                      state.v = hsv.v
                      if (isInline) emitChange(getCurrentColor())
                    }
                  }
                }
              ),

              m(
                Surface,
                {
                  level: 4,
                  padding: [2, 4],
                  style: {
                    flex: "1 1 100%",
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "" + getSize(2) + "rem " + getSize(4) + "rem",
                    fontFamily: monoFont,
                    fontSize: "" + getSize(3) + "rem",
                    lineHeight: "" + getSize(4) + "rem",
                    boxShadow: "inset 0 " + getSize(0.5) + "rem " + getSize(2) + "rem " + slotTone.shadow().alpha(0.3).toHsl()
                  }
                },
                [
                  m("span", "RGB " + rgbChannels.join(", ")),
                  m("span", "HSL " + Math.round(currentColor.hue) + "° " + Math.round(currentColor.s) + "% " + Math.round(currentColor.l) + "%"),
                  useAlpha ? m("span", "A " + Math.round(state.a * 100) + "%") : null
                ]
              )
            ]
          ),

          // 第三行：colorTable 十一组预设基色快捷色点
          m(
            "",
            {
              style: {
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "" + getSize(2) + "rem",
                padding: "0 " + getSize(1) + "rem"
              }
            },
            [
              m(
                "span",
                {
                  style: {
                    fontSize: "" + getSize(3) + "rem",
                    lineHeight: "" + getSize(4) + "rem",
                    color: panelTone.front().alpha(0.68).toHsl()
                  }
                },
                "主题色表"
              ),
              ...colorNames.map(name => m(
                "button",
                {
                  type: "button",
                  title: "选取 " + name,
                  "aria-label": "选取 " + name,
                  style: {
                    width: "" + getSize(6) + "rem",
                    height: "" + getSize(6) + "rem",
                    padding: 0,
                    borderRadius: "50%",
                    border: "" + getSize(0.25) + "rem solid " + getColor(name).border().toHsl(),
                    background: getColor(name).toHsl(),
                    cursor: "pointer"
                  },
                  onclick: () => applyColorObj(getColor(name), isInline)
                }
              ))
            ]
          )
        ]
      )
    }

    // 内嵌直操形态（由 Surface 原子承载）
    if (inline) {
      return m(
        Surface,
        {
          level: 3,
          padding: 3,
          style: {
            width: "100%",
            maxWidth: "" + getSize(120) + "rem"
          },
          ext
        },
        renderPickerBody()
      )
    }

    const currentColor = getCurrentColor()
    const fieldTone = getColor("main").grayscale(4)

    const openNoticePicker = () => {
      if (disabled) return
      state.originCss = currentColor.toHsl()
      state.open = true

      Notice.launch({
        sign: state.noticeSign,
        tip: title,
        icon: "palette",
        hideBtn: 0,
        useMinus: false,
        confirm: () => {
          const confirmed = getCurrentColor()
          emitChange(confirmed)
          state.originCss = confirmed.toHsl()
          state.open = false
          state.closeNotice = null
        },
        cancel: () => {
          applyColorObj(safeParseColor(state.originCss), false)
          state.open = false
          state.closeNotice = null
        },
        content: {
          view(noticeVnode) {
            state.closeNotice = noticeVnode.attrs.delete
            return m(
              "",
              {
                style: {
                  padding: "" + getSize(3) + "rem",
                  width: "" + getSize(120) + "rem",
                  maxWidth: "100%",
                  boxSizing: "border-box"
                }
              },
              renderPickerBody()
            )
          }
        }
      })
    }

    // 弹窗触发形态（胶囊表单控件 + Notice 浮窗）
    return m(
      "",
      {
        style: {
          display: "inline-flex",
          flexDirection: "column",
          gap: "" + getSize(1) + "rem"
        },
        ...ext
      },
      [
        label
          ? m(
            "span",
            {
              style: {
                fontSize: "" + getSize(3) + "rem",
                lineHeight: "" + getSize(4) + "rem",
                fontWeight: 500,
                color: "inherit",
                opacity: 0.75,
                paddingLeft: "" + getSize(2) + "rem"
              }
            },
            label
          )
          : null,
        m(
          "button",
          {
            type: "button",
            disabled,
            style: {
              display: "inline-flex",
              alignItems: "center",
              gap: "" + getSize(3) + "rem",
              boxSizing: "border-box",
              height: "" + getSize(9) + "rem",
              padding: "0 " + getSize(4) + "rem",
              borderRadius: "" + getSize(8) + "rem",
              border: "" + getSize(0.25) + "rem solid " + fieldTone.border(true).toHsl(),
              boxShadow: disabled
                ? "none"
                : "inset 0 " + getSize(0.5) + "rem " + getSize(2) + "rem " + fieldTone.shadow().alpha(0.3).toHsl(),
              background: fieldTone.toHsl(),
              color: fieldTone.front().toHsl(),
              cursor: disabled ? "not-allowed" : "pointer",
              opacity: disabled ? 0.48 : 1
            },
            onclick: openNoticePicker
          },
          [
            m(
              "span",
              {
                style: {
                  width: "" + getSize(5) + "rem",
                  height: "" + getSize(5) + "rem",
                  borderRadius: "50%",
                  border: "" + getSize(0.25) + "rem solid " + currentColor.border().toHsl(),
                  background: currentColor.toHsl(),
                  flexShrink: 0
                }
              }
            ),
            m(
              "span",
              {
                style: {
                  fontFamily: monoFont,
                  fontSize: "" + getSize(3) + "rem",
                  lineHeight: "" + getSize(5) + "rem"
                }
              },
              currentColor.toHex().toUpperCase()
            ),
            m(
              Icon,
              {
                name: "palette",
                size: 5
              }
            )
          ]
        )
      ]
    )
  }
}
