import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaTruck, FaCalculator, FaMapMarkerAlt } from 'react-icons/fa';
import './TransportCalculator.css';

function TransportCalculator() {
  const [vegetables, setVegetables] = useState([]);
  const [regions, setRegions] = useState([]);
  const [formData, setFormData] = useState({
    vegetable_id: '',
    from_region_id: '',
    to_region_id: '',
    quantity_kg: ''
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchVegetables();
    fetchRegions();
  }, []);

  const fetchVegetables = async () => {
    try {
      const response = await axios.get('/api/vegetables');
      setVegetables(response.data.data || []);
    } catch (error) {
      toast.error('Failed to fetch vegetables');
    }
  };

  const fetchRegions = async () => {
    try {
      const response = await axios.get('/api/regions');
      setRegions(response.data.data || []);
    } catch (error) {
      toast.error('Failed to fetch regions');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleCalculate = async (e) => {
    e.preventDefault();
    
    if (!formData.vegetable_id || !formData.from_region_id || 
        !formData.to_region_id || !formData.quantity_kg) {
      toast.warning('Please fill all fields');
      return;
    }

    if (formData.from_region_id === formData.to_region_id) {
      toast.warning('Source and destination regions must be different');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await axios.post('/api/transport/calculate', {
        vegetable_id: parseInt(formData.vegetable_id),
        from_region_id: parseInt(formData.from_region_id),
        to_region_id: parseInt(formData.to_region_id),
        quantity_kg: parseFloat(formData.quantity_kg)
      });

      if (response.data.success) {
        setResult(response.data.data);
        toast.success('Calculation completed successfully!');
      } else {
        toast.error(response.data.error || 'Calculation failed');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to calculate transport cost';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const getRegionLabel = (region) => {
    return `${region.district}, ${region.state}`;
  };

  const getVegetableLabel = (veg) => {
    return `${veg.name} (${veg.category})`;
  };

  return (
    <div className="transport-calculator-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">
            <FaTruck /> Transport Cost Calculator
          </h1>
          <p className="page-description">
            Calculate transport costs, delivery time, and profit margins
          </p>
        </div>

        <div className="calculator-grid">
          <div className="card">
            <div className="card-title">
              <FaCalculator /> Enter Details
            </div>

            <form onSubmit={handleCalculate}>
              <div className="form-group">
                <label>Vegetable *</label>
                <select
                  className="form-control"
                  name="vegetable_id"
                  value={formData.vegetable_id}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Vegetable</option>
                  {vegetables.map((veg) => (
                    <option key={veg.id} value={veg.id}>
                      {getVegetableLabel(veg)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>From Region (Source) *</label>
                <select
                  className="form-control"
                  name="from_region_id"
                  value={formData.from_region_id}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Source Region</option>
                  {regions.map((region) => (
                    <option key={region.id} value={region.id}>
                      {getRegionLabel(region)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>To Region (Destination) *</label>
                <select
                  className="form-control"
                  name="to_region_id"
                  value={formData.to_region_id}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Destination Region</option>
                  {regions.map((region) => (
                    <option key={region.id} value={region.id}>
                      {getRegionLabel(region)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Quantity (kg) *</label>
                <input
                  type="number"
                  className="form-control"
                  name="quantity_kg"
                  value={formData.quantity_kg}
                  onChange={handleChange}
                  placeholder="Enter quantity in kg"
                  min="1"
                  step="0.1"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-block"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="spinner-small"></div> Calculating...
                  </>
                ) : (
                  <>
                    <FaCalculator /> Calculate Cost
                  </>
                )}
              </button>
            </form>
          </div>

          {result && (
            <div className="result-section">
              <div className="card result-card">
                <div className="card-title success">
                  <FaMapMarkerAlt /> Calculation Results
                </div>

                <div className="result-summary">
                  <div className="route-info">
                    <div className="route-point">
                      <div className="point-icon">📍</div>
                      <div>
                        <div className="point-label">From</div>
                        <div className="point-name">
                          {result.from_region.district}, {result.from_region.state}
                        </div>
                      </div>
                    </div>
                    
                    <div className="route-line">
                      <div className="distance-badge">
                        {result.distance_km} km
                      </div>
                    </div>
                    
                    <div className="route-point">
                      <div className="point-icon">🎯</div>
                      <div>
                        <div className="point-label">To</div>
                        <div className="point-name">
                          {result.to_region.district}, {result.to_region.state}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="cost-breakdown">
                    <div className="cost-row">
                      <span className="cost-label">Quantity:</span>
                      <span className="cost-value">{result.quantity_kg} kg</span>
                    </div>
                    <div className="cost-row">
                      <span className="cost-label">Purchase Price:</span>
                      <span className="cost-value">₹{result.purchase_price_per_kg}/kg</span>
                    </div>
                    <div className="cost-row">
                      <span className="cost-label">Transport Cost:</span>
                      <span className="cost-value">₹{result.transport_cost_per_kg}/kg</span>
                    </div>
                    <div className="cost-row">
                      <span className="cost-label">Selling Price:</span>
                      <span className="cost-value">₹{result.selling_price_per_kg}/kg</span>
                    </div>
                    <div className="cost-row divider"></div>
                    <div className="cost-row total">
                      <span className="cost-label">Purchase Cost:</span>
                      <span className="cost-value">₹{result.purchase_cost.toFixed(2)}</span>
                    </div>
                    <div className="cost-row total">
                      <span className="cost-label">Transport Cost:</span>
                      <span className="cost-value">₹{result.transport_cost.toFixed(2)}</span>
                    </div>
                    <div className="cost-row total">
                      <span className="cost-label">Total Cost:</span>
                      <span className="cost-value">₹{result.total_cost.toFixed(2)}</span>
                    </div>
                    <div className="cost-row total">
                      <span className="cost-label">Selling Revenue:</span>
                      <span className="cost-value">₹{result.selling_price.toFixed(2)}</span>
                    </div>
                    <div className="cost-row divider"></div>
                    <div className={`cost-row profit ${result.profit >= 0 ? 'positive' : 'negative'}`}>
                      <span className="cost-label">Net Profit:</span>
                      <span className="cost-value">
                        ₹{result.profit.toFixed(2)}
                        <span className="profit-percentage">
                          ({result.profit_margin_percent >= 0 ? '+' : ''}{result.profit_margin_percent.toFixed(2)}%)
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="transport-details">
                    <div className="detail-item">
                      <div className="detail-icon">🚛</div>
                      <div>
                        <div className="detail-label">Transport Mode</div>
                        <div className="detail-value">{result.transport_mode}</div>
                      </div>
                    </div>
                    <div className="detail-item">
                      <div className="detail-icon">⏱️</div>
                      <div>
                        <div className="detail-label">Estimated Time</div>
                        <div className="detail-value">{result.estimated_time_hours} hours</div>
                      </div>
                    </div>
                  </div>

                  {result.profit < 0 && (
                    <div className="alert alert-warning">
                      ⚠️ Warning: This transaction will result in a loss. Consider finding a better price or reducing transport costs.
                    </div>
                  )}

                  {result.profit > 0 && (
                    <div className="alert alert-success">
                      ✅ This is a profitable transaction! Profit margin: {result.profit_margin_percent.toFixed(2)}%
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TransportCalculator;
