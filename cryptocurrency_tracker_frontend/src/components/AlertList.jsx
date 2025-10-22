import React from 'react';

const AlertList = ({ alerts, onDelete, triggered }) => {
  return (
    <div className="grid" style={{ gridTemplateColumns: '1fr', gap: 8 }}>
      <div>
        <h3>Saved Alerts</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Coin</th>
              <th>Direction</th>
              <th>Price</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {alerts.map(a => (
              <tr key={a.id}>
                <td className="flex"><span style={{ fontWeight: 700 }}>{a.symbol.toUpperCase()}</span><span className="badge">{a.name}</span></td>
                <td>{a.direction}</td>
                <td>{a.price}</td>
                <td><button className="btn" onClick={() => onDelete(a.id)}>Delete</button></td>
              </tr>
            ))}
            {alerts.length === 0 && <tr><td colSpan="4" style={{ color: 'var(--text-dim)' }}>No alerts yet.</td></tr>}
          </tbody>
        </table>
      </div>
      <div>
        <h3>Recent Triggers</h3>
        <div className="grid">
          {triggered.map((t, idx) => (
            <div key={idx} className="card" style={{ padding: 10 }}>
              <div className="flex" style={{ justifyContent: 'space-between' }}>
                <div className="flex"><span style={{ fontWeight: 700 }}>{t.symbol.toUpperCase()}</span><span className="badge">{t.name}</span></div>
                <span className="badge">{new Date(t.time).toLocaleTimeString()}</span>
              </div>
              <div style={{ color: 'var(--text-dim)', marginTop: 6 }}>Hit {t.direction} {t.price}</div>
            </div>
          ))}
          {triggered.length === 0 && <div style={{ color: 'var(--text-dim)' }}>No triggers yet.</div>}
        </div>
      </div>
    </div>
  );
};

export default AlertList;
