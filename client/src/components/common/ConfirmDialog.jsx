import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ExclamationTriangleIcon,
  InformationCircleIcon,
  XCircleIcon,
  CheckCircleIcon,
  QuestionMarkCircleIcon
} from '@heroicons/react/24/outline';

const ConfirmDialog = ({
  isOpen = false,
  onClose = () => {},
  onConfirm = () => {},
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'warning', // 'warning' | 'danger' | 'info' | 'success' | 'question'
  size = 'md', // 'sm' | 'md' | 'lg' | 'xl'
  loading = false,
  persistent = false, // If true, cannot be closed by clicking backdrop
  showCloseButton = true,
  icon: CustomIcon = null,
  className = '',
  children // Additional content below the message
}) => {
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleClose = () => {
    if (persistent || loading) return;
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 200);
  };

  const handleConfirm = () => {
    if (loading) return;
    onConfirm();
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  const getIcon = () => {
    if (CustomIcon) return <CustomIcon className="h-6 w-6" />;

    const iconClasses = "h-6 w-6";
    
    switch (type) {
      case 'danger':
        return <XCircleIcon className={`${iconClasses} theme-text-error`} />;
      case 'warning':
        return <ExclamationTriangleIcon className={`${iconClasses} theme-text-warning`} />;
      case 'success':
        return <CheckCircleIcon className={`${iconClasses} theme-text-success`} />;
      case 'info':
        return <InformationCircleIcon className={`${iconClasses} theme-text-primary`} />;
      case 'question':
      default:
        return <QuestionMarkCircleIcon className={`${iconClasses} theme-text-primary`} />;
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return {
          container: 'max-w-sm',
          padding: 'p-6',
          icon: 'h-5 w-5',
          title: 'text-lg',
          message: 'text-sm',
          buttons: 'mt-6 space-y-3'
        };
      case 'lg':
        return {
          container: 'max-w-2xl',
          padding: 'p-10',
          icon: 'h-8 w-8',
          title: 'text-2xl',
          message: 'text-lg',
          buttons: 'mt-8 space-y-4'
        };
      case 'xl':
        return {
          container: 'max-w-4xl',
          padding: 'p-12',
          icon: 'h-10 w-10',
          title: 'text-3xl',
          message: 'text-xl',
          buttons: 'mt-10 space-y-5'
        };
      case 'md':
      default:
        return {
          container: 'max-w-lg',
          padding: 'p-8',
          icon: 'h-6 w-6',
          title: 'text-xl',
          message: 'text-base',
          buttons: 'mt-6 space-y-4'
        };
    }
  };

  const sizeClasses = getSizeClasses();

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.3, ease: 'easeOut' }
    },
    exit: { 
      opacity: 0,
      transition: { duration: 0.2, ease: 'easeIn' }
    }
  };

  const dialogVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      y: 50,
      transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      transition: { 
        duration: 0.4,
        type: "spring",
        stiffness: 300,
        damping: 25
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.8,
      y: 50,
      transition: { duration: 0.2, ease: 'easeIn' }
    }
  };

  if (!isOpen && !isClosing) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 overflow-y-auto"
        onClick={handleBackdropClick}
        initial="hidden"
        animate={isOpen ? "visible" : "exit"}
        exit="exit"
        variants={overlayVariants}
      >
        {/* Backdrop */}
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
        
        {/* Dialog Container */}
        <div className="flex min-h-full items-center justify-center p-4">
          <motion.div
            className={`
              ${sizeClasses.container} w-full
              theme-bg-elevated theme-border theme-border-primary
              rounded-2xl shadow-2xl backdrop-blur-md
              ${sizeClasses.padding} relative
              ${className}
            `}
            variants={dialogVariants}
            layout
          >
            {/* Close Button */}
            {showCloseButton && !persistent && (
              <motion.button
                onClick={handleClose}
                disabled={loading}
                className="absolute top-4 right-4 theme-text-muted hover:theme-text-primary transition-colors duration-200 rounded-lg p-2 hover:theme-bg-tertiary disabled:opacity-50"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <XCircleIcon className="h-5 w-5" />
              </motion.button>
            )}

            {/* Icon */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 300 }}
              className="flex-shrink-0 mb-4"
            >
              {getIcon()}
            </motion.div>

            {/* Content */}
            <div className="flex-1">
              {/* Title */}
              <motion.h3
                className={`${sizeClasses.title} font-bold theme-text-primary mb-3`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {title}
              </motion.h3>

              {/* Message */}
              <motion.div
                className="theme-text-secondary space-y-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <p className={`${sizeClasses.message} leading-relaxed`}>
                  {message}
                </p>
                
                {/* Additional Content */}
                {children && (
                  <div className="mt-4">
                    {children}
                  </div>
                )}
              </motion.div>
            </div>

            {/* Buttons */}
            <motion.div
              className={`${sizeClasses.buttons} flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-3 sm:space-y-0`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <motion.button
                onClick={handleClose}
                disabled={loading}
                className="w-full sm:w-auto px-6 py-3 theme-text-secondary hover:theme-text-primary theme-bg-tertiary hover:theme-bg-secondary rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
              >
                {cancelText}
              </motion.button>

              <motion.button
                onClick={handleConfirm}
                disabled={loading}
                className={`
                  w-full sm:w-auto px-8 py-3 rounded-xl font-semibold transition-all duration-200
                  disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden
                  ${type === 'danger' ? 'theme-bg-error theme-text-on-error hover:theme-bg-error/90' :
                    type === 'warning' ? 'theme-bg-warning theme-text-on-warning hover:theme-bg-warning/90' :
                    type === 'success' ? 'theme-bg-success theme-text-on-success hover:theme-bg-success/90' :
                    type === 'info' ? 'theme-bg-primary theme-text-on-primary hover:theme-bg-primary/90' :
                    'theme-bg-primary theme-text-on-primary hover:theme-bg-primary/90'
                  }
                `}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
              >
                {loading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                    <span>Processing...</span>
                  </div>
                ) : (
                  confirmText
                )}
              </motion.button>
            </motion.div>

            {/* Glow effect */}
            <motion.div
              className={`absolute inset-0 rounded-2xl ${
                type === 'danger' ? 'ring-2 ring-error-500/10' :
                type === 'warning' ? 'ring-2 ring-warning-500/10' :
                type === 'success' ? 'ring-2 ring-success-500/10' :
                type === 'info' ? 'ring-2 ring-primary-500/10' : 'ring-2 ring-primary-500/10'
              } pointer-events-none`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            />
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

// Hook for managing confirmation dialogs
export const useConfirmDialog = () => {
  const [dialog, setDialog] = useState({
    isOpen: false,
    config: {}
  });

  const showConfirm = (config) => {
    return new Promise((resolve) => {
      setDialog({
        isOpen: true,
        config: {
          ...config,
          onConfirm: () => {
            config.onConfirm?.();
            resolve(true);
            setDialog(prev => ({ ...prev, isOpen: false }));
          },
          onClose: () => {
            config.onClose?.();
            resolve(false);
            setDialog(prev => ({ ...prev, isOpen: false }));
          }
        }
      });
    });
  };

  const hideConfirm = () => {
    setDialog(prev => ({ ...prev, isOpen: false }));
  };

  return {
    ConfirmDialog: () => (
      <ConfirmDialog
        {...dialog.config}
        isOpen={dialog.isOpen}
        onClose={hideConfirm}
      />
    ),
    showConfirm,
    hideConfirm
  };
};

export default ConfirmDialog;