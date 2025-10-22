import React from 'react';
import PortfolioHoldings from '../components/PortfolioHoldings';
import PortfolioSummary from '../components/PortfolioSummary';

const Portfolio = () => {
  return (
    <div className="grid cols-2">
      <div className="card">
        <div className="card-header">
          <h2>Your Portfolio</h2>
        </div>
        <PortfolioHoldings />
      </div>
      <div className="card">
        <div className="card-header">
          <h2>Summary</h2>
        </div>
        <PortfolioSummary />
      </div>
    </div>
  );
};

export default Portfolio;
