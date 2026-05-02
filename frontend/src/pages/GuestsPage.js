import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API = axios.create({ baseURL: '/api' });
const empty = { name: '', phone: '', email: '', address: '', idProof: 'AADHAR', idNumber: '', nationality: 'Indian' };

export default function GuestsPage() {
  const [guests, setGuests] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [search, setSearch] = useState('');

  const load = () => API.get('/guests').then(r => setGuests(r.data));
  useEffect(() => { load(); }, []);

  const handleSearch = (e) => {
    const val = e.target.value; setSearch(val);
    if (val.trim()) API.get(`/guests/search?name=${val}`).then(r => setGuests(r.data));
    else load();
  };

  const openAdd = () => { setForm(empty); setEditing(null); setShowModal(true); };
  const openEdit = (g) => { setForm({ ...g }); setEditing(g.id); setShowModal(true); };
  const close = () => { setShowModal(false); setForm(empty); setEditing(null); };

  const handleSubmit = async () => {
    if (!form.name) return alert('Guest name is required');
    if (editing) await API.put(`/guests/${editing}`, form);
    else await API.post('/guests', form);
    close(); load();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this guest?')) { await API.delete(`/guests/${id}`); load(); }
  };

  const idBadge = (t) => {
    const colors = { AADHAR: '#1565c0', PAN: '#2e7d32', PASSPORT: '#b45309' };
    return { background: (colors[t] || '#666') + '18', color: colors[t] || '#666', padding: '2px 8px', borderRadius: 12, fontSize: 11, fontWeight: 600 };
  };

  return (
    <div>
      <div className="page-header">
        <h2>👥 Guest Directory</h2>
        <div style={{ display: 'flex', gap: 12 }}>
          <input className="search-bar" placeholder="🔍 Search guest..." value={search} onChange={handleSearch} />
          <button className="btn btn-primary" onClick={openAdd}>+ Add Guest</button>
        </div>
      </div>

      <div className="table-wrapper">
        {guests.length === 0 ? <div className="empty-state">No guests found.</div> : (
          <table>
            <thead><tr>
              <th>#</th><th>Name</th><th>Phone</th><th>Email</th>
              <th>Address</th><th>ID Proof</th><th>ID Number</th><th>Actions</th>
            </tr></thead>
            <tbody>
              {guests.map((g, i) => (
                <tr key={g.id}>
                  <td>{i + 1}</td>
                  <td><strong>{g.name}</strong></td>
                  <td>{g.phone}</td>
                  <td>{g.email}</td>
                  <td style={{ color: '#666' }}>{g.address}</td>
                  <td><span style={idBadge(g.idProof)}>{g.idProof}</span></td>
                  <td>{g.idNumber}</td>
                  <td style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => openEdit(g)}>✏️ Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(g.id)}>🗑️</button>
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
            <h3>{editing ? '✏️ Edit Guest' : '➕ Add Guest'}</h3>
            <div className="form-grid">
              <div className="form-group full"><label>Name *</label><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Guest name" /></div>
              <div className="form-group"><label>Phone</label><input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="9876543210" /></div>
              <div className="form-group"><label>Email</label><input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="guest@email.com" /></div>
              <div className="form-group full"><label>Address</label><input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} placeholder="City, State" /></div>
              <div className="form-group"><label>ID Proof</label>
                <select value={form.idProof} onChange={e => setForm({ ...form, idProof: e.target.value })}>
                  <option value="AADHAR">Aadhar Card</option><option value="PAN">PAN Card</option><option value="PASSPORT">Passport</option>
                </select>
              </div>
              <div className="form-group"><label>ID Number</label><input value={form.idNumber} onChange={e => setForm({ ...form, idNumber: e.target.value })} placeholder="ID number" /></div>
              <div className="form-group"><label>Nationality</label><input value={form.nationality} onChange={e => setForm({ ...form, nationality: e.target.value })} placeholder="Indian" /></div>
            </div>
            <div className="form-actions">
              <button className="btn btn-secondary" onClick={close}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSubmit}>{editing ? 'Update' : 'Add Guest'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
