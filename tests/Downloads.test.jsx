import { describe, it, expect, vi } from 'vitest';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import Downloads from '../src/pages/Downloads.jsx';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe('Downloads', () => {
  it('links Windows to the Setup installer, not the bare app exe', async () => {
    localStorage.setItem('merchantgo.lang', 'en');
    const assets = [
      { name: 'MerchantGo.exe', size: 1, browser_download_url: 'https://example.test/app.exe' },
      { name: 'MerchantGo.Setup.1.1.0.exe', size: 2 * 1024 * 1024, browser_download_url: 'https://example.test/setup.exe' },
    ];
    globalThis.fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ tag_name: 'v1.1.0', assets }) });
    const open = vi.spyOn(window, 'open').mockImplementation(() => null);

    const container = document.createElement('div');
    document.body.appendChild(container);
    await act(async () => { createRoot(container).render(<MemoryRouter><Downloads /></MemoryRouter>); });

    const windows = [...container.querySelectorAll('button')].find(button => button.textContent.includes('Windows installer'));
    expect(windows.textContent).toContain('2.0 MB');
    await act(async () => { windows.click(); });
    expect(open).toHaveBeenCalledWith('https://example.test/setup.exe', '_blank', 'noopener,noreferrer');
  });
});
