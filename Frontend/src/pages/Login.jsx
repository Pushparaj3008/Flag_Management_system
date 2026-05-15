import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export default function Login() {
  const [isLoginTab, setIsLoginTab] = useState(true);
  const [role, setRole] = useState('user'); // super_admin, admin, user
  const [orgs, setOrgs] = useState([]);
  const [formData, setFormData] = useState({ username: '', password: '', org_id: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchPublicOrgs();
  }, []);

  // clear role if super_admin is selected for signup
  useEffect(() => {
    if (!isLoginTab && role === 'super_admin') {
      setRole('user');
    }
  }, [isLoginTab, role]);

  const fetchPublicOrgs = async () => {
    try {
      const res = await axios.get(`${API_URL}/public/organizations`);
      setOrgs(res.data);
      if (res.data.length > 0) setFormData(prev => ({ ...prev, org_id: res.data[0].id }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    try {
      if (isLoginTab) {
        let endpoint = '';
        if (role === 'super_admin') endpoint = '/super-admin/login';
        else if (role === 'admin') endpoint = '/admin/login';
        else endpoint = '/user/login';

        const res = await axios.post(`${API_URL}${endpoint}`, { username: formData.username, password: formData.password });
        
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('role', res.data.role);
        
        if (res.data.role === 'super_admin') window.location.href = '/super-admin';
        else if (res.data.role === 'admin') window.location.href = '/admin';
        else window.location.href = '/user';

      } else {
        let endpoint = role === 'admin' ? '/admin/signup' : '/user/signup';
        await axios.post(`${API_URL}${endpoint}`, formData);
        setSuccess('Signup successful! You can now log in.');
        setIsLoginTab(true);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Authentication failed');
    }
  };

  return (
    <div className="container">
      <div className="glass-card">
        <div className="tabs">
          <div className={`tab ${isLoginTab ? 'active' : ''}`} onClick={() => setIsLoginTab(true)}>Login</div>
          <div className={`tab ${!isLoginTab ? 'active' : ''}`} onClick={() => setIsLoginTab(false)}>Sign Up</div>
        </div>
        
        {error && <div className="alert error">{error}</div>}
        {success && <div className="alert success">{success}</div>}
        
        <form onSubmit={handleAuth}>
          <div className="form-group">
            <label>Role</label>
            <select value={role} onChange={e => setRole(e.target.value)}>
              {isLoginTab && <option value="super_admin">Super Admin</option>}
              <option value="admin">Organization Admin</option>
              <option value="user">End User</option>
            </select>
          </div>

          {!isLoginTab && (
            <div className="form-group">
              <label>Organization</label>
              <select 
                value={formData.org_id} 
                onChange={e => setFormData({...formData, org_id: e.target.value})} 
                required
              >
                {orgs.map(org => (
                  <option key={org.id} value={org.id}>{org.name}</option>
                ))}
              </select>
            </div>
          )}

          <div className="form-group">
            <label>Username</label>
            <input type="text" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} required />
          </div>
          <button type="submit" className="btn">{isLoginTab ? 'Login' : 'Sign Up'}</button>
        </form>
      </div>
    </div>
  );
}
