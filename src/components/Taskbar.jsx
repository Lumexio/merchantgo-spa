import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ReceiptText } from 'lucide-react';
import { LANGUAGES, useI18n } from '../locales/index.jsx';
import { trackKpi } from '../telemetry.js';
import Logo from './Logo.jsx';

const APP = 'https://app.merchantgo.store';
const COFFEE = 'https://buy.stripe.com/aFa3cw4SR4iKerM8TgdnW00';

/** The site's navigation as a taskbar: Start menu, quick buttons, Start free, and a tray with language and clock. */
export default function Taskbar() {
  const { t, lang, setLang } = useI18n();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const startRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(timer);
  }, []);

  // The menu closes on Escape (focus back to Start), on a click elsewhere, and after a choice.
  useEffect(() => {
    if (!menuOpen) return undefined;
    menuRef.current?.querySelector('a')?.focus();
    const onKey = event => {
      if (event.key === 'Escape') { setMenuOpen(false); startRef.current?.focus(); }
    };
    const onPointer = event => {
      if (!menuRef.current?.contains(event.target) && !startRef.current?.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onPointer); };
  }, [menuOpen]);
  useEffect(() => setMenuOpen(false), [pathname]);

  const current = path => (pathname === path ? 'page' : undefined);
  return (
    <nav className="taskbar" aria-label={t.ui.startMenu}>
      <button ref={startRef} type="button" className="btn95 start" aria-expanded={menuOpen} aria-controls="start-menu" onClick={() => setMenuOpen(open => !open)}>
        <ReceiptText aria-hidden="true" size={20} strokeWidth={2.25} />
        {/* The Start button carries the brand, so every page names the product. */}
        <span>MerchantGo</span>
      </button>

      {menuOpen && (
        <div className="start-menu" id="start-menu" ref={menuRef}>
          <div className="start-rail" aria-hidden="true">
            <span>MerchantGo</span>
            <Logo title="" />
          </div>
          <ul>
            <li><Link to="/">{t.nav.home}</Link></li>
            <li><Link to="/pricing">{t.nav.pricing}</Link></li>
            <li><Link to="/downloads">{t.nav.downloads}</Link></li>
            <li className="sep"><Link to="/privacy">{t.ui.privacy}</Link></li>
            <li><Link to="/terms">{t.ui.terms}</Link></li>
            <li><Link to="/contact">{t.ui.contact}</Link></li>
            <li className="sep"><a href="https://cometpocketmachinery.online" target="_blank" rel="noreferrer">{t.ui.madeBy}</a></li>
            <li><a href={COFFEE} target="_blank" rel="noreferrer">{t.ui.coffee}</a></li>
          </ul>
        </div>
      )}

      <div className="taskbar-quick">
        <Link to="/pricing" className="btn95 hide-sm" aria-current={current('/pricing')}>{t.nav.pricing}</Link>
        <Link to="/downloads" className="btn95 hide-sm" aria-current={current('/downloads')}>{t.nav.downloads}</Link>
        <a href={APP} className="btn95 btn-go" onClick={() => trackKpi('cta_start_free')}>{t.nav.startFree}</a>
      </div>

      <div className="tray">
        {/* ds-allow-native-select: the tray is too small for a custom listbox; a native select is the accessible choice */}
        <select aria-label={t.ui.language} value={lang} onChange={event => setLang(event.target.value)}>
          {LANGUAGES.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
        </select>
        <time dateTime={now.toISOString()}>{now.toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' })}</time>
      </div>
    </nav>
  );
}
