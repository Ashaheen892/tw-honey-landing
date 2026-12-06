import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, img, numOf, priceText } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.hn-ch { position: relative; padding-bottom: clamp(80px, 10vw, 140px); overflow: hidden; }
.hn-ch::after { content: ""; position: absolute; inset: auto 0 0; height: 70px; background: var(--accent); -webkit-mask: radial-gradient(18px 26px at 50% 0, #000 98%, transparent) 0 0 / 60px 70px repeat-x, linear-gradient(#000, #000) 0 100% / 100% 36px no-repeat; mask: radial-gradient(18px 26px at 50% 0, #000 98%, transparent) 0 0 / 60px 70px repeat-x, linear-gradient(#000, #000) 0 100% / 100% 36px no-repeat; transform: scaleY(-1); opacity: .9; }
.hn-ch-grid { display: grid; gap: clamp(26px, 5vw, 60px); align-items: center; }
@container (min-width: 900px) { .hn-ch-grid { grid-template-columns: 1fr 1fr; } }
.hn-ch-origin { display: inline-flex; align-items: center; gap: 10px; padding: 6px 16px 6px 6px; border-radius: 999px; background: var(--card); font-size: .86rem; }
html[dir="rtl"] .hn-ch-origin { padding: 6px 6px 6px 16px; }
.hn-ch-origin i { width: 30px; height: 30px; background: var(--accent); clip-path: polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0 50%); }
.hn-ch-title { margin: 16px 0 14px; font-family: var(--display); font-weight: 400; font-size: clamp(2.8rem, 7vw, 5rem); line-height: 1.25; }
.hn-ch-title em { font-style: normal; color: var(--accent); }
.hn-ch-specs { display: flex; flex-wrap: wrap; gap: 10px; margin: 22px 0; }
.hn-ch-specs span { padding: 8px 14px; border: 1px solid var(--line); border-radius: 12px; font-size: .86rem; }
.hn-ch-specs b { display: block; font-size: 1.1rem; color: var(--accent-2); }
.hn-ch-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 18px; }
.hn-ch-buy strong { font-size: 1.7rem; }
.hn-ch-art { position: relative; justify-self: center; width: min(100%, 480px); }
.hn-ch-hex { aspect-ratio: 1.1; clip-path: polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0 50%); background: var(--soft); }
.hn-ch-hex img { width: 100%; height: 100%; object-fit: cover; }
.hn-ch-small { position: absolute; width: 34%; aspect-ratio: 1.1; inset-inline-start: -6%; bottom: -4%; clip-path: polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0 50%); background: var(--accent); padding: 6px; }
.hn-ch-small img, .hn-ch-small .hn-ph { width: 100%; height: 100%; object-fit: cover; clip-path: polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0 50%); }`;

export default class CombHero extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "hn-comb-hero", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const price = numOf(cfg.price);
    const specs = rows<Record<string, any>>(cfg, "specs").map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) })).filter((row) => row.value);
    return html`<section class=${`hn-root hn-sec hn-ch ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="hn-wrap hn-ch-grid">
        <div class="hn-rev">
          ${localizedString(cfg.origin) ? html`<span class="hn-ch-origin"><i aria-hidden="true"></i>${localizedString(cfg.origin)}</span>` : nothing}
          <h1 class="hn-ch-title">${title} ${localizedString(cfg.title_accent) ? html`<em>${localizedString(cfg.title_accent)}</em>` : nothing}</h1>
          ${localizedString(cfg.text) ? html`<p class="hn-lead">${localizedString(cfg.text)}</p>` : nothing}
          ${specs.length ? html`<div class="hn-ch-specs">${specs.map((row) => html`<span><b>${row.value}</b>${row.label}</span>`)}</div>` : nothing}
          <div class="hn-ch-buy">${price ? html`<strong>${priceText(price)}</strong>` : nothing}${renderCta(cfg.button, String(cfg.url || ""))}</div>
        </div>
        <div class="hn-ch-art hn-rev" style="--i:1">
          <figure class="hn-ch-hex">${img(cfg.image, title)}</figure>
          ${cfg.image2 ? html`<figure class="hn-ch-small">${img(cfg.image2, title)}</figure>` : nothing}
        </div>
      </div>
    </section>`;
  }
}
