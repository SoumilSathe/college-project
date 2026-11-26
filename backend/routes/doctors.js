const express = require('express');
const router = express.Router();
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');
const { protect, authorize } = require('../middleware/auth');

// @GET /api/doctors - Get all doctors (public, with filters)
router.get('/', async (req, res) => {
  try {
    const { specialization, name, location } = req.query;
    let query = {};

    const doctors = await Doctor.find(query).populate('user', 'name email phone');

    let results = doctors;
    if (specialization) results = results.filter(d => d.specialization.toLowerCase().includes(specialization.toLowerCase()));
    if (name) results = results.filter(d => d.user.name.toLowerCase().includes(name.toLowerCase()));
    if (location) results = results.filter(d => d.location && d.location.toLowerCase().includes(location.toLowerCase()));

    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @GET /api/doctors/:id - Get single doctor
router.get('/:id', async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id).populate('user', 'name email phone');
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @GET /api/doctors/:id/slots?date=YYYY-MM-DD
router.get('/:id/slots', async (req, res) => {
  try {
    const { date } = req.query;
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });

    // Generate time slots for the requested date
    const slots = [];
    const start = doctor.workingHours.start.split(':').map(Number);
    const end = doctor.workingHours.end.split(':').map(Number);

    for (let h = start[0]; h < end[0]; h++) {
      for (let m = 0; m < 60; m += 30) {
        const time = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
        const endMin = m + 30 >= 60 ? 0 : m + 30;
        const endHour = m + 30 >= 60 ? h + 1 : h;
        const endTime = `${String(endHour).padStart(2, '0')}:${String(endMin).padStart(2, '0')}`;

        // Check if slot is already booked
        const isBooked = await Appointment.findOne({
          doctor: req.params.id,
          date,
          timeSlot: time,
          status: { $in: ['Booked', 'Confirmed'] }
        });

        const isBlocked = doctor.availableSlots.find(s => s.date === date && s.startTime === time && s.isBlocked);

        slots.push({ time, endTime, isAvailable: !isBooked && !isBlocked });
      }
    }

    res.json(slots);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @PUT /api/doctors/profile - Update doctor profile
router.put('/profile', protect, authorize('doctor'), async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ user: req.user._id });
    if (!doctor) return res.status(404).json({ message: 'Doctor profile not found' });

    const fields = ['specialization', 'qualification', 'experience', 'consultationFee', 'hospital', 'location', 'about', 'workingHours', 'workingDays'];
    fields.forEach(f => { if (req.body[f] !== undefined) doctor[f] = req.body[f]; });

    await doctor.save();
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @GET /api/doctors/my/appointments - Doctor's appointments
router.get('/my/appointments', protect, authorize('doctor'), async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ user: req.user._id });
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });

    const appointments = await Appointment.find({ doctor: doctor._id })
      .populate('patient', 'name email phone')
      .sort({ date: 1, timeSlot: 1 });

    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @PUT /api/doctors/appointments/:id/status
router.put('/appointments/:id/status', protect, authorize('doctor'), async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

    appointment.status = req.body.status;
    if (req.body.notes) appointment.notes = req.body.notes;
    await appointment.save();

    res.json(appointment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @POST /api/doctors/block-slot - Block a time slot
router.post('/block-slot', protect, authorize('doctor'), async (req, res) => {
  try {
    const { date, startTime, endTime } = req.body;
    const doctor = await Doctor.findOne({ user: req.user._id });

    doctor.availableSlots.push({ date, startTime, endTime, isBlocked: true });
    await doctor.save();
    res.json({ message: 'Slot blocked successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
