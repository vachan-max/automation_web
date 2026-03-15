import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { config } from './config/index.js';
import authRoutes from './api/routes/auth.routes.js';

const app = express();

// =====================================================
// MIDDLEWARE
// =====================================================

// Security headers
app.use(helmet());

// Cross-Origin Resource Sharing
// In production, we will restrict 'origin' to our frontend domain
app.use(cors({
  origin: config.env === 'development' ? '*' : config.frontendUrl
}));

// Request Logging
app.use(morgan('dev'));

// Parse JSON bodies (as sent by API clients)
app.use(express.json());

// =====================================================
// ROUTES
// =====================================================

// Health Check Endpoint
// Used by load balancers or to verify the server is alive
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Server is healthy',
    timestamp: new Date().toISOString(),
    env: config.env
  });
});

// Placeholder for API routes (we will mount these in Phase 8)
app.use('/api/v1/auth', authRoutes);

// =====================================================
// ERROR HANDLING
// =====================================================

// 404 Handler
app.use((req, res, next) => {
  res.status(404).json({
    status: 'error',
    message: `Not Found - ${req.originalUrl}`
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  // only log stack trace in development to avoid leaking details in production
  if (process.env.NODE_ENV === 'development' || req.app.get('env') === 'development') {
    console.error(err.stack);
  } else {
    console.error(err.message);
  }
  res.status(500).json({
    status: 'error',
    message: 'Internal Server Error'
  });
});

export default app;
