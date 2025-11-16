// server/src/controllers/tenantController.js (UPGRADED)
const Tenant = require('../models/Tenant');
const Property = require('../models/Property');
const Payment = require('../models/Payment');
const User = require('../models/User');
const Lease = require('../models/Lease');


/**
 * @desc    Create new tenant
 * @route   POST /api/tenants
 * @access  Private (Agent/Employee with permission)
 */
exports.createTenant = async (req, res, next) => {
  try {
    const {
      userId, // For existing seeker conversion
      userData, // For new user creation
      property,
      unit, // 🆕 ADDED: Unit ID if property has units
      moveInDate,
      rentAmount,
      depositAmount,
      leaseStartDate,
      leaseEndDate,
      leaseDuration,
      emergencyContact,
      employmentInfo,
      references
    } = req.body;

    console.log('📝 Creating tenant with data:', {
      userId,
      userData: userData ? { ...userData, password: '***' } : null,
      property,
      unit,
      moveInDate,
      rentAmount,
      depositAmount,
      createdBy: req.user._id,
      creatorRole: req.user.role
    });

    // Validate required fields
    if (!property || !moveInDate || !rentAmount || !depositAmount || !leaseStartDate || !leaseEndDate) {
      return res.status(400).json({
        success: false,
        message: 'Missing required lease information'
      });
    }

    // Check if property exists and is available
    const propertyDoc = await Property.findById(property);
    if (!propertyDoc) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    // 🆕 VALIDATION: If property has units, unit must be specified
    if (propertyDoc.hasUnits && !unit) {
      return res.status(400).json({
        success: false,
        message: 'Unit selection required for multi-unit property'
      });
    }

    // 🆕 VALIDATION: Check if specified unit exists and is available
    if (unit) {
      const unitDoc = propertyDoc.units.id(unit);
      if (!unitDoc) {
        return res.status(404).json({
          success: false,
          message: 'Unit not found'
        });
      }
      if (unitDoc.availability !== 'available') {
        return res.status(400).json({
          success: false,
          message: `Unit ${unitDoc.unitNumber} is not available (Status: ${unitDoc.availability})`
        });
      }
    }

    // For single properties, check availability
    if (!propertyDoc.hasUnits && propertyDoc.availability !== 'available') {
      return res.status(400).json({
        success: false,
        message: 'Property is not available for rent'
      });
    }

    let tenantUser;

    // Handle user creation or conversion
    if (userId) {
      // Converting existing seeker to tenant
      console.log('🔄 Converting existing seeker to tenant:', userId);
      
      tenantUser = await User.findById(userId);
      if (!tenantUser) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      // Update user role to tenant
      if (tenantUser.role === 'seeker') {
        tenantUser.role = 'tenant';
        await tenantUser.save();
        console.log('✅ Updated user role from seeker to tenant');
      }

    } else if (userData) {
      // Creating new tenant user
      console.log('➕ Creating new tenant user');

      // Check if user already exists
      const existingUser = await User.findOne({
        $or: [
          { email: userData.email },
          { idNumber: userData.idNumber }
        ]
      });

      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: existingUser.email === userData.email 
            ? 'Email already registered' 
            : 'ID number already registered'
        });
      }

      // Create new user with mustChangePassword flag
      tenantUser = await User.create({
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        phone: userData.phone,
        idNumber: userData.idNumber,
        password: userData.password,
        role: 'tenant',
        mustChangePassword: true,
        isActive: true,
        verified: false
      });

      console.log('✅ Created new tenant user with mustChangePassword=true');

    } else {
      return res.status(400).json({
        success: false,
        message: 'Either userId or userData is required'
      });
    }

// REPLACE the lease creation section in tenantController.js (around line 125-145)
// Find this section and replace it:

// 🆕 CRITICAL: Determine the actual agent for the lease
let actualAgent = req.user._id;
if (req.user.role === 'employee' && req.user.supervisor) {
  actualAgent = req.user.supervisor;
  console.log('👥 Employee creating lease - assigning to supervisor/agent:', actualAgent);
}

// Create lease with approval workflow
console.log('📄 Creating lease agreement with approval workflow');

