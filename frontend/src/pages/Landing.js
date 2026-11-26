import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  const features = [
    { icon: '📅', title: '24/7 Booking', desc: 'Book, cancel, or reschedule appointments anytime from your device.' },
    { icon: '🔔', title: 'Smart Reminders', desc: 'Automated email reminders sent 24 hours and 2 hours before appointments.' },
    { icon: '☁️', title: 'Cloud-Powered', desc: 'Secure, scalable cloud infrastructure for reliable performance.' },
    { icon: '👨‍⚕️', title: 'Multiple Specializations', desc: 'Access doctors across cardiology, dermatology, orthopedics and more.' },
    { icon: '📊', title: 'Analytics Dashboard', desc: 'Comprehensive reports and insights for healthcare administrators.' },
    { icon: '🔒', title: 'Secure & Private', desc: 'JWT authentication and encrypted data storage protect your records.' },
  ];

  const steps = [
    { num: '1', title: 'Register / Login', desc: 'Create your account as a patient, doctor, or admin.' },
    { num: '2', title: 'Find a Doctor', desc: 'Search by specialization, name, or location.' },
    { num: '3', title: 'Book a Slot', desc: 'Choose an available time slot and confirm.' },
    { num: '4', title: 'Get Reminded', desc: 'Receive automatic reminders before your visit.' },
  ];

  return (
    <div>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <span style={styles.heroBadge}>🏥 Online Medical Appointment System</span>
          <h1 style={styles.heroTitle}>Book Doctor Appointments<br /><span style={{ color: '#93c5fd' }}>Instantly & Easily</span></h1>
          <p style={styles.heroDesc}>
            CloudCare Scheduler brings modern, cloud-powered appointment booking to healthcare.
            No more long queues or phone calls — find doctors, check availability, and confirm your visit in seconds.
          </p>
          <div style={styles.heroActions}>
            <Link to="/register" className="btn btn-primary btn-lg">Get Started Free</Link>
            <Link to="/login" className="btn btn-outline btn-lg" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.4)' }}>Login</Link>
          </div>
          <div style={styles.heroStats}>
            {[['5+', 'Specializations'], ['24/7', 'Availability'], ['Auto', 'Reminders'], ['Secure', 'Cloud DB']].map(([val, label]) => (
              <div key={label} style={styles.statBox}>
                <div style={styles.statVal}>{val}</div>
                <div style={styles.statLabel}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={styles.section}>
        <div className="container">
          <h2 style={styles.sectionTitle}>Why CloudCare Scheduler?</h2>
          <p style={styles.sectionSub}>Designed for patients, doctors and hospital administrators</p>
          <div className="grid-3" style={{ marginTop: 40 }}>
            {features.map(f => (
              <div key={f.title} style={styles.featureCard}>
                <div style={styles.featureIcon}>{f.icon}</div>
                <h3 style={styles.featureTitle}>{f.title}</h3>
                <p style={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ ...styles.section, background: '#f0f7ff' }}>
        <div className="container">
          <h2 style={styles.sectionTitle}>How It Works</h2>
          <div style={styles.steps}>
            {steps.map((s, i) => (
              <div key={s.num} style={styles.step}>
                <div style={styles.stepNum}>{s.num}</div>
                <h3 style={styles.stepTitle}>{s.title}</h3>
                <p style={styles.stepDesc}>{s.desc}</p>
                {i < steps.length - 1 && <div style={styles.stepArrow}>→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={styles.cta}>
        <h2 style={{ color: 'white', fontSize: 32, fontWeight: 800, marginBottom: 12 }}>Ready to get started?</h2>
        <p style={{ color: '#bfdbfe', marginBottom: 30, fontSize: 16 }}>Join CloudCare Scheduler and modernize your healthcare experience today.</p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/register" className="btn btn-lg" style={{ background: 'white', color: '#1d4ed8', fontWeight: 700 }}>Register as Patient</Link>
          <Link to="/register" className="btn btn-lg" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '2px solid rgba(255,255,255,0.3)' }}>Register as Doctor</Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>© 2025 CloudCare Scheduler — Shivaji University, Kolhapur | CST Department</p>
        <p style={{ marginTop: 6, color: '#94a3b8', fontSize: 13 }}>Guided by Prof. H. A. Tirmare</p>
      </footer>
    </div>
  );
};

const styles = {
  hero: { background: 'linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 50%, #2563eb 100%)', padding: '80px 20px', textAlign: 'center' },
  heroContent: { maxWidth: 760, margin: '0 auto' },
  heroBadge: { display: 'inline-block', background: 'rgba(255,255,255,0.15)', color: 'white', padding: '6px 18px', borderRadius: 20, fontSize: 14, fontWeight: 500, marginBottom: 20 },
  heroTitle: { fontSize: 48, fontWeight: 800, color: 'white', lineHeight: 1.2, marginBottom: 20 },
  heroDesc: { fontSize: 18, color: '#bfdbfe', lineHeight: 1.7, marginBottom: 36 },
  heroActions: { display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48 },
  heroStats: { display: 'flex', gap: 32, justifyContent: 'center', flexWrap: 'wrap' },
  statBox: { textAlign: 'center' },
  statVal: { fontSize: 28, fontWeight: 800, color: 'white' },
  statLabel: { fontSize: 13, color: '#93c5fd', fontWeight: 500 },
  section: { padding: '70px 20px', background: 'white' },
  sectionTitle: { textAlign: 'center', fontSize: 32, fontWeight: 800, color: '#0f172a' },
  sectionSub: { textAlign: 'center', fontSize: 16, color: '#64748b', marginTop: 8 },
  featureCard: { background: '#f8fafc', borderRadius: 16, padding: 28, border: '1px solid #e2e8f0', transition: 'transform 0.2s, box-shadow 0.2s' },
  featureIcon: { fontSize: 40, marginBottom: 16 },
  featureTitle: { fontSize: 18, fontWeight: 700, color: '#0f172a', marginBottom: 8 },
  featureDesc: { fontSize: 14, color: '#64748b', lineHeight: 1.6 },
  steps: { display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap', marginTop: 40, position: 'relative' },
  step: { textAlign: 'center', flex: '1', minWidth: 180, maxWidth: 220, position: 'relative' },
  stepNum: { width: 56, height: 56, background: '#2563eb', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: 'white', fontSize: 22, fontWeight: 800 },
  stepTitle: { fontSize: 17, fontWeight: 700, color: '#0f172a', marginBottom: 8 },
  stepDesc: { fontSize: 14, color: '#64748b' },
  stepArrow: { position: 'absolute', top: 16, right: -20, fontSize: 24, color: '#93c5fd', fontWeight: 700 },
  cta: { background: 'linear-gradient(135deg, #1e3a8a, #2563eb)', padding: '70px 20px', textAlign: 'center' },
  footer: { background: '#0f172a', color: '#64748b', textAlign: 'center', padding: '30px 20px', fontSize: 14 },
};

export default Landing;
