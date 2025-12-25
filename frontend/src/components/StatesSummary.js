import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaMapMarkedAlt, FaChartBar } from 'react-icons/fa';
import './StatesSummary.css';

function StatesSummary() {
  const [summary, setSummary] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStatesSummary();
  }, []);

  const fetchStatesSummary = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/states/summary');
      setSummary(response.data.data || []);
    } catch (error) {
      toast.error('Failed to fetch states summary');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="states-summary-page">
        <div className="container">
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading states data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="states-summary-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">
            <FaMapMarkedAlt /> States Overview
          </h1>
          <p className="page-description">
            Summary of vegetable markets across Indian states
          </p>
        </div>

        <div className="stats-grid">
          {summary.map((state, index) => (
            <div key={index} className="state-card">
              <div className="state-header">
                <h3 className="state-name">{state.state}</h3>
                <div className="state-icon">🗺️</div>
              </div>
              
              <div className="state-stats">
                <div className="state-stat">
                  <div className="stat-icon">📍</div>
                  <div>
                    <div className="stat-value">{state.districts_count}</div>
                    <div className="stat-label">Districts</div>
                  </div>
                </div>
                
                <div className="state-stat">
                  <div className="stat-icon">🥬</div>
                  <div>
                    <div className="stat-value">{state.vegetables_available}</div>
                    <div className="stat-label">Vegetables</div>
                  </div>
                </div>
                
                <div className="state-stat">
                  <div className="stat-icon">💰</div>
                  <div>
                    <div className="stat-value">₹{state.average_price.toFixed(2)}</div>
                    <div className="stat-label">Avg Price/kg</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {summary.length === 0 && (
          <div className="card">
            <div className="alert alert-info">
              No state data available at the moment.
            </div>
          </div>
        )}

        <div className="card">
          <div className="card-title">
            <FaChartBar /> Detailed Comparison
          </div>
          
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>State</th>
                  <th>Districts</th>
                  <th>Vegetables Available</th>
                  <th>Average Price (₹/kg)</th>
                  <th>Market Activity</th>
                </tr>
              </thead>
              <tbody>
                {summary.map((state, index) => (
                  <tr key={index}>
                    <td><strong>{state.state}</strong></td>
                    <td>{state.districts_count}</td>
                    <td>{state.vegetables_available}</td>
                    <td>₹{state.average_price.toFixed(2)}</td>
                    <td>
                      {state.vegetables_available >= 10 && (
                        <span className="badge badge-success">High</span>
                      )}
                      {state.vegetables_available >= 5 && state.vegetables_available < 10 && (
                        <span className="badge badge-info">Medium</span>
                      )}
                      {state.vegetables_available < 5 && (
                        <span className="badge badge-warning">Low</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StatesSummary;
