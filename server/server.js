const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const mongoSanitize = require('express-mongo-sanitize');
const rateLimit = require('express-rate-limit');
require('dotenv').config();
const mongoose = require('mongoose');

const app = express();

// NOTE: This server now supports connecting directly to a MongoDB Atlas URL
// provided via `process.env.MONGODB_URI`. We intentionally do not depend on
// Docker/Mongo startup here so the server can run in degraded mode while
// waiting for a valid Atlas connection string.

// 🧩 Import routes
const authRoutes = require('./src/routes/auth');
const userRoutes = require('./src/routes/users');
const propertyRoutes = require('./src/routes/properties');
const tenantRoutes = require('./src/routes/tenants');
const paymentRoutes = require('./src/routes/payments');
const maintenanceRoutes = require('./src/routes/maintenance');
const reviewRoutes = require('./src/routes/reviews');
const analyticsRoutes = require('./src/routes/analytics');
const hierarchyRoutes = require('./src/routes/hierarchy');
const tenantDashboardRoutes = require('./src/routes/tenantRoutes'); 
const notificationRoutes = require('./src/routes/notifications'); 
const leaseApprovalRoutes = require('./src/routes/leaseApproval');

// 🧩 Import middleware
const errorHandler = require('./src/middleware/errorHandler');

// Security middleware
app.use(helmet());
app.use(mongoSanitize());
app.use(compression());

// CORS
const corsOptions = {
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true,
};
app.use(cors(corsOptions));

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});
app.use('/api/', limiter);

// ✅ Use routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/tenants', tenantRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/maintenance', maintenanceRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/hierarchy', hierarchyRoutes);
app.use('/api/tenant', tenantDashboardRoutes); 
app.use('/api/notifications', notificationRoutes);
app.use('/api/leases', leaseApprovalRoutes);



// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found'
  });
});

// Global error handler
app.use(errorHandler);

// Start server and attempt to connect to MongoDB Atlas if a connection string is provided.
const PORT = process.env.PORT || 5000;
const startServer = () => {
  // Bind explicitly to 0.0.0.0 to ensure the server listens on all IPv4 interfaces
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server running on port ${PORT} and bound to 0.0.0.0`);
  });
};

// Start the server immediately so the app runs in degraded mode if DB is down.
// Try to connect to MongoDB in the background so a slow or missing DB doesn't
// block the HTTP server from becoming available.
const tryConnectMongo = () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.log('ℹ️ No MONGODB_URI provided. Server starting without DB connection.');
    startServer();
    return;
  }

  // Start server right away.
  startServer();

  // Attempt to connect asynchronously; log but do not block server startup.
  mongoose.connect(uri).then(() => {
    console.log('✅ MongoDB connected via MONGODB_URI');
  }).catch((err) => {
    console.warn('⚠️ Warning: Failed to connect to MongoDB Atlas using MONGODB_URI.');
    console.warn(err?.message || err);
  });
};

tryConnectMongo();
