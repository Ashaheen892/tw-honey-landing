import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.hn-js { display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-end; gap: clamp(14px, 3vw, 40px); }
.hn-js-item { display: grid; justify-items: center; gap: 10px; padding: 0; border: 0; background: none; color: var(--ink); cursor: pointer; }
.hn-js-jar { position: relative; width: calc(70px + var(--s) * 60px); height: calc(90px + var(--s) * 110px); border-radius: 16px 16px 26px 26px; background: linear-gradient(180deg, transparent 0 18%, var(--accent) 18%); box-shadow: inset 0 0 0 3px var(--ink); overflow: hidden; transition: transform .3s; }
.hn-js-jar::before { content: ""; position: absolute; inset: 0 12% auto; height: 16%; background: var(--ink); border-radius: 6px 6px 0 0; }
.hn-js-jar::after { content: ""; position: absolute; inset: 30% auto 10% 14%; width: 10%; border-radius: 99px; background: rgba(255,255,255,.35); }
.hn-js-item.is-on .hn-js-jar { transform: translateY(-10px); box-shadow: inset 0 0 0 3px var(--accent-2), 0 20px 30px -20px rgba(0,0,0,.5); }
.hn-js-item b { font-size: 1.1rem; }
.hn-js-item small { color: var(--muted); font-size: .78rem; }
.hn-js-best { padding: 3px 10px; border-radius: 999px; background: var(--accent-2); color: var(--card); font-size: .72rem; font-weight: 700; }
.hn-js-sum { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 16px; margin-top: 30px; padding: 18px; border-radius: 20px; background: var(--card); }
.hn-js-sum strong { font-size: 1.5rem; }`;

export default class JarSizes extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = -1;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "hn-jar-sizes", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), grams: numOf(row.grams, 500), price: numOf(row.price) }))
      .filter((row) => row.name && row.grams > 0);
    if (!items.length) return html`<section id="sizes" class=${`hn-root hn-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}><div class="hn-wrap">${heading(cfg)}${emptyCopy()}</div></section>`;
    const big = Math.max(...items.map((row) => row.grams));
    const per = items.map((row) => (row.price / row.grams) * 100);
    const best = per.indexOf(Math.min(...per));
    const at = this.at >= 0 && this.at < items.length ? this.at : best;
    return html`<section id="sizes" class=${`hn-root hn-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="hn-wrap">
        ${heading(cfg)}
        <div class="hn-js">${items.map((row, i) => html`<button type="button" class=${`hn-js-item hn-rev ${i === at ? "is-on" : ""}`} style=${`--i:${i};--s:${(row.grams / big).toFixed(2)}`} aria-pressed=${i === at ? "true" : "false"} @click=${() => { this.at = i; }}>
          ${i === best ? html`<span class="hn-js-best">${t({ ar: "الأوفر", en: "Best value" })}</span>` : nothing}
          <span class="hn-js-jar" aria-hidden="true"></span>
          <b>${row.name}</b><small>${t({ ar: `${priceText(per[i])} لكل ١٠٠ غ`, en: `${priceText(per[i])} per 100 g` })}</small>
        </button>`)}</div>
        <div class="hn-js-sum hn-rev" aria-live="polite"><span>${items[at].name}</span><strong>${priceText(items[at].price)}</strong>${renderCta(cfg.button, String(cfg.url || ""))}</div>
      </div>
    </section>`;
  }
}
