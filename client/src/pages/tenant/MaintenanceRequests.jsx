import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import tenantService from '../../services/tenantService';
import { 
  WrenchScrewdriverIcon,
  PlusIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  ChatBubbleLeftIcon,
  PhotoIcon,
  CalendarIcon,
  XMarkIcon,
  PaperClipIcon
} from '@heroicons/react/24/outline';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Modal from '../../components/common/Modal';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

const MaintenanceRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showNewRequestModal, setShowNewRequestModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [submittingRequest, setSubmittingRequest] = useState(false);
  const [selectedImages, setSelectedImages] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0
  });

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    fetchRequests();
  }, [pagination.page]);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const response = await tenantService.getMaintenanceRequests({
        page: pagination.page,
        limit: pagination.limit
      });
      
      setRequests(response.requests || []);
      
      if (response.pagination) {
        setPagination(prev => ({
          ...prev,
          total: response.pagination.total,
          pages: response.pagination.pages
        }));
      }
    } catch (error) {
      console.error('Error fetching maintenance requests:', error);
      toast.error('Failed to load maintenance requests');
    } finally {
      setLoading(false);
    }
  };

  const handleNewRequest = async (data) => {
    setSubmittingRequest(true);
    try {
      const response = await tenantService.createMaintenanceRequest(data);
      
      toast.success('Maintenance request submitted successfully!');
      
      // Refresh the list
      await fetchRequests();
      
      setShowNewRequestModal(false);
      reset();
      setSelectedImages([]);
    } catch (error) {
      console.error('Error submitting request:', error);
      toast.error(error.response?.data?.message || 'Failed to submit request');
    } finally {
      setSubmittingRequest(false);
    }
  };

  const handleViewRequest = (request) => {
    setSelectedRequest(request);
    setShowDetailsModal(true);
  };

  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files);
    const newImages = files.map(file => URL.createObjectURL(file));
    setSelectedImages(prev => [...prev, ...newImages]);
  };

  const removeImage = (index) => {
    setSelectedImages(prev => prev.filter((_, i) => i !== index));
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      in_progress: 'bg-blue-100 text-blue-800 border-blue-200',
      completed: 'bg-green-100 text-green-800 border-green-200',
      cancelled: 'bg-red-100 text-red-800 border-red-200'
    };
    return colors[status] || colors.pending;
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon className="h-5 w-5 text-green-600" />;
      case 'in_progress':
        return <WrenchScrewdriverIcon className="h-5 w-5 text-blue-600" />;
      case 'pending':
        return <ClockIcon className="h-5 w-5 text-yellow-600" />;
      default:
        return <ExclamationCircleIcon className="h-5 w-5 text-red-600" />;
    }
  };

  const getPriorityColor = (priority) => {
    const colors = {
      low: 'text-green-600 bg-green-100 border-green-200',
      medium: 'text-yellow-600 bg-yellow-100 border-yellow-200',
      high: 'text-red-600 bg-red-100 border-red-200'
    };
    return colors[priority] || colors.medium;
  };

  const formatCategory = (category) => {
    const categories = {
      plumbing: 'Plumbing',
      electrical: 'Electrical',
      hvac: 'HVAC',
      appliances: 'Appliances',
      general: 'General Maintenance',
      cleaning: 'Cleaning',
      security: 'Security'
    };
    return categories[category] || category;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Maintenance Requests</h1>
          <p className="text-gray-600 mt-1">
            Report issues and track maintenance progress
          </p>
        </div>
        <button
          onClick={() => setShowNewRequestModal(true)}
          className="btn-primary"
        >
          <PlusIcon className="h-4 w-4 mr-2" />
          New Request
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-full">
              <WrenchScrewdriverIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Requests</p>
              <p className="text-2xl font-bold text-gray-900">{pagination.total || requests.length}</p>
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
                {requests.filter(r => r.status === 'pending').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-full">
              <WrenchScrewdriverIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">In Progress</p>
              <p className="text-2xl font-bold text-gray-900">
                {requests.filter(r => r.status === 'in_progress').length}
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
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-gray-900">
                {requests.filter(r => r.status === 'completed').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Maintenance Requests List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Your Requests</h3>
        </div>

        <div className="p-6">
          {loading ? (
            <div className="flex items-center justify-center h-32">
              <LoadingSpinner size="large" text="Loading requests..." />
            </div>
          ) : requests.length === 0 ? (
            <div className="text-center py-12">
              <WrenchScrewdriverIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No maintenance requests</h3>
              <p className="text-gray-600 mb-6">
                You haven't submitted any maintenance requests yet.
              </p>
              <button
                onClick={() => setShowNewRequestModal(true)}
                className="btn-primary"
              >
                <PlusIcon className="h-4 w-4 mr-2" />
                Submit First Request
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {requests.map((request) => (
                <div
                  key={request._id || request.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => handleViewRequest(request)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        {getStatusIcon(request.status)}
                        <h4 className="text-lg font-semibold text-gray-900">{request.title}</h4>
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(request.status)}`}>
                          {request.status?.replace('_', ' ').toUpperCase()}
                        </span>
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full border ${getPriorityColor(request.priority)}`}>
                          {request.priority?.toUpperCase()} PRIORITY
                        </span>
                      </div>
                      
                      <p className="text-gray-600 mb-3 line-clamp-2">{request.description}</p>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className="flex items-center">
                          <CalendarIcon className="h-4 w-4 mr-1" />
                          {new Date(request.submittedDate || request.createdAt).toLocaleDateString()}
                        </span>
                        <span className="capitalize">{formatCategory(request.category)}</span>
                        {request.updates && request.updates.length > 0 && (
                          <span className="flex items-center">
                            <ChatBubbleLeftIcon className="h-4 w-4 mr-1" />
                            {request.updates.length} update{request.updates.length !== 1 ? 's' : ''}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {request.images && request.images.length > 0 && (
                      <div className="ml-4">
                        <img
                          src={request.images[0]}
                          alt="Request"
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                      </div>
                    )}
                  </div>
                  
                  {request.assignedTo && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Assigned to:</span> {request.assignedTo}
                      </p>
                      {request.estimatedCompletion && request.status === 'in_progress' && (
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">Estimated completion:</span> {new Date(request.estimatedCompletion).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="px-6 py-4 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Showing page {pagination.page} of {pagination.pages}
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                  disabled={pagination.page === 1}
                  className="btn-secondary btn-sm disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                  disabled={pagination.page === pagination.pages}
                  className="btn-secondary btn-sm disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* New Request Modal */}
      <Modal
        isOpen={showNewRequestModal}
        onClose={() => {
          setShowNewRequestModal(false);
          reset();
          setSelectedImages([]);
        }}
        title="Submit Maintenance Request"
        size="lg"
      >
        <form onSubmit={handleSubmit(handleNewRequest)} className="space-y-6">
          {/* Title */}
          <div>
            <label className="label-text">Request Title *</label>
            <input
              type="text"
              {...register('title', { required: 'Title is required' })}
              className={`input-field ${errors.title ? 'input-error' : ''}`}
              placeholder="e.g., Kitchen Faucet Leak"
            />
            {errors.title && <p className="error-text">{errors.title.message}</p>}
          </div>

          {/* Category */}
          <div>
            <label className="label-text">Category *</label>
            <select
              {...register('category', { required: 'Category is required' })}
              className={`input-field ${errors.category ? 'input-error' : ''}`}
            >
              <option value="">Select Category</option>
              <option value="plumbing">Plumbing</option>
              <option value="electrical">Electrical</option>
              <option value="hvac">HVAC/Air Conditioning</option>
              <option value="appliances">Appliances</option>
              <option value="general">General Maintenance</option>
              <option value="cleaning">Cleaning</option>
              <option value="security">Security</option>
            </select>
            {errors.category && <p className="error-text">{errors.category.message}</p>}
          </div>

          {/* Priority */}
          <div>
            <label className="label-text">Priority *</label>
            <select
              {...register('priority', { required: 'Priority is required' })}
              className={`input-field ${errors.priority ? 'input-error' : ''}`}
            >
              <option value="low">Low - Can wait a few days</option>
              <option value="medium">Medium - Should be fixed soon</option>
              <option value="high">High - Urgent, needs immediate attention</option>
            </select>
            {errors.priority && <p className="error-text">{errors.priority.message}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="label-text">Description *</label>
            <textarea
              rows={4}
              {...register('description', { 
                required: 'Description is required',
                minLength: { value: 20, message: 'Please provide more details (at least 20 characters)' }
              })}
              className={`input-field ${errors.description ? 'input-error' : ''}`}
              placeholder="Please describe the issue in detail, including when it started, what you've tried, and any other relevant information..."
            />
            {errors.description && <p className="error-text">{errors.description.message}</p>}
          </div>

          {/* Preferred Contact Method */}
          <div>
            <label className="label-text">Preferred Contact Method</label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="phone"
                  {...register('contactMethod')}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                />
                <span className="ml-2 text-sm text-gray-700">Phone call</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="email"
                  {...register('contactMethod')}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                />
                <span className="ml-2 text-sm text-gray-700">Email</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="text"
                  {...register('contactMethod')}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                />
                <span className="ml-2 text-sm text-gray-700">Text message</span>
              </label>
            </div>
          </div>

          {/* Image Upload */}
<div>
  <label className="label-text">Attach Photos (Optional)</label>
  <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg">
    <div className="space-y-1 text-center">
      <PhotoIcon className="mx-auto h-12 w-12 text-gray-400" />
      <div className="flex text-sm text-gray-600">
        <label
          htmlFor="image-upload"
          className="relative cursor-pointer bg-white rounded-md font-medium text-primary-600 hover:text-primary-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500"
        >
          <span>Upload images</span>
          <input
            id="image-upload"
            name="image-upload"
            type="file"
            className="sr-only"
            multiple
            accept="image/*"
            onChange={handleImageUpload}
          />
        </label>
        <p className="pl-1">or drag and drop</p>
      </div>
      <p className="text-xs text-gray-500">
        PNG, JPG, GIF up to 10MB each
      </p>
    </div>
  </div>

  {/* Selected Images Preview */}
  {selectedImages.length > 0 && (
    <div className="mt-4">
      <label className="label-text">Selected Images</label>
      <div className="flex flex-wrap gap-4 mt-2">
        {selectedImages.map((image, index) => (
          <div key={index} className="relative">
            <img
              src={image}
              alt={`Selected ${index}`}
              className="w-20 h-20 object-cover rounded-lg border border-gray-200"
            />
            <button
              type="button"
              onClick={() => removeImage(index)}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
            >
              <XMarkIcon className="h-3 w-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )}
</div>

{/* Preferred Time Slot */}
<div>
  <label className="label-text">Preferred Time for Maintenance (Optional)</label>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Preferred Date
      </label>
      <input
        type="date"
        {...register('preferredDate')}
        className="input-field"
        min={new Date().toISOString().split('T')[0]}
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Time Range
      </label>
      <select
        {...register('preferredTime')}
        className="input-field"
      >
        <option value="">Any time</option>
        <option value="morning">Morning (8AM - 12PM)</option>
        <option value="afternoon">Afternoon (12PM - 5PM)</option>
        <option value="evening">Evening (5PM - 8PM)</option>
      </select>
    </div>
  </div>
</div>

{/* Emergency Contact */}
<div>
  <label className="label-text">Emergency Contact Information</label>
  <p className="text-sm text-gray-600 mb-3">
    Provide alternative contact if you won't be available
  </p>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div>
      <input
        type="text"
        {...register('emergencyContactName')}
        className="input-field"
        placeholder="Contact name"
      />
    </div>
    <div>
      <input
        type="tel"
        {...register('emergencyContactPhone')}
        className="input-field"
        placeholder="Phone number"
      />
    </div>
  </div>
</div>

{/* Permission for Entry */}
<div>
  <label className="flex items-start">
    <input
      type="checkbox"
      {...register('permissionForEntry')}
      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded mt-1"
    />
    <span className="ml-2 text-sm text-gray-700">
      I grant permission for maintenance staff to enter my unit to complete the repair if I'm not home.
      I understand they will provide advance notice when possible.
    </span>
  </label>
</div>

{/* Modal Actions */}
<div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
  <button
    type="button"
    onClick={() => {
      setShowNewRequestModal(false);
      reset();
      setSelectedImages([]);
    }}
    className="btn-secondary"
    disabled={submittingRequest}
  >
    Cancel
  </button>
  <button
    type="submit"
    className="btn-primary"
    disabled={submittingRequest}
  >
    {submittingRequest ? (
      <>
        <LoadingSpinner size="small" className="mr-2" />
        Submitting...
      </>
    ) : (
      <>
        <PaperClipIcon className="h-4 w-4 mr-2" />
        Submit Request
      </>
    )}
  </button>
</div>
</form>
</Modal>

{/* Request Details Modal */}
<Modal
  isOpen={showDetailsModal}
  onClose={() => {
    setShowDetailsModal(false);
    setSelectedRequest(null);
  }}
  title="Maintenance Request Details"
  size="xl"
>
  {selectedRequest && (
    <div className="space-y-6">
      {/* Header with Status and Priority */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">{selectedRequest.title}</h2>
          <p className="text-gray-600 mt-1">
            Submitted on {formatDate(selectedRequest.submittedDate || selectedRequest.createdAt)}
          </p>
        </div>
        <div className="flex flex-col items-end space-y-2">
          <span className={`px-3 py-1 text-sm font-semibold rounded-full border ${getStatusColor(selectedRequest.status)}`}>
            {selectedRequest.status?.replace('_', ' ').toUpperCase()}
          </span>
          <span className={`px-3 py-1 text-sm font-semibold rounded-full border ${getPriorityColor(selectedRequest.priority)}`}>
            {selectedRequest.priority?.toUpperCase()} PRIORITY
          </span>
        </div>
      </div>

      {/* Category and Contact Method */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h3 className="text-sm font-medium text-gray-500">Category</h3>
          <p className="text-sm text-gray-900">{formatCategory(selectedRequest.category)}</p>
        </div>
        {selectedRequest.contactMethod && (
          <div>
            <h3 className="text-sm font-medium text-gray-500">Preferred Contact</h3>
            <p className="text-sm text-gray-900 capitalize">{selectedRequest.contactMethod}</p>
          </div>
        )}
      </div>

      {/* Description */}
      <div>
        <h3 className="text-sm font-medium text-gray-500 mb-2">Description</h3>
        <p className="text-gray-900 bg-gray-50 rounded-lg p-4">
          {selectedRequest.description}
        </p>
      </div>

      {/* Assigned Information */}
      {selectedRequest.assignedTo && (
        <div className="bg-blue-50 rounded-lg p-4">
          <h3 className="text-sm font-medium text-blue-900 mb-2">Assigned Maintenance</h3>
          <p className="text-blue-800">
            <strong>Assigned to:</strong> {selectedRequest.assignedTo}
          </p>
          {selectedRequest.estimatedCompletion && (
            <p className="text-blue-800 mt-1">
              <strong>Estimated completion:</strong> {formatDate(selectedRequest.estimatedCompletion)}
            </p>
          )}
        </div>
      )}

      {/* Images */}
      {selectedRequest.images && selectedRequest.images.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-gray-500 mb-3">Attached Images</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {selectedRequest.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Request image ${index + 1}`}
                className="w-full h-32 object-cover rounded-lg border border-gray-200 cursor-pointer hover:opacity-90"
                onClick={() => window.open(image, '_blank')}
              />
            ))}
          </div>
        </div>
      )}

      {/* Updates */}
      {selectedRequest.updates && selectedRequest.updates.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-gray-500 mb-3">Updates</h3>
          <div className="space-y-4">
            {selectedRequest.updates.map((update, index) => (
              <div key={index} className="border-l-4 border-primary-500 pl-4 py-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-900">{update.title}</p>
                  <span className="text-xs text-gray-500">
                    {formatDate(update.date || update.createdAt)}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-1">{update.description}</p>
                {update.updatedBy && (
                  <p className="text-xs text-gray-500 mt-1">
                    Updated by: {update.updatedBy}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {(!selectedRequest.updates || selectedRequest.updates.length === 0) && (
        <div className="text-center py-8 text-gray-500">
          <ChatBubbleLeftIcon className="h-12 w-12 mx-auto mb-3 text-gray-400" />
          <p>No updates yet. Check back later for progress on your request.</p>
        </div>
      )}

      {/* Modal Actions */}
      <div className="flex justify-end pt-6 border-t border-gray-200">
        <button
          onClick={() => setShowDetailsModal(false)}
          className="btn-secondary"
        >
          Close
        </button>
      </div>
    </div>
  )}
</Modal>
</div>
);
};

export default MaintenanceRequests;