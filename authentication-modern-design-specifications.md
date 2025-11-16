# Authentication Pages - Modern Design Specifications
## Figma-Inspired Aesthetics Implementation Guide

---

## 🎨 Design System Foundation

### Unified Color Palette

#### Primary Color System
```css
/* Primary Blues - Main brand color */
--primary-50: #F0F9FF;    /* Lightest background tint */
--primary-100: #E0F2FE;   /* Subtle background */
--primary-200: #BAE6FD;   /* Interactive states */
--primary-300: #7DD3FC;   /* Focus rings */
--primary-400: #38BDF8;   /* Accent elements */
--primary-500: #0EA5E9;   /* Primary action color */
--primary-600: #0284C7;   /* Primary hover */
--primary-700: #0369A1;   /* Primary active */
--primary-800: #075985;   /* Text on light backgrounds */
--primary-900: #0C4A6E;   /* Darkest text */

/* Secondary Purple - Supporting brand color */
--secondary-50: #FAF5FF;
--secondary-100: #F3E8FF;
--secondary-200: #E9D5FF;
--secondary-300: #D8B4FE;
--secondary-400: #C084FC;
--secondary-500: #A855F7;
--secondary-600: #9333EA;
--secondary-700: #7C3AED;
--secondary-800: #6B21A8;
--secondary-900: #581C87;

/* Accent Colors */
--accent-pink: #EC4899;
--accent-orange: #F59E0B;
--accent-green: #10B981;

/* Semantic Colors */
--success-50: #F0FDF4;
--success-500: #22C55E;
--success-700: #15803D;

--warning-50: #FFFBEB;
--warning-500: #F59E0B;
--warning-700: #B45309;

--error-50: #FEF2F2;
--error-500: #EF4444;
--error-700: #B91C1C;

/* Neutral Grays */
--gray-50: #F9FAFB;
--gray-100: #F3F4F6;
--gray-200: #E5E7EB;
--gray-300: #D1D5DB;
--gray-400: #9CA3AF;
--gray-500: #6B7280;
--gray-600: #4B5563;
--gray-700: #374151;
--gray-800: #1F2937;
--gray-900: #111827;
```

#### Consistent Gradient System
```css
/* Primary Gradient - Used across all auth pages */
--gradient-primary: linear-gradient(135deg, #0EA5E9 0%, #8B5CF6 100%);

/* Secondary Gradient - Alternative accent */
--gradient-secondary: linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%);

/* Soft Background Gradients */
--gradient-bg-light: linear-gradient(135deg, #F0F9FF 0%, #FAF5FF 100%);
--gradient-bg-dark: linear-gradient(135deg, #0EA5E9 0%, #7C3AED 100%);
```

### Typography System

#### Font Hierarchy
```css
/* Primary Font Stack */
font-family: 'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif;

/* Typography Scale */
--text-xs: 0.75rem;      /* 12px - Captions */
--text-sm: 0.875rem;     /* 14px - Small text */
--text-base: 1rem;       /* 16px - Body text */
--text-lg: 1.125rem;     /* 18px - Large body */
--text-xl: 1.25rem;      /* 20px - Subtitle */
--text-2xl: 1.5rem;      /* 24px - Heading 3 */
--text-3xl: 1.875rem;    /* 30px - Heading 2 */
--text-4xl: 2.25rem;     /* 36px - Heading 1 */

/* Font Weights */
--font-light: 300;
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
--font-extrabold: 800;

/* Line Heights */
--leading-tight: 1.25;
--leading-snug: 1.375;
--leading-normal: 1.5;
--leading-relaxed: 1.625;
--leading-loose: 2;
```

#### Typography Classes
```css
/* Headings */
.heading-1 {
  font-size: 2.25rem;
  font-weight: var(--font-bold);
  line-height: var(--leading-tight);
  letter-spacing: -0.025em;
}

.heading-2 {
  font-size: 1.875rem;
  font-weight: var(--font-semibold);
  line-height: var(--leading-snug);
  letter-spacing: -0.025em;
}

.heading-3 {
  font-size: 1.5rem;
  font-weight: var(--font-semibold);
  line-height: var(--leading-snug);
}

/* Body Text */
.body-large {
  font-size: var(--text-lg);
  font-weight: var(--font-normal);
  line-height: var(--leading-relaxed);
}

.body-text {
  font-size: var(--text-base);
  font-weight: var(--font-normal);
  line-height: var(--leading-normal);
}

.body-small {
  font-size: var(--text-sm);
  font-weight: var(--font-normal);
  line-height: var(--leading-normal);
}
```

