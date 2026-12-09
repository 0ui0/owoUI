import { getSize } from "../../../core/size.js"
import getColor from "../../../core/colorTable.js"

// 滚动条样式控制器：通过渲染 <style> 动态注入滚动条规则，支持全局模式或按 data-owo-scroll 标识符局部定向控制
export default {
  view(vnode) {
    const {
      scope = "",
      color = "main",
      track = "transparent",
      size = 2.5,
      pad = 0.5,
      hidden = false,
      ext = {}
    } = vnode.attrs

    const baseColor = typeof color === "object"
      ? color
      : getColor(color)
    const trackColor = track === "transparent"
      ? "transparent"
      : typeof track === "object"
        ? track.toHsl()
        : getColor(track).toHsl()
    const thumbBase = baseColor.alpha(0.42).toHsl()
    const thumbHover = baseColor.alpha(0.72).toHsl()
    const thumbActive = baseColor.alpha(0.88).toHsl()
    const barSize = "" + getSize(size) + "rem"
    const padSize = "" + getSize(pad) + "rem"
    const prefix = scope
      ? '[data-owo-scroll="' + String(scope).replace(/"/g, '\\"') + '"]'
      : ""
    const fallbackTarget = prefix || "*"

    const cssText = hidden
      ? [
        prefix + "::-webkit-scrollbar { display: none; width: 0; height: 0; }",
        "@supports not selector(::-webkit-scrollbar) { " + fallbackTarget + " { scrollbar-width: none; } }"
      ].join("\n")
      : [
        prefix + "::-webkit-scrollbar { width: " + barSize + "; height: " + barSize + "; }",
        prefix + "::-webkit-scrollbar-track { background: " + trackColor + "; }",
        prefix + "::-webkit-scrollbar-corner { background: transparent; }",
        prefix + "::-webkit-scrollbar-thumb { background-color: " + thumbBase + "; border-radius: 999px; border: " + padSize + " solid transparent; background-clip: content-box; }",
        prefix + "::-webkit-scrollbar-thumb:hover { background-color: " + thumbHover + "; }",
        prefix + "::-webkit-scrollbar-thumb:active { background-color: " + thumbActive + "; }",
        "@supports not selector(::-webkit-scrollbar) { " + fallbackTarget + " { scrollbar-width: thin; scrollbar-color: " + thumbBase + " " + trackColor + "; } }"
      ].join("\n")

    return m(
      "style",
      {
        "data-owo-scrollbar-style": scope || "global",
        ...ext
      },
      cssText
    )
  }
}
