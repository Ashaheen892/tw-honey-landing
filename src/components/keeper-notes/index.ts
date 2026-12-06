import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.hn-kn { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 30px 20px; padding-top: 20px; }
.hn-kn-item { position: relative; display: grid; gap: 10px; padding: 30px 22px 22px; border-radius: 6px; background: #d8b98a; color: #3b2410; box-shadow: 0 16px 28px -22px rgba(0,0,0,.6); text-align: center; }
.hn-kn-item:nth-child(even) { transform: rotate(1.5deg); background: #e6cfa6; }
.hn-kn-item:nth-child(odd) { transform: rotate(-1deg); }
.hn-kn-item::before { content: ""; position: absolute; top: -18px; left: 50%; width: 2px; height: 26px; background: #3b2410; }
.hn-kn-item::after { content: ""; position: absolute; top: 10px; left: 50%; width: 12px; height: 12px; margin-left: -5px; border-radius: 50%; background: var(--page); box-shadow: inset 0 0 0 2px #3b2410; }
.hn-kn-item p { font-size: .96rem; }
.hn-kn-item b { font-family: var(--display); font-weight: 400; font-size: 1.5rem; line-height: 1.2; }
.hn-kn-item small { opacity: .7; font-size: .78rem; }`;

export default class KeeperNotes extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "hn-keeper-notes", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), city: localizedString(row.city), text: localizedString(row.text) }))
      .filter((row) => row.text);
    return html`<section id="notes" class=${`hn-root hn-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="hn-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="hn-kn">${items.map((row, i) => html`<figure class="hn-kn-item hn-rev" style=${`--i:${i % 4}`}><p>${row.text}</p><b>${row.name}</b>${row.city ? html`<small>${row.city}</small>` : nothing}</figure>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
