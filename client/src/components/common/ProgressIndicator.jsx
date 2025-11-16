import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircleIcon,
  ClockIcon,
  ExclamationCircleIcon 
} from '@heroicons/react/24/outline';

const ProgressIndicator = ({ 
  steps = [], 
  currentStep = 0, 
  orientation = 'horizontal', // 'horizontal' | 'vertical'
  showLabels = true,
  showProgress = true,
  size = 'md', // 'sm' | 'md' | 'lg'
  variant = 'default', // 'default' | 'minimal' | 'filled'
  animated = true,
  className = ''
}) => {
  const sizeClasses = {
    sm: {
      container: 'space-y-2',
      step: 'w-6 h-6',
      line: 'h-0.5',
      text: 'text-xs'
    },
    md: {
      container: 'space-y-3',
      step: 'w-8 h-8',
      line: 'h-1',
      text: 'text-sm'
    },
    lg: {
      container: 'space-y-4',
      step: 'w-10 h-10',
      line: 'h-1.5',
      text: 'text-base'
    }
  };

  const variantClasses = {
    default: {
      completed: 'theme-bg-success theme-text-on-success',
      current: 'theme-bg-primary theme-text-on-primary',
      upcoming: 'theme-bg-tertiary theme-text-tertiary border theme-border-secondary',
      line: {
        completed: 'theme-bg-success',
        current: 'theme-bg-primary',
        upcoming: 'theme-bg-tertiary'
      }
    },
    minimal: {
      completed: 'theme-bg-transparent theme-text-success border-2 theme-border-success',
      current: 'theme-bg-primary theme-text-on-primary',
      upcoming: 'theme-bg-transparent theme-text-muted border-2 theme-border-muted',
      line: {
        completed: 'theme-bg-success',
        current: 'theme-bg-primary',
        upcoming: 'theme-bg-muted'
      }
    },
    filled: {
      completed: 'theme-bg-success theme-text-on-success shadow-lg',
      current: 'theme-bg-primary theme-text-on-primary shadow-lg',
      upcoming: 'theme-bg-secondary theme-text-muted',
      line: {
        completed: 'theme-bg-success',
        current: 'theme-bg-primary',
        upcoming: 'theme-bg-secondary'
      }
    }
  };

  const currentSize = sizeClasses[size];
  const currentVariant = variantClasses[variant];

  const getStepStatus = (index) => {
    if (index < currentStep) return 'completed';
    if (index === currentStep) return 'current';
    return 'upcoming';
  };

  const getStepIcon = (index, status) => {
    if (status === 'completed') {
      return <CheckCircleIcon className="h-4 w-4" />;
    }
    if (status === 'current') {
      if (animated) {
        return <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}>
          <ClockIcon className="h-4 w-4" />
        </motion.div>;
      }
      return <ClockIcon className="h-4 w-4" />;
    }
    return <span className="text-xs font-bold">{index + 1}</span>;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const stepVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.3 }
    }
  };

  const lineVariants = {
    hidden: { scaleX: 0 },
    visible: { 
      scaleX: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  if (orientation === 'vertical') {
    return (
      <div className={`${currentSize.container} ${className}`}>
        <AnimatePresence>
          {steps.map((step, index) => {
            const status = getStepStatus(index);
            const isActive = status === 'current';
            
            return (
              <motion.div
                key={index}
                variants={animated ? stepVariants : { hidden: {}, visible: {} }}
                initial="hidden"
                animate="visible"
                className="flex items-start space-x-4"
              >
                {/* Step circle */}
                <motion.div
                  className={`
                    ${currentSize.step} rounded-full flex items-center justify-center
                    transition-all duration-300 ease-out relative
                    ${currentVariant[status]}
                  `}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={status}
                      initial={{ opacity: 0, rotate: -90 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      exit={{ opacity: 0, rotate: 90 }}
                      transition={{ duration: 0.2 }}
                    >
                      {getStepIcon(index, status)}
                    </motion.div>
                  </AnimatePresence>

                  {/* Pulse effect for current step */}
                  {isActive && animated && (
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-current"
                      initial={{ scale: 1, opacity: 0.5 }}
                      animate={{ 
                        scale: [1, 1.3, 1],
                        opacity: [0.5, 0, 0.5]
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut'
                      }}
                    />
                  )}
                </motion.div>

                {/* Step content */}
                {showLabels && (
                  <motion.div
                    className="flex-1 min-w-0"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <h3 className={`font-semibold theme-text-primary ${currentSize.text}`}>
                      {step.title}
                    </h3>
                    {step.description && (
                      <p className={`theme-text-secondary ${currentSize.text} mt-1`}>
                        {step.description}
                      </p>
                    )}
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    );
  }

  // Horizontal orientation
  return (
    <div className={`${className}`}>
      {/* Progress bar */}
      {showProgress && (
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm theme-text-muted">
              Step {currentStep + 1} of {steps.length}
            </span>
            <span className="text-sm font-medium theme-text-primary">
              {Math.round(((currentStep + 1) / steps.length) * 100)}%
            </span>
          </div>
          
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"
              initial={{ width: '0%' }}
              animate={{ 
                width: `${((currentStep + 1) / steps.length) * 100}%` 
              }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
        </motion.div>
      )}

      {/* Steps */}
      <div className={`flex items-center justify-between ${currentSize.container}`}>
        <motion.div
          variants={animated ? containerVariants : {}}
          initial="hidden"
          animate="visible"
          className="flex items-center justify-between w-full"
        >
          {steps.map((step, index) => {
            const status = getStepStatus(index);
            const isActive = status === 'current';
            
            return (
              <div key={index} className="flex flex-col items-center relative">
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <motion.div
                    className={`
                      absolute top-4 left-8 w-full h-0.5
                      ${currentVariant.line.upcoming}
                    `}
                    initial={{ scaleX: 0 }}
                    animate={{ 
                      scaleX: index < currentStep ? 1 : 0 
                    }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    {/* Animated completion */}
                    {index < currentStep && animated && (
                      <motion.div
                        className={`h-full ${currentVariant.line.completed}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
                      />
                    )}
                  </motion.div>
                )}

                {/* Step circle */}
                <motion.div
                  variants={animated ? stepVariants : {}}
                  className={`
                    ${currentSize.step} rounded-full flex items-center justify-center
                    transition-all duration-300 ease-out relative z-10
                    ${currentVariant[status]}
                  `}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={status}
                      initial={{ opacity: 0, rotate: -90 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      exit={{ opacity: 0, rotate: 90 }}
                      transition={{ duration: 0.2 }}
                    >
                      {getStepIcon(index, status)}
                    </motion.div>
                  </AnimatePresence>

                  {/* Pulse effect for current step */}
                  {isActive && animated && (
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-current"
                      initial={{ scale: 1, opacity: 0.5 }}
                      animate={{ 
                        scale: [1, 1.4, 1],
                        opacity: [0.5, 0, 0.5]
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut'
                      }}
                    />
                  )}
                </motion.div>

                {/* Step label */}
                {showLabels && (
                  <motion.div
                    className="mt-2 text-center max-w-24"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <p className={`font-medium theme-text-primary ${currentSize.text} leading-tight`}>
                      {step.title}
                    </p>
                    {step.description && (
                      <p className={`theme-text-secondary ${currentSize.text} mt-1 leading-tight`}>
                        {step.description}
                      </p>
                    )}
                  </motion.div>
                )}
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default ProgressIndicator;