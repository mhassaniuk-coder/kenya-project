import React from 'react';
import { motion } from 'framer-motion';

const AuthCard = ({
  children,
  className = '',
  glassmorphism = true,
  animate = true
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

  const baseClasses = `
    relative overflow-hidden rounded-3xl border transition-all duration-300
    ${glassmorphism
      ? 'theme-bg-elevated backdrop-blur-xl theme-border shadow-2xl theme-card border-opacity-50 hover:theme-bg-elevated/95'
      : 'theme-card hover:theme-bg-elevated'
    }
    ${className}
  `;

  const CardComponent = animate ? motion.div : 'div';

  return (
    <CardComponent
      className={baseClasses}
      variants={animate ? cardVariants : undefined}
      initial={animate ? "hidden" : undefined}
      animate={animate ? "visible" : undefined}
      whileHover={animate ? { scale: 1.01, y: -2 } : undefined}
    >
      {/* Enhanced Glassmorphism overlay */}
      {glassmorphism && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-white/2 to-white/5 pointer-events-none transition-opacity duration-300 hover:from-white/1 hover:to-white/3" />
          <div className="absolute inset-0 bg-gradient-to-tl from-primary-500/2 to-transparent pointer-events-none transition-opacity duration-300 hover:from-primary-500/3 hover:to-transparent" />
        </>
      )}

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>

      {/* Decorative elements with improved opacity */}
      {glassmorphism && (
        <>
          <div className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-primary-400/15 to-primary-600/15 rounded-full blur-xl transition-opacity duration-300 hover:from-primary-400/20 hover:to-primary-600/20" />
          <div className="absolute -bottom-10 -left-10 w-16 h-16 bg-gradient-to-br from-accent-400/15 to-accent-600/15 rounded-full blur-xl transition-opacity duration-300 hover:from-accent-400/20 hover:to-accent-600/20" />
        </>
      )}
    </CardComponent>
  );
};

export default AuthCard;
