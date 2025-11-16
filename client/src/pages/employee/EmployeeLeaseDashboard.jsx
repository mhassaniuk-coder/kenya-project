// client/src/components/leases/EmployeeLeaseDashboard.jsx
import React, { useState, useEffect } from 'react';
import { 
  DocumentTextIcon, 
  CheckCircleIcon, 
  ClockIcon,
  XCircleIcon,
  EyeIcon
} from '@heroicons/react/24/outline';
import { leaseService } from '../../services/leaseService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

const EmployeeLeaseDashboard = () => {
  const [leases, setLeases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('pending');
  const [selectedLease, setSelectedLease] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  useEffect(() => {
    fetchEmployeeLeases();
  }, []);

  const fetchEmployeeLeases = async () => {
    try {
      setLoading(true);
      const response = await leaseService.getEmployeeLeases();
      setLeases(response.data.leases || []);
      console.log("Lease data",response.data.leases);

    } catch (error) {
      console.error('Error fetching employee leases:', error);
      toast.error('Failed to load your leases');
    } finally {
      setLoading(false);
    }
  };
  const filteredLeases = leases.filter(lease => {
    switch (activeTab) {
      case 'pending':
        return lease.status === 'pending';
      case 'approved':
        return lease.status === 'approved';
      case 'rejected':
        return lease.status === 'rejected';
      default:
        return true;
    }
  });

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

  const handleViewDetails = (lease) => {
    setSelectedLease(lease);
    setShowDetailsModal(true);
  };

  if (loading) {
    return <LoadingSpinner text="Loading your leases..." />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Lease Applications</h1>
          <p className="text-gray-600 mt-1">
            Track the status of leases you've created
          </p>
        </div>
        <div className="text-sm text-gray-500">
          Total: {leases.length} leases
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-gray-100 rounded-full">
              <DocumentTextIcon className="h-6 w-6 text-gray-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Created</p>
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
              <p className="text-sm font-medium text-gray-600">Pending Approval</p>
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
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            {['all', 'pending', 'approved', 'rejected'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-6 text-sm font-medium border-b-2 ${
                  activeTab === tab
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)} ({tab === 'all' ? leases.length : leases.filter(l => l.status === tab).length})
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {filteredLeases.length === 0 ? (
            <div className="text-center py-12">
              <DocumentTextIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No {activeTab !== 'all' ? activeTab : ''} leases
              </h3>
              <p className="text-gray-600">
                {activeTab === 'pending' 
                  ? "You don't have any leases pending approval."
                  : activeTab === 'approved'
                  ? "You don't have any approved leases yet."
                  : "You haven't created any leases yet."}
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
                          {lease.property?.name || 'Property Details'}
                        </h3>
                        {getStatusBadge(lease.status)}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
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
                          <p className="text-sm text-gray-500">Created</p>
                          <p className="text-gray-900">
                            {new Date(lease.createdAt).toLocaleDateString()}
                          </p>
                          <p className="text-sm text-gray-600">
                            Agent: {lease.agent?.firstName} {lease.agent?.lastName}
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
                        onClick={() => handleViewDetails(lease)}
                        className="btn-secondary btn-sm"
                      >
                        <EyeIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Lease Details Modal - Same as Agent Dashboard */}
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
              {/* Status */}
              <div className="bg-gray-50 rounded-lg p-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                {getStatusBadge(selectedLease.status)}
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                </div>
              </div>

              {/* Lease Period */}
              <div className="border-t pt-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Lease Period</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Start Date</label>
                    <p className="text-gray-900 mt-1">
                      {new Date(selectedLease.startDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">End Date</label>
                    <p className="text-gray-900 mt-1">
                      {new Date(selectedLease.endDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>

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

export default EmployeeLeaseDashboard;