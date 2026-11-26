const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');
const { sendConfirmationEmail } = require('../utils/emailService');

// @POST /api/appointments - Book appointment
router.post('/', protect, authorize('patient'), async (req, res) => {
  try {
    const { doctorId, date, timeSlot, endTime, reason, isTelemedicine } = req.body;

    // Check if slot is taken
    const existing = await Appointment.findOne({
      doctor: doctorId,
      date,
      timeSlot,
      status: { $in: ['Booked', 'Confirmed'] }
    });
    if (existing) return res.status(400).json({ message: 'This time slot is already booked' });

    const appointment = await Appointment.create({
      patient: req.user._id,
      doctor: doctorId,
      date,
      timeSlot,
      endTime,
      reason,
      isTelemedicine: isTelemedicine || false
    });

    const doctor = await Doctor.findById(doctorId).populate('user', 'name email');
    const patient = req.user;

    // Send confirmation email
    if (patient.email) {
      await sendConfirmationEmail(patient.email, patient.name, doctor.user.name, date, timeSlot);
    }

    res.status(201).json(appointment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @GET /api/appointments/my - Patient's appointments
router.get('/my', protect, authorize('patient'), async (req, res) => {
  try {
    const appointments = await Appointment.find({ patient: req.user._id })
      .populate({
        path: 'doctor',
        populate: { path: 'user', select: 'name email phone' }
      })
      .sort({ date: -1, timeSlot: -1 });

    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @PUT /api/appointments/:id/cancel - Cancel appointment
router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

    if (appointment.patient.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    appointment.status = 'Cancelled';
    await appointment.save();
    res.json({ message: 'Appointment cancelled', appointment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @PUT /api/appointments/:id/confirm - Confirm from reminder link
router.put('/:id/confirm', async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

    appointment.status = 'Confirmed';
    await appointment.save();
    res.json({ message: 'Appointment confirmed successfully!', appointment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
