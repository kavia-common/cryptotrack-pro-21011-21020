const cacheFmt = {};

function getCurrencyFmt(vs) {
  const key = vs.toUpperCase();
  if (!cacheFmt[key]) {
    cacheFmt[key] = new Intl.NumberFormat(undefined, { style: 'currency', currency: key });
  }
  return cacheFmt[key];
}

// PUBLIC_INTERFACE
export function formatCurrency(v, vs = 'usd') {
  /** Format number to currency using vs currency. */
  if (v === undefined || v === null || Number.isNaN(v)) return '-';
  return getCurrencyFmt(vs).format(v);
}

// PUBLIC_INTERFACE
export function formatNumber(v) {
  /** Format number with grouping. */
  if (v === undefined || v === null || Number.isNaN(v)) return '-';
  return new Intl.NumberFormat().format(v);
}

// PUBLIC_INTERFACE
export function formatShortDate(ts) {
  /** Format timestamp to short month/day. */
  if (!ts) return '';
  const d = new Date(ts);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}
