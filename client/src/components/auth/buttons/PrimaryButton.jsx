import React from 'react';
import { motion } from 'framer-motion';

const PrimaryButton = ({
  children,
  loading = false,
  icon,
  disabled = false,
  onClick,
  type = 'button',
  className = '',
  size = 'lg',
  fullWidth = false,
  variant = 'primary',
  childrenPosition = 'center'
}) => {
  const sizeClasses = {
    sm: 'px-4 py-2.5 text-sm min-h-[36px]',
    md: 'px-6 py-3 text-base min-h-[44px]',
    lg: 'px-8 py-4 text-lg min-h-[52px]',
    xl: 'px-10 py-5 text-xl min-h-[60px]'
  };

  const baseClasses = `
    relative inline-flex items-center justify-center font-semibold
    rounded-xl overflow-hidden transition-all duration-300 ease-out
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none
    ${sizeClasses[size]}
    ${fullWidth ? 'w-full' : ''}
    ${className}
  `;

  const variantClasses = {
    primary: `
      bg-gradient-to-r from-primary-500 via-primary-600 to-secondary-500
      hover:from-primary-600 hover:via-primary-700 hover:to-secondary-600
      theme-text-inverse shadow-lg hover:shadow-xl
      focus:ring-primary-500
      active:scale-95
    `,
    secondary: `
      bg-gradient-to-r from-secondary-500 to-primary-500
      hover:from-secondary-600 hover:to-primary-600
      theme-text-inverse shadow-lg hover:shadow-xl
      focus:ring-secondary-500
      active:scale-95
    `,
    success: `
      bg-gradient-to-r from-green-500 to-emerald-500
      hover:from-green-600 hover:to-emerald-600
      theme-text-inverse shadow-lg hover:shadow-xl
      focus:ring-green-500
      active:scale-95
    `,
    warning: `
      bg-gradient-to-r from-yellow-500 to-orange-500
      hover:from-yellow-600 hover:to-orange-600
      theme-text-inverse shadow-lg hover:shadow-xl
      focus:ring-yellow-500
      active:scale-95
    `
  };

  const getChildrenPosition = () => {
    switch (childrenPosition) {
      case 'left': return 'justify-start text-left';
      case 'right': return 'justify-end text-right';
      default: return 'justify-center text-center';
    }
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${variantClasses[variant]}`}
      whileHover={{
        scale: disabled || loading ? 1 : 1.02,
        y: disabled || loading ? 0 : -2
      }}
      whileTap={{
        scale: disabled || loading ? 1 : 0.98
      }}
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.3,
        type: "spring",
        stiffness: 300,
        damping: 20
      }}
    >
      {/* Background shimmer effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        initial={{ x: '-100%' }}
        whileHover={{
          x: '100%',
          transition: { duration: 0.6, ease: 'easeInOut' }
        }}
      />
      
      {/* Content */}
      <div className={`relative z-10 flex items-center ${getChildrenPosition()}`}>
        {loading ? (
          <>
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            </motion.div>
            <span className="opacity-0">Loading...</span>
          </>
        ) : (
          <>
            {icon && (
              <motion.span
                className="mr-3"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                {icon}
              </motion.span>
            )}
            <motion.span
              className="relative z-10 font-medium"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {children}
            </motion.span>
            
            {/* Pulse effect for important actions */}
            <motion.div
              className="absolute inset-0 rounded-xl border-2 border-white/30"
              initial={{ scale: 1, opacity: 0 }}
              animate={{
                scale: [1, 1.05, 1],
                opacity: [0, 0.3, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
          </>
        )}
      </div>

      {/* Glow effect on focus */}
      <motion.div
        className="absolute inset-0 rounded-xl ring-2 ring-white/20"
        initial={{ scale: 0.8, opacity: 0 }}
        whileFocus={{
          scale: 1.1,
          opacity: 1,
          transition: { duration: 0.2 }
        }}
        exit={{ scale: 0.8, opacity: 0 }}
      />
    </motion.button>
  );
};

export default PrimaryButton;