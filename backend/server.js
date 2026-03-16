const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/enrollments', require('./routes/enrollments'));
app.use('/api/roadmap', require('./routes/roadmap'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

const seedDB = require('./seed');

const PORT = process.env.PORT || 5000;

connectDB().then(async () => {
  console.log('Seeding initial data...');
  await seedDB();
  
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
