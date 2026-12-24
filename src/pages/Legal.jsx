import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Mail } from 'lucide-react';
import { useI18n, usePageTitle } from '../locales/index.jsx';
import Window from '../components/Window.jsx';

export const SUPPORT_EMAIL = 'support@merchantgo.store';

/** Privacy policy or terms, opened in a Notepad window: plain-language sections from the locale files. */
export function LegalPage({ page }) {
  const { t } = useI18n();
  const doc = t.legal[page];
  usePageTitle(doc.title);
  return (
    <div className="page">
      <Window id={`legal-${page}`} title={doc.title} icon={<FileText size={16} strokeWidth={2.25} />} className="notepad">
        <article className="notepad-paper">
          <h1 className="page-title">{doc.title}</h1>
          <p className="notepad-meta">{t.legal.updated}</p>
          {doc.sections.map(section => (
            <section key={section.h}>
              <h2>{section.h}</h2>
              <p>{section.p.replace('{email}', SUPPORT_EMAIL)}</p>
            </section>
          ))}
        </article>
      </Window>
    </div>
  );
}

export function Contact() {
  const { t } = useI18n();
  usePageTitle(t.legal.contact.title);
  return (
    <div className="page">
      <Window id="contact" title={t.legal.contact.title} icon={<Mail size={16} strokeWidth={2.25} />} className="notepad">
        <h1 className="page-title">{t.legal.contact.title}</h1>
        <p>{t.legal.contact.body}</p>
        <a href={`mailto:${SUPPORT_EMAIL}`} className="btn btn-primary">{SUPPORT_EMAIL}</a>
      </Window>
    </div>
  );
}

/** Any address the site has no page for. */
export function NotFound() {
  const { t } = useI18n();
  usePageTitle(t.notFound.title);
  return (
    <div className="page">
      <Window id="not-found" title={t.notFound.title} className="notepad">
        <h1 className="page-title">{t.notFound.title}</h1>
        <p>{t.notFound.body}</p>
        <Link to="/" className="btn btn-primary">{t.notFound.home}</Link>
      </Window>
    </div>
  );
}
