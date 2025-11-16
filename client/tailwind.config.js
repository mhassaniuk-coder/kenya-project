/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // Enable class-based dark mode
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#F5F7FF',
          100: '#EBF0FF',
          200: '#CFDBFF',
          300: '#A8B8FF',
          400: '#7A8CFF',
          500: '#5568FF',
          600: '#3E4CDB',
          700: '#2F39A6',
          800: '#21266F',
          900: '#13143A',
        },
        danger: {
          50:  '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        },
        success: {
          50:  '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        },
        warning: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        info: {
          50:  '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
        },
        accent: {
          50:  '#FFF8F5',
          100: '#FFF0EA',
          200: '#FFD9C8',
          300: '#FFBE9D',
          400: '#FFA876',
          500: '#FF8A3F',
        },
        neutral: {
          0: '#FFFFFF',
          100: '#F1F5F9',
          200: '#E2E8F0',
          500: '#64748B',
          800: '#1F2937'
        }
      },
      borderRadius: {
        md: '10px',
        lg: '16px'
      },
      boxShadow: {
        sm: '0 1px 2px rgba(16,24,40,0.04)',
        md: '0 6px 18px rgba(16,24,40,0.08)',
        lg: '0 20px 40px rgba(2,6,23,0.2)'
      },
      transitionDuration: {
        DEFAULT: '350ms'
      }
    },
  },
  plugins: [],
}
