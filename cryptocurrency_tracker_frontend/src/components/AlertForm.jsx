import React, { useEffect, useState } from 'react';
import { searchCoins } from '../services/coingecko';

const AlertForm = ({ onCreate }) => {
  const [q, setQ] = useState('');
  const [matches, setMatches] = useState([]);
  const [sel, setSel] = useState(null);
  const [direction, setDirection] = useState('above');
  const [price, setPrice] = useState('');

  useEffect(() => {
    let alive = true;
    (async () => {
      if (q.length < 2) { setMatches([]); return; }
      try {
        const res = await searchCoins(q);
        if (!alive) return;
        setMatches((res?.coins || []).slice(0, 6));
      } catch {
        setMatches([]);
      }
    })();
    return () => { alive = false; };
  }, [q]);

  const submit = (e) => {
    e.preventDefault();
    if (!sel || !price) return;
    onCreate({
      id: String(Date.now()),
      coinId: sel.id,
      symbol: sel.symbol,
      name: sel.name,
      direction,
      price: Number(price),
    });
    setQ('');
    setSel(null);
    setPrice('');
  };

  return (
    <form onSubmit={submit} className="grid" style={{ gridTemplateColumns: '2fr 1fr 1fr auto', gap: 8 }}>
      <div style={{ position: 'relative' }}>
        <input className="input" placeholder="Coin…" value={q} onChange={(e) => { setQ(e.target.value); setSel(null); }} />
        {matches.length > 0 && (
          <div style={{ position: 'absolute', top: '110%', left: 0, right: 0, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 8, zIndex: 10 }}>
            {matches.map(c => (
              <div key={c.id} className="flex" style={{ justifyContent: 'space-between', padding: '6px 8px', borderRadius: 8, cursor: 'pointer' }} onClick={() => { setSel(c); setQ(c.name); setMatches([]); }}>
                <div className="flex"><img src={c.thumb} alt={c.name} width={18} height={18} style={{ borderRadius: 6 }} /><span>{c.name}</span><span className="badge">{c.symbol.toUpperCase()}</span></div>
                <span className="btn">Select</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <select className="select" value={direction} onChange={(e) => setDirection(e.target.value)}>
        <option value="above">Above</option>
        <option value="below">Below</option>
      </select>
      <input className="input" placeholder="Target price" value={price} onChange={(e) => setPrice(e.target.value)} />
      <button className="btn primary" type="submit">Create</button>
    </form>
  );
};

export default AlertForm;
