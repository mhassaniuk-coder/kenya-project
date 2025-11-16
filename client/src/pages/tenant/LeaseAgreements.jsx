import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import tenantService from '../../services/tenantService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import toast from 'react-hot-toast';
import {
  DocumentTextIcon,
  DocumentArrowDownIcon,
  CalendarIcon,
  HomeIcon,
  CurrencyDollarIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  ClockIcon,
  UserIcon,
  PhoneIcon,
  EnvelopeIcon
} from '@heroicons/react/24/outline';

const LeaseAgreements = () => {
  const [leaseData, setLeaseData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    fetchLeaseInfo();
  }, []);

  const fetchLeaseInfo = async () => {
    try {
      setLoading(true);
      const response = await tenantService.getLeaseInfo();
      
      setLeaseData(response.lease || response);
    } catch (error) {
      console.error('Error fetching lease info:', error);
      toast.error('Failed to load lease information');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadLease = async () => {
    try {
      setDownloading(true);
      await tenantService.downloadLeaseDocument();
      toast.success('Lease document downloaded successfully');
    } catch (error) {
      console.error('Error downloading lease:', error);
      toast.error('Failed to download lease document');
    } finally {
      setDownloading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0
    }).format(price);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const calculateDaysRemaining = (endDate) => {
    const today = new Date();
    const end = new Date(endDate);
    const diffTime = end - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const getStatusColor = (status) => {
    const colors = {
      active: 'bg-green-100 text-green-800 border-green-200',
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      expired: 'bg-red-100 text-red-800 border-red-200',
      terminated: 'bg-gray-100 text-gray-800 border-gray-200',
      renewed: 'bg-blue-100 text-blue-800 border-blue-200'
    };
    return colors[status] || colors.pending;
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <CheckCircleIcon className="h-6 w-6 text-green-600" />;
      case 'pending':
        return <ClockIcon className="h-6 w-6 text-yellow-600" />;
      case 'expired':
      case 'terminated':
        return <XCircleIcon className="h-6 w-6 text-red-600" />;
      default:
        return <DocumentTextIcon className="h-6 w-6 text-blue-600" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="large" text="Loading lease information..." />
      </div>
    );
  }

  if (!leaseData) {
    return (
      <div className="text-center py-12">
        <DocumentTextIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-gray-900 mb-2">No Lease Agreement Found</h2>
        <p className="text-gray-600">
          You don't have an active lease agreement. Please contact your property agent.
        </p>
      </div>
    );
  }

  const daysRemaining = calculateDaysRemaining(leaseData.endDate);
  const isExpiringSoon = daysRemaining <= leaseData.terms?.renewalNoticeDays || 60;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Lease Agreement</h1>
          <p className="text-gray-600 mt-1">
            View and manage your lease agreement details
          </p>
        </div>
        {leaseData.documentUrl && (
          <button
            onClick={handleDownloadLease}
            disabled={downloading}
            className="btn-primary"
          >
            {downloading ? (
              <div className="flex items-center">
                <div className="spinner w-4 h-4 mr-2"></div>
                Downloading...
              </div>
            ) : (
              <>
                <DocumentArrowDownIcon className="h-4 w-4 mr-2" />
                Download Lease
              </>
            )}
          </button>
        )}
      </div>

      {/* Status Alert */}
      {isExpiringSoon && leaseData.status === 'active' && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
          <div className="flex">
            <ExclamationTriangleIcon className="h-5 w-5 text-yellow-400 mr-3" />
            <div>
              <h3 className="text-sm font-medium text-yellow-800">
                Lease Expiring Soon
              </h3>
              <p className="text-sm text-yellow-700 mt-1">
                Your lease expires in {daysRemaining} days on {formatDate(leaseData.endDate)}. 
                Please contact your agent to discuss renewal options.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Lease Status Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Lease Status</h2>
          <div className="flex items-center space-x-2">
            {getStatusIcon(leaseData.status)}
            <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(leaseData.status)}`}>
              {leaseData.status.toUpperCase()}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <CalendarIcon className="h-8 w-8 text-gray-400 mx-auto mb-2" />
            <div className="text-3xl font-bold text-gray-900">{daysRemaining}</div>
            <div className="text-sm text-gray-600 mt-1">Days Remaining</div>
          </div>

          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <DocumentTextIcon className="h-8 w-8 text-gray-400 mx-auto mb-2" />
            <div className="text-3xl font-bold text-gray-900">
              {leaseData.durationMonths || Math.round((new Date(leaseData.endDate) - new Date(leaseData.startDate)) / (1000 * 60 * 60 * 24 * 30))}
            </div>
            <div className="text-sm text-gray-600 mt-1">Lease Duration (Months)</div>
          </div>

          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <CurrencyDollarIcon className="h-8 w-8 text-gray-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">
              {formatPrice(leaseData.rentAmount)}
            </div>
            <div className="text-sm text-gray-600 mt-1">Monthly Rent</div>
          </div>
        </div>
      </div>

      {/* Property Information */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <HomeIcon className="h-5 w-5 mr-2" />
          Property Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm font-medium text-gray-600">Property</label>
            <p className="text-gray-900 font-medium mt-1">
              {leaseData.property?.title || leaseData.property?.name || 'N/A'}
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">Address</label>
            <p className="text-gray-900 font-medium mt-1">
              {leaseData.property?.location?.address || 
               leaseData.property?.address || 
               'N/A'}
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">Property Type</label>
            <p className="text-gray-900 font-medium mt-1 capitalize">
              {leaseData.property?.type || 'N/A'}
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">Bedrooms / Bathrooms</label>
            <p className="text-gray-900 font-medium mt-1">
              {leaseData.property?.bedrooms || 0} BD / {leaseData.property?.bathrooms || 0} BA
            </p>
          </div>
        </div>
      </div>

      {/* Lease Terms */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <DocumentTextIcon className="h-5 w-5 mr-2" />
          Lease Terms & Conditions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm font-medium text-gray-600">Start Date</label>
            <p className="text-gray-900 font-medium mt-1">
              {formatDate(leaseData.startDate)}
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">End Date</label>
            <p className="text-gray-900 font-medium mt-1">
              {formatDate(leaseData.endDate)}
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">Monthly Rent</label>
            <p className="text-gray-900 font-medium mt-1">
              {formatPrice(leaseData.rentAmount)}
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">Security Deposit</label>
            <p className="text-gray-900 font-medium mt-1">
              {formatPrice(leaseData.depositAmount)}
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">Payment Due Date</label>
            <p className="text-gray-900 font-medium mt-1">
              Day {leaseData.paymentDueDate} of each month
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">Notice Period</label>
            <p className="text-gray-900 font-medium mt-1">
              {leaseData.terms?.noticePeriod || 30} days
            </p>
          </div>

          {leaseData.terms?.lateFeePercentage && (
            <div>
              <label className="text-sm font-medium text-gray-600">Late Fee</label>
              <p className="text-gray-900 font-medium mt-1">
                {leaseData.terms.lateFeePercentage}% of rent
              </p>
            </div>
          )}

          {leaseData.terms?.gracePeriodDays && (
            <div>
              <label className="text-sm font-medium text-gray-600">Grace Period</label>
              <p className="text-gray-900 font-medium mt-1">
                {leaseData.terms.gracePeriodDays} days
              </p>
            </div>
          )}
        </div>

        {/* Additional Terms */}
        {leaseData.terms && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Additional Terms</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center">
                {leaseData.terms.petsAllowed ? (
                  <CheckCircleIcon className="h-5 w-5 text-green-600 mr-2" />
                ) : (
                  <XCircleIcon className="h-5 w-5 text-red-600 mr-2" />
                )}
                <span className="text-sm text-gray-700">
                  Pets {leaseData.terms.petsAllowed ? 'Allowed' : 'Not Allowed'}
                </span>
              </div>

              <div className="flex items-center">
                {leaseData.terms.smokingAllowed ? (
                  <CheckCircleIcon className="h-5 w-5 text-green-600 mr-2" />
                ) : (
                  <XCircleIcon className="h-5 w-5 text-red-600 mr-2" />
                )}
                <span className="text-sm text-gray-700">
                  Smoking {leaseData.terms.smokingAllowed ? 'Allowed' : 'Not Allowed'}
                </span>
              </div>

              <div className="flex items-center">
                {leaseData.terms.sublettingAllowed ? (
                  <CheckCircleIcon className="h-5 w-5 text-green-600 mr-2" />
                ) : (
                  <XCircleIcon className="h-5 w-5 text-red-600 mr-2" />
                )}
                <span className="text-sm text-gray-700">
                  Subletting {leaseData.terms.sublettingAllowed ? 'Allowed' : 'Not Allowed'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Utilities */}
      {leaseData.utilities && leaseData.utilities.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Utilities</h2>
          <div className="space-y-3">
            {leaseData.utilities.map((utility, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{utility.name}</p>
                  {utility.estimatedCost && (
                    <p className="text-sm text-gray-600">
                      Est. {formatPrice(utility.estimatedCost)}/month
                    </p>
                  )}
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  utility.includedInRent 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {utility.includedInRent ? 'Included' : 'Separate'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Signatures */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Signatures</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Tenant Signature */}
          <div className="p-4 border-2 border-dashed rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium text-gray-900">Tenant</h3>
              {leaseData.signedByTenant ? (
                <CheckCircleIcon className="h-5 w-5 text-green-600" />
              ) : (
                <ClockIcon className="h-5 w-5 text-yellow-600" />
              )}
            </div>
            <p className="text-sm text-gray-600">
              {user?.firstName} {user?.lastName}
            </p>
            {leaseData.signedByTenant && leaseData.tenantSignatureDate && (
              <p className="text-xs text-gray-500 mt-2">
                Signed on {formatDate(leaseData.tenantSignatureDate)}
              </p>
            )}
            {!leaseData.signedByTenant && (
              <p className="text-xs text-yellow-600 mt-2">Signature pending</p>
            )}
          </div>

          {/* Agent Signature */}
          <div className="p-4 border-2 border-dashed rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium text-gray-900">Agent/Landlord</h3>
              {leaseData.signedByAgent ? (
                <CheckCircleIcon className="h-5 w-5 text-green-600" />
              ) : (
                <ClockIcon className="h-5 w-5 text-yellow-600" />
              )}
            </div>
            <p className="text-sm text-gray-600">
              {leaseData.agent?.firstName} {leaseData.agent?.lastName}
            </p>
            {leaseData.signedByAgent && leaseData.agentSignatureDate && (
              <p className="text-xs text-gray-500 mt-2">
                Signed on {formatDate(leaseData.agentSignatureDate)}
              </p>
            )}
            {!leaseData.signedByAgent && (
              <p className="text-xs text-yellow-600 mt-2">Signature pending</p>
            )}
          </div>
        </div>
      </div>

      {/* Property Agent Contact */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Property Agent</h2>
        
        {leaseData.agent ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <UserIcon className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">
                  {leaseData.agent.firstName} {leaseData.agent.lastName}
                </h3>
                <p className="text-sm text-gray-600">Property Agent</p>
              </div>
            </div>
            
            <div className="flex space-x-2">
              {leaseData.agent.phone && (
                <a
                  href={`tel:${leaseData.agent.phone}`}
                  className="btn-secondary btn-sm"
                >
                  <PhoneIcon className="h-4 w-4 mr-1" />
                  Call
                </a>
              )}
              {leaseData.agent.email && (
                <a
                  href={`mailto:${leaseData.agent.email}`}
                  className="btn-primary btn-sm"
                >
                  <EnvelopeIcon className="h-4 w-4 mr-1" />
                  Email
                </a>
              )}
            </div>
          </div>
        ) : (
          <p className="text-gray-600">No agent information available</p>
        )}
      </div>

      {/* Renewal Information */}
      {leaseData.renewalOptions && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-blue-900 mb-3 flex items-center">
            <CalendarIcon className="h-5 w-5 mr-2" />
            Renewal Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-blue-800">Auto-Renewal</label>
              <p className="text-blue-900 font-medium mt-1">
                {leaseData.renewalOptions.autoRenew ? 'Enabled' : 'Disabled'}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-blue-800">Renewal Notice Required</label>
              <p className="text-blue-900 font-medium mt-1">
                {leaseData.renewalOptions.renewalNoticeDays || 60} days before expiry
              </p>
            </div>
          </div>
          {isExpiringSoon && (
            <p className="text-sm text-blue-700 mt-4">
              💡 Tip: Contact your agent at least {leaseData.renewalOptions.renewalNoticeDays || 60} days 
              before your lease expires to discuss renewal options.
            </p>
          )}
        </div>
      )}

      {/* Termination Info (if terminated) */}
      {leaseData.status === 'terminated' && leaseData.terminationDate && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-red-900 mb-3">Termination Information</h2>
          <div className="space-y-2">
            <p className="text-sm text-red-800">
              <span className="font-medium">Termination Date:</span> {formatDate(leaseData.terminationDate)}
            </p>
            {leaseData.terminationReason && (
              <p className="text-sm text-red-800">
                <span className="font-medium">Reason:</span> {leaseData.terminationReason}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default LeaseAgreements;