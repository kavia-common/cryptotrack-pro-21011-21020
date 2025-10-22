import React from 'react';
import { formatCurrency, formatNumber } from '../utils/format';

const CoinRow = ({ coin, onSelect }) => {
  const vs = process.env.REACT_APP_VS_CURRENCY || 'usd';
  return (
    <tr>
      <td>
        <div className="flex">
          <img src={coin.image} alt={coin.name} width={22} height={22} style={{ borderRadius: 8 }} />
          <span style={{ fontWeight: 700 }}>{coin.symbol?.toUpperCase()}</span>
          <span className="badge">{coin.name}</span>
        </div>
      </td>
      <td>{formatCurrency(coin.current_price, vs)}</td>
      <td style={{ color: (coin.price_change_percentage_24h || 0) >= 0 ? '#10B981' : '#EF4444' }}>
        {(coin.price_change_percentage_24h || 0).toFixed(2)}%
      </td>
      <td>{formatCurrency(coin.market_cap, vs)}</td>
      <td>{formatNumber(coin.total_volume)}</td>
      <td><button className="btn" onClick={() => onSelect(coin)}>Details</button></td>
    </tr>
  );
};

export default CoinRow;
