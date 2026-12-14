import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Zap, Download, DollarSign, ArrowRight, Menu, X } from 'lucide-react';
import { trackKpi } from '../telemetry.js';
import { LANGUAGES, useI18n } from '../locales/index.jsx';

export default function Navbar() {
  const { t, lang, setLang } = useI18n();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(8, 9, 13, 0.88)', backdropFilter: 'blur(20px)', borderBottom: '1px solid var(--border-glass)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '16px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
        {/* LOGO & BRAND */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'linear-gradient(135deg, var(--primary-pos), #b34600)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: '1.35rem', boxShadow: '0 4px 18px rgba(255, 107, 0, 0.4)' }}>
            M
          </div>
          <div>
            <span style={{ fontSize: '1.4rem', fontWeight: 900, fontFamily: 'Outfit', display: 'block', color: '#fff', letterSpacing: '-0.02em' }}>
              MERCHANT<span style={{ color: 'var(--primary-pos)' }}>GO</span> <span style={{ fontSize: '0.72rem', padding: '3px 8px', background: 'rgba(255, 107, 0, 0.18)', borderRadius: '6px', color: 'var(--primary-pos)', fontWeight: 800 }}>SaaS V2.0</span>
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t.nav.tagline} • <strong>{t.nav.taglineStrong}</strong></span>
          </div>
        </Link>

        {/* NAVIGATION LINKS */}
        <nav className="desktop-nav" style={{ display: 'flex', gap: '8px' }}>
          <Link 
            to="/" 
            style={{ 
              padding: '10px 18px', 
              borderRadius: '10px', 
              textDecoration: 'none', 
              color: isActive('/') ? '#fff' : 'var(--text-muted)', 
              fontWeight: isActive('/') ? 800 : 600, 
              background: isActive('/') ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
              transition: '0.2s',
              fontSize: '0.95rem',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <Zap size={16} color="var(--primary-pos)" /> {t.nav.features}
          </Link>

          <Link 
            to="/pricing" 
            style={{ 
              padding: '10px 18px', 
              borderRadius: '10px', 
              textDecoration: 'none', 
              color: isActive('/pricing') ? '#fff' : 'var(--text-muted)', 
              fontWeight: isActive('/pricing') ? 800 : 600, 
              background: isActive('/pricing') ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
              transition: '0.2s',
              fontSize: '0.95rem',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <DollarSign size={16} color="#00ff66" /> {t.nav.pricing}
          </Link>

          <Link 
            to="/downloads" 
            style={{ 
              padding: '10px 18px', 
              borderRadius: '10px', 
              textDecoration: 'none', 
              color: isActive('/downloads') ? '#fff' : 'var(--text-muted)', 
              fontWeight: isActive('/downloads') ? 800 : 600, 
              background: isActive('/downloads') ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
              transition: '0.2s',
              fontSize: '0.95rem',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <Download size={16} color="#38bdf8" /> {t.nav.downloads}
          </Link>
        </nav>

        {/* PRIMARY FREE CTA */}
        <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <select aria-label={t.nav.language} value={lang} onChange={event => setLang(event.target.value)} style={{ background: 'transparent', color: 'var(--text-muted)', border: '1px solid var(--border-glass)', borderRadius: '10px', padding: '8px 10px', fontSize: '0.9rem' }}>
            {LANGUAGES.map(([code, label]) => <option key={code} value={code} style={{ color: '#000' }}>{label}</option>)}
          </select>
          <a href="https://app.merchantgo.store" onClick={() => trackKpi('cta_start_free')} className="btn-express-glow" style={{ padding: '10px 20px', fontSize: '0.92rem' }}>
            {t.nav.startFree} <ArrowRight size={16} />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button 
          className="mobile-menu-btn" 
          aria-label={t.nav.menu}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Navigation Dropdown */}
      {isMobileMenuOpen && (
        <div className="mobile-nav-overlay">
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)} style={{ color: isActive('/') ? '#fff' : 'var(--text-main)', fontSize: '1.2rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Zap size={20} color="var(--primary-pos)" /> {t.nav.features}
          </Link>
          <Link to="/pricing" onClick={() => setIsMobileMenuOpen(false)} style={{ color: isActive('/pricing') ? '#fff' : 'var(--text-main)', fontSize: '1.2rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <DollarSign size={20} color="#00ff66" /> {t.nav.pricing}
          </Link>
          <Link to="/downloads" onClick={() => setIsMobileMenuOpen(false)} style={{ color: isActive('/downloads') ? '#fff' : 'var(--text-main)', fontSize: '1.2rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Download size={20} color="#38bdf8" /> {t.nav.downloads}
          </Link>
          <select aria-label={t.nav.language} value={lang} onChange={event => setLang(event.target.value)} style={{ background: 'transparent', color: 'var(--text-main)', border: '1px solid var(--border-glass)', borderRadius: '10px', padding: '10px', fontSize: '1.1rem' }}>
            {LANGUAGES.map(([code, label]) => <option key={code} value={code} style={{ color: '#000' }}>{label}</option>)}
          </select>
          <div style={{ height: '1px', background: 'var(--border-glass)', margin: '10px 0' }} />
          <a href="https://app.merchantgo.store" onClick={() => { trackKpi('cta_start_free'); setIsMobileMenuOpen(false); }} style={{ color: '#00ff66', fontSize: '1.2rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
            {t.nav.startFree} <ArrowRight size={18} />
          </a>
        </div>
      )}
    </header>
  );
}
