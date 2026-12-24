import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import App from '../src/App.jsx';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

async function mount(route = '/') {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => { root.render(<MemoryRouter initialEntries={[route]}><App /></MemoryRouter>); });
  return { container, unmount: () => act(() => root.unmount()) };
}

describe('language and calls to action', () => {
  beforeEach(() => {
    localStorage.clear();
    globalThis.fetch = vi.fn().mockResolvedValue({ ok: false });
  });
  afterEach(() => vi.restoreAllMocks());

  it('opens in the browser language when nothing is saved', async () => {
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('fr-CA');
    const { container, unmount } = await mount('/pricing');
    expect(container.querySelector('select.lang').value).toBe('fr');
    expect(document.documentElement.lang).toBe('fr');
    await unmount();
  });

  it('falls back to English for an unsupported browser language or a bad saved value', async () => {
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('de-DE');
    localStorage.setItem('merchantgo.lang', 'xx');
    const { container, unmount } = await mount();
    expect(container.querySelector('select.lang').value).toBe('en');
    await unmount();
  });

  it('switches language from the picker, remembers it, and retitles the page', async () => {
    localStorage.setItem('merchantgo.lang', 'en');
    const { container, unmount } = await mount('/pricing');
    expect(document.title).toBe('Pricing | MerchantGo');
    const select = container.querySelector('select.lang');
    await act(async () => {
      select.value = 'es';
      select.dispatchEvent(new Event('change', { bubbles: true }));
    });
    expect(localStorage.getItem('merchantgo.lang')).toBe('es');
    expect(document.documentElement.lang).toBe('es');
    expect(container.textContent).toMatch(/12,99\sUS\$/);
    expect(document.title).toBe(`${container.querySelector('h1').textContent} | MerchantGo`);
    await unmount();
  });

  it('counts a Start free click from the top bar and the home page', async () => {
    localStorage.setItem('merchantgo.lang', 'en');
    const { container, unmount } = await mount('/');
    const starts = [...container.querySelectorAll('a[href="https://app.merchantgo.store"]')];
    expect(starts.length).toBeGreaterThanOrEqual(2);
    for (const link of starts) {
      link.addEventListener('click', event => event.preventDefault(), { once: true });
      await act(async () => { link.click(); });
    }
    const events = fetch.mock.calls.filter(([url]) => String(url).includes('/telemetry/events')).map(([, init]) => JSON.parse(init.body).event);
    expect(events.filter(event => event === 'cta_start_free').length).toBe(starts.length);
    await unmount();
  });
});
