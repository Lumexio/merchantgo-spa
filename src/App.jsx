import { I18nProvider } from './locales/index.jsx';
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { TopBar, Footer } from './components/TopBar.jsx';
import Home from './pages/Home.jsx';
import Pricing from './pages/Pricing.jsx';
import Downloads from './pages/Downloads.jsx';
import { Contact, LegalPage, NotFound } from './pages/Legal.jsx';

export default function App() {
  return (
    <I18nProvider>
      <TopBar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/downloads" element={<Downloads />} />
          <Route path="/privacy" element={<LegalPage page="privacy" />} />
          <Route path="/terms" element={<LegalPage page="terms" />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </I18nProvider>
  );
}
