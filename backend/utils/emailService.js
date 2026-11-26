const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// ✅ Confirmation Email (keep this)
const sendConfirmationEmail = async (to, patientName, doctorName, date, time) => {
    try {
        await transporter.sendMail({
            from: `"CloudCare Scheduler" <${process.env.EMAIL_USER}>`,
            to,
            subject: 'Appointment Confirmed - CloudCare',
            html: `
                <h2>Appointment Confirmed</h2>
                <p>Hello <b>${patientName}</b>,</p>
                <p>Your appointment is booked successfully.</p>
                <p><b>Doctor:</b> ${doctorName}</p>
                <p><b>Date:</b> ${date}</p>
                <p><b>Time:</b> ${time}</p>
            `
        });

        console.log("✅ Confirmation email sent");
    } catch (err) {
        console.error("❌ Confirmation email error:", err.message);
    }
};


// ✅ 1-HOUR REMINDER EMAIL (IMPORTANT)
const sendReminderEmail = async (to, patientName, doctorName, date, time, appointmentId) => {
    try {
        await transporter.sendMail({
            from: `"CloudCare Scheduler" <${process.env.EMAIL_USER}>`,
            to,
            subject: 'Reminder: Your appointment is in 1 hour',
            html: `
                <h2>Appointment Reminder</h2>
                <p>Hello <b>${patientName}</b>,</p>
                <p>This is a reminder that your appointment is in <b>1 hour</b>.</p>
                
                <p><b>Doctor:</b> ${doctorName}</p>
                <p><b>Date:</b> ${date}</p>
                <p><b>Time:</b> ${time}</p>

                <p>Please be ready on time.</p>
            `
        });

        console.log(`📧 Reminder email sent to ${to}`);
    } catch (err) {
        console.error("❌ Reminder email error:", err.message);
    }
};

module.exports = { sendConfirmationEmail, sendReminderEmail }; 