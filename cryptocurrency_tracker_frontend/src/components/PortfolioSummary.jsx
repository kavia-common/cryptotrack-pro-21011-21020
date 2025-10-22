import React, { useEffect, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { getSimplePrice } from '../services/coingecko';
import { formatCurrency } from '../utils/format';

const PortfolioSummary = () => {
  const [holdings] = useLocalStorage('portfolio', []);
  const [total, setTotal] = useState(0);
  const vs = process.env.REACT_APP_VS_CURRENCY || 'usd';

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!holdings.length) { setTotal(0); return; }
      try {
        const ids = holdings.map(h => h.coinId).join(',');
        const prices = await getSimplePrice(ids, vs);
        let sum = 0;
        holdings.forEach(h => {
          const p = prices[h.coinId]?.[vs] || 0;
          sum += p * h.amount;
        });
        if (alive) setTotal(sum);
      } catch {
        if (alive) setTotal(0);
      }
    })();
    return () => { alive = false; };
  }, [holdings, vs]);

  return (
    <div>
      <div className="kpi"><span className="label">Total Value</span><span className="value">{formatCurrency(total, vs)}</span></div>
      <div style={{ color: 'var(--text-dim)', marginTop: 8, fontSize: 13 }}>
        Based on live CoinGecko prices.
      </div>
    </div>
  );
};

export default PortfolioSummary;
