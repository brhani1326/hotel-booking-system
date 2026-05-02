import React, { useEffect, useState } from 'react';
import { getRooms, createRoom, updateRoom, deleteRoom } from '../api/api';

const empty = { roomNumber: '', type: 'SINGLE', pricePerNight: '', status: 'AVAILABLE', floor: '', description: '' };

const statusBadge = (s) => {
  if (s === 'AVAILABLE') return <span className="badge badge-available">Available</span>;
  if (s === 'BOOKED') return <span className="badge badge-booked">Booked</span>;
  return <span className="badge badge-maintenance">Maintenance</span>;
};

export default function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);

  const load = () => getRooms().then(r => setRooms(r.data));
  useEffect(() => { load(); }, []);

  const openAdd = () => { setForm(empty); setEditing(null); setShowModal(true); };
  const openEdit = (room) => { setForm({ ...room }); setEditing(room.id); setShowModal(true); };
  const close = () => { setShowModal(false); setForm(empty); setEditing(null); };

  const handleSubmit = async () => {
    if (!form.roomNumber || !form.type) return alert('Room number and type are required');
    if (editing) await updateRoom(editing, form);
    else await createRoom(form);
    close(); load();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this room?')) { await deleteRoom(id); load(); }
  };

  return (
    <div>
      <div className="page-header">
        <h2>🛏️ Rooms</h2>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Room</button>
      </div>

      <div className="table-wrapper">
        {rooms.length === 0 ? <div className="empty-state">No rooms found.</div> : (
          <table>
            <thead><tr>
              <th>#</th><th>Room No</th><th>Type</th><th>Floor</th>
              <th>Price/Night (₹)</th><th>Status</th><th>Description</th><th>Actions</th>
            </tr></thead>
            <tbody>
              {rooms.map((room, i) => (
                <tr key={room.id}>
                  <td>{i + 1}</td>
                  <td><strong>{room.roomNumber}</strong></td>
                  <td>{room.type}</td>
                  <td>Floor {room.floor}</td>
                  <td>₹{room.pricePerNight?.toLocaleString()}</td>
                  <td>{statusBadge(room.status)}</td>
                  <td style={{maxWidth: 180, color:'#666'}}>{room.description}</td>
                  <td style={{display:'flex', gap:6}}>
                    <button className="btn btn-secondary btn-sm" onClick={() => openEdit(room)}>✏️ Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(room.id)}>🗑️</button>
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
            <h3>{editing ? '✏️ Edit Room' : '➕ Add Room'}</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Room Number *</label>
                <input value={form.roomNumber} onChange={e => setForm({...form, roomNumber: e.target.value})} placeholder="e.g. 101" />
              </div>
              <div className="form-group">
                <label>Type *</label>
                <select value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
                  <option value="SINGLE">Single</option>
                  <option value="DOUBLE">Double</option>
                  <option value="DELUXE">Deluxe</option>
                  <option value="SUITE">Suite</option>
                </select>
              </div>
              <div className="form-group">
                <label>Price per Night (₹)</label>
                <input type="number" value={form.pricePerNight} onChange={e => setForm({...form, pricePerNight: e.target.value})} placeholder="2500" />
              </div>
              <div className="form-group">
                <label>Floor</label>
                <input type="number" value={form.floor} onChange={e => setForm({...form, floor: e.target.value})} placeholder="1" />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
                  <option value="AVAILABLE">Available</option>
                  <option value="BOOKED">Booked</option>
                  <option value="MAINTENANCE">Maintenance</option>
                </select>
              </div>
              <div className="form-group full">
                <label>Description</label>
                <input value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Room description..." />
              </div>
            </div>
            <div className="form-actions">
              <button className="btn btn-secondary" onClick={close}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSubmit}>{editing ? 'Update' : 'Add Room'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
