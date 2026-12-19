import { describe, it, expect, beforeEach, vi } from 'vitest';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { I18nProvider } from '../src/locales/index.jsx';
import Register from '../src/components/Register.jsx';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

async function render() {
  const view = document.createElement('div');
  document.body.appendChild(view);
  await act(async () => { createRoot(view).render(<I18nProvider><Register /></I18nProvider>); });
  return view;
}
const press = async (view, label) => act(async () => { [...view.querySelectorAll('button')].find(b => (b.getAttribute('aria-label') || b.textContent).startsWith(label)).click(); });

describe('the register demo', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
    localStorage.setItem('merchantgo.lang', 'en');
    globalThis.fetch = vi.fn().mockResolvedValue({ ok: true });
  });

  it('rings items up, adds tax on top and stamps the ticket paid', async () => {
    const view = await render();
    const charge = [...view.querySelectorAll('button')].at(-1);
    expect(charge.disabled).toBe(true);
    expect(view.textContent).toContain('Tap an item to ring it up.');

    await press(view, 'Add Latte');
    await press(view, 'Add Latte');
    await press(view, 'Add Taco');
    // 2 × 3.50 + 2.25 = 9.25, tax 16% = 1.48, total 10.73
    expect(view.textContent).toContain('2 × Latte$7.00');
    expect(view.textContent).toContain('Tax 16%$1.48');
    expect(view.querySelector('.receipt-total').textContent).toBe('Total$10.73');
    expect(charge.textContent).toBe('Charge $10.73');

    await act(async () => { charge.click(); });
    expect(view.querySelector('[role="status"]').textContent).toBe('Paid');
    expect(charge.textContent).toBe('New sale');

    // The next item starts a fresh ticket.
    await press(view, 'Add Churro');
    expect(view.querySelector('[role="status"]')).toBeNull();
    expect(view.querySelector('.receipt-total').textContent).toBe('Total$2.32');
  });

  it('speaks the visitor’s language, including the item names', async () => {
    localStorage.setItem('merchantgo.lang', 'es');
    const view = await render();
    await press(view, 'Agregar Agua mineral');
    expect(view.textContent).toContain('1 × Agua mineral');
    expect([...view.querySelectorAll('button')].at(-1).textContent).toMatch(/^Cobrar/);
  });
});
