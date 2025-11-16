# Theme System Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: The theme system is already integrated!
The ThemeProvider is already wrapping your app in `client/src/index.js`. No setup needed!

### Step 2: Add Theme Toggle to Your Component
```jsx
import ThemeToggle from './components/common/ThemeToggle';

function MyComponent() {
  return (
    <div>
      <ThemeToggle />  {/* That's it! */}
    </div>
  );
}
```

### Step 3: Use Theme Classes
Replace hardcoded colors with theme classes:

**❌ Don't do this:**
```jsx
<div className="bg-white text-gray-900 border-gray-200">
```

**✅ Do this instead:**
```jsx
<div className="theme-bg-primary theme-text-primary theme-border">
```

## 📋 Common Theme Classes Cheat Sheet

### Backgrounds
```jsx
className="theme-bg-primary"    // Main background
className="theme-bg-secondary"  // Secondary background
className="theme-bg-elevated"   // Modals, dropdowns
```

### Text
```jsx
className="theme-text-primary"    // Main text
className="theme-text-secondary"  // Secondary text
className="theme-text-tertiary"   // Muted text
```

### Components
```jsx
className="theme-card"      // Cards
className="theme-header"    // Headers
className="theme-modal"     // Modals
className="theme-input"     // Form inputs
className="theme-border"    // Borders
```

### Buttons (use existing classes, they work with themes!)
```jsx
className="btn-primary"     // Primary button
className="btn-secondary"   // Secondary button
```

## 🎨 Using Theme in Your Code

### Access Theme State
```jsx
import { useTheme } from '../context/ThemeContext';

function MyComponent() {
  const { theme, isDark, toggleTheme } = useTheme();
  
  return (
    <div>
      <p>Current: {theme}</p>
      <button onClick={toggleTheme}>Switch</button>
    </div>
  );
}
```

### Conditional Rendering Based on Theme
```jsx
const { isDark } = useTheme();

return (
  <div>
    {isDark ? (
      <MoonIcon className="h-6 w-6" />
    ) : (
      <SunIcon className="h-6 w-6" />
    )}
  </div>
);
```

## 🔧 Common Patterns

### Card Component
```jsx
<div className="theme-card rounded-lg p-6">
  <h2 className="theme-text-primary text-xl font-bold">Title</h2>
  <p className="theme-text-secondary mt-2">Description</p>
</div>
```

### Modal/Dialog
```jsx
<div className="theme-overlay fixed inset-0">
  <div className="theme-modal rounded-xl p-6 max-w-md mx-auto">
    <h3 className="theme-text-primary">Modal Title</h3>
    <p className="theme-text-secondary">Content</p>
  </div>
</div>
```

### Form Input
```jsx
<input 
  type="text"
  className="theme-input w-full px-4 py-2 rounded-lg"
  placeholder="Enter text..."
/>
```

### Navigation Link
```jsx
<a 
  href="/page"
  className="theme-sidebar-link px-4 py-2 rounded-lg"
>
  Link Text
</a>
```

## 🎯 Pro Tips

1. **Always use theme classes** for colors, backgrounds, and borders
2. **Keep brand colors** (primary, success, danger) as-is - they work in both themes
3. **Test in both modes** before committing
4. **Use CSS variables** for custom styling: `var(--bg-primary)`
5. **Avoid hardcoded colors** like `bg-white`, `text-gray-900`, etc.

## 🐛 Quick Fixes

### Problem: Colors not changing
**Solution:** Replace Tailwind color classes with theme classes
```jsx
// ❌ Before
<div className="bg-white text-gray-900">

// ✅ After  
<div className="theme-bg-primary theme-text-primary">
```

### Problem: Theme not persisting
**Solution:** Check that ThemeProvider wraps your app (it already does!)

### Problem: Flash of wrong theme
**Solution:** Theme is applied on initial load - no action needed!

## 📱 Theme Toggle Variants

```jsx
// Basic
<ThemeToggle />

// With label
<ThemeToggle showLabel={true} />

// Small size (for headers)
<ThemeToggle size="sm" />

// Large size (for settings)
<ThemeToggle size="lg" />

// Custom className
<ThemeToggle className="ml-4" />
```

## 🎨 Available CSS Variables

Use these in custom CSS:

```css
/* Backgrounds */
var(--bg-primary)
var(--bg-secondary)
var(--bg-tertiary)
var(--bg-elevated)

/* Text */
var(--text-primary)
var(--text-secondary)
var(--text-tertiary)

/* Borders */
var(--border-primary)
var(--border-secondary)

/* Shadows */
var(--shadow-sm)
var(--shadow-md)
var(--shadow-lg)
```

## ✅ Migration Checklist

When updating a component:
- [ ] Replace `bg-white` with `theme-bg-primary`
- [ ] Replace `bg-gray-50` with `theme-bg-secondary`
- [ ] Replace `text-gray-900` with `theme-text-primary`
- [ ] Replace `text-gray-600` with `theme-text-secondary`
- [ ] Replace `border-gray-200` with `theme-border`
- [ ] Test in both light and dark modes

## 🚀 That's It!

You're ready to build theme-aware components. For more details, see `THEME_IMPLEMENTATION.md`.

**Happy Theming! 🌓**