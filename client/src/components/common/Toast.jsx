import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
  InformationCircleIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

const Toast = ({
  type = 'info', // 'success', 'error', 'warning', 'info'
  title,
  message,
  duration = 5000,
  onClose,
  position = 'top-right', // 'top-right', 'top-left', 'bottom-right', 'bottom-left', 'top-center', 'bottom-center'
  showProgress = true,
  action = null // { label: string, onClick: function }
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (duration > 0) {
      const startTime = Date.now();
      const interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(0, 100 - (elapsed / duration) * 100);
        setProgress(remaining);
        
        if (remaining <= 0) {
          clearInterval(interval);
          handleClose();
        }
      }, 50);
      
      return () => clearInterval(interval);
    }
  }, [duration]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => {
      setIsVisible(false);
      if (onClose) onClose();
    }, 300);
  };

  const getIcon = () => {
    const iconClasses = "h-5 w-5 flex-shrink-0";
    
    switch (type) {
      case 'success':
        return <CheckCircleIcon className={`${iconClasses} theme-text-success`} />;
      case 'error':
        return <XCircleIcon className={`${iconClasses} theme-text-error`} />;
      case 'warning':
        return <ExclamationTriangleIcon className={`${iconClasses} theme-text-warning`} />;
      case 'info':
      default:
        return <InformationCircleIcon className={`${iconClasses} theme-text-primary`} />;
    }
  };

  const getContainerStyles = () => {
    const baseStyles = "max-w-md w-full theme-bg-elevated theme-border theme-border-primary shadow-2xl rounded-2xl overflow-hidden backdrop-blur-md pointer-events-auto";
    
    const positionStyles = {
      'top-right': 'fixed top-6 right-6 z-50',
      'top-left': 'fixed top-6 left-6 z-50',
      'bottom-right': 'fixed bottom-6 right-6 z-50',
      'bottom-left': 'fixed bottom-6 left-6 z-50',
      'top-center': 'fixed top-6 left-1/2 transform -translate-x-1/2 z-50',
      'bottom-center': 'fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50'
    };

    const typeStyles = {
      success: 'border-l-4 border-l-success-500',
      error: 'border-l-4 border-l-error-500',
      warning: 'border-l-4 border-l-warning-500',
      info: 'border-l-4 border-l-primary-500'
    };

    return `${baseStyles} ${positionStyles[position]} ${typeStyles[type]}`;
  };

  const containerVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      x: position.includes('right') ? 100 : position.includes('left') ? -100 : 0,
      y: position.includes('bottom') ? 100 : position.includes('top') ? -100 : 0
    },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.25, 0.1, 0.25, 1],
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      x: position.includes('right') ? 100 : position.includes('left') ? -100 : 0,
      y: position.includes('bottom') ? 100 : position.includes('top') ? -100 : 0,
      transition: { duration: 0.3, ease: "easeIn" }
    }
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        className={getContainerStyles()}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        layout
      >
        {/* Progress bar */}
        {showProgress && duration > 0 && (
          <motion.div
            className={`h-1 ${
              type === 'success' ? 'bg-success-500' :
              type === 'error' ? 'bg-error-500' :
              type === 'warning' ? 'bg-warning-500' : 'bg-primary-500'
            }`}
            initial={{ width: '100%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1, ease: 'linear' }}
          />
        )}

        <div className="p-6">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.1, type: "spring", stiffness: 300 }}
              >
                {getIcon()}
              </motion.div>
            </div>
            
            <div className="ml-4 w-0 flex-1">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                {title && (
                  <p className="text-sm font-semibold theme-text-primary mb-2">
                    {title}
                  </p>
                )}
                
                {message && (
                  <p className="text-sm theme-text-secondary leading-relaxed">
                    {message}
                  </p>
                )}

                {/* Action button */}
                {action && (
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    onClick={action.onClick}
                    className="mt-3 text-sm font-medium theme-text-primary hover:theme-text-secondary transition-colors duration-200 underline underline-offset-2"
                  >
                    {action.label}
                  </motion.button>
                )}
              </motion.div>
            </div>
            
            <div className="ml-4 flex-shrink-0">
              <motion.button
                onClick={handleClose}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="theme-text-muted hover:theme-text-primary transition-colors duration-200 rounded-lg p-1 hover:theme-bg-tertiary"
              >
                <XMarkIcon className="h-5 w-5" />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Subtle glow effect */}
        <motion.div
          className={`absolute inset-0 rounded-2xl ${
            type === 'success' ? 'ring-2 ring-success-500/10' :
            type === 'error' ? 'ring-2 ring-error-500/10' :
            type === 'warning' ? 'ring-2 ring-warning-500/10' : 'ring-2 ring-primary-500/10'
          } pointer-events-none`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        />
      </motion.div>
    </AnimatePresence>
  );
};

// Enhanced Toast Manager Hook
export const useToast = () => {
  const [toasts, setToasts] = useState([]);

  const showToast = ({
    type = 'info',
    title,
    message,
    duration = 5000,
    position = 'top-right',
    showProgress = true,
    action = null
  }) => {
    const id = Date.now() + Math.random();
    const toast = { id, type, title, message, duration, position, showProgress, action };
    
    setToasts(prev => [...prev, toast]);
    
    // Auto remove toast after duration
    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
    
    return id;
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  // Enhanced convenience methods with better defaults
  const success = (message, title = 'Success!', options = {}) => {
    return showToast({
      type: 'success',
      title,
      message,
      duration: 4000,
      ...options
    });
  };

  const error = (message, title = 'Error', options = {}) => {
    return showToast({
      type: 'error',
      title,
      message,
      duration: 7000,
      ...options
    });
  };

  const warning = (message, title = 'Warning', options = {}) => {
    return showToast({
      type: 'warning',
      title,
      message,
      duration: 6000,
      ...options
    });
  };

  const info = (message, title = 'Information', options = {}) => {
    return showToast({
      type: 'info',
      title,
      message,
      duration: 5000,
      ...options
    });
  };

  // New methods for authentication-specific feedback
  const authSuccess = (message, options = {}) => {
    return success(message, 'Authentication Successful', options);
  };

  const authError = (message, options = {}) => {
    return error(message, 'Authentication Failed', options);
  };

  const validationError = (message, options = {}) => {
    return warning(message, 'Please Check Your Input', options);
  };

  const loading = (message, title = 'Processing...', options = {}) => {
    return showToast({
      type: 'info',
      title,
      message,
      duration: 0, // Don't auto-dismiss loading toasts
      showProgress: false,
      ...options
    });
  };

  return {
    toasts,
    showToast,
    removeToast,
    success,
    error,
    warning,
    info,
    authSuccess,
    authError,
    validationError,
    loading
  };
};

// Enhanced Toast Container Component
export const ToastContainer = ({ toasts, onRemoveToast }) => {
  return (
    <>
      {toasts.map((toast, index) => (
        <Toast
          key={toast.id}
          type={toast.type}
          title={toast.title}
          message={toast.message}
          duration={toast.duration}
          position={toast.position}
          showProgress={toast.showProgress}
          action={toast.action}
          onClose={() => onRemoveToast(toast.id)}
        />
      ))}
    </>
  );
};

export default Toast;