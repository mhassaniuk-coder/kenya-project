const Notification = require('../models/Notification');

// Create notification
const createNotification = async (notificationData) => {
  try {
    const notification = new Notification(notificationData);
    await notification.save();
    return notification;
  } catch (error) {
    console.error('Create notification error:', error);
    throw error;
  }
};

// Send notification to user
const sendNotification = async (recipientId, title, message, type = 'info', link = null, senderId = null) => {
  try {
    const notification = await createNotification({
      recipient: recipientId, // Changed from 'user' to 'recipient'
      sender: senderId,
      title,
      message,
      type,
      link
    });

    // TODO: Implement real-time notification using Socket.io
    // io.to(recipientId).emit('notification', notification);

    return notification;
  } catch (error) {
    console.error('Send notification error:', error);
    throw error;
  }
};

// Send bulk notifications
const sendBulkNotifications = async (recipientIds, title, message, type = 'info', link = null) => {
  try {
    const notifications = recipientIds.map(recipientId => ({
      recipient: recipientId, // Changed from 'user' to 'recipient'
      title,
      message,
      type,
      link
    }));

    const created = await Notification.insertMany(notifications);

    // TODO: Implement real-time notifications
    // recipientIds.forEach(recipientId => {
    //   io.to(recipientId).emit('notification', { title, message, type, link });
    // });

    return created;
  } catch (error) {
    console.error('Send bulk notifications error:', error);
    throw error;
  }
};

// Mark notification as read
const markAsRead = async (notificationId, recipientId) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: notificationId, recipient: recipientId }, // Changed from 'user' to 'recipient'
      { read: true, readAt: new Date() },
      { new: true }
    );

    return notification;
  } catch (error) {
    console.error('Mark notification as read error:', error);
    throw error;
  }
};

// Mark all notifications as read
const markAllAsRead = async (recipientId) => {
  try {
    await Notification.updateMany(
      { recipient: recipientId, read: false }, // Changed from 'user' to 'recipient'
      { read: true, readAt: new Date() }
    );

    return { message: 'All notifications marked as read' };
  } catch (error) {
    console.error('Mark all as read error:', error);
    throw error;
  }
};

// Get user notifications
const getUserNotifications = async (recipientId, options = {}) => {
  try {
    const { page = 1, limit = 20, unreadOnly = false } = options;
    
    const query = { recipient: recipientId }; // Changed from 'user' to 'recipient'
    if (unreadOnly) query.read = false;

    const notifications = await Notification.find(query)
      .populate('sender', 'firstName lastName avatar')
      .populate('relatedProperty', 'name')
      .populate('relatedPayment', 'amount status')
      .populate('relatedMaintenance', 'title status')
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit);

    const total = await Notification.countDocuments(query);
    const unreadCount = await Notification.countDocuments({ 
      recipient: recipientId, // Changed from 'user' to 'recipient'
      read: false 
    });

    return {
      notifications,
      total,
      unreadCount,
      page,
      totalPages: Math.ceil(total / limit)
    };
  } catch (error) {
    console.error('Get user notifications error:', error);
    throw error;
  }
};

// Delete notification
const deleteNotification = async (notificationId, recipientId) => {
  try {
    await Notification.findOneAndDelete({
      _id: notificationId,
      recipient: recipientId // Changed from 'user' to 'recipient'
    });

    return { message: 'Notification deleted successfully' };
  } catch (error) {
    console.error('Delete notification error:', error);
    throw error;
  }
};

// Delete old notifications (cleanup job)
const deleteOldNotifications = async (daysOld = 30) => {
  try {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysOld);

    const result = await Notification.deleteMany({
      createdAt: { $lt: cutoffDate },
      read: true
    });

    return { 
      message: 'Old notifications deleted',
      count: result.deletedCount 
    };
  } catch (error) {
    console.error('Delete old notifications error:', error);
    throw error;
  }
};

// Notification types and messages
const NotificationTypes = {
  PAYMENT_RECEIVED: 'payment_received',
  PAYMENT_DUE: 'payment_due',
  PAYMENT_OVERDUE: 'payment_overdue',
  MAINTENANCE_REQUEST: 'maintenance_request',
  MAINTENANCE_UPDATE: 'maintenance_update',
  LEASE_EXPIRY: 'lease_expiry',
  APPLICATION_STATUS: 'application_status',
  PROPERTY_APPROVED: 'property_approved',
  PROPERTY_REJECTED: 'property_rejected',
  SYSTEM_UPDATE: 'system_update',
  MESSAGE: 'message',
  REVIEW: 'review'
};

