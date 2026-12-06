import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy } from "../../utils/ui.js";
import { contactActions } from "../../utils/contact.js";
import { mount } from "../../utils/section.js";

const css = `.hn-kc { position: relative; display: grid; gap: 26px; align-items: center; padding: clamp(28px, 5vw, 56px); border-radius: 40px; background: var(--ink); color: var(--page); overflow: hidden; }
@container (min-width: 880px) { .hn-kc { grid-template-columns: 1fr 360px; } }
.hn-kc::before { content: ""; position: absolute; inset-inline-start: -40px; bottom: -70px; width: 220px; height: 220px; border-radius: 0 50% 50% 50%; transform: rotate(45deg); background: var(--accent); opacity: .25; }
.hn-kc > div { position: relative; }
.hn-kc .hn-h2, .hn-kc .hn-kicker { color: inherit; }
.hn-kc-text { margin-top: 10px; opacity: .85; }
.hn-kc-hours { margin-top: 14px; color: var(--accent); font-weight: 700; font-size: .86rem; }
.hn-kc-acts { display: grid; gap: 10px; }
.hn-kc-acts a { display: grid; grid-template-columns: 44px 1fr; gap: 0 14px; align-items: center; padding: 10px 18px 10px 10px; border-radius: 999px; background: var(--accent); color: #2a1a08; }
html[dir="rtl"] .hn-kc-acts a { padding: 10px 10px 10px 18px; }
.hn-kc-acts a::before { content: ""; grid-row: span 2; width: 44px; height: 40px; clip-path: polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0 50%); background: #2a1a08; opacity: .85; }
.hn-kc-acts small { font-size: .74rem; font-weight: 700; opacity: .8; }
.hn-kc-acts b { overflow-wrap: anywhere; }`;

export default class KeeperCall extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "hn-keeper-call", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const actions = contactActions(cfg);
    return html`<section id="contact" class=${`hn-root hn-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)} aria-label=${localizedString(cfg.title) || t({ ar: "تواصل", en: "Contact" })}>
      <div class="hn-wrap">
        <div class="hn-kc hn-rev">
          <div>
            ${localizedString(cfg.kicker) ? html`<p class="hn-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
            ${localizedString(cfg.title) ? html`<h2 class="hn-h2">${localizedString(cfg.title)}</h2>` : nothing}
            ${localizedString(cfg.text) ? html`<p class="hn-kc-text">${localizedString(cfg.text)}</p>` : nothing}
            ${localizedString(cfg.hours) ? html`<p class="hn-kc-hours">${localizedString(cfg.hours)}</p>` : nothing}
          </div>
          ${actions.length ? html`<div class="hn-kc-acts">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><small>${item.kicker}</small><b>${item.value}</b></a>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}
