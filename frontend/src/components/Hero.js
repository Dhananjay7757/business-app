import React from 'react';
import { Link } from 'react-router-dom';
import { FaChartLine, FaTruck, FaMapMarkedAlt } from 'react-icons/fa';
import './Hero.css';

function Hero() {
  return (
    <div className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">
          Connect India's Vegetable Markets
        </h1>
        <p className="hero-subtitle">
          Real-time prices • Transport costs • Smart analytics
        </p>
        <p className="hero-description">
          Empowering farmers and traders across India with transparent pricing,
          efficient logistics, and data-driven insights for better business decisions
        </p>
        
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="stat-number">20+</div>
            <div className="stat-text">Regions</div>
          </div>
          <div className="hero-stat">
            <div className="stat-number">15+</div>
            <div className="stat-text">Vegetables</div>
          </div>
          <div className="hero-stat">
            <div className="stat-number">100+</div>
            <div className="stat-text">Routes</div>
          </div>
        </div>

        <div className="hero-actions">
          <Link to="/prices" className="hero-btn primary">
            <FaChartLine /> View Prices
          </Link>
          <Link to="/transport" className="hero-btn secondary">
            <FaTruck /> Calculate Transport
          </Link>
          <Link to="/states" className="hero-btn tertiary">
            <FaMapMarkedAlt /> Explore States
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Hero;
