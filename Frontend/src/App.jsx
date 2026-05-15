import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import SuperAdmin from './pages/SuperAdmin';
import Admin from './pages/Admin';
import User from './pages/User';
import Login from './pages/Login';
import './index.css';

function Navigation() {
  const location = useLocation();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  
  return (
    <nav>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h1>FlagFlow</h1>
      </Link>
      <div className="links">
        {token ? (
          <>
            {role === 'super_admin' && <Link to="/super-admin" className={location.pathname === '/super-admin' ? 'active' : ''}>Dashboard</Link>}
            {role === 'admin' && <Link to="/admin" className={location.pathname === '/admin' ? 'active' : ''}>Dashboard</Link>}
            {role === 'user' && <Link to="/user" className={location.pathname === '/user' ? 'active' : ''}>Portal</Link>}
            <button 
              onClick={() => { localStorage.clear(); window.location.href='/login'; }} 
              style={{ background: 'transparent', border: 'none', color: 'var(--danger)', cursor: 'pointer', fontWeight: '500', fontSize: '1rem' }}
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className={location.pathname === '/login' ? 'active' : ''}>Login</Link>
        )}
      </div>
    </nav>
  );
}

function Home() {
  return (
    <div className="container" style={{ justifyContent: 'center' }}>
      <div className="home-hero">
        <h1>Feature Flag Management</h1>
        <p>A multi-tenant SaaS for controlling and rolling out features securely.</p>
        
        <div className="portal-links">
          <Link to="/login" className="portal-card">
            <h3>Get Started</h3>
            <p>Login or create an account to manage and check feature flags.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/super-admin" element={<SuperAdmin />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/user" element={<User />} />
      </Routes>
    </Router>
  );
}

export default App;
