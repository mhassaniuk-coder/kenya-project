// server/src/models/Lease.js (FIXED & COMPLETE)
const mongoose = require('mongoose');

const leaseSchema = new mongoose.Schema({
  property: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Property',
    required: true
  },
  // 🆕 ADDED: Unit field for multi-unit properties
  unit: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Property.units', // Reference to subdocument
    default: null
  },
  tenant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  agent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // 🆕 CRITICAL: Track who created the lease (employee or agent)
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  rentAmount: {
    type: Number,
    required: true
  },
  depositAmount: {
    type: Number,
    required: true
  },
  paymentDueDate: {
    type: Number, // Day of month (1-31)
    required: true,
    min: 1,
    max: 31
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'active', 'expired', 'terminated', 'renewed', 'changes_requested'],
    default: 'pending'
  },
  // 🆕 ADDED: Approval workflow fields
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  approvedByRole: {
    type: String,
    enum: ['agent', 'landlord', 'admin'],
    default: null
  },
  approvalDate: {
    type: Date,
    default: null
  },
  approvalComments: {
    type: String,
    default: null
  },
  rejectedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  rejectedByRole: {
    type: String,
    default: null
  },
  rejectionDate: {
    type: Date,
    default: null
  },
  rejectionReason: {
    type: String,
    default: null
  },
  changesRequested: {
    type: String,
    default: null
  },
  changesRequestedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  changesRequestedByRole: {
    type: String,
    default: null
  },
  changesRequestedDate: {
    type: Date,
    default: null
  },
  // 🆕 ADDED: Approval history for audit trail
  approvalHistory: [{
    action: {
      type: String,
      enum: ['created', 'approved', 'rejected', 'changes_requested', 'updated'],
      required: true
    },
    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    performedByRole: {
      type: String,
      required: true
    },
    comments: {
      type: String,
      default: null
    },
    timestamp: {
      type: Date,
      default: Date.now
    }
  }],
  terms: {
    noticePeriod: {
      type: Number, // Days
      default: 30
    },
    lateFeePercentage: {
      type: Number,
      default: 5
    },
    gracePeriodDays: {
      type: Number,
      default: 3
    },
    petsAllowed: {
      type: Boolean,
      default: false
    },
    smokingAllowed: {
      type: Boolean,
      default: false
    },
    sublettingAllowed: {
      type: Boolean,
      default: false
    }
  },
  utilities: [{
    name: String,
    includedInRent: Boolean,
    estimatedCost: Number
  }],
  renewalOptions: {
    autoRenew: {
      type: Boolean,
      default: false
    },
    renewalNoticeDays: {
      type: Number,
      default: 60
    }
  },
  documentUrl: {
    type: String, // PDF document link
    default: null
  },
  signedByTenant: {
    type: Boolean,
    default: false
  },
  signedByAgent: {
    type: Boolean,
    default: false
  },
  tenantSignatureDate: Date,
  agentSignatureDate: Date,
  terminationReason: String,
  terminationDate: Date,
  terminatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Indexes
leaseSchema.index({ tenant: 1 });
leaseSchema.index({ property: 1 });
leaseSchema.index({ unit: 1 });
leaseSchema.index({ agent: 1 });
leaseSchema.index({ createdBy: 1 }); // 🆕 Index for employee filtering
leaseSchema.index({ status: 1 });
leaseSchema.index({ endDate: 1 });

// Virtual for lease duration in months
leaseSchema.virtual('durationMonths').get(function() {
  const months = (this.endDate - this.startDate) / (1000 * 60 * 60 * 24 * 30);
  return Math.round(months);
});

// Virtual for days remaining
leaseSchema.virtual('daysRemaining').get(function() {
  const today = new Date();
  const diffTime = this.endDate - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 0;
});

// Check if lease is expired
leaseSchema.methods.isExpired = function() {
  return new Date() > this.endDate;
};

// Auto-update status if expired
leaseSchema.pre('save', function(next) {
  if (this.isExpired() && this.status === 'active') {
    this.status = 'expired';
  }
  next();
});

const Lease = mongoose.model('Lease', leaseSchema);

module.exports = Lease;