// Helper functions for specific notification types
const notifyPaymentReceived = async (tenantUserId, paymentAmount, forMonth) => {
  return await sendNotification(
    tenantUserId,
    'Payment Received',
    `Your payment of KES ${paymentAmount} for ${forMonth} has been received and confirmed.`,
    'payment_received',
    '/payments/history'
  );
};

const notifyPaymentDue = async (tenantUserId, amount, dueDate) => {
  return await sendNotification(
    tenantUserId,
    'Rent Payment Due',
    `Your rent payment of KES ${amount} is due on ${new Date(dueDate).toLocaleDateString()}.`,
    'payment_due',
    '/payments'
  );
};

const notifyPaymentOverdue = async (tenantUserId, amount, daysOverdue) => {
  return await sendNotification(
    tenantUserId,
    'Payment Overdue',
    `Your rent payment of KES ${amount} is ${daysOverdue} days overdue. Please make payment immediately.`,
    'payment_overdue',
    '/payments'
  );
};

const notifyMaintenanceRequest = async (agentUserId, propertyName, requestId) => {
  return await sendNotification(
    agentUserId,
    'New Maintenance Request',
    `A new maintenance request has been submitted for ${propertyName}.`,
    'maintenance_request',
    `/maintenance/${requestId}`
  );
};

const notifyMaintenanceUpdate = async (tenantUserId, maintenanceId, status) => {
  return await sendNotification(
    tenantUserId,
    'Maintenance Request Updated',
    `Your maintenance request status has been updated to: ${status}`,
    'maintenance_update',
    `/maintenance/${maintenanceId}`
  );
};

const notifyLeaseExpiring = async (tenantUserId, daysRemaining) => {
  return await sendNotification(
    tenantUserId,
    'Lease Expiring Soon',
    `Your lease will expire in ${daysRemaining} days. Please contact your property manager.`,
    'lease_expiry',
    '/lease'
  );
};

const notifyApplicationStatus = async (seekerUserId, propertyName, status) => {
  return await sendNotification(
    seekerUserId,
    'Application Status Update',
    `Your application for ${propertyName} has been ${status}.`,
    'application_status',
    '/applications'
  );
};

const notifyPropertyApproved = async (agentUserId, propertyName) => {
  return await sendNotification(
    agentUserId,
    'Property Approved',
    `Your property "${propertyName}" has been approved and is now visible to seekers.`,
    'property_approved',
    '/properties'
  );
};

const notifyPropertyRejected = async (agentUserId, propertyName, reason) => {
  return await sendNotification(
    agentUserId,
    'Property Rejected',
    `Your property "${propertyName}" was rejected. Reason: ${reason}`,
    'property_rejected',
    '/properties'
  );
};

const notifyNewMessage = async (recipientId, senderName) => {
  return await sendNotification(
    recipientId,
    'New Message',
    `You have a new message from ${senderName}.`,
    'message',
    '/messages'
  );
};

const notifyNewReview = async (agentUserId, propertyName, rating) => {
  return await sendNotification(
    agentUserId,
    'New Property Review',
    `Your property "${propertyName}" received a ${rating}-star review.`,
    'review',
    '/reviews'
  );
};

const notifySystemUpdate = async (userId, title, message) => {
  return await sendNotification(
    userId,
    title,
    message,
    'system_update',
    null
  );
};

module.exports = {
  createNotification,
  sendNotification,
  sendBulkNotifications,
  markAsRead,
  markAllAsRead,
  getUserNotifications,
  deleteNotification,
  deleteOldNotifications,
  NotificationTypes,
  notifyPaymentReceived,
  notifyPaymentDue,
  notifyPaymentOverdue,
  notifyMaintenanceRequest,
  notifyMaintenanceUpdate,
  notifyLeaseExpiring,
  notifyApplicationStatus,
  notifyPropertyApproved,
  notifyPropertyRejected,
  notifyNewMessage,
  notifyNewReview,
  notifySystemUpdate
};