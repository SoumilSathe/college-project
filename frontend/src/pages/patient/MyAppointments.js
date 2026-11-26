import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../../utils/api';

const statusColor = { Booked: '#f59e0b', Confirmed: '#22c55e', Completed: '#3b82f6', Cancelled: '#ef4444', 'No-Show': '#94a3b8' };
const statusBg = { Booked: '#fef3c7', Confirmed: '#dcfce7', Completed: '#dbeafe', Cancelled: '#fee2e2', 'No-Show': '#f1f5f9' };

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const fetchAppointments = () => {
    API.get('/appointments/my').then(({ data }) => {
      setAppointments(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  };

  useEffect(() => { fetchAppointments(); }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this appointment?')) return;
    try {
      await API.put(`/appointments/${id}/cancel`);
      toast.success('Appointment cancelled');
      fetchAppointments();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel');
    }
  };

  const today = new Date().toISOString().split('T')[0];
  const filtered = appointments.filter(a => {
    if (filter === 'upcoming') return a.date >= today && ['Booked', 'Confirmed'].includes(a.status);
    if (filter === 'past') return a.date < today || ['Completed', 'Cancelled', 'No-Show'].includes(a.status);
    return true;
  });

  return (
    <div className="page">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <h1 className="page-title" style={{ marginBottom: 0 }}>My Appointments</h1>
          <Link to="/patient/search" className="btn btn-primary">+ Book New</Link>
        </div>

        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          {['all', 'upcoming', 'past'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{ padding: '8px 20px', borderRadius: 20, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14,
                background: filter === f ? '#2563eb' : '#e2e8f0', color: filter === f ? 'white' : '#475569' }}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {loading ? <div className="spinner" /> :
          filtered.length === 0 ? (
            <div className="empty-state">
              <p style={{ fontSize: 40 }}>📅</p>
              <p>No appointments found.</p>
              <Link to="/patient/search" className="btn btn-primary" style={{ marginTop: 16 }}>Find a Doctor</Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {filtered.map(appt => (
                <div key={appt._id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                  <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                    <div style={{ width: 52, height: 52, background: '#dbeafe', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>👨‍⚕️</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 16 }}>{appt.doctor?.user?.name}</div>
                      <div style={{ fontSize: 13, color: '#64748b' }}>{appt.doctor?.specialization}</div>
                      <div style={{ fontSize: 13, color: '#94a3b8', marginTop: 2 }}>📅 {appt.date} &nbsp; ⏰ {appt.timeSlot}</div>
                      {appt.reason && <div style={{ fontSize: 13, color: '#475569', marginTop: 2 }}>📝 {appt.reason}</div>}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                    <span style={{ background: statusBg[appt.status], color: statusColor[appt.status], padding: '5px 14px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>
                      {appt.status}
                    </span>
                    {['Booked', 'Confirmed'].includes(appt.status) && appt.date >= today && (
                      <button className="btn btn-danger btn-sm" onClick={() => handleCancel(appt._id)}>Cancel</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )
        }
      </div>
    </div>
  );
};

export default MyAppointments;
