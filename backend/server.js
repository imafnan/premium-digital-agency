const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');
const Admin = require('./models/Admin');

// Load env vars
dotenv.config();

// Connect to database
connectDB().then(async () => {
  // Auto-seed admin user if database has no admin
  try {
    const adminCount = await Admin.countDocuments();
    if (adminCount === 0) {
      const defaultAdmin = new Admin({
        username: 'admin',
        email: 'admin@agency.com',
        password: 'admin123'
      });
      await defaultAdmin.save();
      console.log('---');
      console.log('AUTO-SEED SUCCESSFUL: Default admin account created!');
      console.log('Email: admin@agency.com');
      console.log('Password: admin123');
      console.log('---');
    }
  } catch (err) {
    console.error('Error checking/seeding default admin:', err.message);
  }
});

const app = express();

// Middleware
app.use(cors({
  origin: '*', // Allow all origins for testing
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve local file uploads statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes Integration
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/hero', require('./routes/heroRoutes'));
app.use('/api/about', require('./routes/aboutRoutes'));
app.use('/api/services', require('./routes/serviceRoutes'));
app.use('/api/projects', require('./routes/projectRoutes'));
app.use('/api/team', require('./routes/teamRoutes'));
app.use('/api/reviews', require('./routes/reviewRoutes'));
app.use('/api/faqs', require('./routes/faqRoutes'));
app.use('/api/contact-info', require('./routes/contactRoutes'));
app.use('/api/messages', require('./routes/messageRoutes'));
app.use('/api/settings', require('./routes/settingsRoutes'));
app.use('/api/stats', require('./routes/statsRoutes'));

// Root route
app.get('/', (req, res) => {
  res.json({ success: true, message: 'Premium Digital Agency API is running!' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
});
