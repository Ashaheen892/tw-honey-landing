import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.hn-hq { display: grid; gap: 14px; }
@container (min-width: 820px) { .hn-hq { grid-template-columns: 1fr 1fr; align-items: start; } }
.hn-hq details { border-radius: 22px; background: var(--card); border-top: 6px solid var(--accent); }
.hn-hq summary { list-style: none; display: grid; grid-template-columns: 1fr auto; gap: 12px; align-items: center; padding: 18px 20px; cursor: pointer; font-weight: 700; }
.hn-hq summary::-webkit-details-marker { display: none; }
.hn-hq summary::after { content: ""; width: 18px; height: 16px; clip-path: polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0 50%); background: var(--soft-2); transition: background .3s, transform .3s; }
.hn-hq details[open] summary::after { background: var(--accent); transform: rotate(90deg); }
.hn-hq p { padding: 0 20px 20px; color: var(--ink-soft); }`;

export default class HoneyFaq extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "hn-honey-faq", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ q: localizedString(row.q), a: localizedString(row.a) }))
      .filter((row) => row.q);
    return html`<section id="faq" class=${`hn-root hn-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="hn-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="hn-hq">${items.map((row, at) => html`<details class="hn-rev" style=${`--i:${at % 4}`}>
          <summary>${row.q}</summary>
          <p>${row.a}</p>
        </details>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
