import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaChartLine, FaFilter, FaSync } from 'react-icons/fa';
import './PriceComparison.css';

function PriceComparison() {
  const [vegetables, setVegetables] = useState([]);
  const [prices, setPrices] = useState([]);
  const [states, setStates] = useState([]);
  const [selectedVegetable, setSelectedVegetable] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchVegetables();
    fetchStates();
    fetchPrices();
  }, []);

  const fetchVegetables = async () => {
    try {
      const response = await axios.get('/api/vegetables');
      setVegetables(response.data.data || []);
    } catch (error) {
      toast.error('Failed to fetch vegetables');
    }
  };

  const fetchStates = async () => {
    try {
      const response = await axios.get('/api/states');
      setStates(response.data.data || []);
    } catch (error) {
      toast.error('Failed to fetch states');
    }
  };

  const fetchPrices = async () => {
    setLoading(true);
    try {
      const params = {};
      if (selectedVegetable) params.vegetable_id = selectedVegetable;
      if (selectedState) params.state = selectedState;

      const response = await axios.get('/api/prices', { params });
      setPrices(response.data.data || []);
      
      if (response.data.data.length === 0) {
        toast.info('No prices found for the selected filters');
      }
    } catch (error) {
      toast.error('Failed to fetch prices');
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = () => {
    fetchPrices();
  };

  const handleReset = () => {
    setSelectedVegetable('');
    setSelectedState('');
    setTimeout(fetchPrices, 100);
  };

  const getPriceClass = (price) => {
    const avgPrice = prices.reduce((sum, p) => sum + p.price, 0) / prices.length;
    if (price < avgPrice * 0.9) return 'low';
    if (price > avgPrice * 1.1) return 'high';
    return 'medium';
  };

  return (
    <div className="price-comparison-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">
            <FaChartLine /> Price Comparison
          </h1>
          <p className="page-description">
            Compare vegetable prices across different regions in India
          </p>
        </div>

        <div className="card">
          <div className="card-title">
            <FaFilter /> Filter Options
          </div>
          
          <div className="filter-grid">
            <div className="form-group">
              <label>Vegetable</label>
              <select
                className="form-control"
                value={selectedVegetable}
                onChange={(e) => setSelectedVegetable(e.target.value)}
              >
                <option value="">All Vegetables</option>
                {vegetables.map((veg) => (
                  <option key={veg.id} value={veg.id}>
                    {veg.name} ({veg.category})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>State</label>
              <select
                className="form-control"
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
              >
                <option value="">All States</option>
                {states.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="button-group">
            <button className="btn btn-primary" onClick={handleFilter}>
              <FaFilter /> Apply Filters
            </button>
            <button className="btn btn-secondary" onClick={handleReset}>
              <FaSync /> Reset
            </button>
          </div>
        </div>

        <div className="card">
          <div className="card-title">
            Price Data ({prices.length} results)
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="spinner"></div>
              <p>Loading prices...</p>
            </div>
          ) : prices.length > 0 ? (
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Vegetable</th>
                    <th>State</th>
                    <th>District</th>
                    <th>Price (₹/{'{unit}'})</th>
                    <th>Available Qty</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {prices.map((price) => (
                    <tr key={price.id}>
                      <td><strong>{price.vegetable_name}</strong></td>
                      <td>{price.state}</td>
                      <td>{price.district}</td>
                      <td>
                        <span className={`price-tag ${getPriceClass(price.price)}`}>
                          ₹{price.price.toFixed(2)}
                        </span>
                      </td>
                      <td>{price.quantity_available} {price.unit}</td>
                      <td>{new Date(price.date).toLocaleDateString('en-IN')}</td>
                      <td>
                        {getPriceClass(price.price) === 'low' && (
                          <span className="badge badge-success">Best Price</span>
                        )}
                        {getPriceClass(price.price) === 'high' && (
                          <span className="badge badge-danger">High</span>
                        )}
                        {getPriceClass(price.price) === 'medium' && (
                          <span className="badge badge-info">Average</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="alert alert-info">
              No price data available. Try adjusting your filters.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PriceComparison;
