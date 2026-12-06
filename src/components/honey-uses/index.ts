import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.hn-hu { display: grid; gap: 18px; }
.hn-hu-item { display: grid; grid-template-columns: 130px 1fr; gap: 20px; align-items: center; padding: 16px; border-radius: 999px 24px 24px 999px; background: var(--card); }
html[dir="rtl"] .hn-hu-item { border-radius: 24px 999px 999px 24px; }
@container (min-width: 900px) { .hn-hu { grid-template-columns: 1fr 1fr; } .hn-hu-item:nth-child(4n+2), .hn-hu-item:nth-child(4n+3) { background: color-mix(in srgb, var(--accent) 14%, var(--card)); } }
.hn-hu-item figure { width: 130px; height: 130px; border-radius: 50%; overflow: hidden; background: var(--soft); }
.hn-hu-item img { width: 100%; height: 100%; object-fit: cover; }
.hn-hu-item h3 { font-size: 1.1rem; }
.hn-hu-item p { margin-top: 4px; color: var(--ink-soft); font-size: .9rem; }
.hn-hu-spoon { display: inline-flex; align-items: center; gap: 6px; margin-top: 8px; color: var(--accent); font-weight: 700; font-size: .82rem; }
.hn-hu-spoon::before { content: ""; width: 22px; height: 10px; border-radius: 50% 4px 4px 50%; background: currentColor; }
@container (max-width: 520px) { .hn-hu-item { grid-template-columns: 90px 1fr; } .hn-hu-item figure { width: 90px; height: 90px; } }`;

export default class HoneyUses extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "hn-honey-uses", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ title: localizedString(row.title), text: localizedString(row.text), amount: localizedString(row.amount), image: row.image }))
      .filter((row) => row.title);
    return html`<section id="uses" class=${`hn-root hn-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="hn-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="hn-hu">${items.map((row, i) => html`<article class="hn-hu-item hn-rev" style=${`--i:${i % 4}`}>
          <figure>${img(row.image, row.title)}</figure>
          <div><h3>${row.title}</h3>${row.text ? html`<p>${row.text}</p>` : nothing}${row.amount ? html`<span class="hn-hu-spoon">${row.amount}</span>` : nothing}</div>
        </article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
