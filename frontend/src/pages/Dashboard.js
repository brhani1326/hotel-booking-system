import React, { useEffect, useState } from 'react';
import { getRoomStats, getBookingStats, getRooms } from '../api/api';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const API = axios.create({ baseURL: '/api' });
const COLORS = ['#b45309', '#1565c0', '#2e7d32', '#c62828'];

export default function Dashboard() {
  const [roomStats, setRoomStats] = useState({ total: 0, available: 0, booked: 0, maintenance: 0 });
  const [bookingStats, setBookingStats] = useState({ total: 0, confirmed: 0 });
  const [guestCount, setGuestCount] = useState(0);
  const [typeData, setTypeData] = useState([]);

  useEffect(() => {
    getRoomStats().then(r => setRoomStats(r.data));
    getBookingStats().then(r => setBookingStats(r.data));
    API.get('/guests/count').then(r => setGuestCount(r.data));
    getRooms().then(r => {
      const map = {};
      r.data.forEach(room => { map[room.type] = (map[room.type] || 0) + 1; });
      setTypeData(Object.entries(map).map(([name, count]) => ({ name, count })));
    });
  }, []);

  return (
    <div>
      <div className="page-header"><h2>📊 Dashboard</h2></div>
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
        <div className="stat-card"><div className="stat-icon">🏨</div><div className="stat-number">{roomStats.total}</div><div className="stat-label">Total Rooms</div></div>
        <div className="stat-card"><div className="stat-icon">✅</div><div className="stat-number" style={{color:'#2e7d32'}}>{roomStats.available}</div><div className="stat-label">Available</div></div>
        <div className="stat-card"><div className="stat-icon">🛏️</div><div className="stat-number" style={{color:'#e65100'}}>{roomStats.booked}</div><div className="stat-label">Booked</div></div>
        <div className="stat-card"><div className="stat-icon">📋</div><div className="stat-number">{bookingStats.total}</div><div className="stat-label">Total Bookings</div></div>
        <div className="stat-card"><div className="stat-icon">👥</div><div className="stat-number">{guestCount}</div><div className="stat-label">Guests</div></div>
      </div>

      <div className="charts-row">
        <div className="chart-section">
          <h3>Rooms by Type</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={typeData}>
              <XAxis dataKey="name" /><YAxis allowDecimals={false} /><Tooltip />
              <Bar dataKey="count" fill="#b45309" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-section">
          <h3>Room Status</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={[
                { name: 'Available', value: roomStats.available },
                { name: 'Booked', value: roomStats.booked },
                { name: 'Maintenance', value: roomStats.maintenance }
              ]} dataKey="value" cx="50%" cy="50%" outerRadius={80} label>
                {[0,1,2].map(i => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Legend /><Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
