const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3000;

const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map(origin => origin.trim())
  .filter(Boolean);

app.use(helmet());
app.use(express.json({ limit: '20kb' }));
app.use(cors({
  origin(origin, callback) {
    // No ALLOWED_ORIGINS configured: allow requests (e.g. mobile apps/tools).
    // Set ALLOWED_ORIGINS in production to restrict browser access.
    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Origin not allowed'));
  }
}));

app.use(rateLimit({
  windowMs: 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-8',
  legacyHeaders: false
}));


const service = {
  name: 'Fenix Service API',
  version: '1.0.0',
  environment: process.env.NODE_ENV || 'production'
};


app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Fenix API is running',
    health: '/health',
    status: '/api/status'
  });
});


app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});


app.get('/api/status', (req, res) => {
  res.json({
    success: true,
    service,
    status: 'online',
    timestamp: new Date().toISOString()
  });
});


app.get('/api/config', (req, res) => {
  res.json({
    success: true,
    config: {
      siteName: process.env.SITE_NAME || 'FenixPay',
      supportEnabled: true,
      notificationsEnabled: true
    }
  });
});


app.get('/api/notifications', (req, res) => {
  res.json({
    success: true,
    notifications: [
      {
        id: 'welcome',
        title: 'Welcome',
        message: 'Service is running successfully.',
        type: 'info'
      }
    ]
  });
});


app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
    path: req.path
  });
});


app.use((err, req, res, next) => {
  console.error('API Error:', err.message);
  res.status(err.status || 500).json({
    success: false,
    error: 'Internal server error'
  });
});


app.listen(PORT, '0.0.0.0', () => {
  console.log(`Fenix API listening on port ${PORT}`);
});
