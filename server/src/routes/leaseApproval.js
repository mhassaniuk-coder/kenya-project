const express = require('express');
const router = express.Router();
const leaseApprovalController = require('../controllers/leaseApprovalController');
const { protect: authenticateToken } = require('../middleware/auth');
const { authorizeRoles } = require('../middleware/roleAuth');
const User = require('../models/User');
const Lease = require('../models/Lease');

// Middleware to check if user is agent/landlord for the property or supervising employee
const checkPropertyAccess = async (req, res, next) => {
  try {
    const lease = await Lease.findById(req.params.leaseId)
      .populate('property')
      .populate('agent');

    if (!lease) {
      return res.status(404).json({
        success: false,
        message: 'Lease not found'
      });
    }

    // Check direct access (agent is the assigned agent)
    if (req.user.role === 'agent' && lease.agent._id.toString() === req.user.id) {
      return next();
    }

    // Check if user is landlord of the property
    if (req.user.role === 'landlord' && lease.property.landlord.toString() === req.user.id) {
      return next();
    }

    // Check if user is agent supervising the employee who created the lease
    if (req.user.role === 'agent') {
      // Get the employee who created the lease (if any)
      const leaseCreator = await User.findById(lease.createdBy);
      
      if (leaseCreator && leaseCreator.supervisor && leaseCreator.supervisor.toString() === req.user.id) {
        return next();
      }
    }

    // Check if user is admin
    if (req.user.role === 'admin') {
      return next();
    }

    return res.status(403).json({
      success: false,
      message: 'Access denied. You are not authorized to manage this lease.'
    });

  } catch (error) {
    console.error('Access check error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during access verification'
    });
  }
};

/**
 * @route   GET /api/leases/pending-approval
 * @desc    Get leases pending approval (including employee-created leases)
 * @access  Private (Agent/Landlord/Admin)
 */
router.get(
  '/pending-approval',
  authenticateToken,
  authorizeRoles('agent', 'landlord', 'admin'),
  leaseApprovalController.getPendingApprovalLeases
);

/**
 * @route   GET /api/leases/employee-leases
 * @desc    Get leases created by employees under this agent
 * @access  Private (Agent)
 */
router.get(
  '/employee-leases',
  authenticateToken,
  authorizeRoles('agent','employee'),
  leaseApprovalController.getEmployeeLeases
);

/**
 * @route   PATCH /api/leases/:leaseId/approve-tenant
 * @desc    Approve tenant for lease signing (agent can approve own and employee leases)
 * @access  Private (Agent/Landlord)
 */
router.patch(
  '/:leaseId/approve-tenant',
  authenticateToken,
  authorizeRoles('agent', 'landlord'),
  checkPropertyAccess,
  leaseApprovalController.approveTenantForSigning
);

/**
 * @route   PATCH /api/leases/:leaseId/reject-tenant
 * @desc    Reject tenant for lease signing (agent can reject own and employee leases)
 * @access  Private (Agent/Landlord)
 */
router.patch(
  '/:leaseId/reject-tenant',
  authenticateToken,
  authorizeRoles('agent', 'landlord'),
  checkPropertyAccess,
  leaseApprovalController.rejectTenantForSigning
);

/**
 * @route   GET /api/leases/:leaseId/approval-status
 * @desc    Get lease approval status
 * @access  Private (Agent/Landlord/Tenant)
 */
router.get(
  '/:leaseId/approval-status',
  authenticateToken,
  leaseApprovalController.getLeaseApprovalStatus
);


/**
 * @route   PATCH /api/leases/:leaseId/reject-tenant
 * @desc    Reject tenant for lease signing
 * @access  Private (Agent/Landlord)
 */
router.patch(
  '/:leaseId/reject-tenant',
  authenticateToken,
  authorizeRoles('agent', 'landlord'),
  checkPropertyAccess,
  leaseApprovalController.rejectTenantForSigning
);

/**
 * @route   PATCH /api/leases/:leaseId/request-changes
 * @desc    Request changes to lease before tenant signing
 * @access  Private (Agent/Landlord)
 */
router.patch(
  '/:leaseId/request-changes',
  authenticateToken,
  authorizeRoles('agent', 'landlord'),
  checkPropertyAccess,
  leaseApprovalController.requestLeaseChanges
);

/**
 * @route   GET /api/leases/dashboard
 * @desc    Get all leases for dashboard (all statuses)
 * @access  Private (Agent/Landlord/Admin/Employee)
 */
router.get(
  '/dashboard',
  authenticateToken,
  authorizeRoles('agent', 'landlord', 'admin', 'employee'), // ✅ Added 'employee'
  leaseApprovalController.getDashboardLeases
);

// Add this route to your lease routes file (after line 47)

/**
 * @route   GET /api/leases/dashboard-stats
 * @desc    Get dashboard statistics for employee/agent
 * @access  Private (Employee/Agent)
 */
router.get(
  '/dashboard-stats',
  authenticateToken,
  authorizeRoles('employee', 'agent'),
  leaseApprovalController.getEmployeeDashboardStats
);

module.exports = router;