// 🆕 Build lease data object
const leaseData = {
  property: property,
  tenant: tenantUser._id,
  agent: actualAgent,
  createdBy: req.user._id, // ✅ CRITICAL: Track who created it
  startDate: new Date(leaseStartDate),
  endDate: new Date(leaseEndDate),
  rentAmount: parseFloat(rentAmount),
  depositAmount: parseFloat(depositAmount),
  paymentDueDate: 1,
  status: 'pending',
  signedByAgent: req.user.role !== 'employee',
  agentSignatureDate: req.user.role !== 'employee' ? new Date() : null,
  approvalHistory: [{
    action: 'created',
    performedBy: req.user._id,
    performedByRole: req.user.role,
    comments: `Lease created by ${req.user.role}`,
    timestamp: new Date()
  }]
};

// 🆕 CRITICAL: Include unit if specified
if (unit) {
  leaseData.unit = unit;
  console.log('📦 Including unit in lease:', unit);
}

const lease = await Lease.create(leaseData);
console.log('✅ Lease created with status "pending":', lease._id);

    // 🆕 NOTIFICATION: Send notification to supervisor if created by employee
    if (req.user.role === 'employee' && req.user.supervisor) {
      try {
        const notificationService = require('../services/notificationService');
        await notificationService.sendNotification(
          req.user.supervisor,
          'New Lease Created by Employee',
          `A new lease has been created by ${req.user.firstName} ${req.user.lastName} for ${propertyDoc.name} and requires your approval.`,
          'application_status',
          `/leases/pending-approval`
        );
        console.log('📢 Notification sent to supervisor for approval');
      } catch (notifError) {
        console.error('❌ Failed to send notification:', notifError);
        // Don't fail the whole process if notification fails
      }
    }

    // 🆕 HOLD: Don't update property/unit status until lease is approved
    // The property/unit will remain available until the lease is approved
    console.log('⏳ Property/unit status update deferred until lease approval');

    // Populate tenant data for response
    const populatedTenant = await Tenant.findById(tenantUser._id)
      .populate('user', 'firstName lastName email phone')
      .populate('property', 'title location rent')
      .populate('lease')
      .populate('agent', 'firstName lastName email');

    console.log('🎉 Tenant creation successful - awaiting approval');

    res.status(201).json({
      success: true,
      message: req.user.role === 'employee' 
        ? 'Tenant created successfully. Awaiting supervisor approval.' 
        : 'Tenant created successfully.',
      tenant: populatedTenant,
      userCreated: !userId,
      userEmail: tenantUser.email,
      mustChangePassword: tenantUser.mustChangePassword,
      requiresApproval: req.user.role === 'employee', // 🆕 Flag for frontend
      status: 'pending' // 🆕 Inform frontend of status
    });

  } catch (error) {
    console.error('❌ Create tenant error:', error);
    next(error);
  }
};

// @desc    Get all tenants
// @route   GET /api/tenants
// @access  Private (Agent/Admin only)
exports.getTenants = async (req, res, next) => {
  try {
    const { status, property, search } = req.query;

    const query = {};

    // Filter by status
    if (status) {
      query.status = status;
    }

    // Filter by property
    if (property) {
      query.property = property;
    }

    // Search by user details
    if (search) {
      const users = await User.find({
        $or: [
          { firstName: { $regex: search, $options: 'i' } },
          { lastName: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } }
        ]
      }).select('_id');

      query.user = { $in: users.map(u => u._id) };
    }

    const tenants = await Tenant.find(query)
      .populate('user', 'firstName lastName email phone avatar')
      .populate('property', 'title location rent bedrooms bathrooms')
      .populate('lease', 'startDate endDate status')
      .populate('agent', 'firstName lastName email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tenants.length,
      tenants
    });

  } catch (error) {
    console.error('Get tenants error:', error);
    next(error);
  }
};

// @desc    Get single tenant
// @route   GET /api/tenants/:id
// @access  Private
exports.getTenant = async (req, res, next) => {
  try {
    const tenant = await Tenant.findById(req.params.id)
      .populate('user')
      .populate('property')
      .populate('lease')
      .populate('paymentHistory')
      .populate('maintenanceRequests')
      .populate('agent', 'firstName lastName email phone');

    if (!tenant) {
      return res.status(404).json({
        success: false,
        message: 'Tenant not found'
      });
    }

    res.status(200).json({
      success: true,
      tenant
    });

  } catch (error) {
    console.error('Get tenant error:', error);
    next(error);
  }
};

