import React from 'react';
import { motion } from 'framer-motion';

const SecondaryButton = ({
  children,
  loading = false,
  icon,
  disabled = false,
  onClick,
  type = 'button',
  className = '',
  size = 'lg',
  fullWidth = false,
  variant = 'outline',
  outlineColor = 'primary',
  childrenPosition = 'center'
}) => {
  const sizeClasses = {
    sm: 'px-4 py-2.5 text-sm min-h-[36px]',
    md: 'px-6 py-3 text-base min-h-[44px]',
    lg: 'px-8 py-4 text-lg min-h-[52px]',
    xl: 'px-10 py-5 text-xl min-h-[60px]'
  };

  const baseClasses = `
    relative inline-flex items-center justify-center font-medium
    rounded-xl overflow-hidden transition-all duration-300 ease-out
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none
    ${sizeClasses[size]}
    ${fullWidth ? 'w-full' : ''}
    ${className}
  `;

  const variantClasses = {
    outline: {
      primary: `
        bg-transparent theme-border border-2 theme-border-primary theme-text-primary
        hover:theme-bg-primary hover:theme-border-primary hover:theme-text-primary
        focus:ring-primary-500
        active:scale-95
      `,
      secondary: `
        bg-transparent theme-border border-2 theme-border-secondary theme-text-secondary
        hover:theme-bg-secondary hover:theme-border-secondary hover:theme-text-on-secondary
        focus:ring-secondary-500
        active:scale-95
      `,
      success: `
        bg-transparent theme-border border-2 theme-border-success theme-text-success
        hover:theme-bg-success hover:theme-border-success hover:theme-text-on-success
        focus:ring-success-500
        active:scale-95
      `,
      danger: `
        bg-transparent theme-border border-2 theme-border-error theme-text-error
        hover:theme-bg-error hover:theme-border-error hover:theme-text-on-error
        focus:ring-error-500
        active:scale-95
      `
    },
    ghost: {
      primary: `
        bg-transparent border-none theme-text-primary
        hover:theme-bg-primary/10
        focus:ring-primary-500
        active:scale-95
      `,
      secondary: `
        bg-transparent border-none theme-text-secondary
        hover:theme-bg-secondary/10
        focus:ring-secondary-500
        active:scale-95
      `,
      success: `
        bg-transparent border-none theme-text-success
        hover:theme-bg-success/10
        focus:ring-success-500
        active:scale-95
      `,
      danger: `
        bg-transparent border-none theme-text-error
        hover:theme-bg-error/10
        focus:ring-error-500
        active:scale-95
      `
    }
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
      className={`${baseClasses} ${variantClasses[variant][outlineColor]}`}
      whileHover={{
        scale: disabled || loading ? 1 : 1.01,
        y: disabled || loading ? 0 : -1
      }}
      whileTap={{
        scale: disabled || loading ? 1 : 0.98
      }}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.3,
        type: "spring",
        stiffness: 300,
        damping: 20
      }}
    >
      {/* Subtle background fill on hover for outline variant */}
      {variant === 'outline' && (
        <motion.div
          className="absolute inset-0 bg-current opacity-0"
          whileHover={{
            opacity: 0.05,
            transition: { duration: 0.2 }
          }}
        />
      )}
      
      {/* Ripple effect */}
      <motion.div
        className="absolute inset-0 bg-current opacity-0 rounded-xl"
        initial={{ scale: 0, opacity: 0 }}
        whileTap={{
          scale: 2,
          opacity: 0.1,
          transition: { duration: 0.4 }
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
              <div className="w-5 h-5 border-2 border-current/30 border-t-current rounded-full animate-spin" />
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
          </>
        )}
      </div>

      {/* Glow effect on focus */}
      <motion.div
        className={`absolute inset-0 rounded-xl ring-2 ring-${
          outlineColor === 'primary' ? 'primary' :
          outlineColor === 'secondary' ? 'secondary' :
          outlineColor === 'success' ? 'success' : 'error'
        }-500/20`}
        initial={{ scale: 0.8, opacity: 0 }}
        whileFocus={{
          scale: 1.05,
          opacity: 1,
          transition: { duration: 0.2 }
        }}
        exit={{ scale: 0.8, opacity: 0 }}
      />
    </motion.button>
  );
};

export default SecondaryButton;