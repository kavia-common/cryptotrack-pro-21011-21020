import React, { useEffect, useState } from 'react';
import { getCoinMarketChart } from '../services/coingecko';
import PriceChart from './PriceChart';
import { formatCurrency } from '../utils/format';

const CoinDetailModal = ({ coin, onClose }) => {
  const [series, setSeries] = useState([]);
  const vs = process.env.REACT_APP_VS_CURRENCY || 'usd';

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const data = await getCoinMarketChart(coin.id, vs, 7);
        if (!alive) return;
        const points = (data?.prices || []).map(([t, p]) => ({ time: t, price: p }));
        setSeries(points);
      } catch {
        setSeries([]);
      }
    })();
    return () => { alive = false; };
  }, [coin.id, vs]);

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 50,
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16
    }}>
      <div className="card" style={{ maxWidth: 780, width: '100%', background: 'var(--surface-2)' }}>
        <div className="card-header">
          <div className="flex">
            <img src={coin.image} alt={coin.name} width={26} height={26} style={{ borderRadius: 8 }} />
            <h3 style={{ margin: 0 }}>{coin.name} <span className="badge">{coin.symbol.toUpperCase()}</span></h3>
          </div>
          <button className="btn" onClick={onClose}>Close</button>
        </div>
        <div className="grid" style={{ gridTemplateColumns: '1fr', gap: 8 }}>
          <div className="kpi"><span className="label">Current</span><span className="value">{formatCurrency(coin.current_price, vs)}</span></div>
          <div className="kpi"><span className="label">24h</span><span className="value" style={{ color: (coin.price_change_percentage_24h || 0) >= 0 ? '#10B981' : '#EF4444' }}>{(coin.price_change_percentage_24h || 0).toFixed(2)}%</span></div>
        </div>
        <div style={{ height: 260, marginTop: 12 }}>
          <PriceChart data={series} />
        </div>
      </div>
    </div>
  );
};

export default CoinDetailModal;
