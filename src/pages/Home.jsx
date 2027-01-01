import React from 'react';
import { Link } from 'react-router-dom';
import { ReceiptText, Store, ChefHat, Printer, Coins, CalendarCheck, WifiOff } from 'lucide-react';
import { trackKpi } from '../telemetry.js';
import { useI18n, usePageTitle } from '../locales/index.jsx';
import Window from '../components/Window.jsx';
import Register from '../components/Register.jsx';

const FEATURE_ICONS = [Store, ChefHat, Printer, Coins, CalendarCheck, WifiOff];

export default function Home() {
  const { t } = useI18n();
  const h = t.home;
  usePageTitle(null);
  return (
    <div className="page">
      <section className="hero">
        <div className="hero-copy">
          <h1 className="page-title">{h.title}</h1>
          <p className="page-intro">{h.body}</p>
          <div className="hero-actions">
            <a href="https://app.merchantgo.store" className="btn btn-primary" onClick={() => trackKpi('cta_start_free')}>{h.ctaFree}</a>
            <Link to="/downloads" className="btn" onClick={() => trackKpi('cta_downloads')}>{h.ctaDownload}</Link>
          </div>
          <p className="page-note">{h.freeNote}</p>
        </div>
        <Window id="register" title={t.register.title} icon={<ReceiptText size={16} strokeWidth={2.25} />} sticker={t.register.sticker}>
          <Register />
        </Window>
      </section>

      <Window id="features" title={h.featuresTitle}>
        <div className="features">
          {h.features.map((feature, i) => {
            const Icon = FEATURE_ICONS[i];
            return (
              <div key={feature.title} className="feature">
                <Icon aria-hidden="true" size={24} strokeWidth={2} />
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            );
          })}
        </div>
      </Window>

      <Window id="stockmachine" title={h.stockTitle}>
        <p className="page-intro">{h.stockBody}</p>
        <div className="hero-actions">
          <a href="https://www.stockmachine.online" className="btn" onClick={() => trackKpi('cta_stockmachine')}>{h.stockCta}</a>
        </div>
      </Window>
    </div>
  );
}
