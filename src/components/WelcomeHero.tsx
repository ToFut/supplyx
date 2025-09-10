import React from 'react';

export const WelcomeHero: React.FC = () => {
  return (
    <div className="welcome-hero">
      <div className="hero-content">
        <h1 className="hero-title">Welcome to SupplyX</h1>
        <p className="hero-subtitle">AI-powered procurement that saves time, money, and delivers perfect results</p>
        
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-number counter" data-target="1247">0</span>
            <span className="stat-label">Projects Completed</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">$24.7M</span>
            <span className="stat-label">Total Saved</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">94.8%</span>
            <span className="stat-label">Success Rate</span>
          </div>
        </div>
      </div>
    </div>
  );
};

