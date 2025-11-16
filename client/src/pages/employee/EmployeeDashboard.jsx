// client/src/pages/employee/EmployeeDashboard.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { usePermissions } from '../../hooks/usePermissions';
import { useAuth } from '../../context/AuthContext';
import {
  UserGroupIcon,
  BuildingOfficeIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  ClockIcon,
  CheckCircleIcon,
  EyeIcon,
  DocumentTextIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';
import { leaseService } from '../../services/leaseService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const {
    canCreateTenants,
    canManageProperties,
    canHandlePayments,
    canViewReports,
    accessibleFeatures
  } = usePermissions();

  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ 
    tenants: 0, 
    payments: 0, 
    properties: 0,
    leases: 0,
    pendingLeases: 0,
    approvedLeases: 0,
    rejectedLeases: 0,
    activeLeases: 0
  });
  const [recentLeases, setRecentLeases] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      await Promise.all([
        fetchStatsData(),
        fetchRecentLeases()
      ]);
      
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const fetchStatsData = async () => {
    try {
      // ✅ FIXED: Fetch real stats from API
      const response = await leaseService.getDashboardStats();
      console.log('Dashboard stats response:', response);
      
      if (response.success && response.data) {
        setStats(response.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
      toast.error('Failed to load statistics');
      // Keep default stats on error
    }
  };

  const fetchRecentLeases = async () => {
    try {
      // ✅ FIXED: Fetch real leases from API
      const response = await leaseService.getEmployeeLeases();
      console.log('Employee leases response:', response);
      
      if (response.success && response.data?.leases) {
        // Get the 5 most recent leases
        const recent = response.data.leases.slice(0, 5);
        setRecentLeases(recent);
      }
    } catch (error) {
      console.error('Error fetching recent leases:', error);
      setRecentLeases([]);
    }
  };

  // Quick action cards (permission-driven)
  const quickActions = [
    {
      name: 'My Leases',
      description: 'View and track your lease applications',
      href: '/employee/leases',
      icon: DocumentTextIcon,
      color: 'bg-indigo-500',
      show: true // Always show for employees
    },
    {
      name: 'Add New Property',
      description: 'Create property listing for approval',
      href: '/employee/properties/new',  
      icon: BuildingOfficeIcon,
      color: 'bg-green-500',
      show: canManageProperties
    },
    {
      name: 'Add New Tenant',
      description: 'Create and onboard new tenants',
      href: '/employee/create-tenant',
      icon: UserGroupIcon,
      color: 'bg-blue-500',
      show: canCreateTenants
    },
    {
      name: 'View Properties',
      description: 'Browse and manage properties',
      href: '/employee/properties',
      icon: BuildingOfficeIcon,
      color: 'bg-green-500',
      show: canManageProperties
    },
    {
      name: 'Record Payment',
      description: 'Record rent and other payments',
      href: '/employee/payments/new',
      icon: CurrencyDollarIcon,
      color: 'bg-purple-500',
      show: canHandlePayments
    },
    {
      name: 'View Reports',
      description: 'Access financial reports and analytics',
      href: '/employee/reports',
      icon: ChartBarIcon,
      color: 'bg-orange-500',
      show: canViewReports
    }
  ].filter(action => action.show);

  const initials = (user?.firstName || '').charAt(0).toUpperCase() +
                   (user?.lastName || '').charAt(0).toUpperCase();

  // Helper to get status badge
  const getStatusBadge = (status) => {
    const badges = {
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Pending' },
      approved: { bg: 'bg-green-100', text: 'text-green-800', label: 'Approved' },
      rejected: { bg: 'bg-red-100', text: 'text-red-800', label: 'Rejected' },
      active: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Active' },
    };
    return badges[status] || { bg: 'bg-gray-100', text: 'text-gray-800', label: status };
  };

  // Helper to get status icon
  const getStatusIcon = (status) => {
    switch(status) {
      case 'pending': return ClockIcon;
      case 'approved': return CheckCircleIcon;
      case 'rejected': return XCircleIcon;
      case 'active': return CheckCircleIcon;
      default: return DocumentTextIcon;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <LoadingSpinner size="large" text="Loading dashboard..." />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header with Avatar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white text-xl font-bold">
            {initials || 'U'}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Welcome back, {user?.firstName || 'User'}!
            </h1>
            <p className="text-sm text-gray-600">
              Employee Dashboard — quick overview of your tasks and access
            </p>
          </div>
        </div>

        <div className="text-right">
          <p className="text-sm text-gray-500">Role</p>
          <p className="text-sm font-medium text-gray-900">Employee</p>
        </div>
      </div>

      {/* Lease Stats - Always Visible */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
        <h2 className="text-lg font-semibold mb-4">My Lease Applications</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Total Leases</p>
                <p className="text-3xl font-bold">{stats.leases}</p>
              </div>
              <DocumentTextIcon className="h-10 w-10 text-white/60" />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Pending</p>
                <p className="text-3xl font-bold">{stats.pendingLeases}</p>
              </div>
              <ClockIcon className="h-10 w-10 text-white/60" />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Approved</p>
                <p className="text-3xl font-bold">{stats.approvedLeases}</p>
              </div>
              <CheckCircleIcon className="h-10 w-10 text-white/60" />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Active</p>
                <p className="text-3xl font-bold">{stats.activeLeases}</p>
              </div>
              <CheckCircleIcon className="h-10 w-10 text-white/60" />
            </div>
          </div>
        </div>
        <Link
          to="/employee/leases"
          className="mt-4 inline-flex items-center text-sm font-medium hover:underline"
        >
          View all lease applications
          <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      {/* Permissions Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Access Permissions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <PermissionCard
            title="Tenant Management"
            granted={canCreateTenants}
            description="Create & manage tenants"
          />
          <PermissionCard
            title="Property Management"
            granted={canManageProperties}
            description="View & edit properties"
          />
          <PermissionCard
            title="Payment Handling"
            granted={canHandlePayments}
            description="Record payments"
          />
          <PermissionCard
            title="Report Viewing"
            granted={canViewReports}
            description="Access analytics"
          />
        </div>
      </div>

      {/* Quick Actions */}
      {quickActions.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.name}
                  to={action.href}
                  className="group bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-transform transform hover:-translate-y-1"
                >
                  <div className="flex items-start space-x-4">
                    <div className={`${action.color} w-12 h-12 rounded-lg flex items-center justify-center text-white`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">{action.name}</h3>
                      <p className="text-sm text-gray-600">{action.description}</p>
                    </div>
                    <div className="self-center">
                      <svg className="h-5 w-5 text-gray-300 group-hover:text-primary-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Stats Grid - Only show if user has permissions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {canCreateTenants && (
          <StatCard
            title="Tenants Created"
            value={stats.tenants}
            subtitle="Total tenants"
            icon={UserGroupIcon}
            color="blue"
          />
        )}
        {canHandlePayments && (
          <StatCard
            title="Payments Recorded"
            value={stats.payments}
            subtitle="This month"
            icon={CurrencyDollarIcon}
            color="green"
          />
        )}
        {canManageProperties && (
          <StatCard
            title="Properties Managed"
            value={stats.properties}
            subtitle="Active listings"
            icon={BuildingOfficeIcon}
            color="purple"
          />
        )}
      </div>

      {/* Recent Leases Activity */}
      {recentLeases.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Recent Lease Applications</h2>
            <Link to="/employee/leases" className="text-sm text-primary-600 hover:text-primary-800 font-medium flex items-center space-x-1">
              <span>View all</span>
              <EyeIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="divide-y divide-gray-200">
            {recentLeases.map((lease) => {
              const StatusIcon = getStatusIcon(lease.status);
              const statusBadge = getStatusBadge(lease.status);
              
              return (
                <div key={lease._id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3 flex-1">
                      <div className="flex-shrink-0 w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
                        <StatusIcon className={`h-5 w-5 ${
                          lease.status === 'approved' || lease.status === 'active' ? 'text-green-500' :
                          lease.status === 'pending' ? 'text-yellow-500' :
                          'text-red-500'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-sm font-medium text-gray-900">
                              {lease.property?.name || 'Property Name'}
                            </p>
                            <p className="text-sm text-gray-600">
                              Tenant: {lease.tenant?.firstName} {lease.tenant?.lastName}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {lease.property?.address || 'No address'}
                            </p>
                          </div>
                          <div className="flex flex-col items-end space-y-2">
                            <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusBadge.bg} ${statusBadge.text}`}>
                              {statusBadge.label}
                            </span>
                            <div className="flex items-center text-xs text-gray-500">
                              <ClockIcon className="h-4 w-4 mr-1" />
                              {new Date(lease.createdAt).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* No Leases Message */}
      {recentLeases.length === 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-8 text-center">
          <DocumentTextIcon className="h-16 w-16 text-blue-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Lease Applications Yet</h3>
          <p className="text-gray-600 mb-4">Start by creating your first lease application.</p>
          <Link
            to="/employee/leases"
            className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Create Lease Application
          </Link>
        </div>
      )}

      {/* No Permissions Message */}
      {accessibleFeatures.length === 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-8 text-center">
          <svg className="h-16 w-16 text-yellow-500 mx-auto mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 9v2m0 4h.01M21 12A9 9 0 1 1 3 12a9 9 0 0 1 18 0z" />
          </svg>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Limited Permissions</h3>
          <p className="text-gray-600 mb-4">You can still create and track lease applications. For additional permissions, contact your supervisor.</p>
        </div>
      )}
    </div>
  );
};

const PermissionCard = ({ title, granted, description }) => {
  return (
    <div className={`p-4 rounded-lg border-2 ${granted ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'}`}>
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
        {granted ? (
          <svg className="h-5 w-5 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        ) : (
          <svg className="h-5 w-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        )}
      </div>
      <p className="text-xs text-gray-600">{description}</p>
      <div className="mt-2">
        <span className={`text-xs px-2 py-1 rounded-full font-medium ${granted ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-600'}`}>
          {granted ? 'Granted' : 'Not Granted'}
        </span>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, subtitle, icon: Icon, color }) => {
  const colors = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500'
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className={`${colors[color]} w-12 h-12 rounded-lg flex items-center justify-center`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">{subtitle}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
      </div>
      <h3 className="text-sm text-gray-600">{title}</h3>
    </div>
  );
};

export default EmployeeDashboard;