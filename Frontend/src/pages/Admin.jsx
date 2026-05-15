import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export default function Admin() {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  
  const [flags, setFlags] = useState([]);
  const [newFlagKey, setNewFlagKey] = useState('');
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [editingFlagId, setEditingFlagId] = useState(null);
  const [editingFlagKey, setEditingFlagKey] = useState('');
  const [deletingFlagId, setDeletingFlagId] = useState(null);

  useEffect(() => {
    if (!token || role !== 'admin') {
      window.location.href = '/login';
    } else {
      fetchFlags();
    }
  }, [token, role]);

  const fetchFlags = async () => {
    try {
      const res = await axios.get(`${API_URL}/flags`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFlags(res.data);
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.clear();
        window.location.href = '/login';
      }
      setError('Failed to fetch flags');
    }
  };

  const handleCreateFlag = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    try {
      await axios.post(`${API_URL}/flags`, { feature_key: newFlagKey, is_enabled: false }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess('Feature flag created');
      setNewFlagKey('');
      fetchFlags();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create flag');
    }
  };

  const toggleFlag = async (id, currentStatus) => {
    setError(''); setSuccess('');
    try {
      await axios.put(`${API_URL}/flags/${id}`, { is_enabled: !currentStatus }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchFlags();
    } catch (err) {
      setError('Failed to toggle flag');
    }
  };

  const startEditFlag = (flag) => {
    setEditingFlagId(flag.id);
    setEditingFlagKey(flag.feature_key);
  };

  const saveEditFlag = async (id) => {
    if (!editingFlagKey || editingFlagKey.trim() === '') return;
    setError(''); setSuccess('');
    try {
      await axios.put(`${API_URL}/flags/${id}`, { feature_key: editingFlagKey }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchFlags();
      setSuccess('Feature flag updated successfully');
      setEditingFlagId(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update flag');
    }
  };

  const confirmDeleteFlag = async (id) => {
    setError(''); setSuccess('');
    try {
      await axios.delete(`${API_URL}/flags/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchFlags();
      setSuccess('Feature flag deleted successfully');
      setDeletingFlagId(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete flag');
    }
  };

  if (!token || role !== 'admin') return null;

  return (
    <div className="container">
      <div className="glass-card" style={{ maxWidth: '800px', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2>Feature Flags Management</h2>
        </div>
        
        {error && <div className="alert error">{error}</div>}
        {success && <div className="alert success">{success}</div>}

        <div style={{ background: 'rgba(15, 23, 42, 0.4)', padding: '1.5rem', borderRadius: '12px', marginBottom: '2rem' }}>
          <h3>Create Feature Flag</h3>
          <form onSubmit={handleCreateFlag} style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <input 
              type="text" 
              placeholder="Feature Key (e.g., new_dashboard)" 
              value={newFlagKey} 
              onChange={e => setNewFlagKey(e.target.value)} 
              required 
              style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', border: 'var(--glass-border)', background: 'transparent', color: 'white' }}
            />
            <button type="submit" className="btn" style={{ width: 'auto' }}>Create</button>
          </form>
        </div>

        <h3>Flags List</h3>
        <div className="list-container" style={{ marginTop: '1rem' }}>
          {flags.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>No feature flags found.</p> : null}
          {flags.map(flag => (
            <div key={flag.id} className="list-item">
              <div>
                {editingFlagId === flag.id ? (
                  <input 
                    value={editingFlagKey} 
                    onChange={e => setEditingFlagKey(e.target.value)}
                    style={{ padding: '0.25rem', color: 'black', borderRadius: '4px', border: '1px solid #ccc' }}
                  />
                ) : (
                  <strong>{flag.feature_key}</strong>
                )}
                <div style={{ marginTop: '0.5rem' }}>
                  <span className={`status-badge ${flag.is_enabled ? 'enabled' : 'disabled'}`}>
                    {flag.is_enabled ? 'ENABLED' : 'DISABLED'}
                  </span>
                </div>
              </div>
              <div className="actions">
                <button 
                  onClick={() => toggleFlag(flag.id, flag.is_enabled)} 
                  className={flag.is_enabled ? 'btn btn-danger' : 'btn btn-success'}
                >
                  {flag.is_enabled ? 'Disable' : 'Enable'}
                </button>
                
                {editingFlagId === flag.id ? (
                  <>
                    <button onClick={() => saveEditFlag(flag.id)} className="btn btn-success">Save</button>
                    <button onClick={() => setEditingFlagId(null)} className="btn" style={{ background: 'transparent', border: '1px solid var(--text-muted)' }}>Cancel</button>
                  </>
                ) : (
                  <button onClick={() => startEditFlag(flag)} className="btn" style={{ background: 'transparent', border: '1px solid var(--accent)', color: 'var(--accent)' }}>Edit</button>
                )}

                {deletingFlagId === flag.id ? (
                  <>
                    <button onClick={() => confirmDeleteFlag(flag.id)} className="btn btn-danger">Confirm</button>
                    <button onClick={() => setDeletingFlagId(null)} className="btn" style={{ background: 'transparent', border: '1px solid var(--text-muted)' }}>Cancel</button>
                  </>
                ) : (
                  <button onClick={() => setDeletingFlagId(flag.id)} className="btn btn-danger" style={{ background: 'transparent', border: '1px solid var(--danger)', color: 'var(--danger)' }}>
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
