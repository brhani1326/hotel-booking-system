import React, { useEffect, useState } from 'react';
import { getBookings, createBooking, updateBooking, deleteBooking, searchBookings, getAvailableRooms } from '../api/api';

const empty = { guestName: '', guestPhone: '', guestEmail: '', room: { id: '' }, checkIn: '', checkOut: '', nights: '', totalAmount: '', status: 'CONFIRMED' };

const statusBadge = (s) => {
  const map = {
    CONFIRMED: <span className="badge badge-confirmed">Confirmed</span>,
    CHECKED_IN: <span className="badge badge-checkedin">Checked In</span>,
    CHECKED_OUT: <span className="badge badge-checkedout">Checked Out</span>,
    CANCELLED: <span className="badge badge-cancelled">Cancelled</span>,
  };
  return map[s] || <span className="badge">{s}</span>;
};

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [availableRooms, setAvailableRooms] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [search, setSearch] = useState('');

  const load = () => getBookings().then(r => setBookings(r.data));
  const loadRooms = () => getAvailableRooms().then(r => setAvailableRooms(r.data));

  useEffect(() => { load(); loadRooms(); }, []);

  const handleSearch = (e) => {
    const val = e.target.value; setSearch(val);
    if (val.trim()) searchBookings(val).then(r => setBookings(r.data));
    else load();
  };

  const openAdd = () => { setForm(empty); setEditing(null); loadRooms(); setShowModal(true); };
  const openEdit = (b) => { setForm({ ...b, room: { id: b.room?.id } }); setEditing(b.id); setShowModal(true); };
  const close = () => { setShowModal(false); setForm(empty); setEditing(null); };

  const handleSubmit = async () => {
    if (!form.guestName || !form.room?.id) return alert('Guest name and room are required');
    const payload = { ...form, room: { id: parseInt(form.room.id) } };
    if (editing) await updateBooking(editing, payload);
    else await createBooking(payload);
    close(); load(); loadRooms();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this booking?')) { await deleteBooking(id); load(); loadRooms(); }
  };

  return (
    <div>
      <div className="page-header">
        <h2>📋 Bookings</h2>
        <div style={{display:'flex', gap:12}}>
          <input className="search-bar" placeholder="🔍 Search guest..." value={search} onChange={handleSearch} />
          <button className="btn btn-primary" onClick={openAdd}>+ New Booking</button>
        </div>
      </div>

      <div className="table-wrapper">
        {bookings.length === 0 ? <div className="empty-state">No bookings found.</div> : (
          <table>
            <thead><tr>
              <th>#</th><th>Guest</th><th>Phone</th><th>Room</th>
              <th>Check In</th><th>Check Out</th><th>Nights</th><th>Total (₹)</th><th>Status</th><th>Actions</th>
            </tr></thead>
            <tbody>
              {bookings.map((b, i) => (
                <tr key={b.id}>
                  <td>{i + 1}</td>
                  <td><strong>{b.guestName}</strong></td>
                  <td>{b.guestPhone}</td>
                  <td>Room {b.room?.roomNumber} ({b.room?.type})</td>
                  <td>{b.checkIn}</td>
                  <td>{b.checkOut}</td>
                  <td>{b.nights}</td>
                  <td>₹{b.totalAmount?.toLocaleString()}</td>
                  <td>{statusBadge(b.status)}</td>
                  <td style={{display:'flex', gap:6}}>
                    <button className="btn btn-secondary btn-sm" onClick={() => openEdit(b)}>✏️</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(b.id)}>🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{editing ? '✏️ Edit Booking' : '➕ New Booking'}</h3>
            <div className="form-grid">
              <div className="form-group full">
                <label>Guest Name *</label>
                <input value={form.guestName} onChange={e => setForm({...form, guestName: e.target.value})} placeholder="e.g. Arjun Mehta" />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input value={form.guestPhone} onChange={e => setForm({...form, guestPhone: e.target.value})} placeholder="9876543210" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input value={form.guestEmail} onChange={e => setForm({...form, guestEmail: e.target.value})} placeholder="guest@email.com" />
              </div>
              {!editing && (
                <div className="form-group full">
                  <label>Room *</label>
                  <select value={form.room?.id} onChange={e => setForm({...form, room: { id: e.target.value }})}>
                    <option value="">Select available room</option>
                    {availableRooms.map(r => (
                      <option key={r.id} value={r.id}>Room {r.roomNumber} — {r.type} — ₹{r.pricePerNight}/night</option>
                    ))}
                  </select>
                </div>
              )}
              <div className="form-group">
                <label>Check In</label>
                <input type="date" value={form.checkIn} onChange={e => setForm({...form, checkIn: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Check Out</label>
                <input type="date" value={form.checkOut} onChange={e => setForm({...form, checkOut: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Nights</label>
                <input type="number" value={form.nights} onChange={e => setForm({...form, nights: e.target.value})} placeholder="2" />
              </div>
              <div className="form-group">
                <label>Total Amount (₹)</label>
                <input type="number" value={form.totalAmount} onChange={e => setForm({...form, totalAmount: e.target.value})} placeholder="5000" />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
                  <option value="CONFIRMED">Confirmed</option>
                  <option value="CHECKED_IN">Checked In</option>
                  <option value="CHECKED_OUT">Checked Out</option>
                  <option value="CANCELLED">Cancelled</option>
                </select>
              </div>
            </div>
            <div className="form-actions">
              <button className="btn btn-secondary" onClick={close}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSubmit}>{editing ? 'Update' : 'Book Now'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
