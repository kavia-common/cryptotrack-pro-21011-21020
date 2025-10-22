import React from 'react';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { formatShortDate } from '../utils/format';

const PriceChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <XAxis
          dataKey="time"
          tickFormatter={(v) => formatShortDate(v)}
          stroke="rgba(255,255,255,0.4)"
        />
        <YAxis stroke="rgba(255,255,255,0.4)" />
        <Tooltip
          labelFormatter={(v) => new Date(v).toLocaleString()}
          formatter={(value) => [value.toFixed ? value.toFixed(2) : value, 'Price']}
          contentStyle={{ background: '#0b1220', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#fff' }}
        />
        <Line type="monotone" dataKey="price" stroke="#F97316" dot={false} strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default PriceChart;
