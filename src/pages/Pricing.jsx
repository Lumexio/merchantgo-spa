import React from 'react';
import { trackKpi } from '../telemetry.js';
import { useI18n, usePageTitle } from '../locales/index.jsx';
import Window from '../components/Window.jsx';

// Plan names as the app shows them, and the live Stripe prices in US dollars; the rest comes from the locale files.
const PLANS = [
  { id: 'free', tone: 'var(--mint)', name: 'Free Solo Starter', price: null, href: 'https://app.merchantgo.store', event: 'cta_start_free' },
  { id: 'pro', tone: 'var(--gold)', name: 'MerchantGo Pro', price: 12.99, team: 59.99, href: 'https://app.merchantgo.store/profile', event: 'cta_request_pro' },
  { id: 'overlord', tone: 'var(--pink)', name: 'MerchantGo Overlord', price: 39.99, team: 119.99, href: 'https://app.merchantgo.store/profile', event: 'cta_request_enterprise' },
];

export default function Pricing() {
  const { t, lang } = useI18n();
  const p = t.pricing;
  usePageTitle(p.title);
  // Stripe charges US dollars; a bare "$" reads as pesos in Mexico, so name the currency ("12,99 US$").
  const money = value => new Intl.NumberFormat(lang, { style: 'currency', currency: 'USD' }).format(value);
  return (
    <div className="page">
      <header className="page-head">
        <h1 className="page-title">{p.title}</h1>
        <p className="page-intro">{p.intro}</p>
      </header>
      <p className="page-note-block">{p.soloTeam}</p>

      <div className="plans">
        {PLANS.map((plan, i) => (
          <Window key={plan.id} id={`plan-${plan.id}`} title={plan.name} tone={plan.tone}>
            <div>
              <p className="plan-price">{plan.price ? p.perMonth.replace('{price}', money(plan.price)) : p.free}</p>
              {plan.team && <p className="plan-team">{p.team.replace('{price}', money(plan.team))}</p>}
            </div>
            <p>{p.plans[i].target}</p>
            <ul className="plan-list">
              {p.plans[i].features.map(feature => <li key={feature}>{feature}</li>)}
            </ul>
            <a href={plan.href} className={`btn ${plan.price ? '' : 'btn-primary'}`.trim()} onClick={() => trackKpi(plan.event)}>
              {plan.price ? p.upgrade : p.startFree}
            </a>
            <p className="plan-note">{plan.price ? p.paidNote : p.freeNote}</p>
          </Window>
        ))}
      </div>
    </div>
  );
}