---

## 🎯 Component Specifications

### Enhanced Button System

#### Primary Button
```jsx
// Modern gradient button with micro-interactions
<Button 
  variant="primary"
  size="lg"
  loading={isLoading}
  icon={<Icon />}
  className="relative overflow-hidden group"
>
  <span className="relative z-10">Sign In</span>
  <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-secondary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
</Button>

/* CSS Implementation */
.btn-primary {
  background: var(--gradient-primary);
  border: none;
  color: white;
  font-weight: var(--font-semibold);
  font-size: var(--text-base);
  padding: 0.875rem 2rem;
  border-radius: 0.75rem;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 25px rgba(14, 165, 233, 0.3);
}

.btn-primary:active {
  transform: translateY(0);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}
```

#### Button Variants
```css
/* Secondary Button - Outline style */
.btn-secondary {
  background: transparent;
  border: 2px solid var(--primary-500);
  color: var(--primary-600);
  font-weight: var(--font-medium);
}

.btn-secondary:hover {
  background: var(--primary-50);
  border-color: var(--primary-600);
  color: var(--primary-700);
}

/* Ghost Button - Minimal style */
.btn-ghost {
  background: transparent;
  border: none;
  color: var(--gray-600);
  font-weight: var(--font-medium);
}

.btn-ghost:hover {
  background: var(--gray-100);
  color: var(--gray-800);
}

/* Loading State */
.btn-loading {
  position: relative;
  color: transparent;
}

.btn-loading::after {
  content: '';
  position: absolute;
  width: 16px;
  height: 16px;
  top: 50%;
  left: 50%;
  margin-left: -8px;
  margin-top: -8px;
  border: 2px solid currentColor;
  border-radius: 50%;
  border-top-color: transparent;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
```

### Enhanced Form Components

#### Modern Input Fields
```jsx
// Enhanced AnimatedInput with better visual hierarchy
<div className="form-field-group">
  <label className="form-label">
    <span className="form-label-text">Email Address</span>
    <span className="form-label-required">*</span>
  </label>
  
  <div className="form-input-container">
    <div className="form-input-wrapper">
      <MailIcon className="form-input-icon" />
      <input 
        type="email" 
        className="form-input"
        placeholder="Enter your email"
      />
    </div>
    
    <div className="form-field-status">
      {error && (
        <div className="form-error-message">
          <ExclamationCircleIcon className="form-error-icon" />
          {error}
        </div>
      )}
      
      {success && (
        <div className="form-success-message">
          <CheckCircleIcon className="form-success-icon" />
          Valid email
        </div>
      )}
    </div>
  </div>
</div>

/* CSS Implementation */
.form-field-group {
  margin-bottom: 1.5rem;
}

.form-label {
  display: flex;
  align-items: center;
  margin-bottom: 0.5rem;
}

.form-label-text {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--gray-700);
}

.form-label-required {
  color: var(--error-500);
  margin-left: 0.25rem;
}

.form-input-container {
  position: relative;
}

.form-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.form-input-icon {
  position: absolute;
  left: 0.875rem;
  width: 1.25rem;
  height: 1.25rem;
  color: var(--gray-400);
  z-index: 1;
}

.form-input {
  width: 100%;
  padding: 0.875rem 1rem 0.875rem 2.75rem;
  border: 2px solid var(--gray-200);
  border-radius: 0.75rem;
  font-size: var(--text-base);
  font-weight: var(--font-normal);
  color: var(--gray-900);
  background: white;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.form-input:focus {
  outline: none;
  border-color: var(--primary-500);
  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.1);
  transform: translateY(-1px);
}

.form-input.error {
  border-color: var(--error-500);
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.form-input.success {
  border-color: var(--success-500);
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1);
}

.form-error-message {
  display: flex;
  align-items: center;
  margin-top: 0.5rem;
  color: var(--error-500);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
}

.form-success-message {
  display: flex;
  align-items: center;
  margin-top: 0.5rem;
  color: var(--success-500);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
}
```

### Enhanced Card Component

