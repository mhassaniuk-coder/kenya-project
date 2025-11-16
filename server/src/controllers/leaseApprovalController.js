// server/src/controllers/leaseApprovalController.js
const Lease = require('../models/Lease');
const User = require('../models/User');
const notificationService = require('../services/notificationService');

const leaseApprovalController = {
  /**
   * Get leases pending approval (including employee-created leases)
   */
  getPendingApprovalLeases: async (req, res) => {
    try {
      const userId = req.user.id;
      const userRole = req.user.role;
      
      let query = { status: 'pending' };
      
      if (userRole === 'admin') {
        // Admin can see all pending leases
        // No additional query filters needed
      } else if (userRole === 'agent') {
        // Agent can see:
        // 1. Leases where they are the direct agent
        // 2. Leases created by their employees
        const employeeIds = await User.find({ 
          supervisor: userId,
          role: 'employee'
        }).select('_id');
        
        const employeeObjectIds = employeeIds.map(emp => emp._id);
        
        query.$or = [
          { agent: userId }, // Direct agent leases
          { createdBy: { $in: employeeObjectIds } } // Employee-created leases
        ];
      } else if (userRole === 'landlord') {
        // Landlord can see leases for their properties
        query['property.landlord'] = userId;
      }

      const leases = await Lease.find(query)
        .populate('property', 'name address rentAmount landlord')
        .populate('tenant', 'firstName lastName email phone')
        .populate('agent', 'firstName lastName email')
        .populate('createdBy', 'firstName lastName role') // Show who created the lease
        .sort({ createdAt: -1 });

      res.json({
        success: true,
        data: leases
      });
    } catch (error) {
      console.error('Error fetching pending leases:', error);
      res.status(500).json({
        success: false,
        message: 'Server error'
      });
    }
  },
/**
 * Get leases created by current employee OR by employees under this agent
 */
getEmployeeLeases: async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;
    
    console.log(`[getEmployeeLeases] User ID: ${userId}, Role: ${userRole}`);
    
    let leases = [];
    let employees = [];
    
    if (userRole === 'employee') {
      // ✅ FIXED: Show only leases created by THIS employee
      leases = await Lease.find({ createdBy: userId })
        .populate('property')
        .populate('tenant', 'firstName lastName email phone')
        .populate('agent', 'firstName lastName email')
        .populate('createdBy', 'firstName lastName role')
        .sort({ createdAt: -1 })
        .lean();
        
      console.log(`[getEmployeeLeases] Found ${leases.length} leases for employee ${userId}`);
        
    } else if (userRole === 'agent') {
      // For agents, get their employees first
      employees = await User.find({ 
        supervisor: userId,
        role: 'employee'
      }).select('_id firstName lastName');

      const employeeIds = employees.map(emp => emp._id);
      
      // Show leases created by employees under this agent OR where agent is assigned
      leases = await Lease.find({
        $or: [
          { agent: userId }, // Leases where this agent is assigned
          { createdBy: { $in: employeeIds } } // Leases created by their employees
        ]
      })
        .populate('property')
        .populate('tenant', 'firstName lastName email phone')
        .populate('agent', 'firstName lastName email')
        .populate('createdBy', 'firstName lastName role')
        .sort({ createdAt: -1 })
        .lean();
        
      console.log(`[getEmployeeLeases] Found ${leases.length} leases for agent ${userId}`);
    }

    // Transform data to match frontend expectations
    const transformedLeases = leases.map(lease => ({
      ...lease,
      property: lease.property ? {
        name: lease.property.title,
        address: lease.property.location?.address,
        type: lease.property.propertyType,
        city: lease.property.location?.city,
        area: lease.property.location?.area,
        bedrooms: lease.property.bedrooms,
        bathrooms: lease.property.bathrooms,
        furnished: lease.property.furnished,
        buildingName: lease.property.buildingName,
      } : null
    }));

    console.log(`[getEmployeeLeases] Returning ${transformedLeases.length} leases`);
    
    res.json({
      success: true,
      data: {
        leases: transformedLeases,
        employeeCount: employees.length,
        employees
      }
    });
  } catch (error) {
    console.error('[getEmployeeLeases] Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching employee leases'
    });
  }
},
/**
 * Get all leases for dashboard (all statuses)
 */
