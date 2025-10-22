import React, { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import SearchBar from './SearchBar';
import { ping as pingApi } from '../services/coingecko';

const TopNav = () => {
  const [online, setOnline] = useState(true);
  const [lastChecked, setLastChecked] = useState(null);
  const [checking, setChecking] = useState(false);
  const timerRef = useRef(null);
  const pollMs = Number(process.env.REACT_APP_POLL_INTERVAL_MS || 60000);

  // Debounce state updates to avoid flicker if rapid checks happen
  const pendingRef = useRef(null);

  useEffect(() => {
    let alive = true;

    const doCheck = async () => {
      if (checking) return;
      setChecking(true);
      try {
        const ok = await pingApi();
        if (!alive) return;
        // Debounce set state to the next animation frame to avoid flicker
        cancelAnimationFrame(pendingRef.current);
        pendingRef.current = requestAnimationFrame(() => {
          setOnline(Boolean(ok));
          setLastChecked(Date.now());
        });
      } catch {
        if (!alive) return;
        cancelAnimationFrame(pendingRef.current);
        pendingRef.current = requestAnimationFrame(() => {
          setOnline(false);
          setLastChecked(Date.now());
        });
      } finally {
        if (alive) setChecking(false);
      }
    };

    // Initial check on mount
    doCheck();

    // Interval polling with cleanup
    clearInterval(timerRef.current);
    timerRef.current = setInterval(doCheck, pollMs);

    return () => {
      alive = false;
      clearInterval(timerRef.current);
      cancelAnimationFrame(pendingRef.current);
    };
  }, [pollMs, checking]);

  const statusColor = online ? '#10B981' : '#EF4444'; // green/red
  const aria = `API status: ${online ? 'online' : 'offline'}`;
  const title =
    `CoinGecko API is ${online ? 'online' : 'offline'}${lastChecked ? ` • Last checked: ${new Date(lastChecked).toLocaleTimeString()}` : ''}`;

  return (
    <header className="topnav">
      <div className="brand">
        <div className="brand-badge" />
        <div className="brand-title">CryptoTrack Pro</div>
      </div>
      <div style={{ flex: 1, maxWidth: 560, margin: '0 12px' }}>
        <SearchBar />
      </div>
      <div className="nav-actions">
        {/* Status indicator */}
        <div
          className="api-status"
          role="status"
          aria-live="polite"
          aria-label={aria}
          title={title}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '0 8px',
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: 10,
              height: 10,
              borderRadius: '999px',
              background: statusColor,
              boxShadow: `0 0 0 2px rgba(255,255,255,0.06), 0 0 8px ${online ? 'rgba(16,185,129,0.6)' : 'rgba(239,68,68,0.5)'}`
            }}
          />
          <span style={{ color: 'var(--text-dim)', fontSize: 12 }}>
            {online ? 'Online' : 'Offline'}
          </span>
        </div>

        <NavLink to="/markets" className="btn">Markets</NavLink>
        <NavLink to="/portfolio" className="btn">Portfolio</NavLink>
        <NavLink to="/alerts" className="btn">Alerts</NavLink>
      </div>
    </header>
  );
};

export default TopNav;
