import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.hn-hc { overflow-x: auto; padding-bottom: 6px; }
.hn-hc table { width: 100%; min-width: 720px; border-collapse: separate; border-spacing: 4px; }
.hn-hc th { padding: 6px; font-size: .78rem; font-weight: 600; color: var(--muted); }
.hn-hc th.is-now { color: var(--accent); }
.hn-hc th[scope=row] { text-align: start; font-size: .92rem; color: var(--ink); white-space: nowrap; }
.hn-hc td { height: 38px; border-radius: 8px; background: var(--soft); }
.hn-hc td.is-on { background: var(--c); clip-path: polygon(10% 0, 90% 0, 100% 50%, 90% 100%, 10% 100%, 0 50%); border-radius: 0; }
.hn-hc td.is-now { outline: 2px solid var(--accent); outline-offset: -2px; }
.hn-hc-key { display: flex; flex-wrap: wrap; gap: 16px; justify-content: center; margin-top: 16px; font-size: .84rem; color: var(--ink-soft); }
.hn-hc-key span::before { content: ""; display: inline-block; width: 12px; height: 12px; margin-inline-end: 6px; vertical-align: -1px; border-radius: 3px; background: var(--soft); }
.hn-hc-key span.is-now::before { background: none; outline: 2px solid var(--accent); }`;

export default class HarvestCalendar extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "hn-harvest-calendar", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), color: String(row.color || "#d9a441"), months: String(row.months || "").split(/[,،\s]+/).map(Number).filter((n) => n >= 1 && n <= 12) }))
      .filter((row) => row.name);
    const now = new Date().getMonth() + 1;
    const locale = t({ ar: "ar-SA-u-ca-gregory-nu-arab", en: "en-GB" });
    const months = Array.from({ length: 12 }, (_, i) => new Date(2026, i, 1).toLocaleDateString(locale, { month: "short" }));
    return html`<section id="harvest" class=${`hn-root hn-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="hn-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="hn-hc hn-rev"><table>
          <thead><tr><th></th>${months.map((m, i) => html`<th scope="col" class=${i + 1 === now ? "is-now" : ""}>${m}</th>`)}</tr></thead>
          <tbody>${items.map((row) => html`<tr style=${`--c:${row.color}`}><th scope="row">${row.name}</th>${months.map((_, i) => html`<td class=${`${row.months.includes(i + 1) ? "is-on" : ""} ${i + 1 === now ? "is-now" : ""}`} aria-label=${row.months.includes(i + 1) ? `${row.name} ${months[i]}` : ""}></td>`)}</tr>`)}</tbody>
        </table></div>
        <p class="hn-hc-key"><span class="is-now">${t({ ar: "الشهر الحالي", en: "This month" })}</span>${localizedString(cfg.note) ? html`<span>${localizedString(cfg.note)}</span>` : nothing}</p>` : emptyCopy()}
      </div>
    </section>`;
  }
}
