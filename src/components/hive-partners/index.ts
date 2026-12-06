import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.hn-hp { text-align: center; }
.hn-hp-text { max-width: 58ch; margin: 10px auto 0; color: var(--ink-soft); }
.hn-hp-list { display: flex; flex-wrap: wrap; justify-content: center; gap: 22px; margin-top: 32px; }
.hn-hp-item { display: grid; justify-items: center; gap: 10px; width: 150px; color: var(--ink); }
.hn-hp-seal { display: grid; place-items: center; width: 120px; height: 120px; padding: 14px; border-radius: 50%; background: var(--card); box-shadow: 0 0 0 2px var(--accent), 0 0 0 8px var(--page), 0 0 0 9px var(--line); font-weight: 700; font-size: .88rem; line-height: 1.3; }
.hn-hp-seal img { max-width: 80%; max-height: 60px; }
.hn-hp-item small { color: var(--accent-2); font-weight: 700; font-size: .78rem; }`;

export default class HivePartners extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "hn-hive-partners", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), role: localizedString(row.role), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`<span class="hn-hp-seal">${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : row.name}</span>${row.role ? html`<small>${row.role}</small>` : nothing}`;
    return html`<section id="partners" class=${`hn-root hn-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="hn-wrap hn-hp">
        <div class="hn-rev">
          ${localizedString(cfg.kicker) ? html`<p class="hn-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          ${localizedString(cfg.title) ? html`<h2 class="hn-h2">${localizedString(cfg.title)}</h2>` : nothing}
          ${localizedString(cfg.text) ? html`<p class="hn-hp-text">${localizedString(cfg.text)}</p>` : nothing}
        </div>
        ${items.length ? html`<div class="hn-hp-list">${items.map((row, at) => row.url
          ? html`<a class="hn-hp-item hn-rev" style=${`--i:${at % 6}`} href=${row.url}>${inner(row)}</a>`
          : html`<div class="hn-hp-item hn-rev" style=${`--i:${at % 6}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
