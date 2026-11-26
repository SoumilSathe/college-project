const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./models/User');
const Doctor = require('./models/Doctor');
const Patient = require('./models/Patient');
const Specialization = require('./models/Specialization');
const Appointment = require('./models/Appointment');

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  // Clear existing data
  await User.deleteMany({});
  await Doctor.deleteMany({});
  await Patient.deleteMany({});
  await Specialization.deleteMany({});
  await Appointment.deleteMany({});

  // Specializations
  const specs = await Specialization.insertMany([
    { name: 'General Medicine', description: 'General health consultations' },
    { name: 'Cardiology', description: 'Heart and cardiovascular' },
    { name: 'Dermatology', description: 'Skin, hair, nails' },
    { name: 'Orthopedics', description: 'Bones and joints' },
    { name: 'Pediatrics', description: 'Children healthcare' },
    { name: 'Gynecology', description: "Women's health" },
    { name: 'Neurology', description: 'Brain and nervous system' },
    { name: 'Ophthalmology', description: 'Eye care' }
  ]);
  console.log('✅ Specializations seeded');

  // Admin
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@cloudcare.com',
    password: 'Admin@123',
    role: 'admin',
    phone: '9000000000'
  });
  console.log('✅ Admin created: admin@cloudcare.com / Admin@123');

  // Doctors
  const doctorData = [
    { name: 'Dr. Rajesh Kumar', email: 'dr.rajesh@cloudcare.com', phone: '9111111111', spec: 'Cardiology', qualification: 'MD Cardiology', exp: 12, fee: 500, hospital: 'City Heart Hospital', location: 'Kolhapur' },
    { name: 'Dr. Priya Sharma', email: 'dr.priya@cloudcare.com', phone: '9222222222', spec: 'Dermatology', qualification: 'MD Dermatology', exp: 8, fee: 400, hospital: 'Skin Care Clinic', location: 'Kolhapur' },
    { name: 'Dr. Amit Patil', email: 'dr.amit@cloudcare.com', phone: '9333333333', spec: 'Orthopedics', qualification: 'MS Orthopedics', exp: 15, fee: 600, hospital: 'Bone & Joint Hospital', location: 'Kolhapur' },
    { name: 'Dr. Sunita Desai', email: 'dr.sunita@cloudcare.com', phone: '9444444444', spec: 'Pediatrics', qualification: 'MD Pediatrics', exp: 10, fee: 350, hospital: "Children's Hospital", location: 'Sangli' },
    { name: 'Dr. Vikram Joshi', email: 'dr.vikram@cloudcare.com', phone: '9555555555', spec: 'General Medicine', qualification: 'MBBS, MD', exp: 7, fee: 300, hospital: 'General Clinic', location: 'Pune' }
  ];

  for (const d of doctorData) {
    const user = await User.create({ name: d.name, email: d.email, password: 'Doctor@123', role: 'doctor', phone: d.phone });
    await Doctor.create({
      user: user._id, specialization: d.spec, qualification: d.qualification,
      experience: d.exp, consultationFee: d.fee, hospital: d.hospital, location: d.location,
      about: `${d.name} is an experienced ${d.spec} specialist with ${d.exp} years of practice.`
    });
    console.log(`✅ Doctor created: ${d.email} / Doctor@123`);
  }

  // Patients
  const patientData = [
    { name: 'Sonali Margale', email: 'sonali@example.com', phone: '7249789709' },
    { name: 'Rushikesh Yalmar', email: 'rushikesh@example.com', phone: '8177840562' }
  ];

  for (const p of patientData) {
    const user = await User.create({ name: p.name, email: p.email, password: 'Patient@123', role: 'patient', phone: p.phone });
    await Patient.create({ user: user._id, gender: 'Male' });
    console.log(`✅ Patient created: ${p.email} / Patient@123`);
  }

  console.log('\n🎉 Seeding complete!\n');
  console.log('LOGIN CREDENTIALS:');
  console.log('  Admin:   admin@cloudcare.com / Admin@123');
  console.log('  Doctor:  dr.rajesh@cloudcare.com / Doctor@123');
  console.log('  Patient: sonali@example.com / Patient@123');
  process.exit(0);
};

seed().catch(err => { console.error(err); process.exit(1); });
