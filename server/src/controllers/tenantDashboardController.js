// server/src/controllers/tenantDashboardController.js
const Tenant = require('../models/Tenant');
const Payment = require('../models/Payment');
const Lease = require('../models/Lease');
const Property = require('../models/Property');
const Maintenance = require('../models/Maintenance'); // Assuming you have this model

/**
 * @desc    Get tenant dashboard data
 * @route   GET /api/tenant/dashboard
 * @access  Private (Tenant only)
 */
exports.getTenantDashboard = async (req, res) => {
  try {
    // Find tenant record for logged-in user
    const tenant = await Tenant.findOne({ user: req.user._id })
      .populate('property', 'title location rent bedrooms bathrooms images')
      .populate('lease')
      .populate('agent', 'firstName lastName email phone');

    if (!tenant) {
      return res.status(404).json({
        success: false,
        message: 'Tenant record not found'
      });
    }

    // Get current and next payment info
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const currentPayment = await Payment.findOne({
      tenant: req.user._id,
      'paymentPeriod.month': currentMonth,
      'paymentPeriod.year': currentYear
    });

    const nextMonth = currentMonth === 11 ? 0 : currentMonth + 1;
    const nextYear = currentMonth === 11 ? currentYear + 1 : currentYear;

    const nextPayment = await Payment.findOne({
      tenant: req.user._id,
      'paymentPeriod.month': nextMonth,
      'paymentPeriod.year': nextYear
    });

    // Get total paid amount
    const paidPayments = await Payment.find({
      tenant: req.user._id,
      status: 'paid'
    });
    const totalPaid = paidPayments.reduce((sum, p) => sum + p.amount, 0);

    // Get recent maintenance requests
    const maintenanceRequests = await Maintenance.find({
      tenant: req.user._id
    })
      .sort({ createdAt: -1 })
      .limit(3);

    // Calculate lease days remaining
    const daysRemaining = tenant.lease ? 
      Math.ceil((new Date(tenant.lease.endDate) - new Date()) / (1000 * 60 * 60 * 24)) : 0;

    res.json({
      success: true,
      data: {
        currentProperty: {
          id: tenant.property._id,
          title: tenant.property.title,
          address: tenant.property.location?.address || tenant.property.location,
          rent: tenant.property.rent,
          image: tenant.property.images?.[0] || '/api/placeholder/400/300'
        },
        lease: {
          startDate: tenant.lease?.startDate,
          endDate: tenant.lease?.endDate,
          status: tenant.lease?.status || 'active',
          daysRemaining,
          renewalNoticeRequired: tenant.lease?.terms?.renewalNoticeDays || 60
        },
        rentStatus: {
          currentMonth: currentPayment ? {
            amount: currentPayment.amount,
            dueDate: currentPayment.dueDate,
            status: currentPayment.status,
            paidDate: currentPayment.paidDate
          } : null,
          nextPayment: nextPayment ? {
            amount: nextPayment.amount,
            dueDate: nextPayment.dueDate,
            daysUntilDue: Math.ceil((new Date(nextPayment.dueDate) - new Date()) / (1000 * 60 * 60 * 24))
          } : {
            amount: tenant.rentAmount,
            dueDate: new Date(nextYear, nextMonth, tenant.lease?.paymentDueDate || 1),
            daysUntilDue: Math.ceil((new Date(nextYear, nextMonth, tenant.lease?.paymentDueDate || 1) - new Date()) / (1000 * 60 * 60 * 24))
          },
          totalPaid,
          overdueAmount: 0 // Calculate if needed
        },
        maintenanceRequests: maintenanceRequests.map(req => ({
          id: req._id,
          title: req.title,
          description: req.description,
          status: req.status,
          priority: req.priority,
          submittedDate: req.createdAt,
          completedDate: req.completedDate,
          category: req.category
        })),
        agent: {
          name: `${tenant.agent?.firstName} ${tenant.agent?.lastName}`,
          phone: tenant.agent?.phone,
          email: tenant.agent?.email,
          responseTime: '2 hours average' // You can calculate this from historical data
        }
      }
    });

  } catch (error) {
    console.error('Get tenant dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching dashboard data',
      error: error.message
    });
  }
};

/**
 * @desc    Get tenant payment information
 * @route   GET /api/tenant/payment-info
 * @access  Private (Tenant only)
 */
