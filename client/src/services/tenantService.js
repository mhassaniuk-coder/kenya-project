// client/src/services/tenantService.js
import { apiMethods } from './api';

const tenantService = {
  // ==================== EXISTING METHODS (Agent/Admin) ====================
  
  /**
   * Get all tenants (filtered by user role on backend)
   */
  getAllTenants: async (filters = {}) => {
    try {
      const params = new URLSearchParams();
      
      if (filters.status) params.append('status', filters.status);
      if (filters.property) params.append('property', filters.property);
      if (filters.search) params.append('search', filters.search);
      if (filters.page) params.append('page', filters.page);
      if (filters.limit) params.append('limit', filters.limit);

      const response = await apiMethods.get(`/tenants?${params.toString()}`);
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get tenant by ID
   */
  getTenantById: async (tenantId) => {
    try {
      const response = await apiMethods.get(`/tenants/${tenantId}`);
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Create new tenant (with or without existing user account)
   */
  createTenant: async (tenantData) => {
    try {
      const response = await apiMethods.post('/tenants', tenantData);
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Update tenant information
   */
  updateTenant: async (tenantId, updateData) => {
    try {
      const response = await apiMethods.put(`/tenants/${tenantId}`, updateData);
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Delete tenant
   */
  deleteTenant: async (tenantId) => {
    try {
      const response = await apiMethods.delete(`/tenants/${tenantId}`);
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get tenant statistics
   */
  getTenantStats: async () => {
    try {
      const response = await apiMethods.get('/tenants/stats');
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Convert seeker to tenant
   */
  convertSeekerToTenant: async (userId) => {
    try {
      const response = await apiMethods.post('/tenants/convert-seeker', { userId });
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Search for seekers (to convert to tenants)
   */
  searchSeekers: async (searchTerm) => {
    try {
      const response = await apiMethods.get(`/users?role=seeker&search=${searchTerm}`);
      return response;
    } catch (error) {
      throw error;
    }
  },

  // ==================== NEW METHODS (Tenant Dashboard) ====================

  /**
   * Get current tenant's dashboard data
   */
  getDashboardData: async () => {
    try {
      const response = await apiMethods.get('/tenant/dashboard');
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get current tenant's rent payment information
   */
  getPaymentInfo: async () => {
    try {
      const response = await apiMethods.get('/tenant/payment-info');
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get payment history for current tenant
   */
  getPaymentHistory: async (params = {}) => {
    try {
      const { page = 1, limit = 10, status, startDate, endDate } = params;
      
      const queryParams = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        ...(status && { status }),
        ...(startDate && { startDate }),
        ...(endDate && { endDate })
      });

      const response = await apiMethods.get(`/tenant/payments?${queryParams}`);
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get single payment details
   */
  getPaymentById: async (paymentId) => {
    try {
      const response = await apiMethods.get(`/payments/${paymentId}`);
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Create a new payment
   */
  makePayment: async (paymentData) => {
    try {
      const response = await apiMethods.post('/tenant/payments', paymentData);
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Create a Coinbase payment
   */
  makeCoinbasePayment: async (paymentData) => {
    try {
      const response = await apiMethods.post('/payments/coinbase', paymentData);
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Download payment receipt
   */
  downloadReceipt: async (paymentId) => {
    try {
      const response = await apiMethods.download(`/payments/${paymentId}/receipt`);
      
      // Create download link
      const url = window.URL.createObjectURL(new Blob([response]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `receipt-${paymentId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      
      return { success: true };
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get current tenant's lease information
   */
  getLeaseInfo: async () => {
    try {
      const response = await apiMethods.get('/tenant/lease');
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Download lease document
   */
  downloadLeaseDocument: async () => {
    try {
      const response = await apiMethods.download('/tenant/lease/download');
      
      // Create download link
      const url = window.URL.createObjectURL(new Blob([response]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `lease-agreement.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      
      return { success: true };
    } catch (error) {
      throw error;
    }
  },

  /**
   * Sign lease agreement
   */
  signLease: async (leaseId, signatureData) => {
    try {
      const response = await apiMethods.post(`/tenant/lease/${leaseId}/sign`, signatureData);
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get maintenance requests
   */
  getMaintenanceRequests: async (params = {}) => {
    try {
      const { page = 1, limit = 10, status } = params;
      
      const queryParams = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        ...(status && { status })
      });

      const response = await apiMethods.get(`/tenant/maintenance?${queryParams}`);
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Create maintenance request
   */
  createMaintenanceRequest: async (requestData) => {
    try {
      const response = await apiMethods.post('/tenant/maintenance', requestData);
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Upload maintenance request images
   */
  uploadMaintenanceImages: async (requestId, files) => {
    try {
      const formData = new FormData();
      files.forEach(file => {
        formData.append('images', file);
      });

      const response = await apiMethods.upload(
        `/tenant/maintenance/${requestId}/images`,
        formData
      );
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get tenant profile
   */
  getProfile: async () => {
    try {
      const response = await apiMethods.get('/tenant/profile');
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Update tenant profile
   */
  updateProfile: async (profileData) => {
    try {
      const response = await apiMethods.put('/tenant/profile', profileData);
      return response;
    } catch (error) {
      throw error;
    }
  }
};

export default tenantService;