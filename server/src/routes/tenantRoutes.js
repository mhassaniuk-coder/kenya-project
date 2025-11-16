// server/src/routes/tenant.js (or tenantRoutes.js)
const express = require('express');
const router = express.Router();
const tenantDashboardController = require('../controllers/tenantDashboardController');
const { protect: authenticateToken } = require('../middleware/auth');
const { authorizeRoles } = require('../middleware/roleAuth');

// Middleware to ensure only tenants can access these routes
const tenantOnly = (req, res, next) => {
  if (req.user.role !== 'tenant') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Tenants only.'
    });
  }
  next();
};

// ==================== TENANT DASHBOARD ROUTES ====================

/**
 * @route   GET /api/tenant/dashboard
 * @desc    Get tenant dashboard data
 * @access  Private (Tenant only)
 */
router.get(
  '/dashboard',
  authenticateToken,
  tenantOnly,
  tenantDashboardController.getTenantDashboard
);

/**
 * @route   GET /api/tenant/profile
 * @desc    Get tenant profile
 * @access  Private (Tenant only)
 */
router.get(
  '/profile',
  authenticateToken,
  tenantOnly,
  tenantDashboardController.getTenantProfile
);

/**
 * @route   PUT /api/tenant/profile
 * @desc    Update tenant profile
 * @access  Private (Tenant only)
 */
router.put(
  '/profile',
  authenticateToken,
  tenantOnly,
  tenantDashboardController.updateTenantProfile
);

// ==================== PAYMENT ROUTES ====================

/**
 * @route   GET /api/tenant/payment-info
 * @desc    Get current payment information
 * @access  Private (Tenant only)
 */
router.get(
  '/payment-info',
  authenticateToken,
  tenantOnly,
  tenantDashboardController.getPaymentInfo
);

/**
 * @route   GET /api/tenant/payments
 * @desc    Get payment history
 * @access  Private (Tenant only)
 */
router.get(
  '/payments',
  authenticateToken,
  tenantOnly,
  tenantDashboardController.getPaymentHistory
);

/**
 * @route   POST /api/tenant/payments
 * @desc    Make a rent payment
 * @access  Private (Tenant only)
 */
router.post(
  '/payments',
  authenticateToken,
  tenantOnly,
  tenantDashboardController.makePayment
);

// ==================== LEASE ROUTES ====================

/**
 * @route   GET /api/tenant/lease
 * @desc    Get lease information
 * @access  Private (Tenant only)
 */
router.get(
  '/lease',
  authenticateToken,
  tenantOnly,
  tenantDashboardController.getLeaseInfo
);

/**
 * @route   GET /api/tenant/lease/download
 * @desc    Download lease document
 * @access  Private (Tenant only)
 */
router.get(
  '/lease/download',
  authenticateToken,
  tenantOnly,
  tenantDashboardController.downloadLeaseDocument
);

// ==================== MAINTENANCE ROUTES ====================

/**
 * @route   GET /api/tenant/maintenance
 * @desc    Get maintenance requests
 * @access  Private (Tenant only)
 */
router.get(
  '/maintenance',
  authenticateToken,
  tenantOnly,
  tenantDashboardController.getMaintenanceRequests
);

/**
 * @route   POST /api/tenant/maintenance
 * @desc    Create maintenance request
 * @access  Private (Tenant only)
 */
router.post(
  '/maintenance',
  authenticateToken,
  tenantOnly,
  tenantDashboardController.createMaintenanceRequest
);

module.exports = router;