// @desc    Update tenant
// @route   PUT /api/tenants/:id
// @access  Private (Agent/Admin only)
exports.updateTenant = async (req, res, next) => {
  try {
    const {
      emergencyContact,
      employmentInfo,
      references,
      status,
      notes
    } = req.body;

    const tenant = await Tenant.findById(req.params.id);

    if (!tenant) {
      return res.status(404).json({
        success: false,
        message: 'Tenant not found'
      });
    }

    // Update fields
    if (emergencyContact) tenant.emergencyContact = emergencyContact;
    if (employmentInfo) tenant.employmentInfo = employmentInfo;
    if (references) tenant.references = references;
    if (status) tenant.status = status;

    // Add note if provided
    if (notes) {
      tenant.notes.push({
        content: notes,
        createdBy: req.user._id
      });
    }

    await tenant.save();

    const updatedTenant = await Tenant.findById(tenant._id)
      .populate('user')
      .populate('property')
      .populate('lease');

    res.status(200).json({
      success: true,
      message: 'Tenant updated successfully',
      tenant: updatedTenant
    });

  } catch (error) {
    console.error('Update tenant error:', error);
    next(error);
  }
};

// @desc    Terminate tenant lease
// @route   POST /api/tenants/:id/terminate
// @access  Private (Agent/Admin only)
exports.terminateTenant = async (req, res, next) => {
  try {
    const { reason, moveOutDate } = req.body;

    const tenant = await Tenant.findById(req.params.id);

    if (!tenant) {
      return res.status(404).json({
        success: false,
        message: 'Tenant not found'
      });
    }

    // Update tenant status
    tenant.status = 'terminated';
    tenant.moveOutDate = moveOutDate || new Date();
    await tenant.save();

    // Update lease
    const lease = await Lease.findById(tenant.lease);
    if (lease) {
      lease.status = 'terminated';
      lease.terminationReason = reason;
      lease.terminationDate = new Date();
      lease.terminatedBy = req.user._id;
      await lease.save();
    }

    // Update property availability
    const property = await Property.findById(tenant.property);
    if (property) {
      property.availability = 'available';
      property.status = 'available';
      await property.save();
    }

    res.status(200).json({
      success: true,
      message: 'Tenant lease terminated successfully',
      tenant
    });

  } catch (error) {
    console.error('Terminate tenant error:', error);
    next(error);
  }
};
/**
 * @desc    Get all tenants (filtered by role)
 * @route   GET /api/tenants
 * @access  Private
 */
