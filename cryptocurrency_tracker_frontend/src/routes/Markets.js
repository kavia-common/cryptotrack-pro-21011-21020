import React, { useEffect, useState } from 'react';
import MarketTable from '../components/MarketTable';
import CoinDetailModal from '../components/CoinDetailModal';
import { getMarketData } from '../services/coingecko';

const Markets = () => {
  const [coins, setCoins] = useState([]);
  const [selected, setSelected] = useState(null);
  const vs = process.env.REACT_APP_VS_CURRENCY || 'usd';

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const data = await getMarketData(vs, 50);
        if (!alive) return;
        setCoins(data || []);
      } catch {
        /* ignore */
      }
    })();
    return () => { alive = false; };
  }, [vs]);

  return (
    <div className="card">
      <div className="card-header">
        <h2>Markets</h2>
      </div>
      <MarketTable data={coins} onSelect={setSelected} />
      {selected && (
        <CoinDetailModal coin={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
};

export default Markets;
