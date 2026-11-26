const Appointment = require('../models/Appointment');
const { sendReminderEmail } = require('./emailService');

const sendReminders = async () => {
    try {
        const now = new Date();

        // Fetch only required appointments
        const appointments = await Appointment.find({
            status: { $in: ['Booked', 'Confirmed'] },
            reminderSent: false
        })
        .populate('patient', 'name email')
        .populate({
            path: 'doctor',
            populate: { path: 'user', select: 'name' }
        });

        for (const appt of appointments) {

            // Combine date + time
            const apptDateTime = new Date(`${appt.date}T${appt.timeSlot}`);

            const diffMs = apptDateTime - now;
            const diffHours = diffMs / (1000 * 60 * 60);

            // ✅ 1-HOUR REMINDER
            if (diffHours <= 1 && diffHours > 0 && !appt.reminderSent) {

                console.log(`📧 Sending reminder to ${appt.patient.email}`);

                await sendReminderEmail(
                    appt.patient.email,
                    appt.patient.name,
                    appt.doctor.user.name,
                    appt.date,
                    appt.timeSlot,
                    appt._id
                );

                // Mark as sent
                appt.reminderSent = true;
                await appt.save();

                console.log(`✅ Reminder sent for appointment ${appt._id}`);
            }
        }

    } catch (err) {
        console.error('❌ Reminder Service Error:', err.message);
    }
};

module.exports = { sendReminders };