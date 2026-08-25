import express from 'express';
import cors from 'cors';
import apiV1Routes from './routes/index.js';

const app = express();

// Core Middlewares
app.use(cors({
  origin: process.env.CLIENT_URL || '*',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'RAAHI Backend API is operational',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// API v1 Routes
app.use('/api/v1', apiV1Routes);

// 404 Route Handler
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    success: false,
    errorCode: 'NOT_FOUND',
    message: `Cannot ${req.method} ${req.originalUrl}`
  });
});

// Global Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('[Error]', err.stack || err.message);
  res.status(err.status || 500).json({
    status: 'error',
    success: false,
    errorCode: 'SERVER_ERROR',
    message: err.message || 'Internal Server Error'
  });
});

export default app;
