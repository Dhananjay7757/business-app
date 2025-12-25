import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import axios from 'axios';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PriceComparison from './components/PriceComparison';
import TransportCalculator from './components/TransportCalculator';
import StatesSummary from './components/StatesSummary';
import Footer from './components/Footer';

// API Configuration
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

axios.defaults.baseURL = API_URL;

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [apiStatus, setApiStatus] = useState(null);

  useEffect(() => {
    // Check API health on mount
    checkAPIHealth();
  }, []);

  const checkAPIHealth = async () => {
    try {
      const response = await axios.get('/health');
      setApiStatus(response.data);
      setIsLoading(false);
    } catch (error) {
      console.error('API Health Check Failed:', error);
      toast.error('Unable to connect to backend server');
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading Vegetable Business Platform...</p>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <Navbar />
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/prices" element={<PriceComparison />} />
          <Route path="/transport" element={<TransportCalculator />} />
          <Route path="/states" element={<StatesSummary />} />
        </Routes>
        
        <Footer />
      </div>
    </Router>
  );
}

// Home Page Component
function HomePage() {
  return (
    <div className="home-page">
      <Hero />
      
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Our Platform?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Real-Time Prices</h3>
              <p>Get up-to-date vegetable prices from across 20+ regions in India</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🚛</div>
              <h3>Transport Calculator</h3>
              <p>Calculate transport costs and profit margins instantly</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🗺️</div>
              <h3>Multi-Region</h3>
              <p>Compare prices across states and districts to find the best deals</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Profit Analysis</h3>
              <p>Make informed decisions with detailed cost-benefit analysis</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📈</div>
              <h3>Market Trends</h3>
              <p>Track vegetable price trends and seasonal variations</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🤝</div>
              <h3>Direct Connect</h3>
              <p>Bridge the gap between producers and buyers efficiently</p>
            </div>
          </div>
        </div>
      </section>
      
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Trading?</h2>
            <p>Join thousands of farmers and traders making smarter business decisions</p>
            <div className="cta-buttons">
              <Link to="/prices" className="btn btn-primary">View Prices</Link>
              <Link to="/transport" className="btn btn-secondary">Calculate Transport</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
