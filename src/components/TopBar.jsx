import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ReceiptText } from 'lucide-react';
import { LANGUAGES, useI18n } from '../locales/index.jsx';
import { trackKpi } from '../telemetry.js';
import CpmMark from './Logo.jsx';

const COFFEE = 'https://buy.stripe.com/aFa3cw4SR4iKerM8TgdnW00';

/** Sticky top bar: the brand, the sections, Start free and the language. */
export function TopBar() {
  const { t, lang, setLang } = useI18n();
  return (
    <header className="topbar">
      <Link to="/" className="brand">
        <ReceiptText aria-hidden="true" size={24} strokeWidth={2.25} />
        <span>MerchantGo</span>
      </Link>
      <nav className="topnav" aria-label="MerchantGo">
        <NavLink to="/pricing">{t.nav.pricing}</NavLink>
        <NavLink to="/downloads">{t.nav.downloads}</NavLink>
      </nav>
      <a href="https://app.merchantgo.store" className="btn btn-primary btn-small" onClick={() => trackKpi('cta_start_free')}>{t.nav.startFree}</a>
      {/* ds-allow-native-select: five fixed options; the native control is the accessible choice */}
      <select className="lang" aria-label={t.ui.language} value={lang} onChange={event => setLang(event.target.value)}>
        {LANGUAGES.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
      </select>
    </header>
  );
}

/** Footer: legal pages, contact, and the studio that makes MerchantGo. */
export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="footer">
      <nav className="footer-links" aria-label={t.ui.contact}>
        <Link to="/privacy">{t.ui.privacy}</Link>
        <Link to="/terms">{t.ui.terms}</Link>
        <Link to="/contact">{t.ui.contact}</Link>
        <a href={COFFEE} target="_blank" rel="noreferrer">{t.ui.coffee}</a>
      </nav>
      <a className="maker" href="https://cometpocketmachinery.online" target="_blank" rel="noreferrer">
        <CpmMark alt="" className="maker-mark" />
        <span>{t.ui.madeBy}</span>
      </a>
      <p className="fine">{t.ui.rights}</p>
    </footer>
  );
}
