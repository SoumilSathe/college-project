import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import API from '../../utils/api';

const StatCard = ({ icon, label, value, color }) => (
  <div style={{ background: 'white', borderRadius: 14, padding: '20px 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', borderLeft: `4px solid ${color}`, display: 'flex', alignItems: 'center', gap: 16 }}>
    <div style={{ fontSize: 32 }}>{icon}</div>
    <div>
      <div style={{ fontSize: 26, fontWeight: 800, color: '#0f172a' }}>{value}</div>
      <div style={{ fontSize: 13, color: '#64748b', fontWeight: 500 }}>{label}</div>
    </div>
  </div>
);

const PatientDashboard = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/appointments/my').then(({ data }) => {
      setAppointments(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const today = new Date().toISOString().split('T')[0];
  const upcoming = appointments.filter(a => a.date >= today && ['Booked', 'Confirmed'].includes(a.status));
  const past = appointments.filter(a => a.status === 'Completed');
  const cancelled = appointments.filter(a => a.status === 'Cancelled');

  const statusColor = { Booked: '#f59e0b', Confirmed: '#22c55e', Completed: '#3b82f6', Cancelled: '#ef4444', 'No-Show': '#94a3b8' };
  const statusBg = { Booked: '#fef3c7', Confirmed: '#dcfce7', Completed: '#dbeafe', Cancelled: '#fee2e2', 'No-Show': '#f1f5f9' };

  return (
    <div className="page">
      <div className="container">
        <div style={{ marginBottom: 28 }}>
          <h1 className="page-title" style={{ marginBottom: 4 }}>👋 Welcome, {user?.name}</h1>
          <p className="page-subtitle">Manage your health appointments from your dashboard.</p>
        </div>

        <div className="grid-4" style={{ marginBottom: 32 }}>
          <StatCard icon="📅" label="Upcoming" value={upcoming.length} color="#2563eb" />
          <StatCard icon="✅" label="Completed" value={past.length} color="#22c55e" />
          <StatCard icon="❌" label="Cancelled" value={cancelled.length} color="#ef4444" />
          <StatCard icon="📋" label="Total Booked" value={appointments.length} color="#f59e0b" />
        </div>

        {/* Quick Actions */}
        <div style={{ display: 'flex', gap: 14, marginBottom: 32, flexWrap: 'wrap' }}>
          <Link to="/patient/search" className="btn btn-primary btn-lg">🔍 Find a Doctor</Link>
          <Link to="/patient/appointments" className="btn btn-outline btn-lg">📋 View All Appointments</Link>
          <Link to="/patient/profile" className="btn btn-gray btn-lg">👤 My Profile</Link>
        </div>

        {/* Upcoming appointments */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700 }}>Upcoming Appointments</h2>
            <Link to="/patient/appointments" style={{ color: '#2563eb', fontSize: 14, fontWeight: 600 }}>View All →</Link>
          </div>

          {loading ? <div className="spinner" /> :
            upcoming.length === 0 ? (
              <div className="empty-state">
                <p>📅</p>
                <p>No upcoming appointments</p>
                <Link to="/patient/search" className="btn btn-primary" style={{ marginTop: 16 }}>Book an Appointment</Link>
              </div>
            ) : (
              upcoming.slice(0, 5).map(appt => (
                <div key={appt._id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderBottom: '1px solid #f1f5f9' }}>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                    <div style={{ width: 46, height: 46, background: '#dbeafe', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>👨‍⚕️</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>Dr. {appt.doctor?.user?.name}</div>
                      <div style={{ fontSize: 13, color: '#64748b' }}>{appt.doctor?.specialization}</div>
                      <div style={{ fontSize: 13, color: '#94a3b8' }}>{appt.date} at {appt.timeSlot}</div>
                    </div>
                  </div>
                  <span style={{ background: statusBg[appt.status], color: statusColor[appt.status], padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>
                    {appt.status}
                  </span>
                </div>
              ))
            )
          }
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
