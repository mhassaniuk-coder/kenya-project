import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExclamationCircleIcon } from '@heroicons/react/24/outline';

const AnimatedInput = ({
  label,
  type = 'text',
  error,
  success,
  icon: Icon,
  className = '',
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  const handleFocus = () => setIsFocused(true);
  const handleBlur = (e) => {
    setIsFocused(false);
    setHasValue(e.target.value.length > 0);
  };

  const inputVariants = {
    focused: {
      scale: 1.02,
      borderColor: error ? 'var(--color-danger)' : success ? 'var(--color-success)' : 'var(--color-primary-500)',
      boxShadow: error
        ? '0 0 0 3px rgba(239, 68, 68, 0.1)'
        : success
        ? '0 0 0 3px rgba(34, 197, 94, 0.1)'
        : '0 0 0 3px rgba(85, 104, 255, 0.1)',
      transition: { duration: 0.2 }
    },
    unfocused: {
      scale: 1,
      borderColor: error ? 'var(--color-danger)' : success ? 'var(--color-success)' : 'var(--input-border)',
      boxShadow: '0 0 0 0px transparent',
      transition: { duration: 0.2 }
    }
  };

  const labelVariants = {
    focused: {
      y: -28,
      scale: 0.85,
      color: error ? 'var(--color-danger)' : success ? 'var(--color-success)' : 'var(--color-primary-500)'
    },
    unfocused: {
      y: hasValue ? -28 : 0,
      scale: hasValue ? 0.85 : 1,
      color: error ? 'var(--color-danger)' : success ? 'var(--color-success)' : 'var(--text-tertiary)'
    }
  };

  return (
    <motion.div
      className={`relative ${className}`}
      initial="unfocused"
      animate={isFocused ? "focused" : "unfocused"}
    >
      {/* Input Container */}
      <motion.div
        className="relative"
        variants={inputVariants}
      >
        {/* Icon */}
        {Icon && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 theme-text-tertiary">
            <Icon className="h-5 w-5" />
          </div>
        )}

        {/* Input */}
        <input
          type={type}
          className={`
            w-full h-14 px-4 ${Icon ? 'pl-12' : ''} pr-4
            theme-input backdrop-blur-sm
            border-2 rounded-2xl
            theme-text-primary placeholder-transparent
            focus:outline-none focus:ring-0
            transition-all duration-200
            ${error ? 'border-red-500' : success ? 'border-green-500' : 'border-gray-300'}
            ${className}
          `}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />

        {/* Floating Label */}
        <motion.label
          className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none theme-bg-elevated px-1"
          variants={labelVariants}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          {label}
        </motion.label>

        {/* Error/Success Icon */}
        {(error || success) && (
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
            <ExclamationCircleIcon
              className={`h-5 w-5 ${error ? 'theme-text-danger' : 'theme-text-success'}`}
            />
          </div>
        )}
      </motion.div>

      {/* Error Message */}
      {error && (
        <motion.p
          className="mt-2 text-sm theme-text-danger flex items-center gap-1"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <ExclamationCircleIcon className="h-4 w-4" />
          {error}
        </motion.p>
      )}

      {/* Success Message */}
      {success && (
        <motion.p
          className="mt-2 text-sm theme-text-success flex items-center gap-1"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          ✓ {success}
        </motion.p>
      )}
    </motion.div>
  );
};

export default AnimatedInput;
