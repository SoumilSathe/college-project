import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../utils/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [monthly, setMonthly] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      API.get('/admin/stats'),
      API.get('/admin/reports/monthly')
    ]).then(([s, m]) => {
      setStats(s.data);
      setMonthly(m.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="spinner" style={{ marginTop: 80 }} />;

  const statCards = [
    { icon: '🧑', label: 'Total Patients', value: stats?.totalPatients, color: '#22c55e' },
    { icon: '👨‍⚕️', label: 'Total Doctors', value: stats?.totalDoctors, color: '#f59e0b' },
    { icon: '📅', label: 'Total Appointments', value: stats?.totalAppointments, color: '#2563eb' },
    { icon: '📆', label: "Today's Appointments", value: stats?.todayAppointments, color: '#0ea5e9' },
    { icon: '✅', label: 'Completed', value: stats?.completed, color: '#16a34a' },
    { icon: '❌', label: 'Cancelled', value: stats?.cancelled, color: '#ef4444' },
    { icon: '🚫', label: 'No-Shows', value: stats?.noShows, color: '#94a3b8' },
    { icon: '📊', label: 'No-Show Rate', value: `${stats?.noShowRate}%`, color: '#7c3aed' },
  ];

  const maxTotal = Math.max(...monthly.map(m => m.total), 1);

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">🛡️ Admin Dashboard</h1>
        <p className="page-subtitle">System overview and analytics for CloudCare Scheduler</p>

        <div className="grid-4" style={{ marginBottom: 28 }}>
          {statCards.map(s => (
            <div key={s.label} style={{ background: 'white', borderRadius: 14, padding: '18px 20px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', borderLeft: `4px solid ${s.color}` }}>
              <div style={{ fontSize: 26 }}>{s.icon}</div>
              <div style={{ fontSize: 26, fontWeight: 800, color: '#0f172a', marginTop: 4 }}>{s.value ?? 0}</div>
              <div style={{ fontSize: 12, color: '#64748b', fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Quick links */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 32, flexWrap: 'wrap' }}>
          <Link to="/admin/users" className="btn btn-primary">👥 Manage Users</Link>
          <Link to="/admin/appointments" className="btn btn-outline">📋 All Appointments</Link>
          <Link to="/admin/specializations" className="btn btn-gray">🏷️ Specializations</Link>
        </div>

        {/* Monthly Chart */}
        <div className="card">
          <h2 style={{ fontWeight: 700, fontSize: 18, marginBottom: 24 }}>📊 Monthly Appointment Statistics</h2>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, height: 200, padding: '0 8px' }}>
            {monthly.map((m) => (
              <div key={m.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: '#2563eb' }}>{m.total}</div>
                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: 160, gap: 2 }}>
                  <div style={{ width: '100%', height: `${(m.completed / maxTotal) * 100}%`, background: '#22c55e', borderRadius: '4px 4px 0 0', minHeight: m.completed > 0 ? 4 : 0 }} title={`Completed: ${m.completed}`} />
                  <div style={{ width: '100%', height: `${(m.noShow / maxTotal) * 100}%`, background: '#ef4444', minHeight: m.noShow > 0 ? 4 : 0 }} title={`No-show: ${m.noShow}`} />
                  <div style={{ width: '100%', height: `${((m.total - m.completed - m.noShow) / maxTotal) * 100}%`, background: '#93c5fd', borderRadius: '0 0 4px 4px', minHeight: (m.total - m.completed - m.noShow) > 0 ? 4 : 0 }} />
                </div>
                <div style={{ fontSize: 10, color: '#94a3b8', transform: 'rotate(-30deg)', whiteSpace: 'nowrap', marginTop: 4 }}>{m.month.slice(5)}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 20, marginTop: 16, fontSize: 13, color: '#64748b', flexWrap: 'wrap' }}>
            <span><span style={{ display: 'inline-block', width: 12, height: 12, background: '#22c55e', borderRadius: 2, marginRight: 4 }}></span>Completed</span>
            <span><span style={{ display: 'inline-block', width: 12, height: 12, background: '#ef4444', borderRadius: 2, marginRight: 4 }}></span>No-Show</span>
            <span><span style={{ display: 'inline-block', width: 12, height: 12, background: '#93c5fd', borderRadius: 2, marginRight: 4 }}></span>Other</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
