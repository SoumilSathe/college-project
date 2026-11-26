const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({

    patient: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },

    doctor: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Doctor', 
        required: true 
    },

    // Date in format: YYYY-MM-DD
    date: { 
        type: String, 
        required: true 
    },

    // Time in format: HH:MM (e.g., 10:30)
    timeSlot: { 
        type: String, 
        required: true 
    },

    endTime: { 
        type: String 
    },

    reason: { 
        type: String 
    },

    status: {
        type: String,
        enum: ['Booked', 'Confirmed', 'Completed', 'Cancelled'],
        default: 'Booked'
    },

    notes: { 
        type: String 
    },

    // ✅ Used for reminder system (VERY IMPORTANT)
    reminderSent: { 
        type: Boolean, 
        default: false 
    },

    paymentStatus: { 
        type: String, 
        enum: ['Pending', 'Paid'],
        default: 'Pending'
    },

    isTelemedicine: { 
        type: Boolean, 
        default: false 
    }

}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);