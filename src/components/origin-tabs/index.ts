import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.hn-ot { display: grid; gap: 22px; }
.hn-ot-jars { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; }
.hn-ot-jars button { display: grid; justify-items: center; gap: 8px; padding: 0; border: 0; background: none; color: var(--ink-soft); font-weight: 700; cursor: pointer; }
.hn-ot-jars i { width: 58px; height: 70px; border-radius: 10px 10px 18px 18px; background: var(--c); box-shadow: inset 0 10px 0 rgba(255,255,255,.35), inset 0 -6px 0 rgba(0,0,0,.1); border-top: 10px solid var(--ink); transition: transform .3s; }
.hn-ot-jars button.is-on { color: var(--ink); }
.hn-ot-jars button.is-on i { transform: translateY(-8px) scale(1.08); }
.hn-ot-panel { display: grid; gap: 26px; align-items: center; padding: clamp(22px, 4vw, 44px); border-radius: 30px; background: var(--card); }
@container (min-width: 820px) { .hn-ot-panel { grid-template-columns: 220px 1fr 1fr; } }
.hn-ot-drop { justify-self: center; width: 170px; height: 170px; border-radius: 0 50% 50% 50%; transform: rotate(45deg); background: var(--c); box-shadow: inset -14px -14px 0 rgba(0,0,0,.08), inset 14px 14px 0 rgba(255,255,255,.25); }
.hn-ot-info h3 { font-family: var(--display); font-weight: 400; font-size: 2.4rem; line-height: 1.2; }
.hn-ot-info dl { display: grid; grid-template-columns: auto 1fr; gap: 6px 14px; margin: 12px 0 0; font-size: .9rem; }
.hn-ot-info dt { color: var(--muted); }
.hn-ot-info dd { margin: 0; font-weight: 600; }
.hn-ot-info p { margin-top: 12px; color: var(--ink-soft); }
.hn-ot-bars { display: grid; gap: 14px; }
.hn-ot-bars div { display: grid; gap: 6px; font-size: .86rem; }
.hn-ot-bars span { display: flex; gap: 4px; }
.hn-ot-bars i { flex: 1; height: 12px; clip-path: polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0 50%); background: var(--soft-2); }
.hn-ot-bars i.is-on { background: var(--c); }`;

export default class OriginTabs extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "hn-origin-tabs", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), region: localizedString(row.region), flower: localizedString(row.flower), notes: localizedString(row.notes), color: String(row.color || "#d9a441"), sweet: numOf(row.sweet, 3), strong: numOf(row.strong, 3), thick: numOf(row.thick, 3) }))
      .filter((row) => row.name);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    const item = items[at];
    const bar = (label: string, value: number) => html`<div>${label}<span>${[1, 2, 3, 4, 5].map((n) => html`<i class=${n <= value ? "is-on" : ""}></i>`)}</span></div>`;
    return html`<section id="origins" class=${`hn-root hn-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="hn-wrap">
        ${heading(cfg)}
        ${item ? html`<div class="hn-ot">
          <div class="hn-ot-jars hn-rev" role="tablist">${items.map((row, i) => html`<button type="button" role="tab" aria-selected=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} style=${`--c:${row.color}`} @click=${() => { this.at = i; }}><i aria-hidden="true"></i>${row.name}</button>`)}</div>
          <div class="hn-ot-panel hn-rev" style=${`--i:1;--c:${item.color}`} role="tabpanel">
            <span class="hn-ot-drop" aria-hidden="true"></span>
            <div class="hn-ot-info">
              <h3>${item.name}</h3>
              <dl>${item.region ? html`<dt>${t({ ar: "المنطقة", en: "Region" })}</dt><dd>${item.region}</dd>` : nothing}${item.flower ? html`<dt>${t({ ar: "الزهرة", en: "Bloom" })}</dt><dd>${item.flower}</dd>` : nothing}</dl>
              ${item.notes ? html`<p>${item.notes}</p>` : nothing}
            </div>
            <div class="hn-ot-bars">
              ${bar(t({ ar: "الحلاوة", en: "Sweetness" }), item.sweet)}
              ${bar(t({ ar: "قوة الطعم", en: "Strength" }), item.strong)}
              ${bar(t({ ar: "الكثافة", en: "Thickness" }), item.thick)}
              ${renderCta(cfg.button, String(cfg.url || ""))}
            </div>
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
