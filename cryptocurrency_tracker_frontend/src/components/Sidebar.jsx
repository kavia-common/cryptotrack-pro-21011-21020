import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <nav>
        <NavLink end to="/">🏠 Dashboard</NavLink>
        <NavLink to="/markets">📈 Markets</NavLink>
        <NavLink to="/portfolio">💼 Portfolio</NavLink>
        <NavLink to="/alerts">⏰ Alerts</NavLink>
      </nav>
      <hr className="divider" />
      <div className="card" style={{ background: 'transparent', boxShadow: 'none', padding: 0 }}>
        <div className="kpi">
          <span className="label">Theme</span>
          <span className="badge">Ocean Pro</span>
        </div>
        <div className="kpi">
          <span className="label">API</span>
          <span className="badge">CoinGecko</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
