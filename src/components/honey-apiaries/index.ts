import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref, isRtl } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.hn-ha { display: grid; gap: 0; max-width: 980px; margin-inline: auto; border-top: 2px solid var(--ink); }
.hn-ha-row { display: grid; grid-template-columns: 74px 1fr auto; gap: 18px; align-items: center; padding: 14px 6px; border-bottom: 1px solid var(--line); color: var(--ink); transition: background .3s; }
.hn-ha-row:hover { background: var(--card); }
.hn-ha-row figure { width: 74px; aspect-ratio: 1.12; clip-path: polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0 50%); background: var(--soft); }
.hn-ha-row img { width: 100%; height: 100%; object-fit: cover; }
.hn-ha-row figure span { display: grid; place-items: center; height: 100%; font-family: var(--display); font-size: 1.8rem; color: var(--accent); }
.hn-ha-row b { font-size: 1.08rem; }
.hn-ha-row small { display: block; color: var(--muted); font-size: .82rem; }
.hn-ha-row > i { font-style: normal; color: var(--accent); font-size: 1.3rem; }`;

export default class HoneyApiaries extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "hn-honey-apiaries", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`<figure>${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<span aria-hidden="true">${row.name.slice(0, 1)}</span>`}</figure>
      <span>${row.name ? html`<b>${row.name}</b>` : nothing}${row.note ? html`<small>${row.note}</small>` : nothing}</span><i aria-hidden="true">${isRtl() ? "←" : "→"}</i>`;
    return html`<section id="brands" class=${`hn-root hn-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="hn-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="hn-ha">${items.map((row, at) => row.url
          ? html`<a class="hn-ha-row hn-rev" style=${`--i:${at % 6}`} href=${row.url}>${inner(row)}</a>`
          : html`<div class="hn-ha-row hn-rev" style=${`--i:${at % 6}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
