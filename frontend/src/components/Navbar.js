import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const patientLinks = [
    { to: '/patient', label: 'Dashboard' },
    { to: '/patient/search', label: 'Find Doctors' },
    { to: '/patient/appointments', label: 'My Appointments' },
    { to: '/patient/profile', label: 'Profile' },
  ];
  const doctorLinks = [
    { to: '/doctor', label: 'Dashboard' },
    { to: '/doctor/appointments', label: 'Appointments' },
    { to: '/doctor/schedule', label: 'My Schedule' },
    { to: '/doctor/profile', label: 'Profile' },
  ];
  const adminLinks = [
    { to: '/admin', label: 'Dashboard' },
    { to: '/admin/users', label: 'Users' },
    { to: '/admin/appointments', label: 'Appointments' },
    { to: '/admin/specializations', label: 'Specializations' },
  ];

  const links = user?.role === 'patient' ? patientLinks : user?.role === 'doctor' ? doctorLinks : user?.role === 'admin' ? adminLinks : [];

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        <Link to="/" style={styles.logo}>
          <span style={styles.logoIcon}>🏥</span>
          <span style={styles.logoText}>CloudCare <span style={{ color: '#93c5fd' }}>Scheduler</span></span>
        </Link>

        {user && (
          <div style={styles.links}>
            {links.map(l => (
              <Link key={l.to} to={l.to} style={{ ...styles.link, ...(location.pathname === l.to ? styles.linkActive : {}) }}>
                {l.label}
              </Link>
            ))}
          </div>
        )}

        <div style={styles.right}>
          {user ? (
            <>
              <span style={styles.userBadge}>
                <span style={styles.roleDot(user.role)}></span>
                {user.name}
              </span>
              <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.loginBtn}>Login</Link>
              <Link to="/register" style={styles.registerBtn}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const roleColors = { patient: '#22c55e', doctor: '#f59e0b', admin: '#ef4444' };

const styles = {
  nav: { background: '#1e3a8a', boxShadow: '0 2px 12px rgba(0,0,0,0.2)', position: 'sticky', top: 0, zIndex: 1000 },
  inner: { maxWidth: 1200, margin: '0 auto', padding: '0 20px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 },
  logo: { display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' },
  logoIcon: { fontSize: 26 },
  logoText: { fontSize: 20, fontWeight: 800, color: 'white', letterSpacing: '-0.5px' },
  links: { display: 'flex', alignItems: 'center', gap: 4 },
  link: { color: '#bfdbfe', fontSize: 14, fontWeight: 500, padding: '6px 12px', borderRadius: 8, textDecoration: 'none', transition: 'all 0.2s' },
  linkActive: { color: 'white', background: 'rgba(255,255,255,0.15)' },
  right: { display: 'flex', alignItems: 'center', gap: 12 },
  userBadge: { display: 'flex', alignItems: 'center', gap: 6, color: '#bfdbfe', fontSize: 14, fontWeight: 500 },
  roleDot: (role) => ({ width: 8, height: 8, borderRadius: '50%', background: roleColors[role] || '#94a3b8', display: 'inline-block' }),
  logoutBtn: { background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '7px 16px', borderRadius: 8, cursor: 'pointer', fontSize: 14, fontWeight: 500, transition: 'all 0.2s' },
  loginBtn: { color: '#bfdbfe', fontSize: 14, fontWeight: 500, padding: '7px 16px', borderRadius: 8, textDecoration: 'none', border: '1px solid rgba(255,255,255,0.2)' },
  registerBtn: { background: '#2563eb', color: 'white', fontSize: 14, fontWeight: 600, padding: '7px 16px', borderRadius: 8, textDecoration: 'none' },
};

export default Navbar;
