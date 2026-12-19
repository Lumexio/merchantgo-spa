import React, { useState } from 'react';
import { useI18n } from '../locales/index.jsx';
import { trackKpi } from '../telemetry.js';

// A tiny working register: tap items, the ticket totals with tax added on top, Charge stamps it paid.
// Nothing leaves the page. Prices are in US dollars, formatted in the visitor's language.
const PRICES = [3.5, 2.25, 1.5, 2];
const TAX_RATE = 16;

export default function Register() {
  const { t, lang } = useI18n();
  const r = t.register;
  const [counts, setCounts] = useState(() => PRICES.map(() => 0));
  const [paid, setPaid] = useState(false);
  const money = value => new Intl.NumberFormat(lang, { style: 'currency', currency: 'USD' }).format(value);

  const cents = counts.reduce((sum, qty, i) => sum + qty * Math.round(PRICES[i] * 100), 0);
  const taxCents = Math.round((cents * TAX_RATE) / 100);
  const total = (cents + taxCents) / 100;
  const lines = counts.map((qty, i) => ({ qty, name: r.items[i], amount: (qty * Math.round(PRICES[i] * 100)) / 100 })).filter(line => line.qty);

  const add = index => {
    const fresh = paid ? PRICES.map(() => 0) : counts;
    setPaid(false);
    setCounts(fresh.map((qty, i) => (i === index ? qty + 1 : qty)));
  };
  const charge = () => {
    if (paid) { setCounts(PRICES.map(() => 0)); setPaid(false); return; }
    setPaid(true);
    trackKpi('demo_register_charge');
  };

  return (
    <div className="register">
      <div className="register-keys">
        {PRICES.map((price, i) => (
          <button key={r.items[i]} type="button" className="btn register-key" aria-label={r.add.replace('{item}', r.items[i])} onClick={() => add(i)}>
            <strong>{r.items[i]}</strong>
            <span>{money(price)}</span>
          </button>
        ))}
      </div>

      <div className="receipt" aria-labelledby="receipt-title">
        <h3 id="receipt-title">{r.ticket}</h3>
        {lines.length ? (
          <ul>
            {lines.map(line => (
              <li key={line.name} className="receipt-row"><span>{line.qty} × {line.name}</span><span>{money(line.amount)}</span></li>
            ))}
          </ul>
        ) : <p className="receipt-empty">{r.empty}</p>}
        <div className="receipt-sum">
          <div className="receipt-row"><span>{r.subtotal}</span><span>{money(cents / 100)}</span></div>
          <div className="receipt-row"><span>{r.tax.replace('{rate}', TAX_RATE)}</span><span>{money(taxCents / 100)}</span></div>
          <div className="receipt-row receipt-total" aria-live="polite"><span>{r.total}</span><span>{money(total)}</span></div>
        </div>
        {paid && <span className="receipt-stamp" role="status">{r.paid}</span>}
        <button type="button" className="btn btn-primary" disabled={!cents} onClick={charge}>
          {paid ? r.newSale : r.charge.replace('{total}', money(total))}
        </button>
      </div>

      <p className="register-foot">{r.demo}</p>
    </div>
  );
}