exports.getAllTenants = async (req, res) => {
  try {
    const { status, property, search, page = 1, limit = 10 } = req.query;
    const query = {};

    console.log('User making request:', {
      userId: req.user._id,
      role: req.user.role
    });

    // CRITICAL: Filter based on user role - UPDATED
    if (req.user.role === 'employee') {
      // Employee sees only tenants they created
      query.createdBy = req.user._id;
      console.log('👤 Employee filter: Only tenants created by themselves');
    } else if (req.user.role === 'agent' || req.user.role === 'landlord') {
      // Agent/Landlord sees ALL tenants under their management:
      // 1. Tenants where they are the direct agent, OR
      // 2. Tenants created by employees in their agency/branch
      
      console.log('🔍 Finding employees for agent:', req.user._id);
      
      // Try different ways to find employees under this agent
      const employees = await User.find({
        role: 'employee',
        $or: [
          { agent: req.user._id }, // Direct agent assignment
          { createdBy: req.user._id }, // Employees created by this agent
          { branch: req.user.branch }, // Same branch (if you have branch system)
          { agency: req.user.agency } // Same agency (if you have agency system)
        ]
      }).select('_id firstName lastName email agent createdBy branch');
      
      console.log('👥 Employees found:', employees.map(emp => ({
        id: emp._id,
        name: `${emp.firstName} ${emp.lastName}`,
        agent: emp.agent,
        createdBy: emp.createdBy,
        branch: emp.branch
      })));
      
      const employeeIds = employees.map(emp => emp._id);
      
      // If no employees found, just show agent's own tenants
      if (employeeIds.length === 0) {
        console.log('ℹ️ No employees found, showing only agent-owned tenants');
        query.agent = req.user._id;
      } else {
        // Query: tenants where agent is current user OR created by their employees
        query.$or = [
          { agent: req.user._id }, // Direct agent assignments
          { createdBy: { $in: employeeIds } } // Created by employees
        ];
        console.log('🏢 Agent/Landlord filter: All tenants under their management');
      }
    }
    // Admin sees all tenants (no filter)

    console.log('Role-based filter:', JSON.stringify(query, null, 2));

    // Additional filters
    if (status) query.status = status;
    if (property) query.property = property;

    // Search filter
    if (search) {
      const users = await User.find({
        $or: [
          { firstName: { $regex: search, $options: 'i' } },
          { lastName: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } }
        ]
      }).select('_id');

      query.user = { $in: users.map(u => u._id) };
    }

    console.log('Final query:', JSON.stringify(query, null, 2));

    const tenants = await Tenant.find(query)
      .populate('user')
      .populate('property')
      .populate('lease')
      .populate('createdBy')
      .populate('agent')
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Tenant.countDocuments(query);

    console.log(`Found ${tenants.length} tenants out of ${total} total`);
    
    // Debug: Show tenant ownership
    tenants.forEach(tenant => {
      const createdByName = tenant.createdBy ? 
        `${tenant.createdBy.firstName} ${tenant.createdBy.lastName}` : 'Unknown';
      const agentName = tenant.agent ? 
        `${tenant.agent.firstName} ${tenant.agent.lastName}` : 'No Agent';
      
      console.log(`   - Tenant: ${tenant.user?.firstName} ${tenant.user?.lastName}, Created By: ${createdByName} (${tenant.createdBy?._id}), Agent: ${agentName} (${tenant.agent?._id})`);
    });

    res.json({
      success: true,
      tenants,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Get tenants error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};
/**
 * @desc    Get tenant by ID
 * @route   GET /api/tenants/:id
 * @access  Private
 */
exports.getTenantById = async (req, res) => {
  try {
    const tenant = await Tenant.findById(req.params.id)
      .populate('user')
      .populate('property')
      .populate('lease')
      .populate('createdBy', 'firstName lastName email');

    if (!tenant) {
      return res.status(404).json({
        success: false,
        message: 'Tenant not found'
      });
    }

    // Authorization check
    if (req.user.role === 'employee' && tenant.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this tenant'
      });
    }

    // Get payment history
    const payments = await Payment.find({ tenant: tenant._id })
      .sort({ paymentDate: -1 })
      .limit(10);

    res.json({
      success: true,
      tenant,
      paymentHistory: payments
    });
  } catch (error) {
    console.error('Get tenant error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

/**
 * @desc    Update tenant
 * @route   PUT /api/tenants/:id
 * @access  Private
 */
exports.updateTenant = async (req, res) => {
  try {
    const tenant = await Tenant.findById(req.params.id);

    if (!tenant) {
      return res.status(404).json({
        success: false,
        message: 'Tenant not found'
      });
    }

    // Authorization check for employees
    if (req.user.role === 'employee' && tenant.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this tenant'
      });
    }

    const {
      emergencyContact,
      employmentInfo,
      references,
      status,
      depositStatus,
      moveOutDate
    } = req.body;

    if (emergencyContact) tenant.emergencyContact = emergencyContact;
    if (employmentInfo) tenant.employmentInfo = employmentInfo;
    if (references) tenant.references = references;
    if (status) tenant.status = status;
    if (depositStatus) tenant.depositStatus = depositStatus;
    if (moveOutDate) tenant.moveOutDate = moveOutDate;

    await tenant.save();

    const updatedTenant = await Tenant.findById(tenant._id)
      .populate('user', 'firstName lastName email phone')
      .populate('property', 'name address')
      .populate('lease');

    res.json({
      success: true,
      message: 'Tenant updated successfully',
      tenant: updatedTenant
    });
  } catch (error) {
    console.error('Update tenant error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

/**
 * @desc    Delete tenant
 * @route   DELETE /api/tenants/:id
 * @access  Private (Agent/Admin only - employees cannot delete)
 */
exports.deleteTenant = async (req, res) => {
  try {
    const tenant = await Tenant.findById(req.params.id);

    if (!tenant) {
      return res.status(404).json({
        success: false,
        message: 'Tenant not found'
      });
    }

    // Employees cannot delete tenants
    if (req.user.role === 'employee') {
      return res.status(403).json({
        success: false,
        message: 'Employees are not authorized to delete tenants'
      });
    }

    // Update property occupancy
    const property = await Property.findById(tenant.property);
    if (property) {
      property.currentOccupancy = Math.max(0, property.currentOccupancy - 1);
      property.status = property.currentOccupancy === 0 ? 'available' : property.status;
      await property.save();
    }

    // Update lease status
    await Lease.findByIdAndUpdate(tenant.lease, { status: 'terminated' });

    await tenant.deleteOne();

    res.json({
      success: true,
      message: 'Tenant deleted successfully'
    });
  } catch (error) {
    console.error('Delete tenant error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

/**
 * @desc    Get tenant statistics
 * @route   GET /api/tenants/stats
 * @access  Private
 */
exports.getTenantStats = async (req, res) => {
  try {
    let filter = {};
    
    console.log('📊 Stats - User making request:', {
      userId: req.user._id,
      role: req.user.role
    });

    // Apply the same role-based filtering as getAllTenants
    if (req.user.role === 'employee') {
      filter.createdBy = req.user._id;
      console.log('👤 Stats - Employee filter: Only tenants created by themselves');
    } else if (req.user.role === 'agent' || req.user.role === 'landlord') {
      // Agent/Landlord sees ALL tenants under their management:
      // 1. Tenants where they are the direct agent, OR
      // 2. Tenants created by employees in their agency/branch
      
      console.log('🔍 Stats - Finding employees for agent:', req.user._id);
      
      // Try different ways to find employees under this agent
      const employees = await User.find({
        role: 'employee',
        $or: [
          { agent: req.user._id }, // Direct agent assignment
          { createdBy: req.user._id }, // Employees created by this agent
          { branch: req.user.branch }, // Same branch (if you have branch system)
          { agency: req.user.agency } // Same agency (if you have agency system)
        ]
      }).select('_id firstName lastName email agent createdBy branch');
      
      console.log('👥 Stats - Employees found:', employees.map(emp => ({
        id: emp._id,
        name: `${emp.firstName} ${emp.lastName}`,
        agent: emp.agent,
        createdBy: emp.createdBy,
        branch: emp.branch
      })));
      
      const employeeIds = employees.map(emp => emp._id);
      
      // If no employees found, just show agent's own tenants
      if (employeeIds.length === 0) {
        console.log('ℹ️ Stats - No employees found, showing only agent-owned tenants');
        filter.agent = req.user._id;
      } else {
        // Query: tenants where agent is current user OR created by their employees
        filter.$or = [
          { agent: req.user._id }, // Direct agent assignments
          { createdBy: { $in: employeeIds } } // Created by employees
        ];
        console.log('🏢 Stats - Agent/Landlord filter: All tenants under their management');
      }
    }
    // Admin sees all tenants (no filter)

    console.log('📊 Stats filter:', JSON.stringify(filter, null, 2));
    
    const stats = {
      total: await Tenant.countDocuments(filter),
      active: await Tenant.countDocuments({ ...filter, status: 'active' }),
      inactive: await Tenant.countDocuments({ ...filter, status: 'inactive' }),
      terminated: await Tenant.countDocuments({ ...filter, status: 'terminated' })
    };
    
    console.log('📈 Calculated stats:', stats);
    
    res.json({
      success: true,
      stats
    });
  } catch (error) {
    console.error('Get tenant stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching tenant statistics'
    });
  }
};
/**
 * @desc    Convert seeker to tenant
 * @route   POST /api/tenants/convert-seeker
 * @access  Private
 */
exports.convertSeekerToTenant = async (req, res) => {
  try {
    const { userId } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (user.role !== 'seeker') {
      return res.status(400).json({
        success: false,
        message: 'User is not a seeker'
      });
    }

    user.role = 'tenant';
    await user.save();

    res.json({
      success: true,
      message: 'Seeker converted to tenant successfully',
      user: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Convert seeker error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

/**
 * @desc    Update tenant status when lease is approved/rejected
 * @route   PATCH /api/tenants/:id/lease-status
 * @access  Private
 */
exports.updateTenantLeaseStatus = async (req, res) => {
  try {
    const { status, leaseId } = req.body;

    const tenant = await Tenant.findOne({ 
      _id: req.params.id,
      lease: leaseId 
    });

    if (!tenant) {
      return res.status(404).json({
        success: false,
        message: 'Tenant not found'
      });
    }

    // Update tenant status based on lease approval
    if (status === 'approved') {
      tenant.status = 'active';
      
      // Now update the property/unit status
      const property = await Property.findById(tenant.property);
      if (property) {
        if (tenant.unit && property.hasUnits) {
          // Multi-unit property: Mark specific unit as occupied
          await property.occupyUnit(
            tenant.unit,
            tenant.user,
            tenant.lease.startDate,
            tenant.lease.endDate
          );
          console.log('✅ Unit marked as occupied after lease approval');
        } else {
          // Single property: Mark entire property as occupied
          property.availability = 'occupied';
          property.status = 'occupied';
          await property.save();
          console.log('✅ Property marked as occupied after lease approval');
        }
      }
    } else if (status === 'rejected') {
      tenant.status = 'rejected';
    }

    await tenant.save();

    res.json({
      success: true,
      message: `Tenant status updated to ${status}`,
      tenant
    });
  } catch (error) {
    console.error('Update tenant lease status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};
module.exports = exports;