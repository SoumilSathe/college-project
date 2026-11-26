import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../../utils/api';

const BookAppointment = () => {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [slots, setSlots] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [slotsLoading, setSlotsLoading] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    API.get(`/doctors/${doctorId}`).then(({ data }) => setDoctor(data)).catch(() => toast.error('Doctor not found'));
  }, [doctorId]);

  useEffect(() => {
    if (!selectedDate) return;
    setSlotsLoading(true);
    API.get(`/doctors/${doctorId}/slots?date=${selectedDate}`)
      .then(({ data }) => { setSlots(data); setSlotsLoading(false); })
      .catch(() => setSlotsLoading(false));
  }, [selectedDate, doctorId]);

  const handleBook = async () => {
    if (!selectedDate || !selectedSlot) { toast.error('Please select date and time slot'); return; }
    setLoading(true);
    try {
      const slot = slots.find(s => s.time === selectedSlot);
      await API.post('/appointments', {
        doctorId,
        date: selectedDate,
        timeSlot: selectedSlot,
        endTime: slot?.endTime,
        reason
      });
      toast.success('Appointment booked successfully! Confirmation email sent.');
      navigate('/patient/appointments');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setLoading(false);
    }
  };

  if (!doctor) return <div className="spinner" style={{ marginTop: 80 }} />;

  const availableSlots = slots.filter(s => s.isAvailable);

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 760 }}>
        <button onClick={() => navigate(-1)} className="btn btn-gray btn-sm" style={{ marginBottom: 20 }}>← Back</button>
        <h1 className="page-title">Book Appointment</h1>

        {/* Doctor Info */}
        <div className="card" style={{ marginBottom: 24, display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ width: 64, height: 64, background: '#dbeafe', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>👨‍⚕️</div>
          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: 20, fontWeight: 700 }}>{doctor.user?.name}</h2>
            <span style={{ display: 'inline-block', background: '#dbeafe', color: '#1d4ed8', padding: '3px 12px', borderRadius: 20, fontSize: 13, fontWeight: 600 }}>{doctor.specialization}</span>
            <div style={{ marginTop: 6, fontSize: 14, color: '#64748b' }}>
              {doctor.hospital} {doctor.location && `• ${doctor.location}`}
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#2563eb' }}>₹{doctor.consultationFee}</div>
            <div style={{ fontSize: 12, color: '#94a3b8' }}>Consultation Fee</div>
          </div>
        </div>

        {/* Date Selection */}
        <div className="card" style={{ marginBottom: 20 }}>
          <h3 style={{ fontWeight: 700, marginBottom: 16, fontSize: 16 }}>📅 Select Date</h3>
          <input className="form-control" type="date" value={selectedDate} min={today}
            onChange={e => { setSelectedDate(e.target.value); setSelectedSlot(''); }}
            style={{ maxWidth: 260 }} />
        </div>

        {/* Time Slots */}
        {selectedDate && (
          <div className="card" style={{ marginBottom: 20 }}>
            <h3 style={{ fontWeight: 700, marginBottom: 16, fontSize: 16 }}>⏰ Select Time Slot</h3>
            {slotsLoading ? <div className="spinner" /> :
              availableSlots.length === 0 ? (
                <p style={{ color: '#ef4444', fontWeight: 500 }}>No available slots for this date. Please try another date.</p>
              ) : (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {availableSlots.map(slot => (
                    <button key={slot.time} type="button"
                      onClick={() => setSelectedSlot(slot.time)}
                      style={{
                        padding: '10px 18px', borderRadius: 10, border: '2px solid',
                        borderColor: selectedSlot === slot.time ? '#2563eb' : '#e2e8f0',
                        background: selectedSlot === slot.time ? '#dbeafe' : 'white',
                        color: selectedSlot === slot.time ? '#1d4ed8' : '#475569',
                        fontWeight: 600, cursor: 'pointer', fontSize: 14, transition: 'all 0.2s'
                      }}>
                      {slot.time}
                    </button>
                  ))}
                </div>
              )
            }
          </div>
        )}

        {/* Reason */}
        <div className="card" style={{ marginBottom: 24 }}>
          <h3 style={{ fontWeight: 700, marginBottom: 12, fontSize: 16 }}>📝 Reason for Visit</h3>
          <textarea className="form-control" rows={3} placeholder="Describe your symptoms or reason for visit (optional)..."
            value={reason} onChange={e => setReason(e.target.value)} />
        </div>

        {/* Summary */}
        {selectedDate && selectedSlot && (
          <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 12, padding: 20, marginBottom: 20 }}>
            <h3 style={{ fontWeight: 700, color: '#15803d', marginBottom: 12 }}>✅ Appointment Summary</h3>
            <div style={{ fontSize: 14, lineHeight: 2, color: '#374151' }}>
              <div><strong>Doctor:</strong> {doctor.user?.name} ({doctor.specialization})</div>
              <div><strong>Date:</strong> {selectedDate}</div>
              <div><strong>Time:</strong> {selectedSlot}</div>
              <div><strong>Fee:</strong> ₹{doctor.consultationFee}</div>
            </div>
          </div>
        )}

        <button className="btn btn-primary btn-lg" onClick={handleBook} disabled={loading || !selectedDate || !selectedSlot} style={{ width: '100%' }}>
          {loading ? 'Booking...' : '✅ Confirm Appointment'}
        </button>
      </div>
    </div>
  );
};

export default BookAppointment;
