// 🔥 1. Load environment variables FIRST
require('dotenv').config();

// 🔍 2. Debug (check if .env is working)
console.log("EMAIL:", process.env.EMAIL_USER);
console.log("PASS:", process.env.EMAIL_PASS);

// 📦 3. Imports
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cron = require('node-cron');

// 📩 4. Reminder function
const { sendReminders } = require('./utils/reminderService');

// 🚀 5. Initialize app
const app = express();

// 🔗 6. Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// 🛣️ 7. Routes (keep your existing ones)
app.use('/api/doctors', require('./routes/doctors'));
app.use('/api/appointments', require('./routes/appointments'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/auth', require('./routes/auth'));

// ❤️ 8. Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});

// 🗄️ 9. MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log('❌ MongoDB Error:', err));

// ⏰ 10. Reminder scheduler (every 1 minute)
cron.schedule('* * * * *', async () => {
  console.log('⏰ Checking reminders...');
  try {
    await sendReminders();
  } catch (error) {
    console.error('❌ Reminder error:', error.message);
  }
});

// 🖥️ 11. Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});