import React, { useState } from 'react';
import { toast } from 'react-toastify';
import API from '../../utils/api';

const DoctorSchedule = () => {
  const [blockDate, setBlockDate] = useState('');
  const [blockStart, setBlockStart] = useState('');
  const [blockEnd, setBlockEnd] = useState('');
  const [saving, setSaving] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  const handleBlock = async (e) => {
    e.preventDefault();
    if (!blockDate || !blockStart || !blockEnd) { toast.error('Fill all fields'); return; }
    setSaving(true);
    try {
      await API.post('/doctors/block-slot', { date: blockDate, startTime: blockStart, endTime: blockEnd });
      toast.success('Time slot blocked successfully');
      setBlockDate(''); setBlockStart(''); setBlockEnd('');
    } catch (err) {
      toast.error('Failed to block slot');
    } finally {
      setSaving(false);
    }
  };

  const timeSlots = [];
  for (let h = 8; h < 20; h++) {
    for (let m = 0; m < 60; m += 30) {
      timeSlots.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`);
    }
  }

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 700 }}>
        <h1 className="page-title">Manage Schedule</h1>

        <div className="card" style={{ marginBottom: 24 }}>
          <h2 style={{ fontWeight: 700, fontSize: 18, marginBottom: 6 }}>ℹ️ Working Hours</h2>
          <p style={{ color: '#64748b', fontSize: 14, marginBottom: 20 }}>Default working hours: 9:00 AM – 5:00 PM, Monday to Friday. 30-minute slots are auto-generated.</p>
          <div style={{ background: '#f0f7ff', borderRadius: 10, padding: '14px 18px', border: '1px solid #bfdbfe' }}>
            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', fontSize: 14 }}>
              <span>🕘 <strong>Start:</strong> 09:00 AM</span>
              <span>🕔 <strong>End:</strong> 05:00 PM</span>
              <span>📅 <strong>Days:</strong> Mon – Fri</span>
              <span>⏱ <strong>Slot Duration:</strong> 30 min</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 style={{ fontWeight: 700, fontSize: 18, marginBottom: 6 }}>🚫 Block Time Slot</h2>
          <p style={{ color: '#64748b', fontSize: 14, marginBottom: 20 }}>Block specific time slots for leave, lunch, or unavailability.</p>
          <form onSubmit={handleBlock}>
            <div className="grid-3">
              <div className="form-group">
                <label>Date</label>
                <input className="form-control" type="date" value={blockDate} min={today} onChange={e => setBlockDate(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Start Time</label>
                <select className="form-control" value={blockStart} onChange={e => setBlockStart(e.target.value)} required>
                  <option value="">Select time</option>
                  {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>End Time</label>
                <select className="form-control" value={blockEnd} onChange={e => setBlockEnd(e.target.value)} required>
                  <option value="">Select time</option>
                  {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <button className="btn btn-danger" type="submit" disabled={saving}>
              {saving ? 'Blocking...' : '🚫 Block This Slot'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DoctorSchedule;
