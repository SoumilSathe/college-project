import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../utils/api';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'patient', phone: '', specialization: '', hospital: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      const { data } = await API.post('/auth/register', form);
      login(data);
      toast.success('Account created successfully!');
      navigate(`/${data.role}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const specializations = ['General Medicine', 'Cardiology', 'Dermatology', 'Orthopedics', 'Pediatrics', 'Gynecology', 'Neurology', 'Ophthalmology'];

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={styles.logo}>🏥</div>
          <h1 style={styles.title}>Create Account</h1>
          <p style={styles.subtitle}>Join CloudCare Scheduler</p>
        </div>

        {/* Role Selector */}
        <div style={styles.roleRow}>
          {['patient', 'doctor'].map(r => (
            <button key={r} type="button"
              onClick={() => setForm({ ...form, role: r })}
              style={{ ...styles.roleBtn, ...(form.role === r ? styles.roleBtnActive : {}) }}>
              {r === 'patient' ? '🧑' : '👨‍⚕️'} {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input className="form-control" name="name" placeholder="Dr. / Mr. / Ms. ..." value={form.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input className="form-control" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input className="form-control" name="phone" placeholder="10-digit mobile number" value={form.phone} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input className="form-control" name="password" type="password" placeholder="Min. 6 characters" value={form.password} onChange={handleChange} required />
          </div>

          {form.role === 'doctor' && (
            <>
              <div className="form-group">
                <label>Specialization</label>
                <select className="form-control" name="specialization" value={form.specialization} onChange={handleChange} required>
                  <option value="">Select specialization</option>
                  {specializations.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Hospital / Clinic Name</label>
                <input className="form-control" name="hospital" placeholder="Hospital or clinic name" value={form.hospital} onChange={handleChange} />
              </div>
            </>
          )}

          <button className="btn btn-primary" type="submit" disabled={loading} style={{ width: '100%', marginTop: 8, padding: '13px' }}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p style={styles.foot}>Already have an account? <Link to="/login" style={{ color: '#2563eb', fontWeight: 600 }}>Sign in</Link></p>
      </div>
    </div>
  );
};

const styles = {
  page: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #f0f7ff, #e0edff)', padding: 20 },
  card: { background: 'white', borderRadius: 20, padding: '36px', width: '100%', maxWidth: 480, boxShadow: '0 20px 60px rgba(0,0,0,0.1)' },
  header: { textAlign: 'center', marginBottom: 24 },
  logo: { fontSize: 40, marginBottom: 8 },
  title: { fontSize: 24, fontWeight: 800, color: '#0f172a' },
  subtitle: { fontSize: 14, color: '#64748b', marginTop: 4 },
  roleRow: { display: 'flex', gap: 12, marginBottom: 24 },
  roleBtn: { flex: 1, padding: '12px', borderRadius: 10, border: '2px solid #e2e8f0', background: 'white', cursor: 'pointer', fontSize: 15, fontWeight: 600, color: '#475569', transition: 'all 0.2s' },
  roleBtnActive: { border: '2px solid #2563eb', background: '#dbeafe', color: '#1d4ed8' },
  foot: { textAlign: 'center', fontSize: 14, color: '#64748b', marginTop: 20 },
};

export default Register;
