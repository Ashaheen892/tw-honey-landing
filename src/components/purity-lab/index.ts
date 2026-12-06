import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.hn-pl { position: relative; max-width: 920px; margin-inline: auto; padding: clamp(22px, 4vw, 44px); background: var(--card); border: 1px solid var(--line); box-shadow: 0 30px 60px -50px rgba(0,0,0,.6); }
.hn-pl::before { content: ""; position: absolute; inset: 10px; border: 1px dashed var(--line); pointer-events: none; }
.hn-pl-head { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; padding-bottom: 16px; border-bottom: 2px solid var(--ink); font-size: .86rem; }
.hn-pl-head b { font-family: var(--display); font-weight: 400; font-size: 1.8rem; line-height: 1.2; }
.hn-pl-head span { color: var(--muted); }
.hn-pl-rows { display: grid; }
.hn-pl-row { display: grid; grid-template-columns: 1.2fr 2fr auto; gap: 14px; align-items: center; padding: 14px 0; border-bottom: 1px solid var(--line); }
.hn-pl-row small { display: block; color: var(--muted); font-size: .76rem; }
.hn-pl-meter { position: relative; height: 10px; border-radius: 999px; background: var(--soft); }
.hn-pl-meter i { position: absolute; inset: 0 auto 0 0; width: var(--v); border-radius: inherit; background: var(--accent-2); }
html[dir="rtl"] .hn-pl-meter i { inset: 0 0 0 auto; }
.hn-pl-row > b { min-width: 72px; text-align: end; font-variant-numeric: tabular-nums; }
.hn-pl-stamp { position: absolute; inset-inline-end: -26px; top: -40px; display: grid; place-items: center; width: 120px; height: 120px; border-radius: 50%; border: 3px double var(--accent-2); color: var(--accent-2); font-weight: 800; text-align: center; font-size: .9rem; line-height: 1.3; transform: rotate(-14deg); opacity: .85; background: color-mix(in srgb, var(--card) 70%, transparent); }
.hn-pl-note { margin-top: 18px; color: var(--muted); font-size: .82rem; }
@container (max-width: 640px) { .hn-pl-row { grid-template-columns: 1fr auto; } .hn-pl-meter { grid-column: 1 / -1; grid-row: 2; } .hn-pl-stamp { position: static; margin-top: 16px; } .hn-pl-note { max-width: none; } }`;

export default class PurityLab extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "hn-purity-lab", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const tests = rows<Record<string, any>>(cfg, "tests")
      .map((row) => ({ name: localizedString(row.name), limit: localizedString(row.limit), value: localizedString(row.value), level: Math.min(100, Math.max(0, numOf(row.level, 50))) }))
      .filter((row) => row.name);
    return html`<section id="lab" class=${`hn-root hn-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="hn-wrap">
        ${heading(cfg)}
        <div class="hn-pl hn-rev">
          <div class="hn-pl-head"><b>${localizedString(cfg.report_title)}</b><span>${localizedString(cfg.lot)}</span></div>
          ${tests.length ? html`<div class="hn-pl-rows">${tests.map((row) => html`<div class="hn-pl-row">
            <span>${row.name}${row.limit ? html`<small>${row.limit}</small>` : nothing}</span>
            <span class="hn-pl-meter" aria-hidden="true"><i style=${`--v:${row.level}%`}></i></span>
            <b>${row.value}</b>
          </div>`)}</div>` : emptyCopy()}
          ${localizedString(cfg.note) ? html`<p class="hn-pl-note">${localizedString(cfg.note)}</p>` : nothing}
          ${localizedString(cfg.stamp) ? html`<span class="hn-pl-stamp">${localizedString(cfg.stamp)}</span>` : nothing}
        </div>
      </div>
    </section>`;
  }
}
