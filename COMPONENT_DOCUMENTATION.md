# Component Documentation - Enhanced Authentication Components

## 📚 Complete Guide to Using Enhanced Components

**Version**: 1.0.0  
**Last Updated**: November 16, 2025  
**Component Library Version**: Enhanced Authentication System v1.0

---

## 📋 Table of Contents

1. [Component Overview](#component-overview)
2. [Enhanced Components](#enhanced-components)
3. [Theme System Components](#theme-system-components)
4. [Authentication Components](#authentication-components)
5. [Utility Components](#utility-components)
6. [Usage Examples](#usage-examples)
7. [Best Practices](#best-practices)
8. [Customization Guide](#customization-guide)
9. [Accessibility Guidelines](#accessibility-guidelines)
10. [Troubleshooting](#troubleshooting)

---

## 🎯 Component Overview

The enhanced authentication system includes a comprehensive set of modern, accessible, and theme-aware components designed for professional authentication experiences. All components follow consistent design patterns and integrate seamlessly with the theme system.

### Component Categories

- **Authentication Components**: Purpose-built for authentication flows
- **Enhanced Form Components**: Advanced form inputs with validation
- **Theme System Components**: Theme-aware UI elements
- **Utility Components**: Reusable helper components
- **Layout Components**: Structural and navigation components

### Design Principles

- **Consistency**: Unified design language across all components
- **Accessibility**: WCAG 2.1 AA compliant from the ground up
- **Performance**: Optimized for smooth 60fps animations
- **Flexibility**: Highly customizable with sensible defaults
- **Maintainability**: Clean APIs with comprehensive documentation

---

## 🧩 Enhanced Components

### 1. EnhancedFormField

The most advanced form field component with real-time validation, password strength indicators, and comprehensive accessibility support.

#### **Component API**

```javascript
import EnhancedFormField from './components/auth/forms/EnhancedFormField';

<EnhancedFormField
  // Required props
  label="Email Address"
  name="email"
  type="email"
  
  // Validation
  required={true}
  error={emailError}
  success={emailSuccess}
  helperText="We'll never share your email"
  
  // Visual features
  icon={AtSymbolIcon}
  showPasswordToggle={true}
  passwordStrength={passwordStrength}
  
  // State
  loading={false}
  disabled={false}
  
  // Styling
  className="custom-field-styling"
  variant="default"
  size="md"
  
  // Accessibility
  ariaLabel="Email address input"
  ariaDescribedBy="email-help"
  
  // React Hook Form integration
  register={register('email')}
  {...register('password', validationRules)}
/>
```

#### **Props Reference**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | `undefined` | Field label text |
| `name` | `string` | `required` | Field name for form submission |
| `type` | `string` | `"text"` | Input type (text, email, password, etc.) |
| `error` | `string` | `undefined` | Error message to display |
| `success` | `string` | `undefined` | Success message to display |
| `helperText` | `string` | `undefined` | Helper text below field |
| `icon` | `Component` | `undefined` | Heroicon component to display |
| `required` | `boolean` | `false` | Mark field as required |
| `passwordStrength` | `string` | `undefined` | Password strength ('weak', 'medium', 'strong') |
| `showPasswordToggle` | `boolean` | `false` | Show password visibility toggle |
| `loading` | `boolean` | `false` | Show loading state |
| `disabled` | `boolean` | `false` | Disable field interaction |
| `className` | `string` | `""` | Additional CSS classes |
| `variant` | `string` | `"default"` | Field variant style |
| `size` | `string` | `"md"` | Field size (sm, md, lg) |
| `ariaLabel` | `string` | `undefined` | ARIA label for screen readers |
| `ariaDescribedBy` | `string` | `undefined` | ID of describing element |

#### **Password Strength Integration**

```javascript
// Password strength calculation example
const calculatePasswordStrength = (password) => {
  let strength = 0;
  
  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;
  
  if (strength <= 2) return 'weak';
  if (strength <= 3) return 'medium';
  return 'strong';
};

// Usage in component
const [password, setPassword] = useState('');
const passwordStrength = calculatePasswordStrength(password);

<EnhancedFormField
  type="password"
  label="Password"
  passwordStrength={passwordStrength}
  showPasswordToggle={true}
  {...register('password')}
/>
```

#### **React Hook Form Integration**

```javascript
import { useForm } from 'react-hook-form';
import EnhancedFormField from './components/auth/forms/EnhancedFormField';

const { register, handleSubmit, formState: { errors } } = useForm();

const onSubmit = (data) => {
  console.log('Form data:', data);
};

return (
  <form onSubmit={handleSubmit(onSubmit)}>
    <EnhancedFormField
      label="Email"
      type="email"
      error={errors.email?.message}
      {...register('email', {
        required: 'Email is required',
        pattern: {
          value: /^\S+@\S+$/i,
          message: 'Invalid email address'
        }
      })}
    />
    
    <EnhancedFormField
      label="Password"
      type="password"
      error={errors.password?.message}
      showPasswordToggle={true}
      passwordStrength={passwordStrength}
      {...register('password', {
        required: 'Password is required',
        minLength: {
          value: 8,
          message: 'Password must be at least 8 characters'
        }
      })}
    />
    
    <button type="submit">Sign In</button>
  </form>
);
```

#### **Custom Styling**

```css
/* Custom field styling */
.custom-field-styling {
  --custom-border-radius: 12px;
  --custom-focus-color: #3B82F6;
}

.custom-field-styling input {
  border-radius: var(--custom-border-radius);
  border-width: 2px;
}

.custom-field-styling input:focus {
  border-color: var(--custom-focus-color);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}
```

### 2. ModernAuthCard

A sophisticated card component with glassmorphism effects, multiple background variants, and smooth animations.

#### **Component API**

```javascript
import ModernAuthCard from './components/common/ModernAuthCard';

<ModernAuthCard
  // Content
  children={/* card content */}
  
  // Styling
  className="custom-card-styling"
  backgroundStyle="primary"
  glassmorphism={true}
  
  // Animation
  animate={true}
  variants={customVariants}
  
  // Responsive
  responsive={true}
/>
```

#### **Background Style Variants**

```javascript
// Available background styles
const backgroundStyles = {
  primary: {
    description: 'Main card style with backdrop blur',
    classes: 'theme-bg-elevated backdrop-blur-xl theme-border shadow-2xl',
    use: 'Primary authentication forms'
  },
  glass: {
    description: 'High transparency glass effect',
    classes: 'theme-bg-elevated/90 backdrop-blur-xl theme-border',
    use: 'Modal dialogs and overlays'
  },
  'dark-glass': {
    description: 'Darker glass effect for better contrast',
    classes: 'theme-bg-elevated/95 backdrop-blur-xl theme-border',
    use: 'Dark backgrounds and overlays'
  },
  solid: {
    description: 'Solid background without transparency',
    classes: 'theme-bg-elevated theme-border',
    use: 'Simple forms and content sections'
  }
};
```

#### **Usage Examples**

```javascript
// Login form card
<ModernAuthCard backgroundStyle="primary" glassmorphism={true}>
  <div className="text-center mb-8">
    <h2 className="text-3xl font-bold theme-text-primary">Welcome Back</h2>
    <p className="theme-text-secondary mt-2">Sign in to your account</p>
  </div>
  
  <LoginForm />
</ModernAuthCard>

// Registration card with custom styling
<ModernAuthCard 
  backgroundStyle="glass" 
  className="max-w-2xl mx-auto"
  animate={true}
>
  <ProgressIndicator current={step} total={4} />
  <RegistrationStep />
</ModernAuthCard>

// Modal dialog
<ModernAuthCard backgroundStyle="dark-glass">
  <ModalHeader title="Confirm Action" />
  <ModalContent />
  <ModalFooter />
</ModernAuthCard>
```

#### **Custom Variants**

```javascript
// Custom animation variants
const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 30, 
    scale: 0.95,
    rotateX: -15
  },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    rotateX: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
      staggerChildren: 0.1
    }
  }
};

<ModernAuthCard variants={cardVariants}>
  {/* Content */}
</ModernAuthCard>
```

### 3. Button Component System

A comprehensive button system with multiple variants, sizes, and states.

#### **Button Variants**

```javascript
import { PrimaryButton, SecondaryButton, GhostButton } from './components/common';

const buttonVariants = {
  primary: {
    description: 'Main action buttons with gradient styling',
    classes: 'bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200',
    use: 'Primary actions, submit buttons, CTAs'
  },
  secondary: {
    description: 'Secondary actions with outlined styling',
    classes: 'border-2 border-primary-500 text-primary-600 hover:bg-primary-500 hover:text-white transition-all duration-200',
    use: 'Secondary actions, cancel buttons'
  },
  ghost: {
    description: 'Subtle actions with minimal styling',
    classes: 'text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-200',
    use: 'Subtle actions, help links, auxiliary buttons'
  },
  danger: {
    description: 'Dangerous actions with red styling',
    classes: 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white shadow-lg',
    use: 'Delete, remove, dangerous actions'
  }
};
```

#### **Button Sizes**

```javascript
const buttonSizes = {
  sm: {
    classes: 'px-3 py-2 text-sm',
    use: 'Dense layouts, mobile buttons'
  },
  md: {
    classes: 'px-4 py-3 text-base',
    use: 'Standard button size'
  },
  lg: {
    classes: 'px-6 py-4 text-lg',
    use: 'Prominent actions, hero sections'
  },
  xl: {
    classes: 'px-8 py-5 text-xl',
    use: 'Hero CTAs, large touch targets'
  }
};
```

#### **Button States**

```javascript
// Button with loading state
<PrimaryButton 
  loading={isLoading}
  disabled={isSubmitting}
  onClick={handleSubmit}
>
  Sign In
</PrimaryButton>

// Button with icon
<SecondaryButton 
  icon={ArrowLeftIcon}
  onClick={handleBack}
>
  Go Back
</SecondaryButton>

// Full width button
<PrimaryButton 
  fullWidth={true}
  size="lg"
  onClick={handleSubmit}
>
  Create Account
</PrimaryButton>
```

#### **Button Group**

```javascript
import { ButtonGroup } from './components/common';

<ButtonGroup>
  <SecondaryButton onClick={handleCancel}>Cancel</SecondaryButton>
  <PrimaryButton onClick={handleSave} loading={saving}>
    Save Changes
  </PrimaryButton>
</ButtonGroup>
```

---

## 🌙 Theme System Components

### 1. ThemeContext and useTheme Hook

Central theme management with localStorage persistence and system preference detection.

#### **ThemeContext API**

```javascript
import { ThemeProvider, useTheme } from './context/ThemeContext';

// Wrap application
<ThemeProvider>
  <App />
</ThemeProvider>

// Use in components
function MyComponent() {
  const { 
    theme, 
    toggleTheme, 
    setLightTheme, 
    setDarkTheme,
    isDark, 
    isLight 
  } = useTheme();
  
  return (
    <div className={theme}>
      <button onClick={toggleTheme}>
        Switch to {isDark ? 'Light' : 'Dark'} Mode
      </button>
    </div>
  );
}
```

#### **Theme Classes Reference**

```css
/* Background Classes */
.theme-bg-primary      { background-color: var(--theme-bg-primary); }
.theme-bg-secondary    { background-color: var(--theme-bg-secondary); }
.theme-bg-tertiary     { background-color: var(--theme-bg-tertiary); }
.theme-bg-elevated     { background-color: var(--theme-bg-elevated); }

/* Text Classes */
.theme-text-primary    { color: var(--theme-text-primary); }
.theme-text-secondary  { color: var(--theme-text-secondary); }
.theme-text-muted      { color: var(--theme-text-muted); }
.theme-text-on-dark    { color: var(--theme-text-on-dark); }

/* Border Classes */
.theme-border          { border-color: var(--theme-border); }
.theme-border-primary  { border-color: var(--primary-500); }
.theme-border-secondary { border-color: var(--theme-border-secondary); }

/* Status Classes */
.theme-text-success    { color: var(--success-500); }
.theme-text-warning    { color: var(--warning-500); }
.theme-text-error      { color: var(--error-500); }
.theme-text-info       { color: var(--info-500); }
```

#### **Theme Integration Examples**

```javascript
// Conditional theming
function ThemedComponent() {
  const { isDark } = useTheme();
  
  return (
    <div className={`
      p-6 rounded-lg transition-colors duration-300
      ${isDark ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}
    `}>
      Content that adapts to theme
    </div>
  );
}

// Using theme classes (preferred)
function BetterThemedComponent() {
  return (
    <div className="p-6 rounded-lg theme-bg-elevated theme-text-primary theme-border">
      Content with theme classes
    </div>
  );
}
```

### 2. ThemeToggle Component

Animated theme switcher with sun/moon icons and accessibility support.

#### **Component API**

```javascript
import ThemeToggle from './components/common/ThemeToggle';

<ThemeToggle
  // Optional props
  size="md"              // sm, md, lg, xl
  showLabel={false}      // Show light/dark label
  className="custom-toggle"
/>
```

#### **Usage Examples**

```javascript
// In header/navigation
<header className="flex items-center justify-between p-4 theme-bg-primary">
  <Logo />
  <div className="flex items-center space-x-4">
    <ThemeToggle />
    <UserMenu />
  </div>
</header>

// In settings modal
<Modal>
  <ModalHeader title="Appearance" />
  <ModalContent>
    <div className="flex items-center justify-between">
      <span className="theme-text-primary">Theme</span>
      <ThemeToggle showLabel={true} />
    </div>
  </ModalContent>
</Modal>
```

#### **Custom Theme Toggle**

```javascript
// Custom toggle with different styling
<ThemeToggle 
  size="lg"
  className="rounded-full p-2 border-2 theme-border"
/>

// Toggle in button group
<div className="flex items-center space-x-2">
  <button 
    onClick={() => setLightTheme()}
    className={`p-2 rounded ${isLight ? 'theme-bg-primary theme-text-primary' : 'theme-text-secondary'}`}
  >
    <SunIcon className="h-5 w-5" />
  </button>
  <button 
    onClick={() => setDarkTheme()}
    className={`p-2 rounded ${isDark ? 'theme-bg-primary theme-text-primary' : 'theme-text-secondary'}`}
  >
    <MoonIcon className="h-5 w-5" />
  </button>
</div>
```

---

## 🔐 Authentication Components

### 1. SocialLogin Component

OAuth integration component for Google and Facebook authentication.

#### **Component API**

```javascript
import SocialLogin from './components/common/SocialLogin';

<SocialLogin
  // Optional props
  onGoogleSuccess={(token) => handleGoogleAuth(token)}
  onFacebookSuccess={(token) => handleFacebookAuth(token)}
  onError={(error) => handleAuthError(error)}
  loading={isLoading}
  disabled={false}
  className="social-login-custom"
/>
```

#### **OAuth Setup Instructions**

```javascript
// 1. Google OAuth Setup
// In your .env file:
REACT_APP_GOOGLE_CLIENT_ID=your-google-client-id.googleusercontent.com

// 2. Facebook OAuth Setup
// In your .env file:
REACT_APP_FACEBOOK_APP_ID=your-facebook-app-id

// 3. Component usage
import { useGoogleLogin } from '@react-oauth/google';

const handleGoogleAuth = useGoogleLogin({
  onSuccess: (tokenResponse) => {
    // Send token to your backend
    authService.googleAuth(tokenResponse.access_token);
  },
});
```

#### **Usage Example**

```javascript
function LoginPage() {
  const [loading, setLoading] = useState(false);
  
  const handleGoogleAuth = async (token) => {
    setLoading(true);
    try {
      await authService.googleAuth(token);
      navigate('/dashboard');
    } catch (error) {
      console.error('Google auth error:', error);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <ModernAuthCard>
      <h2 className="text-2xl font-bold text-center mb-6 theme-text-primary">
        Sign In
      </h2>
      
      <SocialLogin
        onGoogleSuccess={handleGoogleAuth}
        loading={loading}
        disabled={loading}
      />
      
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full theme-border"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 theme-text-muted">Or continue with</span>
        </div>
      </div>
      
      <EmailPasswordForm />
    </ModernAuthCard>
  );
}
```

### 2. ProgressIndicator Component

Multi-step process visualization with animations and accessibility support.

#### **Component API**

```javascript
import ProgressIndicator from './components/common/ProgressIndicator';

<ProgressIndicator
  // Required props
  current={2}              // Current step (1-based)
  total={4}                // Total number of steps
  
  // Optional props
  orientation="horizontal"  // horizontal, vertical
  showLabels={true}        // Show step labels
  showDescriptions={true}  // Show step descriptions
  className="custom-progress"
  
  // Step data
  steps={[
    { label: 'Account Info', description: 'Basic information' },
    { label: 'Verification', description: 'Verify your email' },
    { label: 'Profile', description: 'Complete your profile' },
    { label: 'Setup', description: 'Initial setup' }
  ]}
/>
```

#### **Usage Examples**

```javascript
// Registration flow
function RegistrationFlow() {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;
  
  const steps = [
    { label: 'Personal Info', description: 'Basic information' },
    { label: 'Contact Details', description: 'Email and phone' },
    { label: 'Verification', description: 'Verify your email' },
    { label: 'Complete', description: 'Account creation' }
  ];
  
  return (
    <div className="max-w-2xl mx-auto">
      <ProgressIndicator 
        current={currentStep}
        total={totalSteps}
        steps={steps}
        showLabels={true}
      />
      
      <div className="mt-8">
        {currentStep === 1 && <PersonalInfoForm />}
        {currentStep === 2 && <ContactForm />}
        {currentStep === 3 && <VerificationStep />}
        {currentStep === 4 && <CompletionStep />}
      </div>
    </div>
  );
}

// Vertical progress for sidebar
function SidebarProgress() {
  return (
    <ProgressIndicator
      current={3}
      total={5}
      orientation="vertical"
      showLabels={true}
      showDescriptions={false}
      className="w-64"
    />
  );
}
```

### 3. ConfirmDialog Component

Accessible modal dialog for confirmations and important actions.

#### **Component API**

```javascript
import ConfirmDialog from './components/common/ConfirmDialog';

<ConfirmDialog
  // State management
  isOpen={showDialog}
  onClose={handleClose}
  onConfirm={handleConfirm}
  
  // Content
  title="Delete Account"
  message="Are you sure you want to delete your account? This action cannot be undone."
  confirmText="Delete"
  cancelText="Cancel"
  
  // Appearance
  variant="danger"        // default, danger, warning
  size="md"              // sm, md, lg
  className="custom-dialog"
  
  // Accessibility
  ariaLabel="Delete confirmation dialog"
  ariaDescribedBy="dialog-description"
/>
```

#### **Usage Examples**

```javascript
function AccountSettings() {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  
  const handleDeleteAccount = async () => {
    try {
      await accountService.deleteAccount();
      navigate('/');
    } catch (error) {
      console.error('Delete failed:', error);
    }
  };
  
  return (
    <div>
      <button 
        onClick={() => setShowDeleteDialog(true)}
        className="text-red-600 hover:text-red-800"
      >
        Delete Account
      </button>
      
      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDeleteAccount}
        title="Delete Account"
        message="Are you sure you want to delete your account? This action cannot be undone and will permanently remove all your data."
        confirmText="Delete Account"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
}
```

---

## 🔧 Utility Components

### 1. LoadingSpinner Component

Animated loading indicators with multiple styles and sizes.

#### **Component API**

```javascript
import LoadingSpinner from './components/common/LoadingSpinner';

<LoadingSpinner
  // Appearance
  size="md"              // xs, sm, md, lg, xl
  variant="default"      // default, dots, pulse, ring
  color="primary"        // primary, secondary, white, gray
  
  // Layout
  className="custom-spinner"
  
  // Accessibility
  ariaLabel="Loading content"
  text="Loading..."
/>
```

#### **Usage Examples**

```javascript
// Page-level loading
<div className="flex items-center justify-center min-h-screen">
  <LoadingSpinner 
    size="xl" 
    text="Loading application..." 
    ariaLabel="Loading application"
  />
</div>

// Button loading state
<PrimaryButton loading={isSubmitting} disabled={isSubmitting}>
  {isSubmitting ? <LoadingSpinner size="sm" color="white" /> : null}
  {isSubmitting ? 'Saving...' : 'Save Changes'}
</PrimaryButton>

// Inline loading
<div className="flex items-center">
  <LoadingSpinner size="sm" variant="dots" />
  <span className="ml-2 theme-text-secondary">Processing...</span>
</div>
```

### 2. Toast Notification Component

Non-intrusive notifications for user feedback.

#### **Component API**

```javascript
import { Toast, ToastContainer } from './components/common';

<ToastContainer position="top-right">
  <Toast
    type="success"          // success, error, warning, info
    title="Success!"
    message="Your changes have been saved."
    duration={5000}
    onClose={() => {}}
    action={
      <button onClick={handleUndo} className="font-medium">
        Undo
      </button>
    }
  />
</ToastContainer>
```

#### **Toast Context Usage**

```javascript
import { useToast } from './context/NotificationContext';

function MyComponent() {
  const { showToast } = useToast();
  
  const handleSave = async () => {
    try {
      await saveData();
      showToast('success', 'Data saved successfully');
    } catch (error) {
      showToast('error', 'Failed to save data');
    }
  };
  
  return (
    <button onClick={handleSave}>
      Save
    </button>
  );
}
```

### 3. Modal Component

Accessible modal dialogs with focus management.

#### **Component API**

```javascript
import Modal from './components/common/Modal';

<Modal
  // State
  isOpen={showModal}
  onClose={handleClose}
  
  // Appearance
  size="md"              // sm, md, lg, xl, full
  className="custom-modal"
  
  // Behavior
  closeOnOverlayClick={true}
  closeOnEscape={true}
  showCloseButton={true}
  
  // Accessibility
  ariaLabel="Settings modal"
  ariaDescribedBy="modal-description"
>
  <ModalHeader title="Settings" onClose={handleClose} />
  <ModalContent>
    <div id="modal-description">
      {/* Modal content */}
    </div>
  </ModalContent>
  <ModalFooter>
    <button onClick={handleClose}>Cancel</button>
    <button onClick={handleSave}>Save</button>
  </ModalFooter>
</Modal>
```

---

## 📖 Usage Examples

### Complete Login Form Implementation

```javascript
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { 
  EnhancedFormField, 
  ModernAuthCard, 
  PrimaryButton,
  SocialLogin,
  LoadingSpinner 
} from './components';

function LoginPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm();
  
  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      await authService.login(data.email, data.password);
      navigate('/dashboard');
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center p-4 theme-bg-primary">
      <ModernAuthCard className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold theme-text-primary mb-2">
            Welcome Back
          </h1>
          <p className="theme-text-secondary">
            Sign in to your account
          </p>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <EnhancedFormField
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            error={errors.email?.message}
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^\S+@\S+$/i,
                message: 'Invalid email address'
              }
            })}
          />
          
          <EnhancedFormField
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            error={errors.password?.message}
            showPasswordToggle={true}
            togglePasswordVisibility={() => setShowPassword(!showPassword)}
            isPasswordVisible={showPassword}
            {...register('password', {
              required: 'Password is required'
            })}
          />
          
          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input 
                type="checkbox" 
                className="rounded theme-border focus:theme-ring-primary"
              />
              <span className="ml-2 text-sm theme-text-secondary">
                Remember me
              </span>
            </label>
            
            <button 
              type="button"
              onClick={() => navigate('/forgot-password')}
              className="text-sm text-primary-600 hover:text-primary-700"
            >
              Forgot password?
            </button>
          </div>
          
          <PrimaryButton 
            type="submit"
            fullWidth={true}
            loading={isLoading}
            disabled={isLoading}
            size="lg"
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </PrimaryButton>
        </form>
        
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full theme-border"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 theme-bg-elevated theme-text-muted">
              Or continue with
            </span>
          </div>
        </div>
        
        <SocialLogin 
          onGoogleSuccess={handleGoogleAuth}
          onFacebookSuccess={handleFacebookAuth}
          loading={isLoading}
        />
        
        <div className="text-center mt-6">
          <span className="theme-text-secondary">
            Don't have an account?{' '}
          </span>
          <button 
            onClick={() => navigate('/register')}
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            Sign up
          </button>
        </div>
      </ModernAuthCard>
    </div>
  );
}
```

### Complete Registration Form Implementation

```javascript
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import {
  EnhancedFormField,
  ModernAuthCard,
  PrimaryButton,
  SecondaryButton,
  ProgressIndicator,
  ConfirmDialog
} from './components';

function RegistrationPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState('');
  const [showTermsDialog, setShowTermsDialog] = useState(false);
  
  const steps = [
    { label: 'Personal Info', description: 'Basic information' },
    { label: 'Account Security', description: 'Password and security' },
    { label: 'Verification', description: 'Email verification' },
    { label: 'Complete', description: 'Account creation' }
  ];
  
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm({
    mode: 'onChange'
  });
  
  const watchedPassword = watch('password', '');
  
  const calculatePasswordStrength = (password) => {
    if (!password) return '';
    
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    
    if (strength <= 2) return 'weak';
    if (strength <= 3) return 'medium';
    return 'strong';
  };
  
  React.useEffect(() => {
    setPasswordStrength(calculatePasswordStrength(watchedPassword));
  }, [watchedPassword]);
  
  const onSubmit = async (data) => {
    try {
      await authService.register(data);
      navigate('/verify-email', { 
        state: { email: data.email } 
      });
    } catch (error) {
      console.error('Registration failed:', error);
    }
  };
  
  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };
  
  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center p-4 theme-bg-primary">
      <ModernAuthCard className="w-full max-w-2xl">
        <ProgressIndicator 
          current={currentStep}
          total={steps.length}
          steps={steps}
          showLabels={true}
        />
        
        <div className="mt-8">
          {currentStep === 1 && (
            <form onSubmit={handleSubmit(nextStep)} className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold theme-text-primary">
                  Personal Information
                </h2>
                <p className="theme-text-secondary mt-2">
                  Let's start with your basic information
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <EnhancedFormField
                  label="First Name"
                  placeholder="John"
                  error={errors.firstName?.message}
                  {...register('firstName', {
                    required: 'First name is required'
                  })}
                />
                
                <EnhancedFormField
                  label="Last Name"
                  placeholder="Doe"
                  error={errors.lastName?.message}
                  {...register('lastName', {
                    required: 'Last name is required'
                  })}
                />
              </div>
              
              <EnhancedFormField
                label="Email Address"
                type="email"
                placeholder="john@example.com"
                error={errors.email?.message}
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: 'Invalid email address'
                  }
                })}
              />
              
              <EnhancedFormField
                label="Phone Number"
                type="tel"
                placeholder="+1 (555) 123-4567"
                error={errors.phone?.message}
                {...register('phone', {
                  required: 'Phone number is required'
                })}
              />
              
              <div className="flex justify-end">
                <PrimaryButton type="submit">
                  Next Step
                </PrimaryButton>
              </div>
            </form>
          )}
          
          {currentStep === 2 && (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold theme-text-primary">
                  Account Security
                </h2>
                <p className="theme-text-secondary mt-2">
                  Create a strong password
                </p>
              </div>
              
              <EnhancedFormField
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Create a strong password"
                error={errors.password?.message}
                showPasswordToggle={true}
                togglePasswordVisibility={() => setShowPassword(!showPassword)}
                isPasswordVisible={showPassword}
                passwordStrength={passwordStrength}
                {...register('password', {
                  required: 'Password is required',
                  minLength: {
                    value: 8,
                    message: 'Password must be at least 8 characters'
                  }
                })}
              />
              
              <EnhancedFormField
                label="Confirm Password"
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Confirm your password"
                error={errors.confirmPassword?.message}
                showPasswordToggle={true}
                togglePasswordVisibility={() => setShowConfirmPassword(!showConfirmPassword)}
                isPasswordVisible={showConfirmPassword}
                {...register('confirmPassword', {
                  required: 'Please confirm your password',
                  validate: value => 
                    value === watchedPassword || 'Passwords do not match'
                })}
              />
              
              <div className="space-y-4">
                <label className="flex items-start">
                  <input 
                    type="checkbox"
                    className="mt-1 rounded theme-border focus:theme-ring-primary"
                    {...register('agreeTerms', {
                      required: 'You must agree to the terms and conditions'
                    })}
                  />
                  <span className="ml-3 text-sm theme-text-secondary">
                    I agree to the{' '}
                    <button 
                      type="button"
                      onClick={() => setShowTermsDialog(true)}
                      className="text-primary-600 hover:text-primary-700 underline"
                    >
                      Terms and Conditions
                    </button>
                    {' '}and{' '}
                    <a 
                      href="/privacy" 
                      className="text-primary-600 hover:text-primary-700 underline"
                    >
                      Privacy Policy
                    </a>
                  </span>
                </label>
                
                <label className="flex items-start">
                  <input 
                    type="checkbox"
                    className="mt-1 rounded theme-border focus:theme-ring-primary"
                    {...register('marketing', {
                      required: false
                    })}
                  />
                  <span className="ml-3 text-sm theme-text-secondary">
                    I would like to receive marketing communications about products and services
                  </span>
                </label>
              </div>
              
              <div className="flex justify-between">
                <SecondaryButton onClick={prevStep}>
                  Previous
                </SecondaryButton>
                <PrimaryButton type="submit">
                  Create Account
                </PrimaryButton>
              </div>
            </form>
          )}
        </div>
        
        <ConfirmDialog
          isOpen={showTermsDialog}
          onClose={() => setShowTermsDialog(false)}
          title="Terms and Conditions"
          size="lg"
        >
          <div className="max-h-96 overflow-y-auto">
            {/* Terms content */}
            <p className="theme-text-secondary">
              Terms and conditions content would go here...
            </p>
          </div>
        </ConfirmDialog>
      </ModernAuthCard>
    </div>
  );
}
```

---

## 🎨 Best Practices

### Component Usage Guidelines

#### **1. Consistent Styling**
```javascript
// ✅ Good: Use theme classes consistently
<div className="theme-bg-primary theme-text-primary theme-border">
  Content
</div>

// ❌ Avoid: Mixed theme and hardcoded colors
<div className="bg-white text-gray-900 theme-border">
  Content
</div>
```

#### **2. Proper Error Handling**
```javascript
// ✅ Good: Comprehensive error handling
try {
  await authService.login(credentials);
  showToast('success', 'Login successful');
  navigate('/dashboard');
} catch (error) {
  showToast('error', error.message || 'Login failed');
  setErrors({ general: 'Invalid credentials' });
}

// ❌ Avoid: Silent failures
authService.login(credentials);
navigate('/dashboard');
```

#### **3. Accessibility First**
```javascript
// ✅ Good: Proper ARIA labels and descriptions
<EnhancedFormField
  label="Email Address"
  ariaLabel="Email address for login"
  ariaDescribedBy="email-help"
  error={errors.email?.message}
  helperText="We'll never share your email"
/>

// ❌ Avoid: Missing accessibility attributes
<EnhancedFormField
  label="Email"
  error={errors.email?.message}
/>
```

#### **4. Performance Optimization**
```javascript
// ✅ Good: Optimize re-renders with useCallback
const handleSubmit = useCallback(async (data) => {
  await authService.register(data);
}, []);

// ✅ Good: Lazy load components when possible
const HeavyComponent = lazy(() => import('./HeavyComponent'));

// ❌ Avoid: Unnecessary re-renders
const handleSubmit = async (data) => {
  await authService.register(data); // This changes on every render
};
```

### Theme Integration Best Practices

#### **1. Use Theme Classes**
```javascript
// ✅ Preferred: Theme-aware classes
<div className="theme-bg-primary theme-text-primary">
  Content
</div>

// ⚠️ Acceptable: Conditional styling with hooks
<div className={isDark ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}>
  Content
</div>

// ❌ Avoid: Hardcoded colors
<div className="bg-white text-gray-900">
  Content
</div>
```

#### **2. CSS Custom Properties**
```css
/* Define custom properties for consistency */
:root {
  --custom-primary: #0EA5E9;
  --custom-radius: 12px;
  --custom-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

/* Use throughout components */
.custom-component {
  background-color: var(--theme-bg-primary);
  border-radius: var(--custom-radius);
  box-shadow: var(--custom-shadow);
}
```

### Form Best Practices

#### **1. Real-time Validation**
```javascript
// ✅ Good: Real-time validation with visual feedback
const { register, formState: { errors, isValid } } = useForm({
  mode: 'onChange'
});

<EnhancedFormField
  error={errors.email?.message}
  success={isValid && values.email ? 'Valid email' : undefined}
/>

// ❌ Avoid: Only on-submit validation
const { register } = useForm({
  mode: 'onSubmit'
});
```

#### **2. Password Security**
```javascript
// ✅ Good: Comprehensive password requirements
<EnhancedFormField
  type="password"
  passwordStrength={passwordStrength}
  showPasswordToggle={true}
  helperText="At least 8 characters with uppercase, lowercase, number, and special character"
/>

// ❌ Avoid: Basic password field
<input type="password" />
```

---

## 🎨 Customization Guide

### Custom Component Styling

#### **1. Custom CSS Classes**
```css
/* Custom component styles */
.my-custom-field {
  --custom-border-radius: 16px;
  --custom-focus-color: #6366F1;
  --custom-error-color: #EF4444;
}

.my-custom-field .form-field-input {
  border-radius: var(--custom-border-radius);
  border-width: 2px;
  transition: all 0.2s ease;
}

.my-custom-field .form-field-input:focus {
  border-color: var(--custom-focus-color);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.my-custom-field .form-field-input.error {
  border-color: var(--custom-error-color);
}
```

#### **2. Component Composition**
```javascript
// Custom form field wrapper
const CustomField = ({ children, ...props }) => {
  return (
    <div className="my-custom-field">
      <EnhancedFormField {...props}>
        {children}
      </EnhancedFormField>
    </div>
  );
};

// Usage
<CustomField
  label="Custom Field"
  className="my-special-field"
>
  <div className="mt-2 text-sm theme-text-muted">
    Custom helper text
  </div>
</CustomField>
```

### Theme Extension

#### **1. Custom Theme Colors**
```css
/* Extend theme with custom colors */
:root {
  /* Add custom brand colors */
  --brand-primary: #your-brand-color;
  --brand-secondary: #your-secondary-color;
  
  /* Custom component colors */
  --custom-accent: #your-accent-color;
  --custom-success: #your-success-color;
}

/* Use in components */
.brand-button {
  background-color: var(--brand-primary);
  color: white;
  border-radius: 8px;
  padding: 12px 24px;
}
```

#### **2. Dark Mode Customization**
```css
/* Custom dark mode overrides */
.dark {
  /* Override specific dark mode colors */
  --theme-bg-primary: #0a0a0a;
  --theme-text-primary: #ffffff;
  
  /* Add dark mode specific styles */
  .dark-only {
    display: block;
  }
  
  .light-only {
    display: none;
  }
}

.light {
  .dark-only {
    display: none;
  }
  
  .light-only {
    display: block;
  }
}
```

### Animation Customization

#### **1. Custom Animation Variants**
```javascript
// Custom Framer Motion variants
const customCardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    scale: 0.8,
    rotate: -5
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
      staggerChildren: 0.1
    }
  },
  exit: {
    opacity: 0,
    y: -50,
    scale: 0.8,
    transition: {
      duration: 0.3
    }
  }
};

// Usage
<ModernAuthCard variants={customCardVariants}>
  Content
</ModernAuthCard>
```

#### **2. Custom Transition Timing**
```javascript
// Global animation configuration
const animationConfig = {
  page: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: { duration: 0.4, ease: 'easeInOut' }
  },
  modal: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.9 },
    transition: { duration: 0.3, ease: 'easeOut' }
  },
  form: {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.5, ease: 'easeOut', staggerChildren: 0.1 }
  }
};
```

---

## ♿ Accessibility Guidelines

### WCAG 2.1 AA Compliance

#### **Color Contrast Requirements**
```css
/* Ensure sufficient contrast ratios */
.theme-text-primary {
  color: #0B1220; /* Light mode: 16.7:1 ratio */
}

.dark .theme-text-primary {
  color: #F8FAFB; /* Dark mode: 19.0:1 ratio */
}

/* Focus indicators */
.focus-visible {
  outline: 2px solid var(--primary-500);
  outline-offset: 2px;
  border-radius: 4px;
}
```

#### **Keyboard Navigation Support**
```javascript
// Proper tab order and focus management
const AccessibleForm = () => {
  const firstFieldRef = useRef(null);
  const lastFieldRef = useRef(null);
  
  const handleKeyDown = (event) => {
    if (event.key === 'Tab') {
      // Handle tab navigation
      const focusableElements = getFocusableElements();
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }
    
    if (event.key === 'Escape') {
      // Close modals, dropdowns, etc.
      closeModal();
    }
  };
  
  return (
    <form onKeyDown={handleKeyDown}>
      {/* Form content */}
    </form>
  );
};
```

#### **Screen Reader Support**
```javascript
// Proper ARIA labels and descriptions
<EnhancedFormField
  label="Email Address"
  ariaLabel="Email address for account login"
  ariaDescribedBy="email-help email-error"
  helperText="We'll never share your email with third parties"
  error={errors.email?.message}
  id="email-input"
/>

<div id="email-help" className="sr-only">
  Enter a valid email address to login to your account
</div>

{errors.email && (
  <div id="email-error" className="sr-only" role="alert">
    {errors.email.message}
  </div>
)}
```

### Reduced Motion Support

#### **Motion Preferences Detection**
```javascript
import { useReducedMotion } from 'framer-motion';

const AnimatedComponent = () => {
  const prefersReducedMotion = useReducedMotion();
  
  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={prefersReducedMotion ? false : { opacity: 1 }}
      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.5 }}
    >
      Content
    </motion.div>
  );
};
```

#### **CSS Motion Preferences**
```css
/* Respect user motion preferences */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* Alternative styling for reduced motion */
@media (prefers-reduced-motion: reduce) {
  .hover-scale:hover {
    transform: none;
  }
  
  .animate-pulse {
    animation: none;
  }
}
```

---

## 🔧 Troubleshooting

### Common Issues and Solutions

#### **1. Theme Not Switching**

**Problem**: Theme toggle doesn't change appearance
```javascript
// Check theme context is properly imported
import { useTheme } from './context/ThemeContext';

// Verify ThemeProvider wraps the component
<ThemeProvider>
  <App />
</ThemeProvider>

// Check localStorage values
console.log(localStorage.getItem('theme')); // Should be 'light' or 'dark'

// Verify CSS custom properties are defined
const root = getComputedStyle(document.documentElement);
console.log(root.getPropertyValue('--theme-bg-primary'));
```

**Solution**:
```javascript
// Force theme re-render
const { theme, setTheme } = useTheme();

// Debug theme state
useEffect(() => {
  console.log('Current theme:', theme);
  console.log('Is dark:', theme === 'dark');
}, [theme]);

// Manual theme switch for testing
<button onClick={() => setTheme('dark')}>Force Dark</button>
<button onClick={() => setTheme('light')}>Force Light</button>
```

#### **2. Form Validation Not Working**

**Problem**: Real-time validation not triggering
```javascript
// Check React Hook Form configuration
const { register, formState: { errors, isValid } } = useForm({
  mode: 'onChange', // Make sure this is set
  reValidateMode: 'onChange'
});

// Verify field registration
<EnhancedFormField
  {...register('email', {
    required: 'Email is required',
    pattern: {
      value: /^\S+@\S+$/i,
      message: 'Invalid email'
    }
  })}
/>

// Check error state
{errors.email && (
  <div className="theme-text-error">{errors.email.message}</div>
)}
```

**Solution**:
```javascript
// Debug validation
const onChange = (event) => {
  console.log('Field changed:', event.target.name, event.target.value);
  register('email').onChange(event);
};

<EnhancedFormField
  {...register('email')}
  onChange={onChange}
/>

// Watch form values for debugging
const watchedValues = watch();
console.log('Watched values:', watchedValues);
```

#### **3. Component Styling Issues**

**Problem**: Custom styles not applying
```css
/* Check CSS specificity */
.my-component {
  /* Ensure sufficient specificity */
  padding: 16px !important; /* Use sparingly */
}

/* Check for conflicting styles */
.my-component .field {
  /* More specific selector */
  background-color: var(--theme-bg-primary) !important;
}

/* Verify CSS custom properties are defined */
.my-component {
  /* Check if custom property exists */
  background-color: var(--my-custom-property, fallback-color);
}
```

**Solution**:
```javascript
// Use className prop correctly
<EnhancedFormField
  className="my-custom-field special-styling"
  // Add additional styling through props
  style={{ '--custom-color': '#your-color' }}
/>

// Check computed styles
const element = document.querySelector('.my-component');
console.log('Computed styles:', window.getComputedStyle(element));
```

#### **4. Animation Performance Issues**

**Problem**: Choppy animations or frame drops
```javascript
// Optimize Framer Motion animations
const optimizedVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: 'easeOut',
      // Use transform for better performance
      when: 'beforeChildren',
      staggerChildren: 0.1
    }
  }
};

// Use transform instead of layout properties
<motion.div
  initial={{ opacity: 0, transform: 'translateY(20px)' }}
  animate={{ opacity: 1, transform: 'translateY(0px)' }}
  transition={{ duration: 0.3 }}
>
  Content
</motion.div>
```

**Solution**:
```css
/* Enable hardware acceleration */
.gpu-accelerated {
  transform: translateZ(0);
  will-change: transform;
}

/* Optimize animations */
.smooth-animation {
  transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Reduce animation complexity for low-end devices */
@media (max-width: 768px) {
  .complex-animation {
    animation: none;
  }
}
```

#### **5. Accessibility Issues**

**Problem**: Screen readers not reading content correctly
```javascript
// Check ARIA labels and descriptions
<EnhancedFormField
  label="Email Address"
  ariaLabel="Enter your email address for login"
  ariaDescribedBy="email-help email-error"
  helperText="We'll never share your email"
  id="email-input"
/>

<div id="email-help" className="sr-only">
  Please enter a valid email address in the format user@example.com
</div>

{errors.email && (
  <div id="email-error" role="alert" aria-live="polite">
    {errors.email.message}
  </div>
)}
```

**Solution**:
```javascript
// Add proper heading hierarchy
const PageStructure = () => (
  <>
    <h1>Login Page</h1>
    <h2>Account Information</h2>
    <EnhancedFormField label="Email" />
    <h2>Security</h2>
    <EnhancedFormField label="Password" type="password" />
  </>
);

// Use semantic HTML
<main role="main">
  <section aria-labelledby="login-form">
    <h2 id="login-form">Login Form</h2>
    {/* Form content */}
  </section>
</main>
```

### Debug Tools and Techniques

#### **1. Component Debugging**
```javascript
// Add debug props
<EnhancedFormField
  debug={true}
  onDebug={(info) => console.log('Field debug:', info)}
/>

// Wrap components for debugging
const DebugWrapper = ({ children, name }) => {
  console.log(`${name} rendered`);
  return children;
};

<DebugWrapper name="LoginForm">
  <LoginForm />
</DebugWrapper>
```

#### **2. Theme Debugging**
```javascript
// Theme debugging component
const ThemeDebugger = () => {
  const { theme, isDark } = useTheme();
  
  return (
    <div style={{
      position: 'fixed',
      bottom: '10px',
      right: '10px',
      background: 'rgba(0,0,0,0.8)',
      color: 'white',
      padding: '10px',
      borderRadius: '5px',
      fontSize: '12px',
      zIndex: 9999
    }}>
      <div>Theme: {theme}</div>
      <div>Is Dark: {String(isDark)}</div>
      <div>localStorage: {localStorage.getItem('theme')}</div>
      <div>System Pref: {window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'}</div>
    </div>
  );
};
```

#### **3. Performance Monitoring**
```javascript
// Performance monitoring component
const PerformanceMonitor = () => {
  useEffect(() => {
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach((entry) => {
        console.log(`${entry.name}: ${entry.duration}ms`);
      });
    });
    
    observer.observe({ entryTypes: ['measure', 'navigation'] });
    
    return () => observer.disconnect();
  }, []);
  
  return null;
};
```

---

## 📞 Support and Resources

### Documentation Links

- **Component API Reference**: [Component API Documentation]
- **Theme System Guide**: [Theme System Documentation]
- **Accessibility Guidelines**: [WCAG 2.1 Guidelines]
- **Performance Best Practices**: [Performance Optimization Guide]

### Development Tools

- **Storybook**: Component development and documentation
- **Chromatic**: Visual regression testing
- **axe-core**: Accessibility testing
- **Lighthouse**: Performance and best practices auditing

### Community and Support

- **GitHub Issues**: Report bugs and feature requests
- **Discussions**: Ask questions and share ideas
- **Contributing Guide**: How to contribute to the component library

---

*This component documentation provides comprehensive guidance for using and customizing the enhanced authentication components. For specific implementation questions, refer to the examples and troubleshooting sections.*