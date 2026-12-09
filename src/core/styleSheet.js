// 全局共享样式表管理器：组件所需的少量伪元素与动画规则统一追加至唯一 <style id="owo-ui-rules">，按 key 去重并兼容跨窗口 ownerDocument
export const ensureStyleRule = (doc, key, cssRule) => {
  if (!doc || !doc.head) return
  let styleDom = doc.getElementById("owo-ui-rules")
  if (!styleDom) {
    styleDom = doc.createElement("style")
    styleDom.id = "owo-ui-rules"
    doc.head.appendChild(styleDom)
  }
  const keyAttr = "data-rule-" + key
  if (styleDom.hasAttribute(keyAttr)) return
  styleDom.setAttribute(keyAttr, "1")
  styleDom.textContent = styleDom.textContent
    ? styleDom.textContent + "\n" + cssRule
    : cssRule
}
