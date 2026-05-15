import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export default function User() {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  
  const [featureKey, setFeatureKey] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token || role !== 'user') {
      window.location.href = '/login';
    }
  }, [token, role]);

  const handleCheckFlag = async (e) => {
    e.preventDefault();
    setError(''); setResult(null);
    try {
      const res = await axios.post(`${API_URL}/flags/check`, { feature_key: featureKey }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setResult(res.data);
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.clear();
        window.location.href = '/login';
      }
      setError(err.response?.data?.error || 'Failed to check feature flag');
    }
  };

  if (!token || role !== 'user') return null;

  return (
    <div className="container">
      <div className="glass-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2>Check Feature Flag</h2>
        </div>
        
        {error && <div className="alert error">{error}</div>}
        
        <form onSubmit={handleCheckFlag}>
          <div className="form-group">
            <label>Feature Key</label>
            <input 
              type="text" 
              value={featureKey} 
              onChange={e => setFeatureKey(e.target.value)} 
              placeholder="e.g., dark_mode"
              required 
            />
          </div>
          <button type="submit" className="btn">Check Status</button>
        </form>

        {result && (
          <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(15, 23, 42, 0.6)', borderRadius: '8px', border: 'var(--glass-border)', textAlign: 'center' }}>
            <h4 style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>Result for "{result.feature_key}"</h4>
            {result.exists ? (
              <span className={`status-badge ${result.is_enabled ? 'enabled' : 'disabled'}`} style={{ fontSize: '1.2rem', padding: '0.5rem 1.5rem' }}>
                {result.is_enabled ? 'ENABLED' : 'DISABLED'}
              </span>
            ) : (
              <span className="status-badge disabled" style={{ fontSize: '1rem', padding: '0.5rem 1.5rem', background: 'rgba(239, 68, 68, 0.2)', color: '#fca5a5' }}>
                NOT FOUND
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
