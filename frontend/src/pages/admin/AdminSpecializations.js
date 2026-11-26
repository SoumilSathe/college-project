import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import API from '../../utils/api';

const AdminSpecializations = () => {
  const [specs, setSpecs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', description: '' });
  const [saving, setSaving] = useState(false);

  const fetchSpecs = () => {
    API.get('/admin/specializations').then(({ data }) => {
      setSpecs(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  };

  useEffect(() => { fetchSpecs(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) { toast.error('Name is required'); return; }
    setSaving(true);
    try {
      await API.post('/admin/specializations', form);
      toast.success('Specialization added!');
      setForm({ name: '', description: '' });
      fetchSpecs();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete specialization "${name}"?`)) return;
    try {
      await API.delete(`/admin/specializations/${id}`);
      toast.success('Deleted successfully');
      fetchSpecs();
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  const icons = { 'General Medicine': '🩺', 'Cardiology': '❤️', 'Dermatology': '🧴', 'Orthopedics': '🦴', 'Pediatrics': '👶', 'Gynecology': '👩‍⚕️', 'Neurology': '🧠', 'Ophthalmology': '👁️' };

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 860 }}>
        <h1 className="page-title">Manage Specializations</h1>

        {/* Add form */}
        <div className="card" style={{ marginBottom: 24 }}>
          <h2 style={{ fontWeight: 700, fontSize: 17, marginBottom: 16 }}>➕ Add New Specialization</h2>
          <form onSubmit={handleAdd}>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <input className="form-control" placeholder="Specialization name (e.g. Cardiology)" value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })} style={{ flex: 1, minWidth: 180 }} required />
              <input className="form-control" placeholder="Description (optional)" value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })} style={{ flex: 2, minWidth: 200 }} />
              <button className="btn btn-primary" type="submit" disabled={saving}>
                {saving ? 'Adding...' : '+ Add'}
              </button>
            </div>
          </form>
        </div>

        {/* List */}
        {loading ? <div className="spinner" /> : (
          <div className="grid-3">
            {specs.map(s => (
              <div key={s._id} style={{ background: 'white', borderRadius: 14, padding: 20, boxShadow: '0 2px 8px rgba(0,0,0,0.07)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: 28, marginBottom: 6 }}>{icons[s.name] || '🏥'}</div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{s.name}</div>
                  {s.description && <div style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>{s.description}</div>}
                </div>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(s._id, s.name)}>✕</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminSpecializations;
