import React from 'react';
import CoinRow from './CoinRow';

const MarketTable = ({ data, onSelect }) => {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Coin</th>
            <th>Price</th>
            <th>24h</th>
            <th>Market Cap</th>
            <th>Vol 24h</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {data.map((c) => (
            <CoinRow key={c.id} coin={c} onSelect={onSelect} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MarketTable;
