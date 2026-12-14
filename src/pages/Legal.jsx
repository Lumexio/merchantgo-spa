import React from 'react';
import { useI18n } from '../locales/index.jsx';

export const SUPPORT_EMAIL = 'support@merchantgo.store';

const pageStyle = { padding: '80px 28px', maxWidth: '820px', margin: '0 auto' };

/** Privacy policy or terms: a title, a last-updated line and plain-language sections from the locale files. */
export function LegalPage({ page }) {
  const { t } = useI18n();
  const doc = t.legal[page];
  return (
    <article style={pageStyle}>
      <h1 style={{ fontSize: '2.6rem', marginBottom: '8px' }}>{doc.title}</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>{t.legal.updated}</p>
      {doc.sections.map(section => (
        <section key={section.h} style={{ marginBottom: '28px' }}>
          <h2 style={{ fontSize: '1.3rem', marginBottom: '10px' }}>{section.h}</h2>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>{section.p.replace('{email}', SUPPORT_EMAIL)}</p>
        </section>
      ))}
    </article>
  );
}

export function Contact() {
  const { t } = useI18n();
  return (
    <article style={pageStyle}>
      <h1 style={{ fontSize: '2.6rem', marginBottom: '16px' }}>{t.legal.contact.title}</h1>
      <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '24px' }}>{t.legal.contact.body}</p>
      <a href={`mailto:${SUPPORT_EMAIL}`} className="btn-outline-glass" style={{ padding: '14px 24px', display: 'inline-flex' }}>{SUPPORT_EMAIL}</a>
    </article>
  );
}
