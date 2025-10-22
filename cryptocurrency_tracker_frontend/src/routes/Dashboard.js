import React, { useEffect, useState } from 'react';
import { getGlobalData, getTopMarketData } from '../services/coingecko';
import { formatCurrency, formatNumber } from '../utils/format';
import { NavLink } from 'react-router-dom';

const Dashboard = () => {
  const [global, setGlobal] = useState(null);
  const [top, setTop] = useState([]);
  const vs = process.env.REACT_APP_VS_CURRENCY || 'usd';

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const [g, t] = await Promise.all([
          getGlobalData(),
          getTopMarketData(vs, 5),
        ]);
        if (!alive) return;
        setGlobal(g?.data);
        setTop(t || []);
      } catch {
        /* ignore */
      }
    })();
    return () => { alive = false; };
  }, [vs]);

  return (
    <div className="grid cols-2">
      <div className="card">
        <div className="card-header">
          <h2>Market Overview</h2>
          <NavLink to="/markets" className="btn">View Markets</NavLink>
        </div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
          <div className="kpi">
            <span className="label">Active Cryptos</span>
            <span className="value">{formatNumber(global?.active_cryptocurrencies)}</span>
          </div>
          <div className="kpi">
            <span className="label">Markets</span>
            <span className="value">{formatNumber(global?.markets)}</span>
          </div>
          <div className="kpi">
            <span className="label">BTC Dominance</span>
            <span className="value">{(global?.market_cap_percentage?.btc || 0).toFixed(1)}%</span>
          </div>
        </div>
        <hr className="divider" />
        <div>
          <h3 style={{ marginBottom: 8 }}>Top Coins</h3>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' }}>
            {top.map(c => (
              <div key={c.id} className="card" style={{ padding: 12 }}>
                <div className="flex" style={{ justifyContent: 'space-between' }}>
                  <div className="flex">
                    <img src={c.image} alt={c.name} width={22} height={22} style={{ borderRadius: 8 }} />
                    <span style={{ fontWeight: 700 }}>{c.symbol.toUpperCase()}</span>
                  </div>
                  <span className="badge">{(c.price_change_percentage_24h || 0).toFixed(2)}%</span>
                </div>
                <div style={{ marginTop: 6, fontSize: 14, color: 'var(--text-dim)' }}>{c.name}</div>
                <div style={{ marginTop: 6, fontWeight: 800 }}>{formatCurrency(c.current_price, vs)}</div>
                <div style={{ marginTop: 6, fontSize: 12, color: 'var(--text-dim)' }}>Mkt Cap: {formatCurrency(c.market_cap, vs)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="card">
        <div className="card-header">
          <h2>Quick Actions</h2>
        </div>
        <div className="grid">
          <NavLink to="/portfolio" className="btn primary">Add Holding</NavLink>
          <NavLink to="/alerts" className="btn">Create Alert</NavLink>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
