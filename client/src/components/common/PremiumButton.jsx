import React, { useState, useRef } from 'react';

const PremiumButton = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  disabled = false,
  loading = false,
  icon,
  onClick,
  ...props 
}) => {
  const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState([]);
  const buttonRef = useRef(null);

  const variants = {
    primary: 'bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white shadow-lg hover:shadow-cyan-500/25',
    secondary: 'bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 text-white shadow-lg hover:shadow-white/10',
    accent: 'bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 text-white shadow-lg hover:shadow-pink-500/25',
    glass: 'bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 text-white shadow-xl hover:shadow-white/5',
    neon: 'bg-transparent border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-gray-900 shadow-neon-cyan',
    ghost: 'bg-transparent hover:bg-white/5 text-white border border-transparent hover:border-white/20'
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    xl: 'px-10 py-5 text-xl'
  };

  const handleClick = (e) => {
    if (disabled || loading) return;

    // Create ripple effect
    const rect = buttonRef.current.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    const newRipple = {
      id: Date.now(),
      x,
      y,
      size
    };

    setRipples(prev => [...prev, newRipple]);

    // Remove ripple after animation
    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
    }, 600);

    // Button press animation
    setIsPressed(true);
    setTimeout(() => setIsPressed(false), 150);

    onClick?.(e);
  };

  return (
    <button
      ref={buttonRef}
      className={`
        relative inline-flex items-center justify-center gap-3 
        rounded-2xl font-semibold transition-all duration-300 
        transform hover:scale-105 active:scale-95
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent
        focus:ring-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed
        overflow-hidden gpu-accelerated
        ${variants[variant]}
        ${sizes[size]}
        ${isPressed ? 'scale-95' : ''}
        ${className}
      `}
      disabled={disabled || loading}
      onClick={handleClick}
      {...props}
    >
      {/* Ripple effects */}
      {ripples.map(ripple => (
        <span
          key={ripple.id}
          className="absolute bg-white/30 rounded-full animate-ripple"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
            transform: 'scale(0)',
            animation: 'ripple 0.6s linear'
          }}
        />
      ))}

      {/* Shine effect */}
      <div className="absolute inset-0 -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Glow effect */}
      {variant === 'neon' && (
        <div className="absolute inset-0 rounded-2xl bg-cyan-400 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300 -z-10" />
      )}

      {/* Content */}
      <div className="relative flex items-center gap-2">
        {loading ? (
          <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : icon ? (
          <span className="text-current">{icon}</span>
        ) : null}
        <span className="relative z-10">{children}</span>
      </div>
    </button>
  );
};

export default PremiumButton;