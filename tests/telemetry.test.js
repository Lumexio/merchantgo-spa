import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// Fresh module per test: the in-memory fallback session lives in module state.
const load = async () => { vi.resetModules(); return import('../src/telemetry.js'); };
const sentSession = call => JSON.parse(call[1].body).sessionId;

describe('trackKpi', () => {
  beforeEach(() => {
    localStorage.clear();
    globalThis.fetch = vi.fn().mockResolvedValue({ ok: true });
  });
  afterEach(() => vi.restoreAllMocks());

  it('reuses one session id per day and sends no cookies', async () => {
    const { trackKpi } = await load();
    trackKpi('a');
    trackKpi('b');
    const [first, second] = fetch.mock.calls;
    expect(sentSession(first)).toBe(sentSession(second));
    expect(first[1].credentials).toBe('omit');
  });

  it('starts a new session id on a new day', async () => {
    localStorage.setItem('merchantgo-kpi-session', JSON.stringify({ date: '2000-01-01', id: 'old' }));
    const { trackKpi } = await load();
    trackKpi('a');
    expect(sentSession(fetch.mock.calls[0])).not.toBe('old');
  });

  it('keeps a same-day id in memory when storage is blocked (Safari private mode)', async () => {
    const blocked = vi.spyOn(localStorage, 'getItem').mockImplementation(() => { throw new Error('SecurityError'); });
    const { trackKpi } = await load();
    trackKpi('a');
    trackKpi('b');
    expect(blocked).toHaveBeenCalled();
    const [first, second] = fetch.mock.calls;
    expect(typeof sentSession(first)).toBe('string');
    expect(sentSession(first)).toBe(sentSession(second));
  });

  it('sends nothing when the browser cannot make a random id', async () => {
    vi.spyOn(globalThis.crypto, 'randomUUID', 'get').mockReturnValue(undefined);
    const { trackKpi } = await load();
    trackKpi('a');
    expect(fetch).not.toHaveBeenCalled();
  });

  it('never throws when the network fails', async () => {
    fetch.mockRejectedValue(new Error('offline'));
    const { trackKpi } = await load();
    expect(() => trackKpi('a')).not.toThrow();
  });
});
