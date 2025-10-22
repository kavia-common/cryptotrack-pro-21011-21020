const BASE = process.env.REACT_APP_COINGECKO_BASE_URL || 'https://api.coingecko.com/api/v3';
const VS_DEFAULT = process.env.REACT_APP_VS_CURRENCY || 'usd';

async function http(path, params) {
  const url = new URL(BASE + path);
  Object.entries(params || {}).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, v);
  });
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error('Network error');
  return res.json();
}

/**
 * Lightweight HEAD request helper.
 * Tries HEAD first (no body), falls back to GET if HEAD not allowed by server.
 */
async function httpHeadOrGet(path) {
  const url = BASE + path;
  try {
    const res = await fetch(url, { method: 'HEAD' });
    if (res.ok) return true;
    // Some proxies may not support HEAD; fall back to GET minimal
    const fallback = await fetch(url, { method: 'GET' });
    return fallback.ok;
  } catch {
    return false;
  }
}

// PUBLIC_INTERFACE
export async function getMarketData(vs = VS_DEFAULT, perPage = 50, page = 1) {
  /** Get market data list of coins with prices. */
  return http('/coins/markets', {
    vs_currency: vs,
    order: 'market_cap_desc',
    per_page: perPage,
    page,
    sparkline: false,
    price_change_percentage: '24h',
  });
}

// PUBLIC_INTERFACE
export async function getTopMarketData(vs = VS_DEFAULT, perPage = 5) {
  /** Get top market cap coins. */
  return getMarketData(vs, perPage, 1);
}

// PUBLIC_INTERFACE
export async function getGlobalData() {
  /** Get global market data. */
  return http('/global');
}

// PUBLIC_INTERFACE
export async function getCoinMarketChart(id, vs = VS_DEFAULT, days = 7) {
  /** Get coin market chart for X days. */
  return http(`/coins/${id}/market_chart`, { vs_currency: vs, days });
}

// PUBLIC_INTERFACE
export async function searchCoins(query) {
  /** Search coins by query. */
  if (!query) return { coins: [] };
  return http('/search', { query });
}

// PUBLIC_INTERFACE
export async function getSimplePrice(idsCsv, vs = VS_DEFAULT) {
  /** Get simple price map for coin ids CSV. */
  if (!idsCsv) return {};
  return http('/simple/price', { ids: idsCsv, vs_currencies: vs });
}

// PUBLIC_INTERFACE
export async function ping() {
  /** Check CoinGecko API connectivity via /ping. Returns true if reachable. */
  // Try using HEAD to minimize payload, with graceful fallback and error handling.
  const ok = await httpHeadOrGet('/ping');
  return ok;
}
