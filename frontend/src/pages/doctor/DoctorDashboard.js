import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import API from '../../utils/api';

const DoctorDashboard = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/doctors/my/appointments').then(({ data }) => {
      setAppointments(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const today = new Date().toISOString().split('T')[0];
  const todayAppts = appointments.filter(a => a.date === today);
  const upcoming = appointments.filter(a => a.date >= today && ['Booked', 'Confirmed'].includes(a.status));
  const completed = appointments.filter(a => a.status === 'Completed');
  const noShows = appointments.filter(a => a.status === 'No-Show');

  const statusColor = { Booked: '#f59e0b', Confirmed: '#22c55e', Completed: '#3b82f6', Cancelled: '#ef4444', 'No-Show': '#94a3b8' };
  const statusBg = { Booked: '#fef3c7', Confirmed: '#dcfce7', Completed: '#dbeafe', Cancelled: '#fee2e2', 'No-Show': '#f1f5f9' };

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">👨‍⚕️ Doctor Dashboard</h1>
        <p className="page-subtitle">Welcome, {user?.name}</p>

        <div className="grid-4" style={{ marginBottom: 28 }}>
          {[
            { icon: '📅', label: "Today's Appointments", value: todayAppts.length, color: '#2563eb' },
            { icon: '⏳', label: 'Upcoming', value: upcoming.length, color: '#f59e0b' },
            { icon: '✅', label: 'Completed', value: completed.length, color: '#22c55e' },
            { icon: '🚫', label: 'No-Shows', value: noShows.length, color: '#ef4444' },
          ].map(s => (
            <div key={s.label} style={{ background: 'white', borderRadius: 14, padding: '20px 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', borderLeft: `4px solid ${s.color}` }}>
              <div style={{ fontSize: 28 }}>{s.icon}</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: '#0f172a', marginTop: 4 }}>{s.value}</div>
              <div style={{ fontSize: 13, color: '#64748b' }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 12, marginBottom: 28, flexWrap: 'wrap' }}>
          <Link to="/doctor/appointments" className="btn btn-primary">📋 All Appointments</Link>
          <Link to="/doctor/schedule" className="btn btn-outline">📅 Manage Schedule</Link>
          <Link to="/doctor/profile" className="btn btn-gray">👤 Profile</Link>
        </div>

        {/* Today's schedule */}
        <div className="card">
          <h2 style={{ fontWeight: 700, fontSize: 18, marginBottom: 20 }}>📅 Today's Schedule ({today})</h2>
          {loading ? <div className="spinner" /> :
            todayAppts.length === 0 ? (
              <div className="empty-state"><p>No appointments scheduled for today.</p></div>
            ) : (
              todayAppts.map(appt => (
                <div key={appt._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f1f5f9', flexWrap: 'wrap', gap: 10 }}>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                    <div style={{ width: 46, height: 46, background: '#f0fdf4', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>🧑</div>
                    <div>
                      <div style={{ fontWeight: 700 }}>{appt.patient?.name}</div>
                      <div style={{ fontSize: 13, color: '#94a3b8' }}>⏰ {appt.timeSlot}</div>
                      {appt.reason && <div style={{ fontSize: 13, color: '#64748b' }}>📝 {appt.reason}</div>}
                    </div>
                  </div>
                  <span style={{ background: statusBg[appt.status], color: statusColor[appt.status], padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>{appt.status}</span>
                </div>
              ))
            )
          }
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