#### Glassmorphism AuthCard
```jsx
<div className="auth-card">
  <div className="auth-card-background">
    <!-- Subtle pattern overlay -->
    <div className="auth-card-pattern" />
  </div>
  
  <div className="auth-card-content">
    <!-- Form content -->
  </div>
</div>

/* CSS Implementation */
.auth-card {
  position: relative;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 1.5rem;
  padding: 2rem;
  box-shadow: 
    0 8px 32px rgba(31, 38, 135, 0.37),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.auth-card:hover {
  transform: translateY(-2px);
  box-shadow: 
    0 12px 40px rgba(31, 38, 135, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.15);
}

.auth-card-background {
  position: absolute;
  inset: 0;
  border-radius: 1.5rem;
  overflow: hidden;
}

.auth-card-pattern {
  position: absolute;
  inset: 0;
  background-image: 
    radial-gradient(circle at 25% 25%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 75% 75%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
  background-size: 100px 100px;
  opacity: 0.3;
}

.auth-card-content {
  position: relative;
  z-index: 1;
}

/* Dark theme variant */
.dark .auth-card {
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

---

## 📱 Page-Specific Design Specifications

### 1. Login Page Redesign

#### Layout Structure
```jsx
<div className="login-page">
  {/* Background with unified gradient */}
  <div className="login-background">
    <div className="login-gradient" />
    <ParticleBackground particleCount={40} />
  </div>
  
  <div className="login-container">
    {/* Left Section - Enhanced Form */}
    <div className="login-form-section">
      <motion.div className="login-form-wrapper">
        {/* Header with logo and branding */}
        <div className="login-header">
          <div className="login-logo">
            <motion.div className="logo-icon">
              <BuildingOfficeIcon />
            </motion.div>
            <span className="logo-text">HomeMe Kenya</span>
          </div>
          <h1 className="login-title">Welcome back</h1>
          <p className="login-subtitle">Sign in to your account</p>
        </div>
        
        {/* Enhanced AuthCard */}
        <AuthCard className="login-card">
          {/* Social login with better spacing */}
          <SocialLoginSection />
          
          {/* Divider with modern styling */}
          <Divider text="or continue with" />
          
          {/* Login form with enhanced styling */}
          <LoginForm />
          
          {/* Footer links */}
          <LoginFooter />
        </AuthCard>
      </motion.div>
    </div>
    
    {/* Right Section - Feature highlights */}
    <div className="login-info-section">
      <motion.div className="login-info-content">
        <FeatureShowcase />
      </motion.div>
    </div>
  </div>
</div>
```

#### Enhanced Feature Showcase
```jsx
<div className="feature-showcase">
  <h2 className="feature-title">Manage Properties with Ease</h2>
  <p className="feature-description">
    Streamline your property management, track payments, and keep tenants happy 
    with our comprehensive platform.
  </p>
  
  <div className="feature-list">
    {[
      {
        icon: <ChartBarIcon />,
        title: "Complete Property Suite",
        description: "Full management toolkit for all your properties"
      },
      {
        icon: <BellIcon />,
        title: "Smart Notifications",
        description: "Automated rent tracking and maintenance alerts"
      },
      {
        icon: <WrenchScrewdriverIcon />,
        title: "Maintenance Hub",
        description: "Streamlined request and tracking system"
      },
      {
        icon: <DocumentChartBarIcon />,
        title: "Analytics Dashboard",
        description: "Detailed insights and performance metrics"
      }
    ].map((feature, index) => (
      <motion.div 
        key={index}
        className="feature-item"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.1 }}
      >
        <div className="feature-icon">
          {feature.icon}
        </div>
        <div className="feature-content">
          <h3 className="feature-item-title">{feature.title}</h3>
          <p className="feature-item-description">{feature.description}</p>
        </div>
      </motion.div>
    ))}
  </div>
  
  {/* Statistics */}
  <div className="feature-stats">
    {[
      { value: "10K+", label: "Properties" },
      { value: "5K+", label: "Happy Users" },
      { value: "99%", label: "Uptime" }
    ].map((stat, index) => (
      <div key={index} className="stat-item">
        <div className="stat-value">{stat.value}</div>
        <div className="stat-label">{stat.label}</div>
      </div>
    ))}
  </div>
