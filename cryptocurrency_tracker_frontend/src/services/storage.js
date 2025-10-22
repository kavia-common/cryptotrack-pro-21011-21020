const DEMO = String(process.env.REACT_APP_ENABLE_DEMO_DATA || 'true') === 'true';

const demoPortfolio = [
  { id: 'd1', coinId: 'bitcoin', symbol: 'btc', name: 'Bitcoin', amount: 0.05 },
  { id: 'd2', coinId: 'ethereum', symbol: 'eth', name: 'Ethereum', amount: 1.2 },
];
const demoAlerts = [
  { id: 'a1', coinId: 'bitcoin', symbol: 'btc', name: 'Bitcoin', direction: 'below', price: 60000 },
];

function getKey(key) {
  return `ctpro:${key}`;
}

// PUBLIC_INTERFACE
export function load(key, fallback) {
  /** Load JSON value from localStorage with optional demo default. */
  try {
    const raw = localStorage.getItem(getKey(key));
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  if (DEMO) {
    if (key === 'portfolio') return demoPortfolio;
    if (key === 'alerts') return demoAlerts;
  }
  return fallback;
}

// PUBLIC_INTERFACE
export function save(key, value) {
  /** Save JSON value to localStorage. */
  try {
    localStorage.setItem(getKey(key), JSON.stringify(value));
  } catch {
    /* ignore */
  }
}
