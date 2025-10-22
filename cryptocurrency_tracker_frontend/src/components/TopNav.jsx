import React from 'react';
import { NavLink } from 'react-router-dom';
import SearchBar from './SearchBar';

const TopNav = () => {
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
        <NavLink to="/markets" className="btn">Markets</NavLink>
        <NavLink to="/portfolio" className="btn">Portfolio</NavLink>
        <NavLink to="/alerts" className="btn">Alerts</NavLink>
      </div>
    </header>
  );
};

export default TopNav;
