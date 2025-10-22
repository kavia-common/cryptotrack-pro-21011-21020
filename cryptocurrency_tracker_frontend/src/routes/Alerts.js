import React, { useEffect, useRef, useState } from 'react';
import AlertForm from '../components/AlertForm';
import AlertList from '../components/AlertList';
import { getSimplePrice } from '../services/coingecko';
import { useLocalStorage } from '../hooks/useLocalStorage';

const Alerts = () => {
  const [alerts, setAlerts] = useLocalStorage('alerts', []);
  const [triggered, setTriggered] = useState([]);
  const timerRef = useRef(null);
  const pollMs = Number(process.env.REACT_APP_POLL_INTERVAL_MS || 15000);
  const vs = process.env.REACT_APP_VS_CURRENCY || 'usd';

  useEffect(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(async () => {
      if (!alerts.length) return;
      const ids = alerts.map(a => a.coinId).join(',');
      try {
        const prices = await getSimplePrice(ids, vs);
        const now = Date.now();
        const hits = [];
        alerts.forEach(a => {
          const p = prices[a.coinId]?.[vs];
          if (typeof p === 'number') {
            if ((a.direction === 'above' && p >= a.price) || (a.direction === 'below' && p <= a.price)) {
              hits.push({ ...a, current: p, time: now });
            }
          }
        });
        if (hits.length) {
          setTriggered(prev => [...hits, ...prev].slice(0, 20));
          // simple in-app notification
          // eslint-disable-next-line no-alert
          alert(hits.map(h => `${h.symbol.toUpperCase()} is ${h.direction} ${aPrice(h.price, vs)} (now ${aPrice(h.current, vs)})`).join('\n'));
        }
      } catch {
        /* ignore */
      }
    }, pollMs);
    return () => clearInterval(timerRef.current);
  }, [alerts, pollMs, vs]);

  const aPrice = (v) => (new Intl.NumberFormat(undefined, { style: 'currency', currency: vs.toUpperCase() }).format(v));

  return (
    <div className="grid cols-2">
      <div className="card">
        <div className="card-header">
          <h2>Create Alert</h2>
        </div>
        <AlertForm onCreate={(a) => setAlerts(prev => [a, ...prev])} />
      </div>
      <div className="card">
        <div className="card-header">
          <h2>Alerts</h2>
        </div>
        <AlertList alerts={alerts} onDelete={(id) => setAlerts(prev => prev.filter(a => a.id !== id))} triggered={triggered} />
      </div>
    </div>
  );
};

export default Alerts;
