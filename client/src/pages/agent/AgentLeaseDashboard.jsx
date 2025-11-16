// client/src/components/leases/AgentLeaseDashboard.jsx
import React, { useState, useEffect } from 'react';
import { 
  DocumentTextIcon, 
  CheckCircleIcon, 
  ClockIcon,
  XCircleIcon,
  EyeIcon,
  UserGroupIcon,
  FunnelIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';
import { leaseService } from '../../services/leaseService';
import userService from '../../services/userService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

const AgentLeaseDashboard = () => {
  const [leases, setLeases] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('pending');
  const [filters, setFilters] = useState({
    search: '',
    employee: '',
    status: ''
  });
  const [selectedLease, setSelectedLease] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showActionModal, setShowActionModal] = useState(false);
  const [actionType, setActionType] = useState(''); // 'approve', 'reject', 'request-changes'
  const [comments, setComments] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [leasesResponse, employeesResponse] = await Promise.all([
        leaseService.getDashboardLeases(),
        userService.getMyEmployees() 
      ]);
      console.log('Sample Lease:', leasesResponse[0]);
      setLeases(leasesResponse || []);
      setEmployees(employeesResponse?.employees || []);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load lease data');
    } finally {
      setLoading(false);
    }
  };
  
  const filteredLeases = leases.filter(lease => {
    // Tab filter
    if (activeTab !== 'all' && lease.status !== activeTab) {
      return false;
    }
  
    // Search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      const tenantName = `${lease.tenant?.firstName || ''} ${lease.tenant?.lastName || ''}`.toLowerCase();
      const propertyName = (lease.property?.name || '').toLowerCase();
      const agentName = `${lease.agent?.firstName || ''} ${lease.agent?.lastName || ''}`.toLowerCase();
      
      if (!tenantName.includes(searchTerm) && 
          !propertyName.includes(searchTerm) && 
          !agentName.includes(searchTerm)) {
        return false;
      }
    }
  
    // Employee filter
    if (filters.employee && lease.createdBy?._id !== filters.employee) {
      return false;
    }
  
    return true;
  });

  const handleAction = async (leaseId, action, data) => {
    try {
      switch (action) {
        case 'approve':
          await leaseService.approveTenant(leaseId, data);
          toast.success('Lease approved successfully');
          break;
        case 'reject':
          await leaseService.rejectTenant(leaseId, data);
          toast.success('Lease rejected');
          break;
        case 'request-changes':
          await leaseService.requestLeaseChanges(leaseId, data);
          toast.success('Changes requested');
          break;
        default:
          break;
      }
      
      setShowActionModal(false);
      setComments('');
      fetchData(); // Refresh data
    } catch (error) {
      console.error(`Error performing ${action}:`, error);
      toast.error(`Failed to ${action} lease`);
    }
  };

  const openActionModal = (lease, action) => {
    setSelectedLease(lease);
    setActionType(action);
    setShowActionModal(true);
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { color: 'bg-yellow-100 text-yellow-800', icon: ClockIcon },
      approved: { color: 'bg-green-100 text-green-800', icon: CheckCircleIcon },
      rejected: { color: 'bg-red-100 text-red-800', icon: XCircleIcon },
      active: { color: 'bg-blue-100 text-blue-800', icon: CheckCircleIcon },
      terminated: { color: 'bg-gray-100 text-gray-800', icon: XCircleIcon },
      changes_requested: { color: 'bg-orange-100 text-orange-800', icon: ClockIcon }
    };

    const config = statusConfig[status] || statusConfig.pending;
    const IconComponent = config.icon;

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        <IconComponent className="h-3 w-3 mr-1" />
        {status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
      </span>
    );
  };

  if (loading) {
    return <LoadingSpinner text="Loading lease applications..." />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Lease Management</h1>
          <p className="text-gray-600 mt-1">
            Review and manage all lease applications
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-gray-100 rounded-full">
              <DocumentTextIcon className="h-6 w-6 text-gray-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Leases</p>
              <p className="text-2xl font-bold text-gray-900">{leases.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-full">
              <ClockIcon className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">
                {leases.filter(l => l.status === 'pending').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-full">
              <CheckCircleIcon className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Approved</p>
              <p className="text-2xl font-bold text-gray-900">
                {leases.filter(l => l.status === 'approved').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-red-100 rounded-full">
              <XCircleIcon className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Rejected</p>
              <p className="text-2xl font-bold text-gray-900">
                {leases.filter(l => l.status === 'rejected').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-orange-100 rounded-full">
              <UserGroupIcon className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Employees</p>
              <p className="text-2xl font-bold text-gray-900">{employees.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search tenants, properties..."
                value={filters.search}
                onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                className="input-field pl-10"
              />
              <MagnifyingGlassIcon className="h-4 w-4 text-gray-400 absolute left-3 top-3" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Employee</label>
            <select
              value={filters.employee}
              onChange={(e) => setFilters(prev => ({ ...prev, employee: e.target.value }))}
              className="input-field"
            >
              <option value="">All Employees</option>
              {employees.map(employee => (
                <option key={employee._id} value={employee._id}>
                  {employee.firstName} {employee.lastName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Status</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
              className="input-field"
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
              <option value="changes_requested">Changes Requested</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={() => setFilters({ search: '', employee: '', status: '' })}
              className="btn-secondary w-full"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Tabs and Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            {['all', 'pending', 'approved', 'rejected', 'changes_requested'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-6 text-sm font-medium border-b-2 ${
                  activeTab === tab
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')} 
                ({tab === 'all' ? leases.length : leases.filter(l => l.status === tab).length})
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {filteredLeases.length === 0 ? (
            <div className="text-center py-12">
              <DocumentTextIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No {activeTab !== 'all' ? activeTab.replace('_', ' ') : ''} leases
              </h3>
              <p className="text-gray-600">
                {activeTab === 'pending' 
                  ? "There are no leases pending approval."
                  : "No leases match your current filters."}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredLeases.map((lease) => (
                <div key={lease._id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {lease.property?.name || 'Unknown Property'}
                        </h3>
                        {getStatusBadge(lease.status)}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-3">
                        <div>
                          <p className="text-sm text-gray-500">Tenant</p>
                          <p className="text-gray-900">
                            {lease.tenant?.firstName} {lease.tenant?.lastName}
                          </p>
                          <p className="text-sm text-gray-600">{lease.tenant?.email}</p>
                        </div>
                        
                        <div>
                          <p className="text-sm text-gray-500">Lease Period</p>
                          <p className="text-gray-900">
                            {new Date(lease.startDate).toLocaleDateString()} - {new Date(lease.endDate).toLocaleDateString()}
                          </p>
                          <p className="text-sm text-gray-600">KES {lease.rentAmount?.toLocaleString()}/month</p>
                        </div>
                        
                        <div>
                          <p className="text-sm text-gray-500">Created By</p>
                          <p className="text-gray-900">
                            {lease.createdBy?.firstName} {lease.createdBy?.lastName}
                          </p>
                          <p className="text-sm text-gray-600 capitalize">{lease.createdBy?.role}</p>
                        </div>
                        
                        <div>
                          <p className="text-sm text-gray-500">Agent</p>
                          <p className="text-gray-900">
                            {lease.agent?.firstName} {lease.agent?.lastName}
                          </p>
                        </div>
                      </div>

                      {(lease.approvalComments || lease.rejectionReason) && (
                        <div className={`rounded-lg p-3 mt-2 ${
                          lease.approvalComments ? 'bg-green-50' : 'bg-red-50'
                        }`}>
                          <p className="text-sm">
                            <strong>{lease.approvalComments ? 'Approval Comments:' : 'Rejection Reason:'}</strong>{' '}
                            {lease.approvalComments || lease.rejectionReason}
                          </p>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex space-x-2 ml-4">
                      <button
                        onClick={() => {
                          setSelectedLease(lease);
                          setShowDetailsModal(true);
                        }}
                        className="btn-secondary btn-sm"
                      >
                        <EyeIcon className="h-4 w-4" />
                      </button>
                      
                      {lease.status === 'pending' && (
                        <>
                          <button
                            onClick={() => openActionModal(lease, 'approve')}
                            className="btn-success btn-sm"
                          >
                            <CheckCircleIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => openActionModal(lease, 'reject')}
                            className="btn-danger btn-sm"
                          >
                            <XCircleIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => openActionModal(lease, 'request-changes')}
                            className="btn-warning btn-sm"
                          >
                            <DocumentTextIcon className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Action Modal */}
      {showActionModal && selectedLease && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold mb-4">
              {actionType === 'approve' && 'Approve Lease'}
              {actionType === 'reject' && 'Reject Lease'}
              {actionType === 'request-changes' && 'Request Changes'}
            </h3>
            
            <p className="text-gray-600 mb-4">
              {actionType === 'approve' && `Approve lease for ${selectedLease.tenant?.firstName} ${selectedLease.tenant?.lastName} at ${selectedLease.property?.name}?`}
              {actionType === 'reject' && `Reject lease application for ${selectedLease.tenant?.firstName} ${selectedLease.tenant?.lastName}?`}
              {actionType === 'request-changes' && `Request changes for lease application from ${selectedLease.tenant?.firstName} ${selectedLease.tenant?.lastName}?`}
            </p>

            <textarea
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder={
                actionType === 'approve' ? 'Optional approval comments...' :
                actionType === 'reject' ? 'Reason for rejection...' :
                'Specify required changes...'
              }
              className="w-full border border-gray-300 rounded-lg p-3 mb-4"
              rows="4"
            />

            <div className="flex space-x-3">
              <button
                onClick={() => handleAction(selectedLease._id, actionType, { 
                  comments: actionType === 'approve' ? comments : undefined,
                  reason: actionType === 'reject' ? comments : undefined,
                  changesRequested: actionType === 'request-changes' ? comments : undefined
                })}
                className={`flex-1 ${
                  actionType === 'approve' ? 'btn-success' :
                  actionType === 'reject' ? 'btn-danger' :
                  'btn-warning'
                }`}
              >
                {actionType === 'approve' && 'Approve'}
                {actionType === 'reject' && 'Reject'}
                {actionType === 'request-changes' && 'Request Changes'}
              </button>
              <button
                onClick={() => setShowActionModal(false)}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
{/* Details Modal */}
{showDetailsModal && selectedLease && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
    <div className="bg-white rounded-lg p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-2xl font-bold text-gray-900">Lease Details</h3>
          <p className="text-gray-600 mt-1">Complete lease information</p>
        </div>
        <button
          onClick={() => setShowDetailsModal(false)}
          className="text-gray-400 hover:text-gray-600 text-2xl"
        >
          ✕
        </button>
      </div>

      <div className="space-y-6">
        {/* Status & Signatures */}
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              {getStatusBadge(selectedLease.status)}
            </div>
            <div className="flex space-x-4">
              <div className="text-center">
                <label className="block text-xs font-medium text-gray-500">Agent Signed</label>
                {selectedLease.signedByAgent ? (
                  <CheckCircleIcon className="h-6 w-6 text-green-600 mx-auto mt-1" />
                ) : (
                  <XCircleIcon className="h-6 w-6 text-gray-400 mx-auto mt-1" />
                )}
              </div>
              <div className="text-center">
                <label className="block text-xs font-medium text-gray-500">Tenant Signed</label>
                {selectedLease.signedByTenant ? (
                  <CheckCircleIcon className="h-6 w-6 text-green-600 mx-auto mt-1" />
                ) : (
                  <XCircleIcon className="h-6 w-6 text-gray-400 mx-auto mt-1" />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Property Information */}
        <div className="border-t pt-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Property Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700">Property Name</label>
              <p className="text-gray-900 mt-1 text-lg font-semibold">
                {selectedLease.property?.name || 'Property Details'}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Property Type</label>
              <p className="text-gray-900 mt-1 capitalize">
                {selectedLease.property?.type?.replace(/_/g, ' ') || 'N/A'}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Location</label>
              <p className="text-gray-900 mt-1">
                {selectedLease.property?.area || 'N/A'}, {selectedLease.property?.city || ''}
              </p>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700">Full Address</label>
              <p className="text-gray-900 mt-1">
                {selectedLease.property?.address || 'N/A'}
              </p>
            </div>
            {selectedLease.property?.bedrooms > 0 && (
              <div>
                <label className="block text-sm font-medium text-gray-700">Bedrooms</label>
                <p className="text-gray-900 mt-1">{selectedLease.property.bedrooms}</p>
              </div>
            )}
            {selectedLease.property?.bathrooms > 0 && (
              <div>
                <label className="block text-sm font-medium text-gray-700">Bathrooms</label>
                <p className="text-gray-900 mt-1">{selectedLease.property.bathrooms}</p>
              </div>
            )}
            {selectedLease.property?.buildingName && (
              <div>
                <label className="block text-sm font-medium text-gray-700">Building Name</label>
                <p className="text-gray-900 mt-1">{selectedLease.property.buildingName}</p>
              </div>
            )}
            {selectedLease.property?.furnished !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700">Furnished</label>
                <p className="text-gray-900 mt-1">
                  {selectedLease.property.furnished ? (
                    <span className="text-green-600 font-medium">Yes</span>
                  ) : (
                    <span className="text-gray-600 font-medium">No</span>
                  )}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Tenant Information */}
        <div className="border-t pt-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Tenant Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Full Name</label>
              <p className="text-gray-900 mt-1 text-lg">
                {selectedLease.tenant?.firstName} {selectedLease.tenant?.lastName}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <p className="text-gray-900 mt-1">{selectedLease.tenant?.email || 'N/A'}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Phone</label>
              <p className="text-gray-900 mt-1">{selectedLease.tenant?.phone || 'N/A'}</p>
            </div>
          </div>
        </div>

        {/* Financial Details */}
        <div className="border-t pt-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Financial Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <label className="block text-sm font-medium text-blue-700">Monthly Rent</label>
              <p className="text-2xl font-bold text-blue-900 mt-1">
                KES {selectedLease.rentAmount?.toLocaleString() || '0'}
              </p>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <label className="block text-sm font-medium text-green-700">Deposit Amount</label>
              <p className="text-2xl font-bold text-green-900 mt-1">
                KES {selectedLease.depositAmount?.toLocaleString() || '0'}
              </p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <label className="block text-sm font-medium text-purple-700">Payment Due Date</label>
              <p className="text-2xl font-bold text-purple-900 mt-1">
                Day {selectedLease.paymentDueDate || 'N/A'}
              </p>
            </div>
          </div>
        </div>

        {/* Lease Period */}
        <div className="border-t pt-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Lease Period</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Start Date</label>
              <p className="text-gray-900 mt-1 text-lg">
                {new Date(selectedLease.startDate).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">End Date</label>
              <p className="text-gray-900 mt-1 text-lg">
                {new Date(selectedLease.endDate).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Agent Signature Date</label>
              <p className="text-gray-900 mt-1">
                {selectedLease.agentSignatureDate ? 
                  new Date(selectedLease.agentSignatureDate).toLocaleDateString() : 'Not signed'}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Duration</label>
              <p className="text-gray-900 mt-1">
                {Math.ceil((new Date(selectedLease.endDate) - new Date(selectedLease.startDate)) / (1000 * 60 * 60 * 24 * 30))} months
              </p>
            </div>
          </div>
        </div>

        {/* Terms & Conditions */}
        {selectedLease.terms && (
          <div className="border-t pt-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Terms & Conditions</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Notice Period</label>
                <p className="text-gray-900 mt-1">{selectedLease.terms.noticePeriod || 'N/A'} days</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Grace Period</label>
                <p className="text-gray-900 mt-1">{selectedLease.terms.gracePeriodDays || 'N/A'} days</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Late Fee</label>
                <p className="text-gray-900 mt-1">{selectedLease.terms.lateFeePercentage || 'N/A'}%</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Pets Allowed</label>
                <p className="text-gray-900 mt-1">
                  {selectedLease.terms.petsAllowed ? (
                    <span className="text-green-600 font-medium">Yes</span>
                  ) : (
                    <span className="text-red-600 font-medium">No</span>
                  )}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Smoking Allowed</label>
                <p className="text-gray-900 mt-1">
                  {selectedLease.terms.smokingAllowed ? (
                    <span className="text-green-600 font-medium">Yes</span>
                  ) : (
                    <span className="text-red-600 font-medium">No</span>
                  )}
                </p>
              </div>
              {selectedLease.terms.maintenanceResponsibility && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">Maintenance</label>
                  <p className="text-gray-900 mt-1 capitalize">{selectedLease.terms.maintenanceResponsibility}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Renewal Options */}
        {selectedLease.renewalOptions && (
          <div className="border-t pt-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Renewal Options</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Auto Renew</label>
                <p className="text-gray-900 mt-1">
                  {selectedLease.renewalOptions.autoRenew ? (
                    <span className="text-green-600 font-medium">Enabled</span>
                  ) : (
                    <span className="text-gray-600 font-medium">Disabled</span>
                  )}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Renewal Notice Period</label>
                <p className="text-gray-900 mt-1">{selectedLease.renewalOptions.renewalNoticeDays || 'N/A'} days</p>
              </div>
            </div>
          </div>
        )}

        {/* Utilities */}
        {selectedLease.utilities && selectedLease.utilities.length > 0 && (
          <div className="border-t pt-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Utilities</h4>
            <div className="flex flex-wrap gap-2">
              {selectedLease.utilities.map((utility, index) => (
                <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                  {utility}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Agent Information */}
        <div className="border-t pt-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Management</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Managing Agent</label>
              <p className="text-gray-900 mt-1">
                {selectedLease.agent?.firstName} {selectedLease.agent?.lastName}
              </p>
              <p className="text-sm text-gray-600">{selectedLease.agent?.email}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Created</label>
              <p className="text-gray-900 mt-1">
                {new Date(selectedLease.createdAt).toLocaleDateString()} at{' '}
                {new Date(selectedLease.createdAt).toLocaleTimeString()}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Last Updated</label>
              <p className="text-gray-900 mt-1">
                {new Date(selectedLease.updatedAt).toLocaleDateString()} at{' '}
                {new Date(selectedLease.updatedAt).toLocaleTimeString()}
              </p>
            </div>
          </div>
        </div>

        {/* Document */}
        {selectedLease.documentUrl && (
          <div className="border-t pt-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Documents</h4>
            <a
              href={selectedLease.documentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <DocumentTextIcon className="h-5 w-5 mr-2" />
              View Lease Document
            </a>
          </div>
        )}

        {/* Comments/Notes */}
        {(selectedLease.approvalComments || selectedLease.rejectionReason) && (
          <div className="border-t pt-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Comments & Notes</h4>
            {selectedLease.approvalComments && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-3">
                <p className="text-sm font-medium text-green-800 mb-1">Approval Comments</p>
                <p className="text-gray-700">{selectedLease.approvalComments}</p>
              </div>
            )}
            {selectedLease.rejectionReason && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-sm font-medium text-red-800 mb-1">Rejection Reason</p>
                <p className="text-gray-700">{selectedLease.rejectionReason}</p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex justify-end space-x-3 mt-6 pt-6 border-t">
        <button
          onClick={() => setShowDetailsModal(false)}
          className="btn-secondary"
        >
          Close
        </button>
      </div>
    </div>
  </div>
)}
</div>
  );
};

export default AgentLeaseDashboard;