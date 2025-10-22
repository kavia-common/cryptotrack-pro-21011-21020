import React, { useEffect, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { searchCoins } from '../services/coingecko';

const PortfolioHoldings = () => {
  const [holdings, setHoldings] = useLocalStorage('portfolio', []);
  const [symbol, setSymbol] = useState('');
  const [amount, setAmount] = useState('');
  const [search, setSearch] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    (async () => {
      if (symbol.length < 2) { setSearch([]); return; }
      try {
        const res = await searchCoins(symbol);
        if (!alive) return;
        setSearch((res?.coins || []).slice(0, 5));
      } catch {
        setSearch([]);
      }
    })();
    return () => { alive = false; };
  }, [symbol]);

  const addHolding = (coin) => {
    setError('');
    const qty = Number(amount);
    if (!coin || !qty || qty <= 0) {
      setError('Enter a valid amount and select a coin.');
      return;
    }
    const exists = holdings.find(h => h.coinId === coin.id);
    if (exists) {
      setHoldings(holdings.map(h => h.coinId === coin.id ? { ...h, amount: h.amount + qty } : h));
    } else {
      setHoldings([{ id: String(Date.now()), coinId: coin.id, symbol: coin.symbol, name: coin.name, amount: qty }, ...holdings]);
    }
    setAmount('');
    setSymbol('');
    setSearch([]);
  };

  const remove = (id) => setHoldings(holdings.filter(h => h.id !== id));

  return (
    <div>
      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: 8 }}>
        <div style={{ position: 'relative' }}>
          <input className="input" placeholder="Search coin…" value={symbol} onChange={(e) => setSymbol(e.target.value)} />
          {search.length > 0 && (
            <div style={{ position: 'absolute', top: '110%', left: 0, right: 0, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 8, zIndex: 10 }}>
              {search.map(c => (
                <div key={c.id} className="flex" style={{ justifyContent: 'space-between', padding: '6px 8px', borderRadius: 8 }}>
                  <div className="flex"><img src={c.thumb} alt={c.name} width={18} height={18} style={{ borderRadius: 6 }} /><span>{c.name}</span><span className="badge">{c.symbol.toUpperCase()}</span></div>
                  <button className="btn" onClick={() => addHolding(c)}>Add</button>
                </div>
              ))}
            </div>
          )}
        </div>
        <input className="input" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
      </div>
      {error && <div style={{ color: '#EF4444', marginTop: 8 }}>{error}</div>}
      <hr className="divider" />
      <table className="table">
        <thead>
          <tr>
            <th>Coin</th>
            <th>Amount</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {holdings.map(h => (
            <tr key={h.id}>
              <td className="flex"><span style={{ fontWeight: 700 }}>{h.symbol?.toUpperCase()}</span><span className="badge">{h.name}</span></td>
              <td>{h.amount}</td>
              <td><button className="btn" onClick={() => remove(h.id)}>Remove</button></td>
            </tr>
          ))}
          {holdings.length === 0 && (
            <tr><td colSpan="3" style={{ color: 'var(--text-dim)' }}>No holdings yet.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PortfolioHoldings;
