var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
function getConfig(raw) {
  return raw ? raw.component && typeof raw.component == "object" ? raw.component : raw : {};
}
__name(getConfig, "getConfig");
function getLocale() {
  var _a, _b, _c;
  const lang = ((_c = (_b = (_a = window.Salla) == null ? void 0 : _a.lang) == null ? void 0 : _b.getLocale) == null ? void 0 : _c.call(_b)) || document.documentElement.lang || "ar";
  return String(lang).toLowerCase().startsWith("en") ? "en" : "ar";
}
__name(getLocale, "getLocale");
function localizedString(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value;
  if (typeof value == "object") {
    const obj = value, text = obj[getLocale()] || obj.ar || obj.en;
    return typeof text == "string" ? text : "";
  }
  return String(value);
}
__name(localizedString, "localizedString");
function t(strings) {
  return getLocale() === "ar" ? strings.ar : strings.en;
}
__name(t, "t");
function unwrapValue(value) {
  var _a;
  return Array.isArray(value) ? unwrapValue(((_a = value[0]) == null ? void 0 : _a.value) ?? value[0] ?? "") : value && typeof value == "object" && "value" in value ? value.value : value ?? "";
}
__name(unwrapValue, "unwrapValue");
function getCollectionItems(items, prefix) {
  return Array.isArray(items) ? items.map((item) => {
    if (!item || typeof item != "object") return {};
    const normalized = {};
    for (const [key, val] of Object.entries(item))
      normalized[key.startsWith(`${prefix}.`) ? key.slice(prefix.length + 1) : key] = val;
    return normalized;
  }) : [];
}
__name(getCollectionItems, "getCollectionItems");
function watchLocale(host) {
  const update = /* @__PURE__ */ __name(() => host.requestUpdate(), "update");
  return window.addEventListener("language-changed", update), () => window.removeEventListener("language-changed", update);
}
__name(watchLocale, "watchLocale");
function salla() {
  return window.Salla;
}
__name(salla, "salla");
function landingSettings() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("theme.settings")) || {};
}
__name(landingSettings, "landingSettings");
function isLandingPage() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("page.is_landing_page")) === !0;
}
__name(isLandingPage, "isLandingPage");
function pageMode() {
  var _a;
  const value = landingSettings().page_for_product;
  return typeof value == "boolean" || value == null ? value === !1 ? "promotion" : "product" : typeof value == "string" ? value === "promotion" ? "promotion" : "product" : Array.isArray(value) && ((_a = value[0]) == null ? void 0 : _a.value) === "promotion" ? "promotion" : "product";
}
__name(pageMode, "pageMode");
function landingProductId() {
  var _a, _b;
  if (!isLandingPage() || pageMode() !== "product") return null;
  const id = (_b = (_a = landingSettings().product) == null ? void 0 : _a.value) == null ? void 0 : _b[0];
  return id ? String(id) : null;
}
__name(landingProductId, "landingProductId");
function mainButton() {
  const settings = landingSettings();
  return { text: String(settings.main_btn_text || ""), url: String(settings.main_btn_url || "") };
}
__name(mainButton, "mainButton");
function openCheckout() {
  const checkout = document.querySelector(".s-block--fast-checkout"), layout = checkout == null ? void 0 : checkout.getAttribute("data-layout");
  if (window.innerWidth < 1024 || layout === "side-drawer" || !checkout) {
    window.dispatchEvent(new CustomEvent("open-checkout-drawer"));
    return;
  }
  checkout.scrollIntoView({ behavior: "smooth", block: "center" });
}
__name(openCheckout, "openCheckout");
function renderCta(labelValue, fallbackUrl = "", tone = "solid") {
  const label = localizedString(labelValue).trim();
  if (!label) return nothing;
  const cls = tone === "ghost" ? "hn-btn ghost" : tone === "light" ? "hn-btn light" : "hn-btn", productPage = !!landingProductId(), demo = !isLandingPage();
  if (productPage || demo && !fallbackUrl)
    return html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
  const href = (isLandingPage() && pageMode() === "promotion" ? mainButton().url : "") || fallbackUrl;
  return href ? html`<a class=${cls} href=${href}>${label}</a>` : html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
}
__name(renderCta, "renderCta");
function schemeOf(cfg) {
  const scheme = String(unwrapValue(cfg.color_scheme) || "auto");
  return scheme === "dark" ? "hn-dark" : scheme === "light" ? "hn-light" : "hn-auto";
}
__name(schemeOf, "schemeOf");
function markEditing() {
  var _a, _b;
  const root = document.documentElement, read = /* @__PURE__ */ __name(() => {
    var _a2, _b2;
    let on = !0;
    try {
      const salla2 = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla2 == null ? void 0 : salla2.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
    } catch {
      on = !0;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  }, "read");
  if (!root.dataset.lpEditing) {
    read();
    try {
      (_b = (_a = window.Salla) == null ? void 0 : _a.onReady) == null || _b.call(_a, read);
    } catch {
    }
  }
}
__name(markEditing, "markEditing");
function injectStyles(id, css2) {
  markEditing();
  let style = document.getElementById(id);
  style || (style = document.createElement("style"), style.id = id, document.head.appendChild(style)), style.textContent !== css2 && (style.textContent = css2);
}
__name(injectStyles, "injectStyles");
const KIT_FONT = "https://fonts.googleapis.com/css2?family=Katibeh&family=Zain:wght@300;400;700;800&display=swap";
function setKitFont(on) {
  if (document.documentElement.classList.toggle("hn-kit-font", on), document.getElementById("hn-fonts")) return;
  const link = document.createElement("link");
  link.id = "hn-fonts", link.rel = "stylesheet", link.href = KIT_FONT, document.head.appendChild(link);
}
__name(setKitFont, "setKitFont");
function injectFonts() {
  document.documentElement.classList.contains("hn-kit-font") && setKitFont(!0);
}
__name(injectFonts, "injectFonts");
function sectionStyle(cfg) {
  return cfg.bg_color ? `--hn-section-bg:${cfg.bg_color}` : "";
}
__name(sectionStyle, "sectionStyle");
function watchReveal(host) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window))
    return host.querySelectorAll(".hn-rev").forEach((el) => el.classList.add("in")), () => {
    };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.isIntersecting && (entry.target.classList.add("in"), io.unobserve(entry.target));
    });
  }, { threshold: 0.12 }), scan = /* @__PURE__ */ __name(() => host.querySelectorAll(".hn-rev:not(.in)").forEach((el) => io.observe(el)), "scan"), mo = new MutationObserver(scan);
  return mo.observe(host, { childList: !0, subtree: !0 }), scan(), () => {
    io.disconnect(), mo.disconnect();
  };
}
__name(watchReveal, "watchReveal");
const LIGHT = "--ink:#3b2410; --ink-soft:#5a4127; --muted:#8f7a5f; --line:#ead9bd; --page:#fbf4e6; --card:#fffaf0; --soft:#f3e4c6; --soft-2:#e9d3a8; --accent:#c9861a; --accent-2:#6b7d2b;", DARK = "--ink:#f6e9d1; --ink-soft:#e0cfb0; --muted:#b29c7c; --line:rgba(246,233,209,.14); --page:#17110a; --card:#221910; --soft:#2c2115; --soft-2:#382a1a; --accent:#e3a23a; --accent-2:#a6b95a;", baseCss = `
html[data-lp-editing="0"] .hn-empty, html[data-lp-editing="0"] .hn-hint { display: none !important; }
.hn-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.hn-host) { background: #fbf4e6; }
html.hn-mode-light { ${LIGHT} }
html.hn-mode-dark { ${DARK} }
html.hn-mode-dark body:has(.hn-host) { background: #17110a; }
.component-card:has(> .hn-host:not(:empty)) { min-height: 0; }
.hn-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--hn-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
html.hn-kit-font .hn-root { --display:'Katibeh', serif; --sans:'Zain', system-ui, sans-serif; font-family: var(--sans); }
.hn-root.hn-light { ${LIGHT} }
.hn-root.hn-dark, html.hn-mode-dark .hn-root.hn-auto { ${DARK} }
@media (prefers-color-scheme: dark) {
  html:not(.hn-mode-light) body:has(.hn-host) { background: #17110a; }
  html:not(.hn-mode-light) .hn-root.hn-auto { ${DARK} }
}
.hn-root *, .hn-root *::before, .hn-root *::after { box-sizing: border-box; }
.hn-root img { max-width: 100%; display: block; }
.hn-root :where(a) { color: inherit; text-decoration: none; }
.hn-root :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote) { margin: 0; }
.hn-root :where(ul, ol) { padding: 0; list-style: none; }
.hn-root :where(button, a, input, select, textarea) { font: inherit; }
.hn-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.hn-sec { padding-block: clamp(56px, 8vw, 112px); }
.hn-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.hn-head.is-start { margin-inline: 0; text-align: start; }
.hn-lead { color: var(--muted); margin-top: 10px; }
.hn-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); }
.hn-root a.hn-btn, .hn-root button.hn-btn { color: var(--color-primary-reverse, #fff); }
.hn-root a.hn-btn.ghost, .hn-root button.hn-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.hn-root a.hn-btn.ghost:hover, .hn-root button.hn-btn.ghost:hover { border-color: var(--ink); }
.hn-root a.hn-btn.light, .hn-root button.hn-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.hn-btn:focus-visible, .hn-root a:focus-visible, .hn-root button:focus-visible, .hn-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.hn-rev { opacity: 0; transform: translateY(22px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.hn-rev.in { opacity: 1; transform: none; }
.hn-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.hn-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.hn-hint { font-size: .72rem; color: var(--muted); }
.hn-kicker { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 8px; color: var(--accent); font-size: .9rem; font-weight: 700; }
.hn-kicker::before { content: ""; width: 14px; height: 12px; background: currentColor; clip-path: polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0 50%); }
.hn-h2 { font-family: var(--display); font-weight: 400; font-size: clamp(2.3rem, 5vw, 3.6rem); line-height: 1.3; }
.hn-btn { border-radius: 14px; padding-inline: 28px; clip-path: polygon(10px 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 10px 100%, 0 50%); border-radius: 0; padding-inline: 34px; }
.hn-btn:hover { filter: brightness(1.08); }
.hn-card { background: var(--card); border-radius: 22px; }
@media (prefers-reduced-motion: reduce) {
  .hn-rev { opacity: 1; transform: none; transition: none; }
  .hn-root *, .hn-root *::before, .hn-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
function emptyCopy() {
  return html`<p class="hn-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