</div>
```

### 2. Register Page - Multi-Step Flow

#### Step Indicator
```jsx
<div className="registration-flow">
  <div className="step-indicator">
    {[
      { step: 1, title: "Account Type", description: "Choose your role" },
      { step: 2, title: "Personal Info", description: "Basic details" },
      { step: 3, title: "Security", description: "Create password" },
      { step: 4, title: "Verification", description: "Confirm email" }
    ].map((stepItem, index) => (
      <div 
        key={index}
        className={`step-item ${currentStep >= stepItem.step ? 'active' : ''} ${currentStep > stepItem.step ? 'completed' : ''}`}
      >
        <div className="step-circle">
          {currentStep > stepItem.step ? <CheckIcon /> : stepItem.step}
        </div>
        <div className="step-content">
          <div className="step-title">{stepItem.title}</div>
          <div className="step-description">{stepItem.description}</div>
        </div>
        {index < 3 && <div className="step-connector" />}
      </div>
    ))}
  </div>
  
  <motion.div 
    className="step-content"
    key={currentStep}
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.3 }}
  >
    {renderStepContent(currentStep)}
  </motion.div>
</div>
```

### 3. Enhanced Forgot Password Page

#### Improved Layout
```jsx
<div className="forgot-password-page">
  <div className="password-reset-flow">
    <div className="reset-steps">
      <div className="step active">
        <div className="step-icon">
          <EnvelopeIcon />
        </div>
        <span>Enter Email</span>
      </div>
      <div className="step-divider" />
      <div className="step">
        <div className="step-icon">
          <ClockIcon />
        </div>
        <span>Check Inbox</span>
      </div>
      <div className="step-divider" />
      <div className="step">
        <div className="step-icon">
          <LockClosedIcon />
        </div>
        <span>Reset Password</span>
      </div>
    </div>
    
    <div className="reset-form-section">
      <div className="reset-header">
        <div className="reset-icon">
          <KeyIcon />
        </div>
        <h1>Reset your password</h1>
        <p>Enter your email address and we'll send you a link to reset your password.</p>
      </div>
      
      <form className="reset-form">
        <FormField 
          type="email"
          label="Email address"
          placeholder="Enter your email"
          icon={EnvelopeIcon}
          required
        />
        
        <Button type="submit" variant="primary" size="lg" fullWidth>
          Send reset link
        </Button>
      </form>
      
      <div className="reset-help">
        <p>Remember your password? <Link to="/auth/login">Sign in</Link></p>
      </div>
    </div>
  </div>
</div>
```

### 4. Modern Verify Email Page

#### Enhanced Design
```jsx
<div className="verify-email-page">
  <div className="verification-container">
    <motion.div 
      className="verification-card"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Status Icon */}
      <div className="verification-icon">
        {status === 'verifying' && <SpinnerIcon />}
        {status === 'success' && <CheckCircleIcon className="text-green-500" />}
        {status === 'error' && <XCircleIcon className="text-red-500" />}
      </div>
      
      {/* Status Content */}
      <div className="verification-content">
        {status === 'verifying' && (
          <>
            <h2>Verifying your email...</h2>
            <p>Please wait while we confirm your account.</p>
            <div className="verification-progress">
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </>
        )}
        
        {status === 'success' && (
          <>
            <h2 className="text-green-600">Email Verified!</h2>
            <p>{message}</p>
            <div className="verification-actions">
              <Button onClick={() => navigate('/auth/login')} variant="primary">
                Continue to Sign In
              </Button>
            </div>
          </>
        )}
        
        {status === 'error' && (
          <>
            <h2 className="text-red-600">Verification Failed</h2>
            <p>{message}</p>
            <div className="verification-actions">
              <Button onClick={() => window.location.reload()} variant="secondary">
                Try Again
              </Button>
              <Button onClick={() => navigate('/auth/forgot-password')} variant="ghost">
                Request New Link
              </Button>
            </div>
          </>
        )}
      </div>
    </motion.div>
  </div>
</div>
```

---

## 🎭 Animation & Interaction System

### Micro-Animations
```css
/* Page Transitions */
.page-transition-enter {
  opacity: 0;
  transform: translateX(30px);
}