exports.getPaymentInfo = async (req, res) => {
  try {
    const tenant = await Tenant.findOne({ user: req.user._id })
      .populate('property', 'title location id')
      .populate('agent', 'firstName lastName email phone');

    if (!tenant) {
      return res.status(404).json({
        success: false,
        message: 'Tenant record not found'
      });
    }

    // Get current payment status
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    let currentRent = await Payment.findOne({
      tenant: req.user._id,
      'paymentPeriod.month': currentMonth,
      'paymentPeriod.year': currentYear
    });

    // If no payment record exists for current month, create one
    if (!currentRent) {
      const dueDate = new Date(currentYear, currentMonth, tenant.lease?.paymentDueDate || 1);
      
      currentRent = {
        amount: tenant.rentAmount,
        dueDate,
        status: new Date() > dueDate ? 'overdue' : 'due',
        daysUntilDue: Math.ceil((dueDate - new Date()) / (1000 * 60 * 60 * 24)),
        lateFee: new Date() > dueDate ? (tenant.rentAmount * 0.05) : 0 // 5% late fee
      };
    } else {
      currentRent = {
        amount: currentRent.amount,
        dueDate: currentRent.dueDate,
        status: currentRent.status,
        paidDate: currentRent.paidDate,
        daysUntilDue: Math.ceil((new Date(currentRent.dueDate) - new Date()) / (1000 * 60 * 60 * 24)),
        lateFee: currentRent.lateFee || 0
      };
    }

    // Next payment info
    const nextMonth = currentMonth === 11 ? 0 : currentMonth + 1;
    const nextYear = currentMonth === 11 ? currentYear + 1 : currentYear;
    const nextDueDate = new Date(nextYear, nextMonth, tenant.lease?.paymentDueDate || 1);

    res.json({
      success: true,
      data: {
        property: {
          title: tenant.property.title,
          address: tenant.property.location?.address || tenant.property.location,
          id: tenant.property._id.toString().toUpperCase()
        },
        currentRent,
        nextPayment: {
          amount: tenant.rentAmount,
          dueDate: nextDueDate
        },
        paymentMethods: [
          {
            id: 'card',
            name: 'Credit/Debit Card',
            processingTime: 'Instant',
            fee: 0
          },
          {
            id: 'mpesa',
            name: 'M-Pesa',
            processingTime: 'Instant',
            fee: 50
          },
          {
            id: 'bank',
            name: 'Bank Transfer',
            processingTime: '1-2 business days',
            fee: 0
          }
        ],
        agent: {
          name: `${tenant.agent?.firstName} ${tenant.agent?.lastName}`,
          phone: tenant.agent?.phone,
          email: tenant.agent?.email
        }
      }
    });

  } catch (error) {
    console.error('Get payment info error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching payment information',
      error: error.message
    });
  }
};

/**
 * @desc    Get tenant payment history
 * @route   GET /api/tenant/payments
 * @access  Private (Tenant only)
 */
exports.getPaymentHistory = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, startDate, endDate } = req.query;

    const query = { tenant: req.user._id };

    if (status && status !== 'all') {
      query.status = status;
    }

    if (startDate || endDate) {
      query.paidDate = {};
      if (startDate) query.paidDate.$gte = new Date(startDate);
      if (endDate) query.paidDate.$lte = new Date(endDate);
    }

    const payments = await Payment.find(query)
      .populate('property', 'title location')
      .sort({ paidDate: -1, dueDate: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));

    const total = await Payment.countDocuments(query);

    res.json({
      success: true,
      payments,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });

  } catch (error) {
    console.error('Get payment history error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching payment history',
      error: error.message
    });
  }
};

/**
 * @desc    Make a rent payment
 * @route   POST /api/tenant/payments
 * @access  Private (Tenant only)
 */
