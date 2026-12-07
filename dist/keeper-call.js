var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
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
function watchLocale(host) {
  const update = /* @__PURE__ */ __name(() => host.requestUpdate(), "update");
  return window.addEventListener("language-changed", update), () => window.removeEventListener("language-changed", update);
}
__name(watchLocale, "watchLocale");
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
      const salla = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla == null ? void 0 : salla.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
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
function digits(value) {
  return (typeof value == "string" ? value : localizedString(value)).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/\D/g, "");
}
__name(digits, "digits");
function telHref(value) {
  const raw = (typeof value == "string" ? value : localizedString(value)).trim(), num = digits(raw);
  return num ? raw.startsWith("+") ? `tel:+${num}` : num.startsWith("00") ? `tel:+${num.slice(2)}` : `tel:${num}` : "";
}
__name(telHref, "telHref");
function contactActions(cfg) {
  const phone = digits(cfg.phone), wa = digits(cfg.whatsapp), email = String(cfg.email || "").trim(), message = localizedString(cfg.whatsapp_message), out = [];
  return phone && out.push({ kind: "tel", kicker: localizedString(cfg.phone_label) || t({ ar: "اتصال", en: "Call" }), value: localizedString(cfg.phone_text) || phone, href: telHref(cfg.phone) }), wa && out.push({ kind: "wa", kicker: localizedString(cfg.whatsapp_label) || t({ ar: "واتساب", en: "WhatsApp" }), value: localizedString(cfg.whatsapp_text) || t({ ar: "واتساب", en: "WhatsApp" }), href: `https://wa.me/${wa}${message ? `?text=${encodeURIComponent(message)}` : ""}` }), email.includes("@") && out.push({ kind: "mail", kicker: localizedString(cfg.email_label) || t({ ar: "البريد", en: "Email" }), value: email, href: `mailto:${email}` }), out;
}
__name(contactActions, "contactActions");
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
const css = `.hn-kc { position: relative; display: grid; gap: 26px; align-items: center; padding: clamp(28px, 5vw, 56px); border-radius: 40px; background: var(--ink); color: var(--page); overflow: hidden; }
@container (min-width: 880px) { .hn-kc { grid-template-columns: 1fr 360px; } }
.hn-kc::before { content: ""; position: absolute; inset-inline-start: -40px; bottom: -70px; width: 220px; height: 220px; border-radius: 0 50% 50% 50%; transform: rotate(45deg); background: var(--accent); opacity: .25; }
.hn-kc > div { position: relative; }
.hn-kc .hn-h2, .hn-kc .hn-kicker { color: inherit; }
.hn-kc-text { margin-top: 10px; opacity: .85; }
.hn-kc-hours { margin-top: 14px; color: var(--accent); font-weight: 700; font-size: .86rem; }
.hn-kc-acts { display: grid; gap: 10px; }
.hn-kc-acts a { display: grid; grid-template-columns: 44px 1fr; gap: 0 14px; align-items: center; padding: 10px 18px 10px 10px; border-radius: 999px; background: var(--accent); color: #2a1a08; }
html[dir="rtl"] .hn-kc-acts a { padding: 10px 10px 10px 18px; }
.hn-kc-acts a::before { content: ""; grid-row: span 2; width: 44px; height: 40px; clip-path: polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0 50%); background: #2a1a08; opacity: .85; }
.hn-kc-acts small { font-size: .74rem; font-weight: 700; opacity: .8; }
.hn-kc-acts b { overflow-wrap: anywhere; }`, _KeeperCall = class _KeeperCall extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "hn-keeper-call", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), actions = contactActions(cfg);
    return html`<section id="contact" class=${`hn-root hn-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)} aria-label=${localizedString(cfg.title) || t({ ar: "تواصل", en: "Contact" })}>
      <div class="hn-wrap">
        <div class="hn-kc hn-rev">
          <div>
            ${localizedString(cfg.kicker) ? html`<p class="hn-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
            ${localizedString(cfg.title) ? html`<h2 class="hn-h2">${localizedString(cfg.title)}</h2>` : nothing}
            ${localizedString(cfg.text) ? html`<p class="hn-kc-text">${localizedString(cfg.text)}</p>` : nothing}
            ${localizedString(cfg.hours) ? html`<p class="hn-kc-hours">${localizedString(cfg.hours)}</p>` : nothing}
          </div>
          ${actions.length ? html`<div class="hn-kc-acts">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><small>${item.kicker}</small><b>${item.value}</b></a>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
};
__name(_KeeperCall, "KeeperCall");
let KeeperCall = _KeeperCall;
__decorateClass([
  property({ type: Object })
], KeeperCall.prototype, "config");
typeof KeeperCall < "u" && KeeperCall.registerSallaComponent("salla-keeper-call");
export {
  KeeperCall as default
};
