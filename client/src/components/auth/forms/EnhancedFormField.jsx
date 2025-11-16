import React, { forwardRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExclamationCircleIcon,
  CheckCircleIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

const EnhancedFormField = forwardRef(({
  label,
  error,
  success,
  icon: Icon,
  required = false,
  helperText,
  passwordStrength,
  showPasswordToggle = false,
  togglePasswordVisibility,
  isPasswordVisible = false,
  className = '',
  children,
  loading = false,
  disabled = false,
  ...props
}, ref) => {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  const handleInputChange = (e) => {
    setHasValue(e.target.value.length > 0);
    if (props.onChange) {
      props.onChange(e);
    }
  };

  const fieldState = error ? 'error' : success ? 'success' : 'default';
  
  const getFieldClasses = () => {
    const baseClasses = `
      w-full px-4 py-4 rounded-xl transition-all duration-300 ease-out
      focus:outline-none focus:ring-2 focus:ring-offset-1
      disabled:opacity-60 disabled:cursor-not-allowed
      theme-bg-primary theme-text-primary theme-border
    `;
    
    const stateClasses = {
      default: `
        theme-bg-primary theme-border theme-placeholder-primary
        focus:theme-border-primary focus:theme-ring-primary
        hover:theme-border-secondary hover:theme-bg-secondary
      `,
      error: `
        theme-bg-primary theme-border-error theme-text-error theme-placeholder-error
        focus:theme-border-error focus:theme-ring-error
        animate-pulse
      `,
      success: `
        theme-bg-primary theme-border-success theme-text-success theme-placeholder-success
        focus:theme-border-success focus:theme-ring-success
      `
    };

    return `${baseClasses} ${stateClasses[fieldState]} ${className}`;
  };

  const getPasswordStrengthColor = (strength) => {
    switch (strength) {
      case 'weak': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'strong': return 'bg-green-500';
      default: return 'bg-gray-300';
    }
  };

  const getPasswordStrengthText = (strength) => {
    switch (strength) {
      case 'weak': return 'Weak password';
      case 'medium': return 'Medium strength';
      case 'strong': return 'Strong password';
      default: return '';
    }
  };

  return (
    <div className="form-field-group mb-8">
      {/* Label */}
      {label && (
        <motion.label
          className="block text-sm font-semibold theme-label-primary mb-3"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <span className="flex items-center justify-between">
            <span className="flex items-center">
              {label}
              {required && <span className="theme-text-error ml-1">*</span>}
            </span>
            {fieldState === 'success' && (
              <CheckCircleIcon className="h-4 w-4 theme-text-success" />
            )}
          </span>
        </motion.label>
      )}

      {/* Input Container */}
      <div className="relative group">
        {/* Icon */}
        {Icon && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 transition-colors duration-200">
            <Icon className={`h-5 w-5 transition-colors duration-200 ${
              error ? 'theme-text-error' :
              success ? 'theme-text-success' :
              isFocused ? 'theme-text-primary' : 'theme-text-tertiary'
            }`} />
          </div>
        )}

        {/* Input Field */}
        <motion.input
          ref={ref}
          className={`
            ${getFieldClasses()}
            ${Icon ? 'pl-12 pr-12' : 'px-4'}
            ${showPasswordToggle ? 'pr-20' : 'pr-4'}
          `}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChange={handleInputChange}
          whileFocus={{
            scale: 1.005,
            transition: { duration: 0.2 }
          }}
          disabled={disabled || loading}
          {...props}
        />

        {/* Password Toggle */}
        {showPasswordToggle && togglePasswordVisibility && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 theme-text-tertiary hover:theme-text-primary transition-colors duration-200"
            disabled={disabled}
          >
            {isPasswordVisible ? (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
              </svg>
            )}
          </button>
        )}

        {/* Loading Indicator */}
        {loading && (
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
            <div className="w-5 h-5 border-2 theme-border/30 border-t-current rounded-full animate-spin" />
          </div>
        )}

        {/* Enhanced Focus Glow Effect */}
        <AnimatePresence>
          {isFocused && !error && !success && (
            <motion.div
              className="absolute inset-0 rounded-xl pointer-events-none -z-10"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-full h-full rounded-xl ring-2 ring-primary-500/20 shadow-lg shadow-primary-500/10" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Password Strength Indicator */}
      {passwordStrength && (
        <motion.div
          className="mt-3 space-y-2"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex items-center justify-between text-xs">
            <span className="theme-text-muted">Password strength:</span>
            <span className={`font-medium ${
              passwordStrength === 'weak' ? 'theme-text-error' :
              passwordStrength === 'medium' ? 'theme-text-warning' :
              passwordStrength === 'strong' ? 'theme-text-success' :
              'theme-text-muted'
            }`}>
              {getPasswordStrengthText(passwordStrength)}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <motion.div
              className={`h-full ${getPasswordStrengthColor(passwordStrength)} rounded-full transition-all duration-500`}
              initial={{ width: '0%' }}
              animate={{
                width: passwordStrength === 'weak' ? '33%' :
                       passwordStrength === 'medium' ? '66%' :
                       passwordStrength === 'strong' ? '100%' : '0%'
              }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
        </motion.div>
      )}

      {/* Status Messages */}
      <AnimatePresence>
        {(error || success || helperText) && (
          <motion.div
            className="mt-3"
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {error && (
              <motion.div
                className="flex items-center theme-text-error text-sm font-medium p-2 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <ExclamationCircleIcon className="h-4 w-4 mr-2 flex-shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}
            
            {success && !error && (
              <motion.div
                className="flex items-center theme-text-success text-sm font-medium p-2 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <CheckCircleIcon className="h-4 w-4 mr-2 flex-shrink-0" />
                <span>{success}</span>
              </motion.div>
            )}
            
            {helperText && !error && !success && (
              <motion.div
                className="flex items-center theme-text-muted text-sm p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <InformationCircleIcon className="h-4 w-4 mr-2 flex-shrink-0" />
                <span>{helperText}</span>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Children (e.g., additional elements) */}
      <AnimatePresence>
        {children && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

EnhancedFormField.displayName = 'EnhancedFormField';

export default EnhancedFormField;