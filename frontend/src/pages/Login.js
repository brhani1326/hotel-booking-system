import React, { useState } from 'react';
import './Login.css';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      if (username === 'admin' && password === 'admin123') {
        onLogin();
      } else {
        setError('Invalid username or password');
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="login-page">
      <div className="login-bg">
        <div className="bg-pattern"></div>
        <div className="bg-glow g1"></div>
        <div className="bg-glow g2"></div>
      </div>

      <div className="login-container">
        <div className="login-top">
          <div className="hotel-icon">🏨</div>
          <h1>Grand Hotel</h1>
          <p className="tagline">Staff Portal — Admin Access</p>
        </div>

        <div className="login-card">
          <h2>Sign In</h2>
          <p className="login-sub">Enter your credentials to continue</p>

          <form onSubmit={handleSubmit}>
            {error && <div className="login-error">⚠ {error}</div>}

            <div className="login-field">
              <label>Username</label>
              <input
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoFocus
              />
            </div>

            <div className="login-field">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? <span className="spinner"></span> : '🔑 Sign In'}
            </button>
          </form>

          <div className="login-divider"></div>

          <div className="login-features">
            <span>🛏 Rooms</span>
            <span>📋 Bookings</span>
            <span>👥 Guests</span>
          </div>

          <div className="login-hint">admin / admin123</div>
        </div>
      </div>
    </div>
  );
}

export default Login;
