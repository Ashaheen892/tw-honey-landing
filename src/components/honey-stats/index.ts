import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, flag } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { countUp } from "../../utils/count.js";
import { mount } from "../../utils/section.js";

const css = `.hn-hs { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }
.hn-hs-cell { display: grid; place-content: center; justify-items: center; gap: 4px; width: 190px; aspect-ratio: 1.12; padding: 20px; clip-path: polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0 50%); background: var(--card); text-align: center; }
.hn-hs-cell:nth-child(even) { margin-top: 82px; background: var(--accent); color: #2a1a08; }
.hn-hs-cell b { font-family: var(--display); font-weight: 400; font-size: 2.6rem; line-height: 1.1; }
.hn-hs-cell span { font-size: .84rem; max-width: 14ch; }
@container (max-width: 640px) { .hn-hs-cell { width: 46%; } .hn-hs-cell:nth-child(even) { margin-top: 40px; } }`;

export default class HoneyStats extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  private stopCount = () => {};
  protected updated() {
    const cfg = getConfig(this.config);
    if (cfg.count_up !== undefined && cfg.count_up !== "" && !flag(cfg.count_up)) return;
    this.stopCount();
    this.stopCount = countUp(this, ".hn-hs-cell b");
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "hn-honey-stats", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopCount();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) }))
      .filter((row) => row.value);
    return html`<section id="stats" class=${`hn-root hn-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="hn-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="hn-hs">${items.map((row, at) => html`<div class="hn-hs-cell hn-rev" style=${`--i:${at}`}><b .textContent=${row.value}></b><span>${row.label}</span></div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
