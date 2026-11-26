const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');

// @GET /api/patients/profile
router.get('/profile', protect, authorize('patient'), async (req, res) => {
  try {
    const patient = await Patient.findOne({ user: req.user._id }).populate('user', 'name email phone');
    if (!patient) return res.status(404).json({ message: 'Patient profile not found' });
    res.json(patient);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @PUT /api/patients/profile
router.put('/profile', protect, authorize('patient'), async (req, res) => {
  try {
    const { name, phone, dateOfBirth, gender, bloodGroup, address, medicalHistory, emergencyContact } = req.body;

    // Update user info
    if (name || phone) {
      await User.findByIdAndUpdate(req.user._id, { name, phone });
    }

    // Update patient info
    const patient = await Patient.findOneAndUpdate(
      { user: req.user._id },
      { dateOfBirth, gender, bloodGroup, address, medicalHistory, emergencyContact },
      { new: true, upsert: true }
    ).populate('user', 'name email phone');

    res.json(patient);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
