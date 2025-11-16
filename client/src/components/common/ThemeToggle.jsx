import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';

const ThemeToggle = ({ className = '', showLabel = false, size = 'md' }) => {
  const { toggleTheme, isDark } = useTheme();

  const sizeClasses = {
    sm: 'w-12 h-6',
    md: 'w-14 h-7',
    lg: 'w-16 h-8'
  };

  const iconSizes = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5'
  };

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      {showLabel && (
        <span className="text-sm font-medium theme-text-secondary">
          {isDark ? 'Dark' : 'Light'}
        </span>
      )}
      
      <button
        onClick={toggleTheme}
        className={`
          relative inline-flex items-center ${sizeClasses[size]} 
          rounded-full transition-colors duration-300 ease-in-out
          focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500
          ${isDark ? 'bg-primary-600' : 'bg-gray-300'}
        `}
        aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      >
        {/* Toggle Circle */}
        <span
          className={`
            inline-block ${size === 'sm' ? 'h-5 w-5' : size === 'md' ? 'h-6 w-6' : 'h-7 w-7'}
            transform rounded-full bg-white shadow-lg transition-transform duration-300 ease-in-out
            flex items-center justify-center
            ${isDark ? 'translate-x-7' : 'translate-x-0.5'}
          `}
        >
          {isDark ? (
            <MoonIcon className={`${iconSizes[size]} text-primary-600`} />
          ) : (
            <SunIcon className={`${iconSizes[size]} text-yellow-500`} />
          )}
        </span>
      </button>
    </div>
  );
};

export default ThemeToggle;