
import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../context/AuthContext';
import {
  EyeIcon,
  EyeSlashIcon,
  BuildingOfficeIcon,
  FingerPrintIcon,
  DevicePhoneMobileIcon,
  ChartBarIcon,
  BellIcon,
  WrenchScrewdriverIcon,
  DocumentChartBarIcon,
  PhoneIcon,
  EnvelopeIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import Footer from '../../components/common/Footer';
import Header from '../../components/common/Header';
import ParticleBackground from '../../components/common/ParticleBackground';
import SocialLogin from '../../components/common/SocialLogin';
import { motion } from 'framer-motion';

// Import new modern components
import PrimaryButton from '../../components/auth/buttons/PrimaryButton';
import SecondaryButton from '../../components/auth/buttons/SecondaryButton';
import GhostButton from '../../components/auth/buttons/GhostButton';
import EnhancedFormField from '../../components/auth/forms/EnhancedFormField';
import ModernAuthCard from '../../components/common/ModernAuthCard';
import EnhancedTypography from '../../components/common/EnhancedTypography';
import { useConfirmDialog } from '../../components/common/ConfirmDialog';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [biometricSupported, setBiometricSupported] = useState(false);
  const [inputMode, setInputMode] = useState('email'); // 'email' or 'phone'
  const [isAutoTyping, setIsAutoTyping] = useState(false);
  const emailFieldRef = useRef(null);
  const passwordFieldRef = useRef(null);
  const phoneFieldRef = useRef(null);

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from || '/';

  // Enhanced confirm dialog for security actions
  const { ConfirmDialog: LoginConfirmDialog } = useConfirmDialog();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm();

  // Auto-typing functionality
  const startAutoTyping = () => {
    setIsAutoTyping(true);
    
    const testCredentials = [
      { field: 'email', value: 'test@gmail.com', delay: 500 },
      { field: 'password', value: 'test123', delay: 1500 }
    ];

    testCredentials.forEach(({ field, value, delay }) => {
      setTimeout(() => {
        typeToField(field, value);
      }, delay);
    });

    // Complete typing after 3 seconds
    setTimeout(() => {
      setIsAutoTyping(false);
      toast.success('🔄 Form auto-filled with test credentials!', {
        duration: 3000,
        icon: '✨'
      });
    }, 3000);
  };

  const typeToField = (field, value) => {
    const fieldElement = document.querySelector(`input[name="${field}"]`);
    if (!fieldElement) return;

    // Set the field value directly for instant filling
    setValue(field, value);
    
    // Trigger input events for proper form validation
    const inputEvent = new Event('input', { bubbles: true });
    const changeEvent = new Event('change', { bubbles: true });
    
    fieldElement.dispatchEvent(inputEvent);
    fieldElement.dispatchEvent(changeEvent);
    
    // Add visual feedback
    fieldElement.classList.add('ring-2', 'ring-accent-primary', 'ring-opacity-50');
    setTimeout(() => {
      fieldElement.classList.remove('ring-2', 'ring-accent-primary', 'ring-opacity-50');
    }, 1000);
  };

  // Check for biometric support
  useEffect(() => {
    if (window.PublicKeyCredential) {
      navigator.credentials.get({ publicKey: { challenge: new Uint8Array(1) } })
        .then(() => setBiometricSupported(true))
        .catch(() => setBiometricSupported(false));
    }
  }, []);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  // Start auto-typing when component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      startAutoTyping();
    }, 1500); // Start after 1.5 seconds

    return () => clearTimeout(timer);
  }, []);

  const handleBiometricLogin = async () => {
    try {
      toast.info('Biometric login coming soon!');
    } catch (error) {
      toast.error('Biometric authentication failed');
    }
  };

  const handleSocialLogin = (provider) => {
    toast.info(`${provider} login coming soon!`);
  };

  const onSubmit = async (data) => {
    setIsLoading(true);

    try {
      // For phone login, use phone number as identifier
      const loginData = inputMode === 'phone' 
        ? { 
            phone: data.phone,
            password: data.password 
          }
        : {
            email: data.email,
            password: data.password
          };

      const result = await login(loginData);

      if (result.success) {
        if (result.requiresPasswordChange) {
          navigate('/auth/first-login-change-password', {
            state: {
              user: result.user,
              tempToken: result.tempToken,
              from: from
            },
            replace: true
          });
          return;
        }

        if (!result.user) {
          console.error('❌ No user data in login result');
          toast.error('Login successful but user data is missing. Please refresh.');
          return;
        }

        toast.success(`Welcome back, ${result.user.firstName}!`);

        setTimeout(() => {
          const redirectPath = getRoleBasedRedirect(result.user.role);
          navigate(redirectPath, { replace: true });
        }, 200);

      } else {
        toast.error(result.error || 'Login failed. Please check your credentials.');
      }
    } catch (error) {
      console.error('❌ Login error:', error);
      toast.error(error.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const getRoleBasedRedirect = (role) => {
    switch (role) {
      case 'admin':
        return '/admin/dashboard';
      case 'agent':
      case 'landlord':
        return '/agent/dashboard';
      case 'employee':
        return '/employee/dashboard';
      case 'tenant':
        return '/tenant/dashboard';
      case 'seeker':
        return from === '/auth/login' ? '/' : from;
      default:
        return '/';
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  // Enhanced feature showcase data
  const features = [
    {
      icon: ChartBarIcon,
      title: "Complete Property Suite",
      description: "Full management toolkit for all your properties"
    },
    {
      icon: BellIcon,
      title: "Smart Notifications",
      description: "Automated rent tracking and maintenance alerts"
    },
    {
      icon: WrenchScrewdriverIcon,
      title: "Maintenance Hub",
      description: "Streamlined request and tracking system"
    },
    {
      icon: DocumentChartBarIcon,
      title: "Analytics Dashboard",
      description: "Detailed insights and performance metrics"
    }
  ];

  const stats = [
    { value: "10K+", label: "Properties" },
    { value: "5K+", label: "Happy Users" },
    { value: "99%", label: "Uptime" }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Unified Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-secondary-600 to-primary-600" />
      <ParticleBackground particleCount={35} />

      {/* Header */}
      <Header />

      <div className="relative z-10 flex min-h-screen pt-20">
        {/* Left Section - Enhanced Form */}
        <motion.div
          className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="w-full max-w-lg space-y-8">
            {/* Logo and Branding */}
            <motion.div
              className="text-center"
              variants={itemVariants}
            >
              <motion.div
                className="flex items-center justify-center space-x-3 mb-6"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                  <BuildingOfficeIcon className="h-7 w-7 theme-text-on-dark" />
                </div>
                <span className="text-3xl font-bold theme-text-on-dark">HomeMe Kenya</span>
              </motion.div>

              <motion.h1
                className="text-4xl font-bold theme-text-on-dark mb-2"
                variants={itemVariants}
              >
                <EnhancedTypography variant="h2" weight="bold" color="inverse" gradient>
                  Welcome back
                </EnhancedTypography>
              </motion.h1>
              <motion.p
                className="text-lg theme-text-secondary"
                variants={itemVariants}
              >
                <EnhancedTypography variant="bodyLarge" color="secondary">
                  Sign in to your account
                </EnhancedTypography>
              </motion.p>
            </motion.div>

            {/* Modern Auth Card */}
            <ModernAuthCard variants={itemVariants}>
              {/* Social Login Section */}
              <motion.div variants={itemVariants}>
                <SocialLogin
                  onGoogleLogin={() => handleSocialLogin('Google')}
                  onFacebookLogin={() => handleSocialLogin('Facebook')}
                />

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/20" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white/10 backdrop-blur-sm theme-text-secondary font-medium rounded-full">
                      or continue with
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Biometric Login */}
              {biometricSupported && (
                <motion.div variants={itemVariants} className="mb-6">
                  <PrimaryButton
                    onClick={handleBiometricLogin}
                    icon={<FingerPrintIcon className="h-5 w-5" />}
                    className="w-full"
                  >
                    Sign in with Biometrics
                  </PrimaryButton>
                </motion.div>
              )}

              {/* Input Mode Toggle */}
              <motion.div variants={itemVariants} className="mb-6">
                <div className="flex bg-white/10 backdrop-blur-sm rounded-xl p-1">
                  <button
                    type="button"
                    onClick={() => setInputMode('email')}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      inputMode === 'email' 
                        ? 'bg-white/20 text-white shadow-sm' 
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    <EnvelopeIcon className="w-4 h-4" />
                    Email
                  </button>
                  <button
                    type="button"
                    onClick={() => setInputMode('phone')}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      inputMode === 'phone' 
                        ? 'bg-white/20 text-white shadow-sm' 
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    <PhoneIcon className="w-4 h-4" />
                    Phone
                  </button>
                </div>
              </motion.div>

              {/* Enhanced Login Form */}
              <motion.form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6 relative"
                variants={itemVariants}
              >
                {/* Email Field */}
                {inputMode === 'email' && (
                  <div className="relative">
                    <EnhancedFormField
                      ref={emailFieldRef}
                      label="Email Address"
                      type="email"
                      icon={DevicePhoneMobileIcon}
                      {...register('email', {
                        required: inputMode === 'email' ? 'Email is required' : false,
                        pattern: {
                          value: /^\S+@\S+$/i,
                          message: 'Invalid email address'
                        }
                      })}
                      error={errors.email?.message}
                      placeholder="Enter your email"
                      required={inputMode === 'email'}
                    />
                  </div>
                )}

                {/* Phone Field */}
                {inputMode === 'phone' && (
                  <div className="relative">
                    <EnhancedFormField
                      ref={phoneFieldRef}
                      label="Phone Number"
                      type="tel"
                      icon={PhoneIcon}
                      {...register('phone', {
                        required: inputMode === 'phone' ? 'Phone number is required' : false,
                        pattern: {
                          value: /^\+?[1-9]\d{1,14}$/,
                          message: 'Please enter a valid phone number'
                        }
                      })}
                      error={errors.phone?.message}
                      placeholder="+1234567890"
                      required={inputMode === 'phone'}
                    />
                  </div>
                )}

                {/* Password Field */}
                <div className="relative">
                  <EnhancedFormField
                    ref={passwordFieldRef}
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    icon={EyeIcon}
                    {...register('password', {
                      required: 'Password is required',
                      minLength: {
                        value: 6,
                        message: 'Password must be at least 6 characters'
                      }
                    })}
                    error={errors.password?.message}
                    placeholder="Enter your password"
                    required
                  >
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 theme-text-muted hover:theme-text-secondary transition-colors"
                    >
                      {showPassword ? (
                        <EyeSlashIcon className="h-5 w-5" />
                      ) : (
                        <EyeIcon className="h-5 w-5" />
                      )}
                    </button>
                  </EnhancedFormField>
                </div>

                {/* Remember Me & Forgot Password */}
                <motion.div
                  className="flex items-center justify-between"
                  variants={itemVariants}
                >
                  <div className="flex items-center">
                    <input
                      id="remember-me"
                      type="checkbox"
                      {...register('rememberMe')}
                      className="theme-checkbox"
                    />
                    <label htmlFor="remember-me" className="ml-2 block text-sm theme-text-on-dark font-medium">
                      Remember me
                    </label>
                  </div>

                  <Link
                    to="/auth/forgot-password"
                    className="text-sm theme-text-secondary hover:theme-text-on-dark font-medium transition-colors"
                  >
                    Forgot password?
                  </Link>
                </motion.div>

                {/* Submit Button */}
                <PrimaryButton
                  type="submit"
                  loading={isLoading}
                  fullWidth
                  icon={isLoading ? undefined : undefined}
                >
                  {isLoading ? 'Signing in...' : 'Sign In'}
                </PrimaryButton>

                {/* Divider */}
                <motion.div
                  className="relative"
                  variants={itemVariants}
                >
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/20" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white/10 backdrop-blur-sm theme-text-secondary font-medium rounded-full">
                      Don't have an account?
                    </span>
                  </div>
                </motion.div>

                {/* Sign Up Link */}
                <motion.div
                  className="text-center"
                  variants={itemVariants}
                >
                  <Link
                    to="/auth/register"
                    className="theme-text-primary hover:theme-text-primary font-semibold transition-colors"
                  >
                    Create your account
                  </Link>
                </motion.div>
              </motion.form>

              {/* Auto-typing Status Indicator */}
              {isAutoTyping && (
                <motion.div
                  className="mt-4 p-3 bg-accent-primary/10 border border-accent-primary/20 rounded-xl"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-center gap-2 text-accent-primary">
                    <div className="w-4 h-4 border-2 border-accent-primary border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-sm font-medium">Auto-filling test credentials...</span>
                  </div>
                </motion.div>
              )}

              {/* Demo Credentials Info */}
              <motion.div
                className="mt-6 p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl"
                variants={itemVariants}
              >
                <p className="text-xs font-medium theme-text-on-dark/90 mb-2">Test Credentials ({inputMode}):</p>
                <div className="text-xs theme-text-secondary space-y-1">
                  {inputMode === 'email' ? (
                    <>
                      <p><strong>Email:</strong> test@gmail.com</p>
                      <p><strong>Password:</strong> test123</p>
                    </>
                  ) : (
                    <>
                      <p><strong>Phone:</strong> +1234567890</p>
                      <p><strong>Password:</strong> test123</p>
                    </>
                  )}
                  <p className="theme-text-on-dark/90 mt-2">
                    🔄 Form auto-fills with test data on page load
                  </p>
                </div>
              </motion.div>
            </ModernAuthCard>
          </div>
        </motion.div>

        {/* Right Section - Enhanced Feature Showcase */}
        <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-center lg:px-8">
          <motion.div
            className="max-w-md text-center theme-text-on-dark"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <EnhancedTypography variant="h3" weight="bold" color="inverse" gradient>
                Manage Properties with Ease
              </EnhancedTypography>
            </motion.div>
            <motion.p
              className="text-lg text-primary-100 mb-10 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <EnhancedTypography variant="bodyLarge" color="secondary">
                Streamline your property management, track payments, and keep tenants happy
                with our comprehensive platform.
              </EnhancedTypography>
            </motion.p>

            {/* Enhanced Features */}
            <motion.div
              className="space-y-5 text-left mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-4 p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-all duration-300 group"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1.1 + index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-md group-hover:rotate-12">
                    <feature.icon className="h-6 w-6 theme-text-on-dark" />
                  </div>
                  <div className="flex-1">
                    <h4 className="theme-text-on-dark font-semibold group-hover:text-primary-50 transition-colors duration-300">
                      {feature.title}
                    </h4>
                    <p className="theme-text-secondary text-sm group-hover:theme-text-on-dark/90 transition-colors duration-300">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Statistics */}
            <motion.div
              className="flex justify-around text-center pt-8 border-t border-white/20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.5 }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="transform hover:scale-110 transition-transform duration-300"
                  whileHover={{ scale: 1.15 }}
                >
                  <div className="text-3xl font-bold theme-text-on-dark mb-1">{stat.value}</div>
                  <div className="theme-text-secondary text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
      <Footer />
      
      {/* Enhanced Confirm Dialog for security actions */}
      <LoginConfirmDialog
        type="info"
        title="Welcome"
        message="You're using our modern login interface with enhanced security features."
        confirmText="Continue"
        persistent={false}
      />
    </div>
  );
};

export default Login;