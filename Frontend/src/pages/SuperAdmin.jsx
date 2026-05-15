import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export default function SuperAdmin() {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  
  const [orgs, setOrgs] = useState([]);
  const [newOrgName, setNewOrgName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [editingOrgId, setEditingOrgId] = useState(null);
  const [editingOrgName, setEditingOrgName] = useState('');
  const [deletingOrgId, setDeletingOrgId] = useState(null);

  useEffect(() => {
    if (!token || role !== 'super_admin') {
      window.location.href = '/login';
    } else {
      fetchOrgs();
    }
  }, [token, role]);

  const fetchOrgs = async () => {
    try {
      const res = await axios.get(`${API_URL}/organizations`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrgs(res.data);
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.clear();
        window.location.href = '/login';
      }
      setError('Failed to fetch organizations');
    }
  };

  const handleCreateOrg = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    try {
      await axios.post(`${API_URL}/organizations`, { name: newOrgName }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess('Organization created successfully');
      setNewOrgName('');
      fetchOrgs();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create organization');
    }
  };

  const startEditOrg = (org) => {
    setEditingOrgId(org.id);
    setEditingOrgName(org.name);
  };

  const saveEditOrg = async (id) => {
    if (!editingOrgName || editingOrgName.trim() === '') return;
    setError(''); setSuccess('');
    try {
      await axios.put(`${API_URL}/organizations/${id}`, { name: editingOrgName }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchOrgs();
      setSuccess('Organization updated successfully');
      setEditingOrgId(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update organization');
    }
  };

  const confirmDeleteOrg = async (id) => {
    setError(''); setSuccess('');
    try {
      await axios.delete(`${API_URL}/organizations/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchOrgs();
      setSuccess('Organization deleted successfully');
      setDeletingOrgId(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete organization');
    }
  };

  if (!token || role !== 'super_admin') return null;

  return (
    <div className="container">
      <div className="glass-card" style={{ maxWidth: '800px', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2>Super Admin Dashboard</h2>
        </div>
        
        {error && <div className="alert error">{error}</div>}
        {success && <div className="alert success">{success}</div>}

        <div style={{ background: 'rgba(15, 23, 42, 0.4)', padding: '1.5rem', borderRadius: '12px', marginBottom: '2rem' }}>
          <h3>Create Organization</h3>
          <form onSubmit={handleCreateOrg} style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <input 
              type="text" 
              placeholder="Organization Name" 
              value={newOrgName} 
              onChange={e => setNewOrgName(e.target.value)} 
              required 
              style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', border: 'var(--glass-border)', background: 'transparent', color: 'white' }}
            />
            <button type="submit" className="btn" style={{ width: 'auto' }}>Create</button>
          </form>
        </div>

        <h3>Organizations List</h3>
        <div className="list-container" style={{ marginTop: '1rem' }}>
          {orgs.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>No organizations found.</p> : null}
          {orgs.map(org => (
            <div key={org.id} className="list-item">
              <div>
                {editingOrgId === org.id ? (
                  <input 
                    value={editingOrgName} 
                    onChange={e => setEditingOrgName(e.target.value)}
                    style={{ padding: '0.25rem', color: 'black', borderRadius: '4px', border: '1px solid #ccc' }}
                  />
                ) : (
                  <strong>{org.name}</strong>
                )}
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>ID: {org.id} | Created: {new Date(org.created_at).toLocaleDateString()}</div>
              </div>
              <div className="actions">
                {editingOrgId === org.id ? (
                  <>
                    <button onClick={() => saveEditOrg(org.id)} className="btn btn-success">Save</button>
                    <button onClick={() => setEditingOrgId(null)} className="btn" style={{ background: 'transparent', border: '1px solid var(--text-muted)' }}>Cancel</button>
                  </>
                ) : (
                  <button onClick={() => startEditOrg(org)} className="btn" style={{ background: 'transparent', border: '1px solid var(--accent)', color: 'var(--accent)' }}>Edit</button>
                )}

                {deletingOrgId === org.id ? (
                  <>
                    <button onClick={() => confirmDeleteOrg(org.id)} className="btn btn-danger">Confirm Delete</button>
                    <button onClick={() => setDeletingOrgId(null)} className="btn" style={{ background: 'transparent', border: '1px solid var(--text-muted)' }}>Cancel</button>
                  </>
                ) : (
                  <button onClick={() => setDeletingOrgId(org.id)} className="btn btn-danger" style={{ background: 'transparent', border: '1px solid var(--danger)', color: 'var(--danger)' }}>Delete</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
