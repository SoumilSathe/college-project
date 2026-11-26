const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');
const Appointment = require('../models/Appointment');
const Specialization = require('../models/Specialization');
const { protect, authorize } = require('../middleware/auth');

// All admin routes require admin role
router.use(protect, authorize('admin'));

// @GET /api/admin/stats - Dashboard analytics
router.get('/stats', async (req, res) => {
  try {
    const totalPatients = await User.countDocuments({ role: 'patient' });
    const totalDoctors = await User.countDocuments({ role: 'doctor' });
    const totalAppointments = await Appointment.countDocuments();
    const todayStr = new Date().toISOString().split('T')[0];
    const todayAppointments = await Appointment.countDocuments({ date: todayStr });
    const noShows = await Appointment.countDocuments({ status: 'No-Show' });
    const completed = await Appointment.countDocuments({ status: 'Completed' });
    const cancelled = await Appointment.countDocuments({ status: 'Cancelled' });
    const booked = await Appointment.countDocuments({ status: { $in: ['Booked', 'Confirmed'] } });

    res.json({
      totalPatients,
      totalDoctors,
      totalAppointments,
      todayAppointments,
      noShows,
      completed,
      cancelled,
      booked,
      noShowRate: totalAppointments > 0 ? ((noShows / totalAppointments) * 100).toFixed(1) : 0
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @GET /api/admin/users - Get all users
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @PUT /api/admin/users/:id/toggle - Toggle user active status
router.put('/users/:id/toggle', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.isActive = !user.isActive;
    await user.save();
    res.json({ message: `User ${user.isActive ? 'activated' : 'deactivated'}`, user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @GET /api/admin/appointments - All appointments
router.get('/appointments', async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate('patient', 'name email')
      .populate({ path: 'doctor', populate: { path: 'user', select: 'name email' } })
      .sort({ date: -1 });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @GET /api/admin/specializations
router.get('/specializations', async (req, res) => {
  try {
    const specs = await Specialization.find();
    res.json(specs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @POST /api/admin/specializations
router.post('/specializations', async (req, res) => {
  try {
    const spec = await Specialization.create(req.body);
    res.status(201).json(spec);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @DELETE /api/admin/specializations/:id
router.delete('/specializations/:id', async (req, res) => {
  try {
    await Specialization.findByIdAndDelete(req.params.id);
    res.json({ message: 'Specialization deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @GET /api/admin/reports/monthly
router.get('/reports/monthly', async (req, res) => {
  try {
    const last6Months = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const prefix = `${year}-${month}`;

      const total = await Appointment.countDocuments({ date: { $regex: `^${prefix}` } });
      const noShow = await Appointment.countDocuments({ date: { $regex: `^${prefix}` }, status: 'No-Show' });
      const completed = await Appointment.countDocuments({ date: { $regex: `^${prefix}` }, status: 'Completed' });

      last6Months.push({ month: `${year}-${month}`, total, noShow, completed });
    }
    res.json(last6Months);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