exports.makePayment = async (req, res) => {
  try {
    const { amount, paymentMethod, reference, notes } = req.body;

    const tenant = await Tenant.findOne({ user: req.user._id });

    if (!tenant) {
      return res.status(404).json({
        success: false,
        message: 'Tenant record not found'
      });
    }

    // Get or create current month payment
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    let payment = await Payment.findOne({
      tenant: req.user._id,
      'paymentPeriod.month': currentMonth,
      'paymentPeriod.year': currentYear
    });

    if (!payment) {
      payment = new Payment({
        tenant: req.user._id,
        property: tenant.property,
        agent: tenant.agent,
        lease: tenant.lease,
        amount: tenant.rentAmount,
        paymentType: 'rent',
        paymentMethod,
        dueDate: new Date(currentYear, currentMonth, tenant.lease?.paymentDueDate || 1),
        paymentPeriod: {
          month: currentMonth,
          year: currentYear
        },
        status: 'pending'
      });
    }

    // Process payment (in real app, integrate with payment gateway)
    payment.status = 'paid';
    payment.paidDate = new Date();
    payment.paymentMethod = paymentMethod;
    payment.reference = reference;
    payment.notes = notes;
    payment.transactionId = `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    await payment.save();

    res.json({
      success: true,
      message: 'Payment processed successfully',
      payment
    });

  } catch (error) {
    console.error('Make payment error:', error);
    res.status(500).json({
      success: false,
      message: 'Error processing payment',
      error: error.message
    });
  }
};

/**
 * @desc    Get tenant lease information
 * @route   GET /api/tenant/lease
 * @access  Private (Tenant only)
 */
exports.getLeaseInfo = async (req, res) => {
  try {
    const tenant = await Tenant.findOne({ user: req.user._id })
      .populate('lease')
      .populate('property', 'title location type bedrooms bathrooms')
      .populate({
        path: 'lease',
        populate: {
          path: 'agent',
          select: 'firstName lastName email phone'
        }
      });

    if (!tenant || !tenant.lease) {
      return res.status(404).json({
        success: false,
        message: 'Lease information not found'
      });
    }

    res.json({
      success: true,
      lease: tenant.lease
    });

  } catch (error) {
    console.error('Get lease info error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching lease information',
      error: error.message
    });
  }
};

/**
 * @desc    Download lease document
 * @route   GET /api/tenant/lease/download
 * @access  Private (Tenant only)
 */
exports.downloadLeaseDocument = async (req, res) => {
  try {
    const tenant = await Tenant.findOne({ user: req.user._id })
      .populate('lease');

    if (!tenant || !tenant.lease) {
      return res.status(404).json({
        success: false,
        message: 'Lease not found'
      });
    }

    if (!tenant.lease.documentUrl) {
      return res.status(404).json({
        success: false,
        message: 'Lease document not available'
      });
    }

    // In production, you would fetch the file from S3/cloud storage
    // For now, return the URL
    res.json({
      success: true,
      documentUrl: tenant.lease.documentUrl
    });

  } catch (error) {
    console.error('Download lease error:', error);
    res.status(500).json({
      success: false,
      message: 'Error downloading lease document',
      error: error.message
    });
  }
};

/**
 * @desc    Get tenant maintenance requests
 * @route   GET /api/tenant/maintenance
 * @access  Private (Tenant only)
 */
exports.getMaintenanceRequests = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;

    const query = { tenant: req.user._id };

    if (status && status !== 'all') {
      query.status = status;
    }

    const requests = await Maintenance.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));

    const total = await Maintenance.countDocuments(query);

    res.json({
      success: true,
      requests,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });

  } catch (error) {
    console.error('Get maintenance requests error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching maintenance requests',
      error: error.message
    });
  }
};

/**
 * @desc    Create maintenance request
 * @route   POST /api/tenant/maintenance
 * @access  Private (Tenant only)
 */
exports.createMaintenanceRequest = async (req, res) => {
  try {
    const { title, description, category, priority, contactMethod } = req.body;

    const tenant = await Tenant.findOne({ user: req.user._id });

    if (!tenant) {
      return res.status(404).json({
        success: false,
        message: 'Tenant record not found'
      });
    }

    const maintenanceRequest = await Maintenance.create({
      tenant: req.user._id,
      property: tenant.property,
      title,
      description,
      category,
      priority: priority || 'medium',
      status: 'pending',
      contactMethod,
      submittedDate: new Date()
    });

    res.status(201).json({
      success: true,
      message: 'Maintenance request submitted successfully',
      request: maintenanceRequest
    });

  } catch (error) {
    console.error('Create maintenance request error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating maintenance request',
      error: error.message
    });
  }
};

/**
 * @desc    Get tenant profile
 * @route   GET /api/tenant/profile
 * @access  Private (Tenant only)
 */
exports.getTenantProfile = async (req, res) => {
  try {
    const tenant = await Tenant.findOne({ user: req.user._id })
      .populate('user', '-password')
      .populate('property', 'title location')
      .populate('lease');

    if (!tenant) {
      return res.status(404).json({
        success: false,
        message: 'Tenant profile not found'
      });
    }

    res.json({
      success: true,
      profile: tenant
    });

  } catch (error) {
    console.error('Get tenant profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching profile',
      error: error.message
    });
  }
};

/**
 * @desc    Update tenant profile
 * @route   PUT /api/tenant/profile
 * @access  Private (Tenant only)
 */
exports.updateTenantProfile = async (req, res) => {
  try {
    const { emergencyContact, employmentInfo } = req.body;

    const tenant = await Tenant.findOne({ user: req.user._id });

    if (!tenant) {
      return res.status(404).json({
        success: false,
        message: 'Tenant profile not found'
      });
    }

    if (emergencyContact) tenant.emergencyContact = emergencyContact;
    if (employmentInfo) tenant.employmentInfo = employmentInfo;

    await tenant.save();

    res.json({
      success: true,
      message: 'Profile updated successfully',
      profile: tenant
    });

  } catch (error) {
    console.error('Update tenant profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating profile',
      error: error.message
    });
  }
};

module.exports = exports;