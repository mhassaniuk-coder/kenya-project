// client/src/services/leaseService.js
import api from './api';

export const leaseService = {

  getDashboardLeases: async () => {
    try {
      const response = await api.get('/leases/dashboard');
      return response.data;
    } catch (error) {
      console.error('Error fetching dashboard leases:', error);
      throw error;
    }
  },

  getPendingApprovalLeases: () => {
    return api.get('/leases/pending-approval');
  },

  getLeaseApprovalStatus: (leaseId) => {
    return api.get(`/leases/${leaseId}/approval-status`);
  },

  approveTenant: (leaseId, data) => {
    return api.patch(`/leases/${leaseId}/approve-tenant`, data);
  },

  rejectTenant: (leaseId, data) => {
    return api.patch(`/leases/${leaseId}/reject-tenant`, data);
  },

  requestLeaseChanges: (leaseId, data) => {
    return api.patch(`/leases/${leaseId}/request-changes`, data);
  },

  getEmployeeLeases: () => {
    return api.get('/leases/employee-leases');
  },

  // ✅ NEW: Get dashboard statistics
  getDashboardStats: async () => {
    try {
      const response = await api.get('/leases/dashboard-stats');
      return response.data;
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      throw error;
    }
  }
};