getDashboardLeases: async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;
    
    let query = {};
    
    if (userRole === 'admin') {
      // Admin can see all leases
    } else if (userRole === 'agent') {
      // Agent can see their leases and employee leases
      const employeeIds = await User.find({ 
        supervisor: userId,
        role: 'employee'
      }).select('_id');
      
      const employeeObjectIds = employeeIds.map(emp => emp._id);
      
      query.$or = [
        { agent: userId },
        { createdBy: { $in: employeeObjectIds } }
      ];
    } else if (userRole === 'employee') {
      // Employee can see only their own created leases
      query.createdBy = userId;
    } else if (userRole === 'landlord') {
      // Landlord can see leases for their properties
      query['property.landlord'] = userId;
    }

    const leases = await Lease.find(query)
      .populate('property') // Populate full property object
      .populate('tenant', 'firstName lastName email phone')
      .populate('agent', 'firstName lastName email')
      .populate('createdBy', 'firstName lastName role')
      .sort({ createdAt: -1 })
      .lean(); // Convert to plain JavaScript object for manipulation

    // Transform data to hide property _id and format response
    const transformedLeases = leases.map(lease => ({
      ...lease,
      property: lease.property ? {
        name: lease.property.title, // ✅ Use 'title' field from Property model
        address: lease.property.location?.address,
        type: lease.property.propertyType,
        city: lease.property.location?.city,
        area: lease.property.location?.area,
        bedrooms: lease.property.bedrooms,
        bathrooms: lease.property.bathrooms,
        furnished: lease.property.furnished,
        buildingName: lease.property.buildingName,
        // Don't include _id or other sensitive fields
      } : null
    }));

    res.json({
      success: true,
      data: transformedLeases
    });
  } catch (error) {
    console.error('Error fetching dashboard leases:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
},

/**
 * Get dashboard statistics for employee
 * Returns stats based on what the employee has created/managed
 */
getEmployeeDashboardStats: async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;
    
    console.log(`[getDashboardStats] User ID: ${userId}, Role: ${userRole}`);
    
    let stats = {
      tenants: 0,
      payments: 0,
      properties: 0,
      leases: 0,
      pendingLeases: 0,
      approvedLeases: 0,
      rejectedLeases: 0,
      activeLeases: 0
    };

    if (userRole === 'employee') {
      // Get lease stats for this employee
      const leases = await Lease.find({ createdBy: userId }).lean();
      
      stats.leases = leases.length;
      stats.pendingLeases = leases.filter(l => l.status === 'pending').length;
      stats.approvedLeases = leases.filter(l => l.status === 'approved').length;
      stats.rejectedLeases = leases.filter(l => l.status === 'rejected').length;
      stats.activeLeases = leases.filter(l => l.status === 'active').length;
      
      // Get unique tenants from leases
      const uniqueTenantIds = [...new Set(leases.map(l => l.tenant?.toString()).filter(Boolean))];
      stats.tenants = uniqueTenantIds.length;
      
      // Get unique properties from leases
      const uniquePropertyIds = [...new Set(leases.map(l => l.property?.toString()).filter(Boolean))];
      stats.properties = uniquePropertyIds.length;
      
      // TODO: If you have a Payment model, fetch payment stats
      // const Payment = require('../models/Payment');
      // stats.payments = await Payment.countDocuments({ createdBy: userId });
      
    } else if (userRole === 'agent') {
      // Get employees under this agent
      const employees = await User.find({ 
        supervisor: userId,
        role: 'employee'
      }).select('_id');
      
      const employeeIds = employees.map(emp => emp._id);
      
      // Get leases created by employees or assigned to this agent
      const leases = await Lease.find({
        $or: [
          { agent: userId },
          { createdBy: { $in: employeeIds } }
        ]
      }).lean();
      
      stats.leases = leases.length;
      stats.pendingLeases = leases.filter(l => l.status === 'pending').length;
      stats.approvedLeases = leases.filter(l => l.status === 'approved').length;
      stats.rejectedLeases = leases.filter(l => l.status === 'rejected').length;
      stats.activeLeases = leases.filter(l => l.status === 'active').length;
      
      const uniqueTenantIds = [...new Set(leases.map(l => l.tenant?.toString()).filter(Boolean))];
      stats.tenants = uniqueTenantIds.length;
      
      const uniquePropertyIds = [...new Set(leases.map(l => l.property?.toString()).filter(Boolean))];
      stats.properties = uniquePropertyIds.length;
    }

    console.log(`[getDashboardStats] Stats:`, stats);
    
    res.json({
      success: true,
      data: stats
    });
    
  } catch (error) {
    console.error('[getDashboardStats] Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching dashboard statistics'
    });
  }
},
 
