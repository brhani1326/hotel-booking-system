import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import RoomsPage from './pages/RoomsPage';
import BookingsPage from './pages/BookingsPage';
import GuestsPage from './pages/GuestsPage';
import Login from './pages/Login';

function Navbar({ onLogout }) {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? 'active' : '';
  return (
    <nav className="navbar">
      <div className="navbar-brand">🏨 Grand Hotel</div>
      <div className="navbar-links">
        <Link to="/" className={isActive('/')}>Dashboard</Link>
        <Link to="/rooms" className={isActive('/rooms')}>Rooms</Link>
        <Link to="/bookings" className={isActive('/bookings')}>Bookings</Link>
        <Link to="/guests" className={isActive('/guests')}>Guests</Link>
        <button onClick={onLogout} style={{
          background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white',
          padding: '6px 16px', borderRadius: '20px', cursor: 'pointer',
          fontSize: '0.9rem', fontWeight: '600'
        }}>Logout</button>
      </div>
    </nav>
  );
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <Router>
      <Navbar onLogout={() => setIsLoggedIn(false)} />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/bookings" element={<BookingsPage />} />
          <Route path="/guests" element={<GuestsPage />} />
        </Routes>
      </div>
    </Router>
  );
}
