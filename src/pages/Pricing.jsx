import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { trackKpi } from '../telemetry.js';
import { useI18n } from '../locales/index.jsx';

// Prices are the live Stripe prices; text comes from the locale files.
const PLAN_SETTINGS = [
  { price: '$0', color: '#38bdf8', href: 'https://app.merchantgo.store', event: 'cta_start_free' },
  { price: '$12.99', team: '$59.99', color: '#00ff66', href: 'https://app.merchantgo.store/profile', event: 'cta_request_pro' },
  { price: '$39.99', team: '$119.99', color: 'var(--primary-pos)', href: 'https://app.merchantgo.store/profile', event: 'cta_request_enterprise' },
];

export default function Pricing() {
  const { t } = useI18n();
  const plans = PLAN_SETTINGS.map((settings, index) => ({
    ...settings,
    ...t.pricing.plans[index],
    period: settings.team ? t.pricing.paidPeriod.replace('{team}', settings.team) : t.pricing.freePeriod,
    cta: settings.team ? t.pricing.upgradeInApp : t.pricing.startFree,
    disabled: false,
    recommended: false,
  }));

  return (
    <div style={{ padding: '80px 28px', maxWidth: '1280px', margin: '0 auto' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '64px' }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#00ff66', background: 'rgba(0, 255, 102, 0.15)', padding: '6px 16px', borderRadius: '999px', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'inline-block', marginBottom: '16px', border: '1px solid rgba(0, 255, 102, 0.35)' }}>
          {t.pricing.badge}
        </span>
        <h1 style={{ fontSize: '3.6rem', marginBottom: '16px' }}>
          {t.pricing.titleStart} <span className="text-gradient-green">{t.pricing.titleHighlight}</span>.
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '720px', margin: '0 auto' }}>
          {t.pricing.intro}
        </p>
      </div>

      <p style={{ color: 'var(--text-muted)', textAlign: 'center', maxWidth: '720px', margin: '0 auto 40px', fontSize: '1rem' }}>
        {t.pricing.soloTeam}
      </p>

      {/* PLAN TIERS GRID */}
      <div className="responsive-grid-mobile" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '32px', marginBottom: '80px' }}>
        {plans.map((p, idx) => (
          <div 
            key={idx} 
            className="glass-panel" 
            style={{ 
              padding: '40px', 
              borderTop: `5px solid ${p.color}`, 
              position: 'relative', 
              display: 'flex', 
              flexDirection: 'column', 
              justifyContent: 'space-between',
              background: p.recommended ? 'linear-gradient(180deg, rgba(0, 255, 102, 0.07) 0%, rgba(20,24,34,0.75) 100%)' : 'var(--glass-bg)',
              boxShadow: p.recommended ? '0 0 50px rgba(0, 255, 102, 0.25)' : '0 20px 50px rgba(0, 0, 0, 0.6)'
            }}
          >
            {p.recommended && (
              <span style={{ position: 'absolute', top: '-14px', right: '36px', background: '#00ff66', color: '#000', padding: '4px 14px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.04em', boxShadow: '0 4px 15px rgba(0, 255, 102, 0.5)' }}>
                🔥 {t.pricing.popular}
              </span>
            )}

            <div>
              <span style={{ color: p.color, fontWeight: 800, fontSize: '0.9rem', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>
                {p.name}
              </span>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '8px' }}>
                <strong style={{ fontSize: '3.6rem', fontFamily: 'Outfit', color: '#fff' }}>{p.price}</strong>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>/ {p.period}</span>
              </div>
              <p style={{ color: '#ccc', fontSize: '0.95rem', marginBottom: '28px', borderBottom: '1px solid var(--border-glass)', paddingBottom: '20px' }}>
                {p.target}
              </p>

              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 800, textTransform: 'uppercase', display: 'block', marginBottom: '14px' }}>
                {t.pricing.included}
              </span>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.95rem', color: '#fff', marginBottom: '36px' }}>
                {p.features.map((ft, fIndex) => (
                  <li key={fIndex} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                    <CheckCircle2 size={18} color={p.color} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{ft}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={p.href}
              onClick={(e) => {
                if (p.disabled) e.preventDefault();
                trackKpi(p.event);
              }}
              className={p.recommended ? 'btn-express-glow' : 'btn-outline-glass'} 
              style={{ width: '100%', padding: '16px', fontSize: '1.05rem', justifyContent: 'center', borderColor: !p.recommended ? p.color : 'none', opacity: p.disabled ? 0.5 : 1, cursor: p.disabled ? 'not-allowed' : 'pointer' }}
            >
              {p.cta}
            </a>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem', textAlign: 'center', marginTop: '12px' }}>
              {p.price === '$0' ? t.pricing.freeNote : t.pricing.paidNote}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}
