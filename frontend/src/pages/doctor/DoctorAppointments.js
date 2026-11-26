import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import API from '../../utils/api';

const statusColor = { Booked: '#f59e0b', Confirmed: '#22c55e', Completed: '#3b82f6', Cancelled: '#ef4444', 'No-Show': '#94a3b8' };
const statusBg = { Booked: '#fef3c7', Confirmed: '#dcfce7', Completed: '#dbeafe', Cancelled: '#fee2e2', 'No-Show': '#f1f5f9' };

const DoctorAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [notesModal, setNotesModal] = useState(null);
  const [notes, setNotes] = useState('');

  const fetchAppointments = () => {
    API.get('/doctors/my/appointments').then(({ data }) => {
      setAppointments(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  };

  useEffect(() => { fetchAppointments(); }, []);

  const handleStatusUpdate = async (id, status) => {
    try {
      await API.put(`/doctors/appointments/${id}/status`, { status, notes });
      toast.success(`Appointment marked as ${status}`);
      setNotesModal(null);
      setNotes('');
      fetchAppointments();
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  const today = new Date().toISOString().split('T')[0];
  const filtered = appointments.filter(a => {
    if (filter === 'today') return a.date === today;
    if (filter === 'upcoming') return a.date >= today && ['Booked', 'Confirmed'].includes(a.status);
    if (filter === 'completed') return a.status === 'Completed';
    return true;
  });

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">Patient Appointments</h1>

        <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
          {['all', 'today', 'upcoming', 'completed'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{ padding: '8px 18px', borderRadius: 20, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14,
                background: filter === f ? '#2563eb' : '#e2e8f0', color: filter === f ? 'white' : '#475569' }}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {loading ? <div className="spinner" /> :
          filtered.length === 0 ? (
            <div className="empty-state"><p>No appointments found.</p></div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {filtered.map(appt => (
                <div key={appt._id} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
                    <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                      <div style={{ width: 52, height: 52, background: '#f0fdf4', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>🧑</div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 16 }}>{appt.patient?.name}</div>
                        <div style={{ fontSize: 13, color: '#64748b' }}>{appt.patient?.email} | {appt.patient?.phone}</div>
                        <div style={{ fontSize: 13, color: '#94a3b8', marginTop: 2 }}>📅 {appt.date} &nbsp; ⏰ {appt.timeSlot}</div>
                        {appt.reason && <div style={{ fontSize: 13, color: '#475569', marginTop: 4 }}>📝 {appt.reason}</div>}
                        {appt.notes && <div style={{ fontSize: 13, color: '#2563eb', marginTop: 4 }}>🗒 Notes: {appt.notes}</div>}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, flexWrap: 'wrap' }}>
                      <span style={{ background: statusBg[appt.status], color: statusColor[appt.status], padding: '5px 14px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>
                        {appt.status}
                      </span>
                      {['Booked', 'Confirmed'].includes(appt.status) && (
                        <>
                          <button className="btn btn-success btn-sm" onClick={() => { setNotesModal({ id: appt._id, action: 'Completed' }); }}>Complete</button>
                          <button className="btn btn-gray btn-sm" onClick={() => handleStatusUpdate(appt._id, 'No-Show')}>No-Show</button>
                          <button className="btn btn-danger btn-sm" onClick={() => handleStatusUpdate(appt._id, 'Cancelled')}>Cancel</button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        }

        {/* Notes Modal */}
        {notesModal && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999, padding: 20 }}>
            <div style={{ background: 'white', borderRadius: 16, padding: 28, maxWidth: 440, width: '100%' }}>
              <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Complete Appointment</h3>
              <div className="form-group">
                <label>Clinical Notes (optional)</label>
                <textarea className="form-control" rows={3} placeholder="Add consultation notes..." value={notes} onChange={e => setNotes(e.target.value)} />
              </div>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                <button className="btn btn-gray" onClick={() => { setNotesModal(null); setNotes(''); }}>Cancel</button>
                <button className="btn btn-success" onClick={() => handleStatusUpdate(notesModal.id, notesModal.action)}>Mark Complete</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorAppointments;
