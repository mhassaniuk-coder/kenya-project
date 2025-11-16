import React from 'react';
import { motion } from 'framer-motion';

const EnhancedTypography = ({ 
  children, 
  variant = 'body', 
  size = 'md',
  weight = 'normal',
  color = 'primary',
  align = 'left',
  spacing = 'normal',
  className = '',
  animated = true,
  gradient = false,
  ...props 
}) => {
  const variantClasses = {
    // Headings
    h1: {
      base: 'text-4xl md:text-5xl lg:text-6xl font-bold',
      spacing: { tight: 'leading-tight', normal: 'leading-normal', relaxed: 'leading-relaxed' },
      gradient: 'bg-gradient-to-r from-primary-600 via-secondary-600 to-primary-600 bg-clip-text text-transparent'
    },
    h2: {
      base: 'text-3xl md:text-4xl lg:text-5xl font-bold',
      spacing: { tight: 'leading-tight', normal: 'leading-normal', relaxed: 'leading-relaxed' },
      gradient: 'bg-gradient-to-r from-primary-600 via-secondary-600 to-primary-600 bg-clip-text text-transparent'
    },
    h3: {
      base: 'text-2xl md:text-3xl lg:text-4xl font-semibold',
      spacing: { tight: 'leading-tight', normal: 'leading-normal', relaxed: 'leading-relaxed' },
      gradient: 'bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent'
    },
    h4: {
      base: 'text-xl md:text-2xl lg:text-3xl font-semibold',
      spacing: { tight: 'leading-tight', normal: 'leading-normal', relaxed: 'leading-relaxed' },
      gradient: 'bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent'
    },
    h5: {
      base: 'text-lg md:text-xl lg:text-2xl font-medium',
      spacing: { tight: 'leading-tight', normal: 'leading-normal', relaxed: 'leading-relaxed' },
      gradient: 'bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent'
    },
    h6: {
      base: 'text-base md:text-lg lg:text-xl font-medium',
      spacing: { tight: 'leading-tight', normal: 'leading-normal', relaxed: 'leading-relaxed' },
      gradient: 'bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent'
    },
    
    // Body text
    body: {
      base: 'text-base leading-relaxed',
      spacing: { tight: 'leading-tight', normal: 'leading-normal', relaxed: 'leading-relaxed' }
    },
    bodyLarge: {
      base: 'text-lg leading-relaxed',
      spacing: { tight: 'leading-tight', normal: 'leading-normal', relaxed: 'leading-relaxed' }
    },
    bodySmall: {
      base: 'text-sm leading-normal',
      spacing: { tight: 'leading-tight', normal: 'leading-normal', relaxed: 'leading-relaxed' }
    },
    
    // Display text
    display: {
      base: 'text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight',
      spacing: { tight: 'leading-none', normal: 'leading-tight', relaxed: 'leading-normal' },
      gradient: 'bg-gradient-to-r from-primary-600 via-secondary-600 to-primary-600 bg-clip-text text-transparent'
    },
    
    // Caption and labels
    caption: {
      base: 'text-xs font-medium uppercase tracking-wider',
      spacing: { tight: 'leading-none', normal: 'leading-tight', relaxed: 'leading-normal' }
    },
    label: {
      base: 'text-sm font-semibold',
      spacing: { tight: 'leading-tight', normal: 'leading-normal', relaxed: 'leading-relaxed' }
    },
    
    // Interactive text
    button: {
      base: 'text-sm font-semibold uppercase tracking-wide',
      spacing: { tight: 'leading-none', normal: 'leading-tight', relaxed: 'leading-normal' }
    },
    link: {
      base: 'text-sm font-medium underline underline-offset-4',
      spacing: { tight: 'leading-tight', normal: 'leading-normal', relaxed: 'leading-relaxed' }
    }
  };

  const sizeClasses = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
    '2xl': 'text-2xl',
    '3xl': 'text-3xl',
    '4xl': 'text-4xl',
    '5xl': 'text-5xl',
    '6xl': 'text-6xl',
    '7xl': 'text-7xl',
    '8xl': 'text-8xl'
  };

  const weightClasses = {
    thin: 'font-thin',
    light: 'font-light',
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
    extrabold: 'font-extrabold',
    black: 'font-black'
  };

  const colorClasses = {
    primary: 'theme-text-primary',
    secondary: 'theme-text-secondary',
    tertiary: 'theme-text-tertiary',
    muted: 'theme-text-muted',
    inverse: 'theme-text-inverse',
    success: 'theme-text-success',
    warning: 'theme-text-warning',
    error: 'theme-text-error',
    info: 'theme-text-primary'
  };

  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
    justify: 'text-justify'
  };

  const currentVariant = variantClasses[variant] || variantClasses.body;
  const spacingClass = currentVariant.spacing?.[spacing] || 'leading-normal';

  const baseClasses = `
    ${currentVariant.base}
    ${sizeClasses[size] ? sizeClasses[size] : ''}
    ${weightClasses[weight]}
    ${colorClasses[color]}
    ${alignClasses[align]}
    ${spacingClass}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  const content = gradient && currentVariant.gradient ? (
    <span className={currentVariant.gradient}>{children}</span>
  ) : children;

  if (animated) {
    return (
      <motion.div
        className={baseClasses}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        {...props}
      >
        {content}
      </motion.div>
    );
  }

  return (
    <div className={baseClasses} {...props}>
      {content}
    </div>
  );
};

// Preset components for common use cases
export const Title = ({ children, ...props }) => (
  <EnhancedTypography variant="h2" weight="bold" {...props}>
    {children}
  </EnhancedTypography>
);

export const Subtitle = ({ children, ...props }) => (
  <EnhancedTypography variant="h4" weight="semibold" {...props}>
    {children}
  </EnhancedTypography>
);

export const Heading = ({ children, level = 3, ...props }) => (
  <EnhancedTypography variant={`h${level}`} {...props}>
    {children}
  </EnhancedTypography>
);

export const BodyText = ({ children, size = 'md', ...props }) => (
  <EnhancedTypography variant="body" size={size} {...props}>
    {children}
  </EnhancedTypography>
);

export const Caption = ({ children, ...props }) => (
  <EnhancedTypography variant="caption" weight="medium" {...props}>
    {children}
  </EnhancedTypography>
);

export const DisplayText = ({ children, ...props }) => (
  <EnhancedTypography variant="display" weight="black" {...props}>
    {children}
  </EnhancedTypography>
);

export const LinkText = ({ children, ...props }) => (
  <EnhancedTypography variant="link" color="primary" {...props}>
    {children}
  </EnhancedTypography>
);

export default EnhancedTypography;