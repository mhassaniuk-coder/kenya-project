import React from 'react';
import { motion } from 'framer-motion';

const GhostButton = ({
  children,
  loading = false,
  icon,
  disabled = false,
  onClick,
  type = 'button',
  className = '',
  size = 'lg',
  fullWidth = false,
  variant = 'subtle',
  textColor = 'primary',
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
    subtle: {
      primary: `
        bg-transparent border-none theme-text-primary
        hover:theme-bg-primary/10 theme-text-primary
        focus:ring-primary-500/50
        active:scale-95
      `,
      secondary: `
        bg-transparent border-none theme-text-secondary
        hover:theme-bg-secondary/10 theme-text-secondary
        focus:ring-secondary-500/50
        active:scale-95
      `,
      success: `
        bg-transparent border-none theme-text-success
        hover:theme-bg-success/10 theme-text-success
        focus:ring-success-500/50
        active:scale-95
      `,
      danger: `
        bg-transparent border-none theme-text-error
        hover:theme-bg-error/10 theme-text-error
        focus:ring-error-500/50
        active:scale-95
      `,
      neutral: `
        bg-transparent border-none theme-text-tertiary
        hover:theme-bg-tertiary/10 theme-text-tertiary
        focus:ring-gray-500/50
        active:scale-95
      `
    },
    elevated: {
      primary: `
        bg-white/5 backdrop-blur-sm border border-white/10 theme-text-primary
        hover:bg-white/10 hover:border-white/20 theme-text-primary
        focus:ring-primary-500/50
        active:scale-95
        shadow-sm hover:shadow-md
      `,
      secondary: `
        bg-white/5 backdrop-blur-sm border border-white/10 theme-text-secondary
        hover:bg-white/10 hover:border-white/20 theme-text-secondary
        focus:ring-secondary-500/50
        active:scale-95
        shadow-sm hover:shadow-md
      `,
      success: `
        bg-white/5 backdrop-blur-sm border border-white/10 theme-text-success
        hover:bg-white/10 hover:border-white/20 theme-text-success
        focus:ring-success-500/50
        active:scale-95
        shadow-sm hover:shadow-md
      `,
      danger: `
        bg-white/5 backdrop-blur-sm border border-white/10 theme-text-error
        hover:bg-white/10 hover:border-white/20 theme-text-error
        focus:ring-error-500/50
        active:scale-95
        shadow-sm hover:shadow-md
      `,
      neutral: `
        bg-white/5 backdrop-blur-sm border border-white/10 theme-text-tertiary
        hover:bg-white/10 hover:border-white/20 theme-text-tertiary
        focus:ring-gray-500/50
        active:scale-95
        shadow-sm hover:shadow-md
      `
    },
    glass: {
      primary: `
        bg-white/10 backdrop-blur-md border border-white/20 theme-text-primary
        hover:bg-white/20 hover:border-white/30 theme-text-primary
        focus:ring-primary-500/50
        active:scale-95
        shadow-lg hover:shadow-xl
      `,
      secondary: `
        bg-white/10 backdrop-blur-md border border-white/20 theme-text-secondary
        hover:bg-white/20 hover:border-white/30 theme-text-secondary
        focus:ring-secondary-500/50
        active:scale-95
        shadow-lg hover:shadow-xl
      `,
      success: `
        bg-white/10 backdrop-blur-md border border-white/20 theme-text-success
        hover:bg-white/20 hover:border-white/30 theme-text-success
        focus:ring-success-500/50
        active:scale-95
        shadow-lg hover:shadow-xl
      `,
      danger: `
        bg-white/10 backdrop-blur-md border border-white/20 theme-text-error
        hover:bg-white/20 hover:border-white/30 theme-text-error
        focus:ring-error-500/50
        active:scale-95
        shadow-lg hover:shadow-xl
      `,
      neutral: `
        bg-white/10 backdrop-blur-md border border-white/20 theme-text-tertiary
        hover:bg-white/20 hover:border-white/30 theme-text-tertiary
        focus:ring-gray-500/50
        active:scale-95
        shadow-lg hover:shadow-xl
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
      className={`${baseClasses} ${variantClasses[variant][textColor]}`}
      whileHover={{
        scale: disabled || loading ? 1 : 1.01,
        y: disabled || loading ? 0 : -0.5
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
      {/* Subtle background glow */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-current/5 to-transparent"
        initial={{ opacity: 0 }}
        whileHover={{
          opacity: 1,
          transition: { duration: 0.3 }
        }}
      />
      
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

      {/* Enhanced focus glow for glass variant */}
      {variant === 'glass' && (
        <motion.div
          className="absolute inset-0 rounded-xl ring-2 ring-white/30"
          initial={{ scale: 0.8, opacity: 0 }}
          whileFocus={{
            scale: 1.05,
            opacity: 1,
            transition: { duration: 0.2 }
          }}
          exit={{ scale: 0.8, opacity: 0 }}
        />
      )}
    </motion.button>
  );
};

export default GhostButton;