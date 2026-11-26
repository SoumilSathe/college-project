import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import API from '../../utils/api';
import { useAuth } from '../../context/AuthContext';

const DoctorProfile = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({
    specialization: '', qualification: '', experience: '', consultationFee: '',
    hospital: '', location: '', about: '',
    workingHours: { start: '09:00', end: '17:00' }
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const specializations = ['General Medicine', 'Cardiology', 'Dermatology', 'Orthopedics', 'Pediatrics', 'Gynecology', 'Neurology', 'Ophthalmology'];

  useEffect(() => {
    API.get('/doctors').then(({ data }) => {
      const myProfile = data.find(d => d.user?._id === user?._id || d.user?.email === user?.email);
      if (myProfile) {
        setForm({
          specialization: myProfile.specialization || '',
          qualification: myProfile.qualification || '',
          experience: myProfile.experience || '',
          consultationFee: myProfile.consultationFee || '',
          hospital: myProfile.hospital || '',
          location: myProfile.location || '',
          about: myProfile.about || '',
          workingHours: myProfile.workingHours || { start: '09:00', end: '17:00' }
        });
      }
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [user]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await API.put('/doctors/profile', form);
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="spinner" style={{ marginTop: 80 }} />;

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 700 }}>
        <h1 className="page-title">Doctor Profile</h1>
        <div className="card">
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 28, paddingBottom: 20, borderBottom: '1px solid #f1f5f9' }}>
            <div style={{ width: 72, height: 72, background: '#fef3c7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30 }}>👨‍⚕️</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 20 }}>{user?.name}</div>
              <div style={{ fontSize: 14, color: '#64748b' }}>{user?.email}</div>
              <span style={{ background: '#fef3c7', color: '#d97706', padding: '2px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>Doctor</span>
            </div>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label>Specialization</label>
              <select className="form-control" value={form.specialization} onChange={e => setForm({ ...form, specialization: e.target.value })}>
                {specializations.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Qualification</label>
              <input className="form-control" placeholder="e.g. MD Cardiology" value={form.qualification} onChange={e => setForm({ ...form, qualification: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Experience (years)</label>
              <input className="form-control" type="number" value={form.experience} onChange={e => setForm({ ...form, experience: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Consultation Fee (₹)</label>
              <input className="form-control" type="number" value={form.consultationFee} onChange={e => setForm({ ...form, consultationFee: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Hospital / Clinic</label>
              <input className="form-control" value={form.hospital} onChange={e => setForm({ ...form, hospital: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Location / City</label>
              <input className="form-control" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Working Hours Start</label>
              <input className="form-control" type="time" value={form.workingHours.start}
                onChange={e => setForm({ ...form, workingHours: { ...form.workingHours, start: e.target.value } })} />
            </div>
            <div className="form-group">
              <label>Working Hours End</label>
              <input className="form-control" type="time" value={form.workingHours.end}
                onChange={e => setForm({ ...form, workingHours: { ...form.workingHours, end: e.target.value } })} />
            </div>
          </div>

          <div className="form-group">
            <label>About / Bio</label>
            <textarea className="form-control" rows={3} placeholder="Write a brief professional bio..." value={form.about} onChange={e => setForm({ ...form, about: e.target.value })} />
          </div>

          <button className="btn btn-primary btn-lg" onClick={handleSave} disabled={saving} style={{ width: '100%', marginTop: 8 }}>
            {saving ? 'Saving...' : '💾 Save Profile'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
