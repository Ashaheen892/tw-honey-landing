import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, flag, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { img, numOf, localDigits } from "../../utils/ui.js";
import { partsOf, parseEnd } from "../../utils/clock.js";
import { mount } from "../../utils/section.js";

const css = `.hn-of-pop { position: fixed; inset: 0; z-index: 130; display: grid; place-items: center; padding: 20px; background: rgba(10,10,14,.6); animation: hn-ofin .35s ease; }
@keyframes hn-ofin { from { opacity: 0; } }
.hn-of-popin { position: relative; width: min(94vw, 760px); max-height: 92vh; overflow: auto; }
.hn-of-x { position: absolute; z-index: 6; top: 10px; inset-inline-end: 10px; width: 38px; height: 38px; border: 0; border-radius: 50%; background: #fff; color: #222; font-size: 1rem; cursor: pointer; box-shadow: 0 6px 14px -8px rgba(0,0,0,.5); }
.hn-of-code { display: flex; flex-wrap: wrap; align-items: stretch; gap: 0; width: fit-content; max-width: 100%; }
.hn-of-code code { padding: 10px 18px; font: 800 1.15rem/1.4 ui-monospace, monospace; letter-spacing: .14em; }
.hn-of-code button { padding: 10px 16px; border: 0; font: inherit; font-weight: 700; cursor: pointer; }
.hn-of-time b { font-variant-numeric: tabular-nums; }
.hn-of-note { display: block; opacity: .75; font-size: .76rem; }
.hn-of-pic img, .hn-of-pic .hn-ph { width: 100%; height: 100%; object-fit: cover; }

.hn-of-card { position: relative; display: grid; gap: 24px; align-items: center; max-width: 920px; margin-inline: auto; padding: clamp(30px, 5vw, 50px); border-radius: 40px; background: var(--accent); color: #2a1a08; overflow: hidden; }
@container (min-width: 760px) { .hn-of-card { grid-template-columns: auto 1fr 190px; } }
.hn-of-drip { position: absolute; inset: 0 0 auto; height: 26px; background: radial-gradient(14px 20px at 50% 0, #2a1a08 98%, transparent) 0 0 / 48px 26px repeat-x; opacity: .18; }
.hn-of-big { display: grid; place-items: center; width: 170px; height: 150px; clip-path: polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0 50%); background: #2a1a08; color: #f4c56e; font-family: var(--display); font-size: 3.4rem; }
.hn-of-body { display: grid; gap: 10px; justify-items: start; }
.hn-of-kick { font-weight: 800; font-size: .84rem; opacity: .8; }
.hn-of-title { font-family: var(--display); font-weight: 400; font-size: clamp(2rem, 4.6vw, 3rem); line-height: 1.25; }
.hn-of-code { background: #fffaf0; clip-path: polygon(10px 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 10px 100%, 0 50%); }
.hn-of-code code { color: #2a1a08; }
.hn-of-code button { background: #2a1a08; color: #f4c56e; }
.hn-of-card .hn-btn { background: #2a1a08; border-color: #2a1a08; color: #fffaf0; }
.hn-of-time { font-weight: 700; }
.hn-of-pic { aspect-ratio: 1.12; clip-path: polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0 50%); }`;

export default class CombOffer extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private copied = false;
  @state() private pop = false;
  @state() private tick = 0;
  private timers: number[] = [];
  protected firstUpdated() {
    const cfg = getConfig(this.config);
    const key = "hn-offer-seen";
    if (parseEnd(cfg.ends)) this.timers.push(window.setInterval(() => { if (!this.isConnected) return this.clear(); this.tick++; }, 1000));
    let editing = document.documentElement.dataset.lpEditing === "1";
    try { if (window.self !== window.top) editing = true; } catch { editing = true; }
    let seen = false;
    try { seen = sessionStorage.getItem(key) === "1"; } catch { seen = false; }
    if (flag(cfg.popup) && !editing && !seen) {
      this.timers.push(window.setTimeout(() => {
        if (!this.isConnected) return;
        this.pop = true;
        try { sessionStorage.setItem(key, "1"); } catch { /* storage blocked */ }
      }, Math.max(1, numOf(cfg.delay, 8)) * 1000));
    }
  }
  private clear() {
    this.timers.forEach((id) => { window.clearInterval(id); window.clearTimeout(id); });
    this.timers = [];
  }
  private async copy(code: string) {
    try { await navigator.clipboard.writeText(code); } catch {
      const area = document.createElement("textarea");
      area.value = code; document.body.appendChild(area); area.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      area.remove();
    }
    this.copied = true;
    window.setTimeout(() => { this.copied = false; }, 1800);
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "hn-comb-offer", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    void this.tick;
    const code = String(cfg.code || "").trim();
    const end = parseEnd(cfg.ends);
    const p = end ? partsOf(end) : null;
    const card = (inPop: boolean) => html`<div class=${`hn-of-card ${inPop ? "is-pop" : "hn-rev"}`}>
      <span class="hn-of-drip" aria-hidden="true"></span>
      ${localizedString(cfg.percent) ? html`<p class="hn-of-big">${localizedString(cfg.percent)}</p>` : nothing}
      <div class="hn-of-body">
        ${localizedString(cfg.kicker) ? html`<p class="hn-of-kick">${localizedString(cfg.kicker)}</p>` : nothing}
        ${localizedString(cfg.title) ? html`<h2 class="hn-of-title">${localizedString(cfg.title)}</h2>` : nothing}
        ${localizedString(cfg.text) ? html`<p class="hn-of-text">${localizedString(cfg.text)}</p>` : nothing}
        ${code ? html`<div class="hn-of-code"><code>${code}</code><button type="button" @click=${() => this.copy(code)}>${this.copied ? t({ ar: "تم النسخ ✓", en: "Copied ✓" }) : t({ ar: "انسخ الكود", en: "Copy code" })}</button></div>` : nothing}
        ${p && !p.over ? html`<p class="hn-of-time" role="timer">${t({ ar: "ينتهي خلال", en: "Ends in" })} <b>${localDigits(p.d)}</b>${t({ ar: "ي", en: "d" })} <b>${localDigits(String(p.h).padStart(2, "0"))}</b>:<b>${localDigits(String(p.m).padStart(2, "0"))}</b>:<b>${localDigits(String(p.s).padStart(2, "0"))}</b></p>` : nothing}
        ${renderCta(cfg.button, String(cfg.url || ""))}
        ${localizedString(cfg.note) ? html`<small class="hn-of-note">${localizedString(cfg.note)}</small>` : nothing}
      </div>
      ${cfg.image ? html`<figure class="hn-of-pic">${img(cfg.image, localizedString(cfg.title))}</figure>` : nothing}
    </div>`;
    return html`<section id="offer" class=${`hn-root hn-sec hn-of ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="hn-wrap">${card(false)}</div>
      ${this.pop ? html`<div class="hn-of-pop" role="dialog" aria-modal="true" aria-label=${localizedString(cfg.title)} @click=${(e: Event) => { if (e.target === e.currentTarget) this.pop = false; }}>
        <div class="hn-of-popin"><button type="button" class="hn-of-x" aria-label=${t({ ar: "إغلاق", en: "Close" })} @click=${() => { this.pop = false; }}>✕</button>${card(true)}</div>
      </div>` : nothing}
    </section>`;
  }
}
