import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../utils/api';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await API.post('/auth/login', form);
      login(data);
      toast.success(`Welcome back, ${data.name}!`);
      navigate(`/${data.role}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const demoLogin = async (email, password) => {
    setForm({ email, password });
    setLoading(true);
    try {
      const { data } = await API.post('/auth/login', { email, password });
      login(data);
      toast.success(`Logged in as ${data.role}`);
      navigate(`/${data.role}`);
    } catch (err) {
      toast.error('Demo login failed. Please run the seed script first.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={styles.logo}>🏥</div>
          <h1 style={styles.title}>Welcome Back</h1>
          <p style={styles.subtitle}>Sign in to CloudCare Scheduler</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input className="form-control" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input className="form-control" name="password" type="password" placeholder="••••••••" value={form.password} onChange={handleChange} required />
          </div>
          <button className="btn btn-primary w-full btn-lg" type="submit" disabled={loading} style={{ width: '100%', marginTop: 8 }}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div style={styles.divider}><span>Quick Demo Login</span></div>
        <div style={styles.demoRow}>
          <button className="btn btn-gray btn-sm" onClick={() => demoLogin('admin@cloudcare.com', 'Admin@123')}>Admin</button>
          <button className="btn btn-gray btn-sm" onClick={() => demoLogin('dr.rajesh@cloudcare.com', 'Doctor@123')}>Doctor</button>
          <button className="btn btn-gray btn-sm" onClick={() => demoLogin('sonali@example.com', 'Patient@123')}>Patient</button>
        </div>

        <p style={styles.foot}>Don't have an account? <Link to="/register" style={{ color: '#2563eb', fontWeight: 600 }}>Register</Link></p>
      </div>
    </div>
  );
};

const styles = {
  page: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #f0f7ff, #e0edff)', padding: 20 },
  card: { background: 'white', borderRadius: 20, padding: '40px 36px', width: '100%', maxWidth: 440, boxShadow: '0 20px 60px rgba(0,0,0,0.1)' },
  header: { textAlign: 'center', marginBottom: 32 },
  logo: { fontSize: 48, marginBottom: 12 },
  title: { fontSize: 26, fontWeight: 800, color: '#0f172a' },
  subtitle: { fontSize: 15, color: '#64748b', marginTop: 4 },
  divider: { display: 'flex', alignItems: 'center', gap: 12, margin: '24px 0 16px', color: '#94a3b8', fontSize: 13, '& span': { whiteSpace: 'nowrap' } },
  demoRow: { display: 'flex', gap: 10, justifyContent: 'center', marginBottom: 16 },
  foot: { textAlign: 'center', fontSize: 14, color: '#64748b', marginTop: 20 },
};

export default Login;