/**
 * Get lease approval status
 */
getLeaseApprovalStatus: async (req, res) => {
  try {
    const { leaseId } = req.params;
    
    const lease = await Lease.findById(leaseId)
      .populate('property', 'name address')
      .populate('tenant', 'firstName lastName email')
      .populate('agent', 'firstName lastName')
      .populate('createdBy', 'firstName lastName');

    if (!lease) {
      return res.status(404).json({
        success: false,
        message: 'Lease not found'
      });
    }

    // Check if user has access to this lease
    const hasAccess = req.user.role === 'admin' || 
                      lease.tenant._id.toString() === req.user.id ||
                      lease.agent._id.toString() === req.user.id ||
                      (req.user.role === 'landlord' && lease.property.landlord.toString() === req.user.id) ||
                      lease.createdBy._id.toString() === req.user.id;

    if (!hasAccess) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.json({
      success: true,
      data: lease
    });
  } catch (error) {
    console.error('Error fetching lease status:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
},

/**
 * Approve tenant for lease signing (handles both direct and employee leases)
 */
approveTenantForSigning: async (req, res) => {
  try {
    const { leaseId } = req.params;
    const { comments } = req.body;
    const approvedBy = req.user.id;
    const approvedByRole = req.user.role;

    const lease = await Lease.findByIdAndUpdate(
      leaseId,
      {
        status: 'approved',
        approvedBy,
        approvedByRole,
        approvalDate: new Date(),
        approvalComments: comments,
        $push: {
          approvalHistory: {
            action: 'approved',
            performedBy: approvedBy,
            performedByRole: approvedByRole,
            comments: comments || `Lease approved by ${approvedByRole}`,
            timestamp: new Date()
          }
        }
      },
      { new: true }
    )
    .populate('tenant', 'firstName lastName email')
    .populate('property', 'name address')
    .populate('createdBy', 'firstName lastName email') // Employee who created it
    .populate('agent', 'firstName lastName email');

    if (!lease) {
      return res.status(404).json({
        success: false,
        message: 'Lease not found'
      });
    }

    // Send notification to tenant
    await notificationService.sendNotification(
      lease.tenant._id,
      'Lease Application Approved',
      `Your lease application for ${lease.property.name} has been approved. You can now sign the lease agreement.`,
      'application_status',
      `/leases/${lease._id}/sign`
    );

    // Send notification to employee who created the lease (if different from approver)
    if (lease.createdBy && lease.createdBy._id.toString() !== approvedBy) {
      await notificationService.sendNotification(
        lease.createdBy._id,
        'Lease Approved by Supervisor',
        `The lease you created for ${lease.property.name} has been approved by your supervisor.`,
        'application_status',
        `/leases/${lease._id}`
      );
    }

    res.json({
      success: true,
      message: 'Tenant approved for lease signing',
      data: lease
    });
  } catch (error) {
    console.error('Error approving tenant:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
},

  /**
   * Reject tenant for lease signing (handles both direct and employee leases)
   */
  rejectTenantForSigning: async (req, res) => {
    try {
      const { leaseId } = req.params;
      const { reason } = req.body;
      const rejectedBy = req.user.id;
      const rejectedByRole = req.user.role;

      const lease = await Lease.findByIdAndUpdate(
        leaseId,
        {
          status: 'rejected',
          rejectedBy,
          rejectedByRole,
          rejectionDate: new Date(),
          rejectionReason: reason,
          $push: {
            approvalHistory: {
              action: 'rejected',
              performedBy: rejectedBy,
              performedByRole: rejectedByRole,
              comments: reason,
              timestamp: new Date()
            }
          }
        },
        { new: true }
      )
      .populate('tenant', 'firstName lastName email')
      .populate('property', 'name address')
      .populate('createdBy', 'firstName lastName email') // Employee who created it
      .populate('agent', 'firstName lastName email');

      if (!lease) {
        return res.status(404).json({
          success: false,
          message: 'Lease not found'
        });
      }

      // Send notification to tenant
      await notificationService.sendNotification(
        lease.tenant._id,
        'Lease Application Rejected',
        `Your lease application for ${lease.property.name} has been rejected. Reason: ${reason}`,
        'application_status',
        '/applications'
      );

      // Send notification to employee who created the lease (if different from rejecter)
      if (lease.createdBy && lease.createdBy._id.toString() !== rejectedBy) {
        await notificationService.sendNotification(
          lease.createdBy._id,
          'Lease Rejected by Supervisor',
          `The lease you created for ${lease.property.name} has been rejected by your supervisor. Reason: ${reason}`,
          'application_status',
          `/leases/${lease._id}`
        );
      }

      res.json({
        success: true,
        message: 'Tenant application rejected',
        data: lease
      });
    } catch (error) {
      console.error('Error rejecting tenant:', error);
      res.status(500).json({
        success: false,
        message: 'Server error'
      });
    }
  },

  /**
   * Request changes to lease before tenant signing
   */
  requestLeaseChanges: async (req, res) => {
    try {
      const { leaseId } = req.params;
      const { changesRequested, comments } = req.body;
      const requestedBy = req.user.id;
      const requestedByRole = req.user.role;

      const lease = await Lease.findByIdAndUpdate(
        leaseId,
        {
          status: 'changes_requested',
          changesRequested,
          changesRequestedBy: requestedBy,
          changesRequestedByRole: requestedByRole,
          changesRequestedDate: new Date(),
          $push: {
            approvalHistory: {
              action: 'changes_requested',
              performedBy: requestedBy,
              performedByRole: requestedByRole,
              comments: `${comments}. Changes: ${changesRequested}`,
              timestamp: new Date()
            }
          }
        },
        { new: true }
      )
      .populate('tenant', 'firstName lastName email')
      .populate('property', 'name address')
      .populate('createdBy', 'firstName lastName email');

      if (!lease) {
        return res.status(404).json({
          success: false,
          message: 'Lease not found'
        });
      }

      // Send notification to tenant
      await notificationService.sendNotification(
        lease.tenant._id,
        'Lease Changes Requested',
        `Changes have been requested for your lease agreement for ${lease.property.name}. Please review and update.`,
        'application_status',
        `/leases/${lease._id}/edit`
      );

      // Send notification to employee who created the lease (if different from requester)
      if (lease.createdBy && lease.createdBy._id.toString() !== requestedBy) {
        await notificationService.sendNotification(
          lease.createdBy._id,
          'Lease Changes Requested by Supervisor',
          `Changes have been requested for the lease you created for ${lease.property.name}. Please review and update.`,
          'application_status',
          `/leases/${lease._id}/edit`
        );
      }

      res.json({
        success: true,
        message: 'Changes requested for lease agreement',
        data: lease
      });
    } catch (error) {
      console.error('Error requesting changes:', error);
      res.status(500).json({
        success: false,
        message: 'Server error'
      });
    }
  }
};

module.exports = leaseApprovalController;