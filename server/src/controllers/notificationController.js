const notificationService = require('../services/notificationService');

const notificationController = {
  /**
   * Get notifications for the authenticated user
   */
  getNotifications: async (req, res) => {
    try {
      const userId = req.user.id;
      const { page = 1, limit = 20, unreadOnly } = req.query;
      
      const result = await notificationService.getUserNotifications(userId, {
        page: parseInt(page),
        limit: parseInt(limit),
        unreadOnly: unreadOnly === 'true'
      });
      
      res.json({
        success: true,
        data: {
          notifications: result.notifications,
          pagination: {
            page: parseInt(page),
            limit: parseInt(limit),
            total: result.total,
            pages: result.totalPages,
            unreadCount: result.unreadCount
          }
        }
      });
    } catch (error) {
      console.error('Error fetching notifications:', error);
      res.status(500).json({
        success: false,
        message: 'Server error while fetching notifications'
      });
    }
  },

  /**
   * Mark a notification as read
   */
  markAsRead: async (req, res) => {
    try {
      const { id } = req.params;
      const userId = req.user.id;
      
      const notification = await notificationService.markAsRead(id, userId);
      
      if (!notification) {
        return res.status(404).json({
          success: false,
          message: 'Notification not found'
        });
      }
      
      res.json({
        success: true,
        data: notification
      });
    } catch (error) {
      console.error('Error marking notification as read:', error);
      res.status(500).json({
        success: false,
        message: 'Server error'
      });
    }
  },

  /**
   * Mark all notifications as read
   */
  markAllAsRead: async (req, res) => {
    try {
      const userId = req.user.id;
      
      const result = await notificationService.markAllAsRead(userId);
      
      res.json({
        success: true,
        message: result.message
      });
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
      res.status(500).json({
        success: false,
        message: 'Server error'
      });
    }
  },

  /**
   * Get unread notifications count
   */
  getUnreadCount: async (req, res) => {
    try {
      const userId = req.user.id;
      
      const result = await notificationService.getUserNotifications(userId, {
        unreadOnly: true,
        limit: 1
      });
      
      res.json({
        success: true,
        data: { 
          unreadCount: result.unreadCount 
        }
      });
    } catch (error) {
      console.error('Error fetching unread count:', error);
      res.status(500).json({
        success: false,
        message: 'Server error'
      });
    }
  },

  /**
   * Delete a notification
   */
  deleteNotification: async (req, res) => {
    try {
      const { id } = req.params;
      const userId = req.user.id;
      
      const result = await notificationService.deleteNotification(id, userId);
      
      res.json({
        success: true,
        message: result.message
      });
    } catch (error) {
      console.error('Error deleting notification:', error);
      res.status(500).json({
        success: false,
        message: 'Server error'
      });
    }
  }
};

module.exports = notificationController;