function heading(cfg, extra = "") {
  const kicker = localizedString(cfg.kicker), title = localizedString(cfg.title), text = localizedString(cfg.text);
  return !kicker && !title && !text ? nothing : html`<header class="hn-head ${extra}">
    ${kicker ? html`<p class="hn-kicker">${kicker}</p>` : nothing}
    ${title ? html`<h2 class="hn-h2">${title}</h2>` : nothing}
    ${text ? html`<p class="hn-lead">${text}</p>` : nothing}
  </header>`;
}
__name(heading, "heading");
function watchReels(root, selector = "video[data-reel]") {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window)) return () => {
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const video = entry.target;
      entry.isIntersecting && entry.intersectionRatio > 0.55 && !reduced ? video.play().catch(() => {
      }) : video.paused || video.pause();
    });
  }, { threshold: [0, 0.55, 1] });
  return root.querySelectorAll(selector).forEach((video) => io.observe(video)), () => io.disconnect();
}
__name(watchReels, "watchReels");
function clipUrl(value) {
  const raw = unwrapValue(value);
  if (typeof raw == "string") return raw.trim();
  if (raw && typeof raw == "object") {
    const url = raw.url ?? raw.src;
    if (typeof url == "string") return url.trim();
  }
  return "";
}
__name(clipUrl, "clipUrl");
function isFileClip(url) {
  return /\.(mp4|webm|ogg|mov|m4v)(\?|#|$)/i.test(url);
}
__name(isFileClip, "isFileClip");
function kindOf(url) {
  if (isFileClip(url)) return "file";
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    if (host === "youtu.be" || host.includes("youtube.com") || host.includes("youtube-nocookie.com")) return "youtube";
    if (host.includes("vimeo.com")) return "vimeo";
  } catch {
  }
  return "other";
}
__name(kindOf, "kindOf");
function frameSrc(url) {
  var _a, _b;
  let frame = url;
  const kind = kindOf(url);
  try {
    const parsed = new URL(url);
    if (kind === "youtube") {
      const host = parsed.hostname.replace(/^www\./, "");
      let id = "";
      host === "youtu.be" ? id = parsed.pathname.split("/").filter(Boolean)[0] || "" : parsed.pathname.includes("/embed/") ? id = ((_a = parsed.pathname.split("/embed/")[1]) == null ? void 0 : _a.split("/")[0]) || "" : parsed.pathname.includes("/shorts/") ? id = ((_b = parsed.pathname.split("/shorts/")[1]) == null ? void 0 : _b.split("/")[0]) || "" : id = parsed.searchParams.get("v") || "", id && (frame = `https://www.youtube-nocookie.com/embed/${id}`);
    } else if (kind === "vimeo") {
      const id = parsed.pathname.split("/").filter(Boolean).pop() || "";
      /^\d+$/.test(id) && (frame = `https://player.vimeo.com/video/${id}`);
    }
  } catch {
    frame = url;
  }
  if (kind === "file") return frame;
  const params = new URLSearchParams();
  return params.set("autoplay", "1"), params.set("playsinline", "1"), kind === "youtube" ? (params.set("mute", "1"), params.set("rel", "0"), params.set("enablejsapi", "1")) : (kind === "vimeo" || params.set("mute", "1"), params.set("muted", "1")), `${frame}${frame.includes("?") ? "&" : "?"}${params.toString()}`;
}
__name(frameSrc, "frameSrc");
function mount(host, id, css2) {
  host.classList.add("hn-host"), injectFonts(), injectStyles("hn-base", baseCss), injectStyles(id, css2);
  const stopLocale = watchLocale(host), stopReveal = watchReveal(host);
  return () => {
    stopLocale(), stopReveal();
  };
}
__name(mount, "mount");
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
const css = `.hn-rl-media { position: relative; overflow: hidden; background: #111; }
.hn-rl-media > video, .hn-rl-media > img, .hn-rl-media > iframe, .hn-rl-media > .hn-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border: 0; }
.hn-rl-tap { position: absolute; z-index: 2; inset: 0; border: 0; background: transparent; cursor: pointer; }
.hn-rl-snd { position: absolute; z-index: 3; top: 10px; inset-inline-end: 10px; padding: 3px 10px; border-radius: 999px; background: rgba(0,0,0,.55); color: #fff; font-size: .7rem; pointer-events: none; }

.hn-rl-hex { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
.hn-rl-cell { display: grid; justify-items: center; gap: 10px; width: min(46%, 250px); text-align: center; }
.hn-rl-cell:nth-child(even) { margin-top: 70px; }
.hn-rl-cell .hn-rl-media { width: 100%; aspect-ratio: 1 / 1.15; clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }
.hn-rl-cell .hn-rl-snd { top: 30%; inset-inline-end: auto; left: 50%; transform: translateX(-50%); }
.hn-rl-cell small { color: var(--muted); font-size: .8rem; }`, _CombReels = class _CombReels extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    }, this.active = -1, this.opened = [], this.at = 0, this.stopReels = () => {
    };
  }
  updated() {
    this.stopReels(), this.stopReels = watchReels(this);
  }
  tap(index, video) {
    if (this.at = index, !!video) {
      if (!isFileClip(video)) {
        this.opened.includes(index) || (this.opened = [...this.opened, index]);
        return;
      }
      this.active = this.active === index ? -1 : index, this.querySelectorAll("video[data-reel]").forEach((el) => {
        const mine = Number(el.dataset.reel) === this.active;
        el.muted = !mine, mine && el.play().catch(() => {
        });
      });
    }
  }
  media(clip, index) {
    const file = clip.video && isFileClip(clip.video), frame = clip.video && !file && this.opened.includes(index);
    return html`${file ? html`<video data-reel=${index} src=${clip.video} poster=${clip.poster || nothing} muted loop playsinline preload="metadata" aria-label=${clip.name}></video>` : frame ? html`<iframe src=${frameSrc(clip.video)} title=${clip.name} allow="autoplay; encrypted-media; picture-in-picture"></iframe>` : clip.poster ? html`<img src=${clip.poster} alt=${clip.name} loading="lazy" />` : html`<span class="hn-ph"></span>`}
      ${frame ? nothing : html`<button type="button" class="hn-rl-tap" aria-label=${file ? this.active === index ? t({ ar: "كتم الصوت", en: "Mute" }) : t({ ar: "تشغيل بالصوت", en: "Play with sound" }) : t({ ar: "تشغيل الفيديو", en: "Play video" })} @click=${() => this.tap(index, clip.video)}></button>`}
      ${clip.video && !frame ? html`<span class="hn-rl-snd" aria-hidden="true">${file && this.active === index ? t({ ar: "بالصوت", en: "Sound on" }) : t({ ar: "▶ اضغط للصوت", en: "▶ Tap for sound" })}</span>` : nothing}`;
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "hn-comb-reels", css);
  }
  disconnectedCallback() {
    this.stop(), this.stopReels(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), clips = rows(cfg, "items").map((row) => ({ video: clipUrl(row.video), poster: String(row.poster || "").trim(), name: localizedString(row.name), detail: localizedString(row.detail), button: localizedString(row.button), url: String(row.url || "").trim() })).filter((row) => row.video || row.poster);
    return Math.min(this.at, Math.max(0, clips.length - 1)), html`<section id="reels" class=${`hn-root hn-sec  ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="hn-wrap">
        ${heading(cfg)}
        ${clips.length ? html`<div class="hn-rl-hex">${clips.map((clip, i) => html`<article class="hn-rl-cell hn-rev" style=${`--i:${i}`}>
          <div class="hn-rl-media">${this.media(clip, i)}</div>
          <b>${clip.name}</b>${clip.detail ? html`<small>${clip.detail}</small>` : nothing}
          ${clip.button ? renderCta(clip.button, clip.url, "ghost") : nothing}
        </article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
};
__name(_CombReels, "CombReels");
let CombReels = _CombReels;
__decorateClass([
  property({ type: Object })
], CombReels.prototype, "config");
__decorateClass([
  state()
], CombReels.prototype, "active");
__decorateClass([
  state()
], CombReels.prototype, "opened");
__decorateClass([
  state()
], CombReels.prototype, "at");
typeof CombReels < "u" && CombReels.registerSallaComponent("salla-comb-reels");
export {
  CombReels as default
};
