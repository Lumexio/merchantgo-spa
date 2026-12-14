import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, DollarSign, CheckCircle2 } from 'lucide-react';
import { trackKpi } from '../telemetry.js';
import { useI18n } from '../locales/index.jsx';

const FEATURE_COLORS = ['#00ff66', '#38bdf8', '#ff6b00', '#a855f7'];

export default function Home() {
  const { t } = useI18n();
  const features = t.home.features.map((item, index) => ({ ...item, color: FEATURE_COLORS[index] }));

  return (
    <div className="page-transition">
      
      {/* PREMIUM HERO SECTION */}
      <section style={{ position: 'relative', padding: '120px 28px 80px', textAlign: 'center', maxWidth: '1000px', margin: '0 auto', overflow: 'visible' }}>
        
        <div style={{ display: 'inline-block', padding: '8px 20px', background: 'rgba(255, 107, 0, 0.12)', border: '1px solid rgba(255, 107, 0, 0.35)', borderRadius: '999px', color: 'var(--primary-pos)', fontWeight: 800, fontSize: '0.9rem', marginBottom: '28px', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
          {t.home.badge}
        </div>

        <h1 style={{ fontSize: '4.8rem', lineHeight: 1.1, marginBottom: '24px', fontWeight: 900, letterSpacing: '-0.03em' }}>
          {t.home.heroStart} <span className="text-gradient-orange">{t.home.heroHighlight}</span>{t.home.heroEnd}
        </h1>

        <p style={{ fontSize: '1.35rem', color: 'var(--text-muted)', maxWidth: '740px', margin: '0 auto 48px', lineHeight: 1.6 }}>
          {t.home.heroBody}
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <a href="https://app.merchantgo.store" onClick={() => trackKpi('cta_start_free')} className="btn-express-glow" style={{ fontSize: '1.15rem', padding: '16px 36px' }}>
            <Zap size={20} /> {t.home.ctaFree}
          </a>
          <Link to="/pricing" onClick={() => trackKpi('cta_compare_plans')} className="btn-outline-glass" style={{ fontSize: '1.1rem', padding: '16px 32px' }}>
            <DollarSign size={20} color="#38bdf8" /> {t.home.ctaPremium}
          </Link>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '24px' }}>
          {t.home.freeNote}
        </p>
      </section>

      {/* CORE VALUE GRID */}
      <section style={{ maxWidth: '1100px', margin: '0 auto 100px', padding: '0 28px' }}>
        <h2 style={{ fontSize: '2.8rem', textAlign: 'center', marginBottom: '20px' }}>{t.home.gridTitle}</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.15rem', textAlign: 'center', maxWidth: '640px', margin: '0 auto 60px' }}>
          {t.home.gridBody}
        </p>

        <div className="responsive-grid-mobile" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '32px' }}>
          {features.map((item, index) => (
            <div key={index} className="glass-panel" style={{ padding: '40px', borderTop: `4px solid ${item.color}`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: '1.7rem', color: '#fff', marginBottom: '16px' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.6 }}>
                  {item.desc}
                </p>
              </div>
              <div style={{ marginTop: '32px', display: 'flex', justifyContent: 'flex-start', alignItems: 'center' }}>
                <CheckCircle2 size={24} color={item.color} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section style={{ maxWidth: '900px', margin: '0 auto 120px', padding: '0 28px', textAlign: 'center' }}>
        <div className="glass-panel" style={{ padding: '60px 40px', background: 'radial-gradient(circle at center, rgba(255, 107, 0, 0.15) 0%, rgba(20,24,35,0.85) 100%)', border: '1px solid rgba(255, 107, 0, 0.35)' }}>
          <h2 style={{ fontSize: '2.5rem', color: '#fff', marginBottom: '16px' }}>{t.home.finalTitle}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.15rem', marginBottom: '36px', maxWidth: '500px', margin: '0 auto 36px' }}>
            {t.home.finalBody}
          </p>
          <a href="https://app.merchantgo.store" onClick={() => trackKpi('cta_start_free_bottom')} className="btn-primary-glow" style={{ fontSize: '1.15rem', padding: '16px 40px' }}>
            {t.home.finalCta}
          </a>
        </div>
      </section>

    </div>
  );
}
