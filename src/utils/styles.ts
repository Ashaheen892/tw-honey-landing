/** Editor hints ("add items in the settings") show in the Salla editor and local preview, never on the live page. */
function markEditing(): void {
  const root = document.documentElement;
  const read = () => {
    let on = true;
    try {
      const salla = (window as any).Salla;
      on = window.self !== window.top || salla?.config?.get?.("page.is_landing_page") !== true;
    } catch {
      on = true;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  };
  if (root.dataset.lpEditing) return;
  read();
  try { (window as any).Salla?.onReady?.(read); } catch { /* Salla is not on the page */ }
}

export function injectStyles(id: string, css: string): void {
  markEditing();
  let style = document.getElementById(id) as HTMLStyleElement | null;
  if (!style) {
    style = document.createElement("style");
    style.id = id;
    document.head.appendChild(style);
  }
  if (style.textContent !== css) style.textContent = css;
}

const KIT_FONT = "https://fonts.googleapis.com/css2?family=Katibeh&family=Zain:wght@300;400;700;800&display=swap";

/** When on, sections use the collection typeface. When off, they inherit the Salla store font. */
export function setKitFont(on: boolean): void {
  document.documentElement.classList.toggle("hn-kit-font", on);
  const current = document.getElementById("hn-fonts");
  if (!on) {
    current?.remove();
    return;
  }
  if (current) return;
  const link = document.createElement("link");
  link.id = "hn-fonts";
  link.rel = "stylesheet";
  link.href = KIT_FONT;
  document.head.appendChild(link);
}

export function injectFonts(): void {
  if (!document.documentElement.classList.contains("hn-kit-font")) return;
  setKitFont(true);
}

export function sectionStyle(cfg: Record<string, any>): string {
  return cfg.bg_color ? `--hn-section-bg:${cfg.bg_color}` : "";
}

export function watchReveal(host: HTMLElement): () => void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    host.querySelectorAll(".hn-rev").forEach((el) => el.classList.add("in"));
    return () => {};
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  const scan = () => host.querySelectorAll(".hn-rev:not(.in)").forEach((el) => io.observe(el));
  const mo = new MutationObserver(scan);
  mo.observe(host, { childList: true, subtree: true });
  scan();
  return () => {
    io.disconnect();
    mo.disconnect();
  };
}

const LIGHT = `--ink:#3b2410; --ink-soft:#5a4127; --muted:#8f7a5f; --line:#ead9bd; --page:#fbf4e6; --card:#fffaf0; --soft:#f3e4c6; --soft-2:#e9d3a8; --accent:#c9861a; --accent-2:#6b7d2b;`;
const DARK = `--ink:#f6e9d1; --ink-soft:#e0cfb0; --muted:#b29c7c; --line:rgba(246,233,209,.14); --page:#17110a; --card:#221910; --soft:#2c2115; --soft-2:#382a1a; --accent:#e3a23a; --accent-2:#a6b95a;`;

export const baseCss = `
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
