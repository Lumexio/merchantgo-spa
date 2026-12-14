import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Database, ExternalLink, Coffee } from 'lucide-react';
import { useI18n } from '../locales/index.jsx';

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer style={{ borderTop: '1px solid var(--border-glass)', backgroundColor: '#06070a', padding: '60px 28px 40px' }}>
      <div className="responsive-grid-mobile" style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '40px', marginBottom: '48px' }}>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--primary-pos)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: '1.1rem' }}>M</div>
            <span style={{ fontSize: '1.3rem', fontWeight: 900, fontFamily: 'Outfit', color: '#fff' }}>MERCHANT<span style={{ color: 'var(--primary-pos)' }}>GO</span></span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '16px' }}>
            {t.footer.about}
          </p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ padding: '4px 10px', background: 'rgba(0, 255, 102, 0.12)', border: '1px solid rgba(0, 255, 102, 0.3)', borderRadius: '999px', color: '#00ff66', fontSize: '0.75rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Database size={13} /> {t.footer.api}
            </span>
          </div>
        </div>

        <div>
          <h4 style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '18px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{t.footer.ecosystem}</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.92rem' }}>
            <li>
              <a href="https://stockmachine.online" target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: '0.2s', display: 'flex', alignItems: 'center', gap: '8px' }}>
                {t.footer.stockmachine} <ExternalLink size={14} color="var(--primary-pos)" />
              </a>
            </li>
            <li>
              <a href="https://cometpocketmachinery.online" target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: '0.2s', display: 'flex', alignItems: 'center', gap: '8px' }}>
                {t.footer.hub} <ExternalLink size={14} color="var(--primary-pos)" />
              </a>
            </li>
            <li>
              <a href="https://quiromedic.site" target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: '0.2s', display: 'flex', alignItems: 'center', gap: '8px' }}>
                {t.footer.quiromedic} <ExternalLink size={14} color="var(--primary-pos)" />
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '18px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{t.footer.availability}</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            {t.footer.availabilityItems.map(item => <li key={item}>• {item}</li>)}
          </ul>
        </div>

      </div>

      <div style={{ maxWidth: '1280px', margin: '0 auto', paddingTop: '32px', borderTop: '1px solid rgba(255, 255, 255, 0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
        <span>{t.footer.rights}</span>
        <nav aria-label={t.footer.legal} style={{ display: 'flex', gap: '16px' }}>
          <Link to="/privacy" style={{ color: 'var(--text-muted)' }}>{t.legal.privacy.title}</Link>
          <Link to="/terms" style={{ color: 'var(--text-muted)' }}>{t.legal.terms.title}</Link>
          <Link to="/contact" style={{ color: 'var(--text-muted)' }}>{t.legal.contact.title}</Link>
        </nav>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <span style={{ color: '#00ff66', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
            <ShieldCheck size={16} /> {t.footer.scope}
          </span>
          <a href="https://buy.stripe.com/aFa3cw4SR4iKerM8TgdnW00" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', textDecoration: 'none', transition: 'all 0.3s ease' }} onMouseOver={e => { e.currentTarget.style.color = '#ff9800'; }} onMouseOut={e => { e.currentTarget.style.color = 'var(--text-muted)'; }}>
            <Coffee size={16} /> {t.footer.coffee}
          </a>
        </div>
      </div>
    </footer>
  );
}
