import React, { useEffect, useMemo, useState } from 'react';
import { useDebounce } from '../hooks/useDebounce';
import { searchCoins } from '../services/coingecko';
import { NavLink } from 'react-router-dom';

const SearchBar = () => {
  const [q, setQ] = useState('');
  const debounced = useDebounce(q, 400);
  const [results, setResults] = useState([]);

  useEffect(() => {
    let alive = true;
    const run = async () => {
      if (!debounced || debounced.length < 2) {
        setResults([]);
        return;
      }
      try {
        const data = await searchCoins(debounced);
        if (!alive) return;
        setResults((data?.coins || []).slice(0, 6));
      } catch {
        if (alive) setResults([]);
      }
    };
    run();
    return () => { alive = false; };
  }, [debounced]);

  return (
    <div style={{ position: 'relative' }}>
      <input
        className="input"
        placeholder="Search coins (e.g., bitcoin, eth)…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      {results.length > 0 && (
        <div style={{
          position: 'absolute',
          top: '110%',
          left: 0,
          right: 0,
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 12,
          padding: 8,
          zIndex: 40
        }}>
          {results.map((c) => (
            <div key={c.id} className="flex" style={{ justifyContent: 'space-between', padding: '6px 8px', borderRadius: 8, cursor: 'pointer' }}>
              <div className="flex">
                <img alt={c.name} src={c.thumb} width={20} height={20} style={{ borderRadius: 6 }} />
                <span>{c.name}</span>
                <span className="badge" style={{ marginLeft: 6 }}>{c.symbol.toUpperCase()}</span>
              </div>
              <NavLink className="btn" to="/markets" onClick={() => setResults([])}>Open</NavLink>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
