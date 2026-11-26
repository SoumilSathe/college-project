import React, { useState, useEffect } from 'react';
import API from '../../utils/api';

const statusColor = { Booked: '#f59e0b', Confirmed: '#22c55e', Completed: '#3b82f6', Cancelled: '#ef4444', 'No-Show': '#94a3b8' };
const statusBg = { Booked: '#fef3c7', Confirmed: '#dcfce7', Completed: '#dbeafe', Cancelled: '#fee2e2', 'No-Show': '#f1f5f9' };

const AdminAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    API.get('/admin/appointments').then(({ data }) => {
      setAppointments(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const filtered = appointments.filter(a => {
    const matchStatus = statusFilter === 'all' || a.status === statusFilter;
    const patientName = a.patient?.name?.toLowerCase() || '';
    const doctorName = a.doctor?.user?.name?.toLowerCase() || '';
    const matchSearch = patientName.includes(search.toLowerCase()) || doctorName.includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">All Appointments</h1>

        <div className="card" style={{ marginBottom: 20, display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
          <input className="form-control" placeholder="Search patient or doctor..." value={search}
            onChange={e => setSearch(e.target.value)} style={{ flex: 1, minWidth: 200 }} />
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['all', 'Booked', 'Confirmed', 'Completed', 'Cancelled', 'No-Show'].map(s => (
              <button key={s} onClick={() => setStatusFilter(s)}
                style={{ padding: '7px 14px', borderRadius: 20, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 12,
                  background: statusFilter === s ? '#2563eb' : '#e2e8f0', color: statusFilter === s ? 'white' : '#475569' }}>
                {s === 'all' ? 'All' : s}
              </button>
            ))}
          </div>
        </div>

        <p style={{ color: '#64748b', fontSize: 14, marginBottom: 12 }}>{filtered.length} appointment(s)</p>

        {loading ? <div className="spinner" /> : (
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Specialization</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr><td colSpan={7} style={{ textAlign: 'center', color: '#94a3b8', padding: 32 }}>No appointments found</td></tr>
                  ) : filtered.map(a => (
                    <tr key={a._id}>
                      <td><strong>{a.patient?.name}</strong><br /><span style={{ fontSize: 12, color: '#94a3b8' }}>{a.patient?.email}</span></td>
                      <td>{a.doctor?.user?.name}</td>
                      <td style={{ color: '#64748b', fontSize: 13 }}>{a.doctor?.specialization}</td>
                      <td style={{ fontWeight: 600 }}>{a.date}</td>
                      <td>{a.timeSlot}</td>
                      <td>
                        <span style={{ background: statusBg[a.status], color: statusColor[a.status], padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>
                          {a.status}
                        </span>
                      </td>
                      <td style={{ color: '#64748b', fontSize: 13, maxWidth: 160 }}>{a.reason || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminAppointments;
