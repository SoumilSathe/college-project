import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../utils/api';

const DoctorCard = ({ doctor }) => (
  <div style={styles.card}>
    <div style={styles.avatar}>👨‍⚕️</div>
    <div style={styles.info}>
      <h3 style={styles.name}>{doctor.user?.name}</h3>
      <span style={styles.spec}>{doctor.specialization}</span>
      <div style={styles.details}>
        {doctor.qualification && <span>🎓 {doctor.qualification}</span>}
        {doctor.experience > 0 && <span>⏱ {doctor.experience} yrs exp</span>}
        {doctor.hospital && <span>🏥 {doctor.hospital}</span>}
        {doctor.location && <span>📍 {doctor.location}</span>}
      </div>
      {doctor.about && <p style={styles.about}>{doctor.about}</p>}
    </div>
    <div style={styles.right}>
      <div style={styles.fee}>₹{doctor.consultationFee}</div>
      <div style={styles.feeLabel}>Consultation Fee</div>
      <Link to={`/patient/book/${doctor._id}`} className="btn btn-primary" style={{ marginTop: 16, width: '100%' }}>
        Book Appointment
      </Link>
    </div>
  </div>
);

const SearchDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState({ name: '', specialization: '', location: '' });

  const specializations = ['', 'General Medicine', 'Cardiology', 'Dermatology', 'Orthopedics', 'Pediatrics', 'Gynecology', 'Neurology', 'Ophthalmology'];

  useEffect(() => {
    API.get('/doctors').then(({ data }) => {
      setDoctors(data);
      setFiltered(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const handleSearch = () => {
    let res = doctors;
    if (search.name) res = res.filter(d => d.user?.name?.toLowerCase().includes(search.name.toLowerCase()));
    if (search.specialization) res = res.filter(d => d.specialization?.toLowerCase().includes(search.specialization.toLowerCase()));
    if (search.location) res = res.filter(d => d.location?.toLowerCase().includes(search.location.toLowerCase()));
    setFiltered(res);
  };

  const handleReset = () => {
    setSearch({ name: '', specialization: '', location: '' });
    setFiltered(doctors);
  };

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">Find Doctors</h1>

        {/* Search Bar */}
        <div className="card" style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <input className="form-control" placeholder="Search by name..." value={search.name}
              onChange={e => setSearch({ ...search, name: e.target.value })} style={{ flex: 1, minWidth: 160 }} />
            <select className="form-control" value={search.specialization}
              onChange={e => setSearch({ ...search, specialization: e.target.value })} style={{ flex: 1, minWidth: 180 }}>
              {specializations.map(s => <option key={s} value={s}>{s || 'All Specializations'}</option>)}
            </select>
            <input className="form-control" placeholder="Location..." value={search.location}
              onChange={e => setSearch({ ...search, location: e.target.value })} style={{ flex: 1, minWidth: 140 }} />
            <button className="btn btn-primary" onClick={handleSearch}>Search</button>
            <button className="btn btn-gray" onClick={handleReset}>Reset</button>
          </div>
        </div>

        <p style={{ color: '#64748b', marginBottom: 20, fontSize: 14 }}>{filtered.length} doctor(s) found</p>

        {loading ? <div className="spinner" /> :
          filtered.length === 0 ? (
            <div className="empty-state"><p>No doctors found matching your criteria.</p></div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {filtered.map(d => <DoctorCard key={d._id} doctor={d} />)}
            </div>
          )
        }
      </div>
    </div>
  );
};

const styles = {
  card: { background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.07)', display: 'flex', gap: 20, alignItems: 'flex-start', flexWrap: 'wrap' },
  avatar: { width: 72, height: 72, background: '#dbeafe', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, flexShrink: 0 },
  info: { flex: 1, minWidth: 200 },
  name: { fontSize: 19, fontWeight: 700, color: '#0f172a', marginBottom: 6 },
  spec: { display: 'inline-block', background: '#dbeafe', color: '#1d4ed8', padding: '3px 12px', borderRadius: 20, fontSize: 13, fontWeight: 600, marginBottom: 10 },
  details: { display: 'flex', flexWrap: 'wrap', gap: '6px 16px', fontSize: 13, color: '#64748b', marginBottom: 8 },
  about: { fontSize: 14, color: '#475569', lineHeight: 1.6, marginTop: 6 },
  right: { textAlign: 'center', minWidth: 130 },
  fee: { fontSize: 26, fontWeight: 800, color: '#2563eb' },
  feeLabel: { fontSize: 12, color: '#94a3b8', marginTop: 2 },
};

export default SearchDoctors;
