import React from 'react';
import { motion } from 'framer-motion';

const ModernAuthCard = ({
  children,
  className = '',
  glassmorphism = true,
  animate = true,
  variants,
  backgroundStyle = 'primary'
}) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  // Theme-aware background styles for different contexts
  const getBackgroundClasses = () => {
    switch (backgroundStyle) {
      case 'primary':
        return 'theme-bg-elevated backdrop-blur-xl theme-border shadow-2xl theme-card border-opacity-50';
      case 'glass':
        return 'theme-bg-elevated/90 backdrop-blur-xl theme-border border-opacity-30 shadow-2xl';
      case 'dark-glass':
        return 'theme-bg-elevated/95 backdrop-blur-xl theme-border border-opacity-40 shadow-2xl';
      case 'solid':
        return 'theme-bg-elevated theme-border theme-card';
      default:
        return 'theme-bg-elevated backdrop-blur-xl theme-border shadow-2xl theme-card border-opacity-50';
    }
  };

  const baseClasses = `
    relative overflow-hidden rounded-3xl border
    ${glassmorphism ? getBackgroundClasses() : 'theme-card'}
    ${className}
  `;

  const CardComponent = animate ? motion.div : 'div';

  return (
    <CardComponent
      className={baseClasses}
      variants={animate ? (variants || cardVariants) : undefined}
      initial={animate ? "hidden" : undefined}
      animate={animate ? "visible" : undefined}
    >
      {/* Enhanced Glassmorphism overlay for modern look */}
      {glassmorphism && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-white/3 to-white/8 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-tl from-primary-500/3 to-transparent pointer-events-none" />
        </>
      )}

      {/* Content */}
      <div className="relative z-10 p-8 sm:p-10">
        {children}
      </div>

      {/* Enhanced Decorative elements for modern aesthetic */}
      {glassmorphism && (
        <>
          <div className="absolute -top-12 -right-12 w-24 h-24 bg-gradient-to-br from-primary-400/20 to-primary-600/20 rounded-full blur-2xl" />
          <div className="absolute -bottom-8 -left-8 w-20 h-20 bg-gradient-to-br from-accent-400/20 to-accent-600/20 rounded-full blur-xl" />
          <div className="absolute top-1/2 -right-16 w-16 h-16 bg-gradient-to-bl from-white/8 to-white/4 rounded-full blur-lg" />
        </>
      )}
      
      {/* Subtle inner border for depth */}
      <div className="absolute inset-0 rounded-3xl border theme-border/20 pointer-events-none" />
    </CardComponent>
  );
};

export default ModernAuthCard;