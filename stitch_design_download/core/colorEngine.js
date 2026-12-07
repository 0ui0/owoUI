/**
 * pureOwOUI 颜色对象驱动引擎（纯 JS 函数算色，零手写 CSS 色表）
 * 复用 pureOwOUI/src/core/newColor.js 与 colorTable.js 的核心对象模型
 */
(function () {
  const THEME_KEY = "capsule-ui-theme";
  const CUSTOM_COLORS_KEY = "capsule-ui-custom-colors";

  // =========================================================================
  // 1. 颜色对象构造器（与 pureOwOUI/src/core/newColor.js 保持一致）
  // =========================================================================
  const newColor = function (cssValue) {
    const color = {
      hue: 0,
      s: 0,
      l: 0,
      opacity: 1,

      newColor,

      round(value) {
        return Math.round(value * 100) / 100;
      },

      fromRgb(red, green, blue) {
        const r = red / 255;
        const g = green / 255;
        const b = blue / 255;
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const delta = max - min;
        const lightness = (max + min) / 2;

        this.opacity = 1;
        this.l = lightness * 100;

        if (delta === 0) {
          this.hue = 0;
          this.s = 0;
          return this;
        }

        this.s = (delta / (1 - Math.abs(2 * lightness - 1))) * 100;
        this.hue = max === r
          ? 60 * (((g - b) / delta) % 6)
          : max === g
            ? 60 * ((b - r) / delta + 2)
            : 60 * ((r - g) / delta + 4);
        this.hue = (this.hue + 360) % 360;

        return this;
      },

      parse(input) {
        const cssText = String(input).trim();

        if (cssText.startsWith("#")) {
          const hex = cssText.replace("#", "");
          const full = hex.length === 3
            ? hex.split("").map(ch => ch + ch).join("")
            : hex;

          if (!/^[0-9a-fA-F]{6}$/.test(full)) {
            throw new Error("newColor: 十六进制颜色格式不正确 " + input);
          }

          return this.fromRgb(
            parseInt(full.slice(0, 2), 16),
            parseInt(full.slice(2, 4), 16),
            parseInt(full.slice(4, 6), 16)
          );
        }

        const rgbMatch = /^rgb\(\s*(-?[\d.]+)\s*[, ]\s*(-?[\d.]+)\s*[, ]\s*(-?[\d.]+)\s*\)$/i.exec(cssText);
        if (rgbMatch) {
          return this.fromRgb(Number(rgbMatch[1]), Number(rgbMatch[2]), Number(rgbMatch[3]));
        }

        const hslMatch = /^hsl\(\s*(-?[\d.]+)(?:deg)?\s*[, ]\s*([\d.]+)%\s*[, ]\s*([\d.]+)%\s*(?:\/\s*([\d.]+))?\s*\)$/i.exec(cssText);
        if (hslMatch) {
          this.hue = Number(hslMatch[1]);
          this.s = Number(hslMatch[2]);
          this.l = Number(hslMatch[3]);
          this.opacity = hslMatch[4] === undefined ? 1 : Number(hslMatch[4]);
          return this;
        }

        throw new Error("newColor: 无法识别的颜色 " + input);
      },

      channels() {
        const saturation = this.s / 100;
        const lightness = this.l / 100;
        const amount = saturation * Math.min(lightness, 1 - lightness);

        return [0, 8, 4].map(offset => {
          const k = (offset + this.hue / 30) % 12;
          return lightness - amount * Math.max(-1, Math.min(k - 3, 9 - k, 1));
        });
      },

      luminance() {
        return this.channels()
          .map(ch => ch <= 0.03928 ? ch / 12.92 : Math.pow((ch + 0.055) / 1.055, 2.4))
          .reduce((total, ch, idx) => total + ch * [0.2126, 0.7152, 0.0722][idx], 0);
      },

      contrastTo(other) {
        const first = this.luminance();
        const second = other.luminance();
        return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
      },

      back() {
        return this;
      },

      front(manualFront = null) {
        const dark = this.with({
          s: manualFront && manualFront.s != null ? manualFront.s : (this.s > 50 ? this.s * 0.25 : this.s * 0.75),
          l: manualFront && manualFront.l != null ? manualFront.l : (this.l > 80 ? 20 : 12)
        });
        const light = this.with({
          s: manualFront && manualFront.s != null ? manualFront.s : (this.hue >= 10 && this.hue <= 50 ? 40 : this.s * 0.2),
          l: manualFront && manualFront.l != null ? manualFront.l : (this.l < 25 ? 93 : 62)
        });

        const preferred = this.l > 55 ? dark : light;
        const opposite = this.l > 55 ? light : dark;
        let chosen = preferred.contrastTo(this) >= opposite.contrastTo(this) ? preferred : opposite;

        for (let idx = 0; idx < 8 && chosen.contrastTo(this) < 3; idx += 1) {
          chosen = chosen.with({
            l: Math.max(0, Math.min(100, chosen.l + (chosen.l > 50 ? 4 : -4)))
          });
        }

        return chosen.solid();
      },

      border(highlight = false) {
        if (highlight) {
          return this.with({
            s: Math.min(100, this.s + 8),
            l: this.l > 50 ? Math.max(0, this.l - 28) : Math.min(100, this.l + 28)
          }).solid();
        }
        return this.with({
          l: this.l > 50 ? Math.max(0, this.l - 14) : Math.min(100, this.l + 14)
        }).solid();
      },

      shadow() {
        return this.with({ l: this.l * 0.4 }).solid();
      },

      alpha(value) {
        return this.with({ alpha: value });
      },

      solid() {
        return this.alpha(1);
      },

      with(options = {}) {
        const h = options.hue !== undefined ? options.hue : this.hue;
        const s = options.s !== undefined ? options.s : this.s;
        const l = options.l !== undefined ? options.l : this.l;
        const a = options.alpha !== undefined ? options.alpha : this.opacity;
        return this.newColor("hsl(" + h + " " + s + "% " + l + "% / " + a + ")");
      },

      toHsl() {
        const body = this.round(this.hue) + " " + this.round(this.s) + "% " + this.round(this.l) + "%";
        return this.opacity >= 1
          ? "hsl(" + body + ")"
          : "hsl(" + body + " / " + this.round(this.opacity) + ")";
      },

      toRgb() {
        const channels = this.channels().map(ch => Math.round(ch * 255));
        return this.opacity >= 1
          ? "rgb(" + channels.join(", ") + ")"
          : "rgba(" + channels.join(", ") + ", " + this.round(this.opacity) + ")";
      },

      toRgbTriplet() {
        return this.channels().map(ch => Math.round(ch * 255)).join(" ");
      },

      toHex() {
        return "#" + this.channels()
          .map(ch => Math.round(ch * 255).toString(16).padStart(2, "0"))
          .join("");
      }
    };

    return color.parse(cssValue);
  };

  // =========================================================================
  // 2. 基础纯色表（与 pureOwOUI/src/core/colorTable.js 保持一致，色名与用途无关）
  // =========================================================================
  const DEFAULT_HEX_TABLE = {
    main: "#927273",
    red: "#a85d5d",
    orange: "#d27a45",
    yellow: "#a17520",
    green: "#4f825b",
    cyan: "#468e91",
    blue: "#5a6f8c",
    purple: "#6b607b",
    gray: "#857e7a",
    white: "#ededed",
    black: "#1c1917"
  };

  const colorTable = {};
  const colorNames = Object.keys(DEFAULT_HEX_TABLE);

  const loadInitialColors = () => {
    let customMap = {};
    try {
      const raw = localStorage.getItem(CUSTOM_COLORS_KEY);
      if (raw) customMap = JSON.parse(raw) || {};
    } catch (_) {}

    colorNames.forEach(name => {
      const val = customMap[name] || DEFAULT_HEX_TABLE[name];
      try {
        colorTable[name] = newColor(val);
      } catch (_) {
        colorTable[name] = newColor(DEFAULT_HEX_TABLE[name]);
      }
    });
  };

  loadInitialColors();

  const getColor = (name) => {
    const color = colorTable[name];
    if (!color) {
      throw new Error("getColor: 未定义的颜色名 " + name);
    }
    return color;
  };

  const saveCustomColors = () => {
    const map = {};
    colorNames.forEach(name => {
      map[name] = colorTable[name].toHex();
    });
    try {
      localStorage.setItem(CUSTOM_COLORS_KEY, JSON.stringify(map));
    } catch (_) {}
  };

  const setColor = (name, cssValue, persist = true) => {
    colorTable[name] = newColor(cssValue);
    if (persist) saveCustomColors();
    applyPalette(getCurrentMode() === "dark");
    return colorTable[name];
  };

  const resetColors = (persist = true) => {
    colorNames.forEach(name => {
      colorTable[name] = newColor(DEFAULT_HEX_TABLE[name]);
    });
    if (persist) {
      try { localStorage.removeItem(CUSTOM_COLORS_KEY); } catch (_) {}
    }
    applyPalette(getCurrentMode() === "dark");
  };

  // =========================================================================
  // 3. 纯函数计算全部页面配色（完全基于基准色对象的 H / L / front / border / shadow）
  // =========================================================================
  const computePalette = (isDark) => {
    const main = getColor("main");
    const red = getColor("red");
    const green = getColor("green");
    const black = getColor("black");
    const white = getColor("white");

    // 11 种基础纯色及其由 .front() 实时算出的同族前景色
    const palette = {};
    colorNames.forEach(name => {
      const c = getColor(name);
      palette[name] = c.back();
      palette["on-" + name] = c.front();
    });

    // 基于同一基准色调节 H 和 L 生成表面明度阶梯
    const baseDark = black;
    const baseLight = white.with({ hue: black.hue, s: Math.max(24, black.s * 4.5), l: 98 });

    const bg = isDark ? baseDark.with({ l: 8 }) : baseLight.with({ l: 98 });
    const lowest = isDark ? baseDark.with({ l: 6 }) : baseLight.with({ l: 99 });
    const low = isDark ? baseDark.with({ l: 11 }) : baseLight.with({ l: 96 });
    const container = isDark ? baseDark.with({ l: 13 }) : baseLight.with({ l: 94 });
    const high = isDark ? baseDark.with({ l: 17 }) : baseLight.with({ l: 91 });
    const highest = isDark ? baseDark.with({ l: 21 }) : baseLight.with({ l: 88 });

    // 文字前景由表面对象 .front() 推演
    const onSurface = isDark
      ? container.front({ s: Math.min(18, baseDark.s + 6), l: 73 })
      : container.front();
    const onSurfaceVariant = isDark
      ? onSurface.with({ l: 57 })
      : onSurface.with({ l: 30 });

    // 语义色阶由基础色对象派生
    const primary = isDark
      ? main.with({ l: Math.min(86, main.l + 30) })
      : main.with({ l: Math.max(28, main.l - 12) });
    const primaryContainer = isDark
      ? main.with({ l: Math.min(70, main.l + 10) })
      : main;
    const secondary = isDark
      ? main.with({ s: Math.max(8, main.s * 0.7), l: 80 })
      : main.with({ s: Math.max(8, main.s * 0.7), l: 40 });
    const secondaryContainer = isDark
      ? main.with({ s: Math.max(8, main.s * 0.8), l: 29 })
      : main.with({ s: Math.max(18, main.s * 1.6), l: 91 });
    const tertiary = isDark
      ? green.with({ l: 76 })
      : green.with({ l: 34 });
    const error = isDark
      ? red.with({ l: 82 })
      : red.with({ l: 43 });

    // 边框由表面对象 .border() / .border(true) 实时推算
    const outlineVariant = container.border();
    const outline = container.border(true);
    // 关键修复：标题栏按钮描边始终使用 main.shadow() 深色压边（暗/浅色模式均不泛白）
    const iconBorder = main.shadow();

    Object.assign(palette, {
      "primary": primary,
      "on-primary": primary.front(),
      "primary-container": primaryContainer,
      "on-primary-container": primaryContainer.front(),
      "secondary": secondary,
      "on-secondary": secondary.front(),
      "secondary-container": secondaryContainer,
      "on-secondary-container": secondaryContainer.front(),
      "tertiary": tertiary,
      "on-tertiary": tertiary.front(),
      "error": error,
      "on-error": error.front(),
      "background": bg,
      "on-background": onSurface,
      "surface": bg,
      "surface-container-lowest": lowest,
      "surface-container-low": low,
      "surface-container": container,
      "surface-container-high": high,
      "surface-container-highest": highest,
      "on-surface": onSurface,
      "on-surface-variant": onSurfaceVariant,
      "outline": outline,
      "outline-variant": outlineVariant,
      "icon-border": iconBorder
    });

    return palette;
  };

  let currentMode = "dark";
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") currentMode = saved;
  } catch (_) {}

  const getCurrentMode = () => currentMode;

  // 通过 JS 直接向根节点写入全部算出的色值，替代手写 CSS 色表
  const applyPalette = (isDark) => {
    currentMode = isDark ? "dark" : "light";
    if (typeof document === "undefined") return;

    const root = document.documentElement;
    root.classList.toggle("dark", isDark);
    root.classList.toggle("light", !isDark);

    const palette = computePalette(isDark);
    Object.keys(palette).forEach(key => {
      root.style.setProperty("--c-" + key, palette[key].toRgbTriplet());
    });

    if (document.body) {
      document.body.style.transition = "background-color 300ms ease, color 300ms ease";
    }

    window.dispatchEvent(new CustomEvent("owo-theme-change", {
      detail: { mode: currentMode, palette }
    }));
  };

  const applyTheme = (mode, persist = true) => {
    const isDark = mode !== "light";
    if (persist) {
      try { localStorage.setItem(THEME_KEY, isDark ? "dark" : "light"); } catch (_) {}
    }
    applyPalette(isDark);
  };

  // =========================================================================
  // 4. 配置 Tailwind（所有色名全部动态绑定至 JS 计算出的 --c-* 三元组）
  // =========================================================================
  const varColor = (key) => "rgb(var(--c-" + key + ") / <alpha-value>)";

  const twColors = {};
  colorNames.forEach(name => {
    twColors[name] = varColor(name);
    twColors["on-" + name] = varColor("on-" + name);
  });

  [
    "primary", "on-primary", "primary-container", "on-primary-container",
    "secondary", "on-secondary", "secondary-container", "on-secondary-container",
    "tertiary", "on-tertiary", "error", "on-error",
    "background", "on-background", "surface",
    "surface-container-lowest", "surface-container-low", "surface-container",
    "surface-container-high", "surface-container-highest",
    "on-surface", "on-surface-variant", "outline", "outline-variant", "icon-border"
  ].forEach(role => {
    twColors["dark-" + role] = varColor(role);
    twColors["light-" + role] = varColor(role);
  });

  globalThis.tailwind = globalThis.tailwind || {};
  globalThis.tailwind.config = {
    darkMode: "class",
    theme: {
      extend: {
        colors: twColors,
        borderRadius: {
          "DEFAULT": "32px",
          "lg": "32px",
          "full": "9999px"
        },
        spacing: {
          "none": "0px",
          "hairline": "2px",
          "xs": "4px",
          "sm": "8px",
          "md": "12px",
          "lg": "16px",
          "xl": "24px",
          "2xl": "32px",
          "control-compact": "28px",
          "control-default": "32px",
          "control-lg": "40px",
          "control-touch": "48px"
        },
        fontFamily: {
          "display": ['"Poppins"', "sans-serif"],
          "headline": ['"Poppins"', "sans-serif"],
          "title": ['"Poppins"', "sans-serif"],
          "body": ['"Commissioner"', "sans-serif"],
          "label": ['"Commissioner"', "sans-serif"],
          "mono": ['"Spline Sans Mono"', "monospace"]
        },
        fontSize: {
          "display-lg": ["64px", { lineHeight: "68px", letterSpacing: "-0.5px", fontWeight: "700" }],
          "display-lg-mobile": ["32px", { lineHeight: "36px", letterSpacing: "-0.25px", fontWeight: "700" }],
          "headline-lg": ["28px", { lineHeight: "32px", letterSpacing: "0px", fontWeight: "700" }],
          "headline-md": ["24px", { lineHeight: "28px", letterSpacing: "0px", fontWeight: "600" }],
          "title-md": ["20px", { lineHeight: "24px", letterSpacing: "0px", fontWeight: "600" }],
          "body-md": ["16px", { lineHeight: "20px", letterSpacing: "0px", fontWeight: "400" }],
          "label-lg": ["16px", { lineHeight: "20px", letterSpacing: "0px", fontWeight: "500" }],
          "label-sm": ["12px", { lineHeight: "16px", letterSpacing: "0.2px", fontWeight: "500" }],
          "mono-md": ["14px", { lineHeight: "20px", letterSpacing: "0px", fontWeight: "400" }]
        },
        transitionDuration: {
          "micro": "200ms",
          "standard": "300ms",
          "ambient": "500ms"
        },
        transitionDelay: {
          "micro": "0ms",
          "standard": "0ms",
          "ambient": "0ms"
        },
        transitionTimingFunction: {
          "micro": "ease",
          "standard": "ease",
          "ambient": "ease"
        }
      }
    }
  };

  // 立即完成首帧纯 JS 算色写入
  applyPalette(currentMode === "dark");

  // 跨页面同步（支持 storage 与 postMessage，兼顾 file:// 协议下 iframe 实时调色）
  if (typeof window !== "undefined") {
    window.addEventListener("storage", (e) => {
      if (e.key === THEME_KEY && (e.newValue === "light" || e.newValue === "dark")) {
        applyPalette(e.newValue === "dark");
      }
      if (e.key === CUSTOM_COLORS_KEY) {
        loadInitialColors();
        applyPalette(currentMode === "dark");
      }
    });

    window.addEventListener("message", (e) => {
      const msg = e.data;
      if (!msg || typeof msg !== "object" || msg.source !== "owo-preview-host") return;
      if (msg.type === "sync-theme") {
        if (msg.colors && typeof msg.colors === "object") {
          colorNames.forEach(name => {
            if (msg.colors[name]) {
              try { colorTable[name] = newColor(msg.colors[name]); } catch (_) {}
            }
          });
        }
        applyPalette(msg.mode !== "light");
      }
    });
  }

  // 独立打开子页时挂载右上简易主题切换开关；若嵌在预览台 iframe 内则不重复挂载
  const mountStandaloneToggle = () => {
    if (typeof window === "undefined" || window.self !== window.top) return;
    if (!document.body || document.getElementById("capsule-master-theme-toggle")) return;

    const wrap = document.createElement("div");
    wrap.id = "capsule-master-theme-toggle";
    wrap.className = "fixed top-lg right-lg z-50 rounded bg-dark-surface-container-high border border-dark-outline-variant shadow-[0_4px_16px_rgba(0,0,0,0.15)] px-md py-xs inline-flex items-center gap-sm";

    const label = document.createElement("span");
    label.className = "text-label-sm font-medium text-dark-on-surface select-none";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("role", "switch");
    btn.setAttribute("aria-label", "切换浅色或深色主题");
    btn.className = "relative inline-flex items-center w-11 h-control-compact rounded p-hairline transition-colors duration-micro ease-micro";

    const knob = document.createElement("span");
    knob.className = "w-6 h-6 rounded bg-white text-on-white shadow-sm transition-transform duration-micro ease-micro inline-flex items-center justify-center";
    const icon = document.createElement("span");
    icon.className = "material-symbols-outlined text-[14px]";
    icon.setAttribute("aria-hidden", "true");
    knob.appendChild(icon);
    btn.appendChild(knob);

    const syncUI = () => {
      const isDark = currentMode === "dark";
      btn.setAttribute("aria-checked", String(isDark));
      label.textContent = isDark ? "深色模式" : "浅色模式";
      btn.style.backgroundColor = isDark ? getColor("main").toHsl() : getColor("gray").alpha(0.35).toHsl();
      knob.style.transform = isDark ? "translateX(16px)" : "translateX(0px)";
      icon.textContent = isDark ? "dark_mode" : "light_mode";
    };

    btn.addEventListener("click", () => {
      applyTheme(currentMode === "dark" ? "light" : "dark", true);
    });
    window.addEventListener("owo-theme-change", syncUI);

    wrap.appendChild(label);
    wrap.appendChild(btn);
    document.body.appendChild(wrap);
    syncUI();
  };

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountStandaloneToggle);
    } else {
      mountStandaloneToggle();
    }
  }

  // 对外暴露纯 JS 颜色引擎接口
  globalThis.OwOColorEngine = {
    newColor,
    colorNames,
    getColor,
    setColor,
    resetColors,
    applyTheme,
    getCurrentMode,
    computePalette,
    getDefaultHexTable: () => Object.assign({}, DEFAULT_HEX_TABLE),
    getCurrentHexTable: () => {
      const out = {};
      colorNames.forEach(name => { out[name] = colorTable[name].toHex(); });
      return out;
    }
  };
})();