.page-transition-enter-active {
  opacity: 1;
  transform: translateX(0);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.page-transition-exit {
  opacity: 1;
  transform: translateX(0);
}

.page-transition-exit-active {
  opacity: 0;
  transform: translateX(-30px);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Form Field Animations */
.form-field-focus {
  animation: field-focus 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes field-focus {
  0% { transform: scale(0.98); }
  50% { transform: scale(1.02); }
  100% { transform: scale(1); }
}

/* Button Interactions */
.btn-hover-lift:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.btn-click-shrink:active {
  transform: scale(0.98);
}

/* Loading States */
.skeleton-loader {
  background: linear-gradient(
    90deg,
    var(--gray-200) 25%,
    var(--gray-100) 50%,
    var(--gray-200) 75%
  );
  background-size: 200% 100%;
  animation: skeleton-loading 1.5s infinite;
}

@keyframes skeleton-loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* Progress Indicators */
.progress-bar {
  height: 4px;
  background: var(--gray-200);
  border-radius: 2px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: var(--gradient-primary);
  border-radius: 2px;
  transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Responsive Breakpoints
```css
/* Container Queries for Modern Browsers */
@container (max-width: 640px) {
  .auth-card {
    padding: 1.5rem;
    margin: 1rem;
  }
  
  .login-form-section {
    padding: 1rem;
  }
}

/* Traditional Breakpoints */
@media (max-width: 640px) {
  .login-page {
    flex-direction: column;
  }
  
  .login-info-section {
    display: none;
  }
  
  .auth-card {
    padding: 1.5rem;
  }
  
  .feature-showcase {
    padding: 1rem;
  }
}

@media (min-width: 641px) and (max-width: 1024px) {
  .login-container {
    padding: 2rem;
  }
  
  .feature-showcase {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
}

@media (min-width: 1025px) {
  .login-container {
    max-width: 1200px;
    margin: 0 auto;
  }
  
  .login-form-section {
    flex: 1;
    max-width: 480px;
  }
  
  .login-info-section {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
```

---

## 🛠 Implementation Guidelines

### Component Library Structure
```
src/components/auth/
├── buttons/
│   ├── PrimaryButton.jsx
│   ├── SecondaryButton.jsx
│   ├── GhostButton.jsx
│   └── ButtonLoader.jsx
├── forms/
│   ├── FormField.jsx
│   ├── PasswordField.jsx
│   └── FormSection.jsx
├── cards/
│   ├── AuthCard.jsx
│   └── GlassCard.jsx
├── social/
│   ├── SocialLogin.jsx
│   └── SocialButton.jsx
├── progress/
│   ├── StepIndicator.jsx
│   └── ProgressBar.jsx
└── feedback/
    ├── AlertMessage.jsx
    ├── SuccessMessage.jsx
    └── ErrorMessage.jsx
```

### Theme Integration
```javascript
// Update theme tokens for consistency
export const authTheme = {
  colors: {
    primary: {
      50: '#F0F9FF',
      100: '#E0F2FE',
      500: '#0EA5E9',
      600: '#0284C7',
      700: '#0369A1'
    },
    secondary: {
      500: '#8B5CF6',
      600: '#7C3AED'
    },
    gradient: {
      primary: 'linear-gradient(135deg, #0EA5E9 0%, #8B5CF6 100%)',
      secondary: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)'
    }
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem'
  },
  borderRadius: {
    sm: '0.375rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
    '2xl': '1.5rem'
  },
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
  }
};
```

### Accessibility Guidelines
```css
/* Focus Management */
.focus-ring {
  outline: 2px solid var(--primary-500);
  outline-offset: 2px;
}

.focus-ring:focus {
  outline: 2px solid var(--primary-500);
  outline-offset: 2px;
}

/* High Contrast Support */
@media (prefers-contrast: high) {
  .auth-card {
    border: 2px solid var(--gray-800);
  }
  
  .btn-primary {
    border: 2px solid var(--primary-700);
  }
}

/* Reduced Motion Support */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Screen Reader Support */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

---

## 📊 Performance Optimizations

### Animation Performance
```css
/* Use transform3d for better performance */
.optimized-animation {
  transform: translate3d(0, 0, 0);
  will-change: transform;
}

/* Avoid animating layout properties */
.bad-animation {
  /* Don't do this */
  animation: badAnim { width: 100%; }
}

.good-animation {
  /* Do this instead */
  animation: goodAnim { transform: scaleX(1); }
}

/* GPU acceleration for complex animations */
.gpu-accelerated {
  transform: translateZ(0);
  backface-visibility: hidden;
  perspective: 1000px;
}
```

### Bundle Optimization
```javascript
// Tree-shakeable imports
import { motion } from 'framer-motion';
import { useAuth } from 'hooks/useAuth';

// Lazy load authentication pages
const Login = lazy(() => import('./pages/auth/Login'));
const Register = lazy(() => import('./pages/auth/Register'));

// Code splitting for features
const SocialLogin = lazy(() => import('./components/social/SocialLogin'));
```

This comprehensive design specification provides everything needed to implement modern, Figma-inspired authentication pages with consistent design patterns, enhanced user experience, and excellent performance. The specifications address all the high-priority issues identified in the analysis while providing a scalable foundation for future enhancements.