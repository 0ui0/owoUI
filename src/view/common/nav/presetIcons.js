// 预置 SVG 矢量图标服务（遵循 iOS 直角矩形底色规范，圆角由 NavItem 统一裁切）
const encodeSvgDataUrl = svgText => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgText.trim())

const presetSvgMap = {
  home: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
      <defs>
        <linearGradient id="bgHome" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#8ec5fc"/>
          <stop offset="100%" stop-color="#4e89e8"/>
        </linearGradient>
      </defs>
      <rect width="128" height="128" fill="url(#bgHome)"/>
      <path d="M64 26L24 58h11v40h22V74h14v24h22V58h11L64 26z" fill="#ffffff"/>
    </svg>
  `,
  palette: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
      <defs>
        <linearGradient id="bgPalette" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#c99595"/>
          <stop offset="100%" stop-color="#8b5e63"/>
        </linearGradient>
      </defs>
      <rect width="128" height="128" fill="url(#bgPalette)"/>
      <path d="M64 24c-22.1 0-40 16.4-40 36.8 0 11.4 7.7 19.2 17.5 19.2 5.3 0 8.5-2.6 10.2-2.6 2.1 0 3.3 1.7 3.3 4.3 0 8.8 5.2 16.3 15.6 16.3 19.7 0 33.4-16.7 33.4-36.7C104 40.3 86.1 24 64 24z" fill="#ffffff"/>
      <circle cx="46" cy="54" r="6" fill="#e06c75"/>
      <circle cx="62" cy="42" r="6" fill="#e5c07b"/>
      <circle cx="80" cy="48" r="6" fill="#98c379"/>
      <circle cx="84" cy="66" r="6" fill="#61afef"/>
    </svg>
  `,
  editor: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
      <defs>
        <linearGradient id="bgEditor" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#76c893"/>
          <stop offset="100%" stop-color="#3a8b68"/>
        </linearGradient>
      </defs>
      <rect width="128" height="128" fill="url(#bgEditor)"/>
      <rect x="26" y="26" width="76" height="76" rx="12" fill="rgba(255,255,255,0.22)"/>
      <path d="M40 78l36-36 12 12-36 36-16 4 4-16z" fill="#ffffff"/>
      <path d="M72 46l12 12" stroke="#3a8b68" stroke-width="5" stroke-linecap="round"/>
    </svg>
  `,
  folder: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
      <defs>
        <linearGradient id="bgFolder" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f6c177"/>
          <stop offset="100%" stop-color="#d4883a"/>
        </linearGradient>
      </defs>
      <rect width="128" height="128" fill="url(#bgFolder)"/>
      <path d="M24 40c0-5.5 4.5-10 10-10h22l8 10h30c5.5 0 10 4.5 10 10v38c0 5.5-4.5 10-10 10H34c-5.5 0-10-4.5-10-10V40z" fill="#ffffff"/>
      <rect x="34" y="54" width="60" height="8" rx="4" fill="#e6a255" opacity="0.5"/>
    </svg>
  `,
  terminal: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
      <defs>
        <linearGradient id="bgTerminal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#4b5263"/>
          <stop offset="100%" stop-color="#282c34"/>
        </linearGradient>
      </defs>
      <rect width="128" height="128" fill="url(#bgTerminal)"/>
      <path d="M32 44l22 18-22 18" fill="none" stroke="#98c379" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="62" y1="80" x2="94" y2="80" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/>
    </svg>
  `,
  settings: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
      <defs>
        <linearGradient id="bgSettings" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#9aa5b1"/>
          <stop offset="100%" stop-color="#616e7c"/>
        </linearGradient>
      </defs>
      <rect width="128" height="128" fill="url(#bgSettings)"/>
      <circle cx="64" cy="64" r="24" fill="none" stroke="#ffffff" stroke-width="12"/>
      <circle cx="64" cy="64" r="9" fill="#ffffff"/>
      <g stroke="#ffffff" stroke-width="10" stroke-linecap="round">
        <line x1="64" y1="22" x2="64" y2="34"/>
        <line x1="64" y1="94" x2="64" y2="106"/>
        <line x1="22" y1="64" x2="34" y2="64"/>
        <line x1="94" y1="64" x2="106" y2="64"/>
        <line x1="34" y1="34" x2="43" y2="43"/>
        <line x1="85" y1="85" x2="94" y2="94"/>
        <line x1="94" y1="34" x2="85" y2="43"/>
        <line x1="43" y1="85" x2="34" y2="94"/>
      </g>
    </svg>
  `,
  widgets: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
      <defs>
        <linearGradient id="bgWidgets" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#a78bfa"/>
          <stop offset="100%" stop-color="#6d5acd"/>
        </linearGradient>
      </defs>
      <rect width="128" height="128" fill="url(#bgWidgets)"/>
      <rect x="26" y="26" width="32" height="32" rx="8" fill="#ffffff"/>
      <rect x="70" y="26" width="32" height="32" rx="8" fill="rgba(255,255,255,0.75)"/>
      <rect x="26" y="70" width="32" height="32" rx="8" fill="rgba(255,255,255,0.75)"/>
      <circle cx="86" cy="86" r="16" fill="#ffffff"/>
    </svg>
  `,
  warning: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
      <defs>
        <linearGradient id="bgWarning" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f28482"/>
          <stop offset="100%" stop-color="#c94f55"/>
        </linearGradient>
      </defs>
      <rect width="128" height="128" fill="url(#bgWarning)"/>
      <path d="M64 26L24 96h80L64 26z" fill="#ffffff" stroke="#ffffff" stroke-width="6" stroke-linejoin="round"/>
      <rect x="59" y="48" width="10" height="24" rx="5" fill="#c94f55"/>
      <circle cx="64" cy="84" r="6" fill="#c94f55"/>
    </svg>
  `,
  map: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
      <defs>
        <linearGradient id="bgMap" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#56cfe1"/>
          <stop offset="100%" stop-color="#3a86b8"/>
        </linearGradient>
      </defs>
      <rect width="128" height="128" fill="url(#bgMap)"/>
      <path d="M24 38l26-10 28 10 26-10v62l-26 10-28-10-26 10V38z" fill="#ffffff"/>
      <line x1="50" y1="28" x2="50" y2="90" stroke="#3a86b8" stroke-width="5" opacity="0.45"/>
      <line x1="78" y1="38" x2="78" y2="100" stroke="#3a86b8" stroke-width="5" opacity="0.45"/>
    </svg>
  `,
  program: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
      <defs>
        <linearGradient id="bgProgram" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#7aa2f7"/>
          <stop offset="100%" stop-color="#516bc2"/>
        </linearGradient>
      </defs>
      <rect width="128" height="128" fill="url(#bgProgram)"/>
      <rect x="24" y="28" width="80" height="72" rx="14" fill="#ffffff"/>
      <rect x="24" y="28" width="80" height="20" rx="10" fill="#dbe6ff"/>
      <circle cx="38" cy="38" r="4" fill="#f28482"/>
      <circle cx="52" cy="38" r="4" fill="#f6c177"/>
      <circle cx="66" cy="38" r="4" fill="#76c893"/>
    </svg>
  `
}

const presetUrlCache = Object.fromEntries(
  Object.entries(presetSvgMap).map(([key, svgText]) => [key, encodeSvgDataUrl(svgText)])
)

export const presetIconNames = Object.keys(presetUrlCache)

export function getPresetIconUrl(iconName) {
  if (typeof iconName === "string") {
    if (iconName.startsWith("data:") || iconName.startsWith("http") || iconName.startsWith("/") || iconName.startsWith("./")) {
      return iconName
    }
    if (presetUrlCache[iconName]) {
      return presetUrlCache[iconName]
    }
  }
  return presetUrlCache.program
}

export default presetUrlCache
