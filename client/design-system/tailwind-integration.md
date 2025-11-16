# Tailwind Integration Guide

If your project uses Tailwind CSS (common with Create React App setups), you can map the design tokens into `tailwind.config.js` so utilities use the new palette.

1) Install Tailwind (if not installed):
```bash
cd client
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

2) Add tokens to `tailwind.config.js` (example):

```js
// client/tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"] ,
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F5F7FF',
          100: '#EBF0FF',
          200: '#CFDBFF',
          300: '#A8B8FF',
          400: '#7A8CFF',
          500: '#5568FF',
          600: '#3E4CDB',
          700: '#2F39A6',
          800: '#21266F',
          900: '#13143A'
        },
        secondary: {
          500: '#FF8A3F'
        },
        neutral: {
          100: '#F1F5F9',
          200: '#E2E8F0',
          500: '#64748B'
        }
      },
      borderRadius: {
        md: '10px',
        lg: '16px'
      },
      boxShadow: {
        sm: '0 1px 2px rgba(16,24,40,0.04)',
        md: '0 6px 18px rgba(16,24,40,0.08)'
      }
    }
  }
}
```

3) Use tokens in components:
- Primary button: `className="bg-primary-500 text-white rounded-md py-2 px-4 shadow-sm hover:shadow-md transition"`

4) Optional: Create CSS variables fallback in `index.css` or `design.css` to support non-Tailwind areas.

If you'd like, I can automatically update `client/tailwind.config.js` to include these tokens and modify a few components to use Tailwind utilities.