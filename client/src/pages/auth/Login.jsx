import React, { useState, useEffect } from 'react';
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
  CheckCircleIcon,
  ExclamationCircleIcon,
  ShieldCheckIcon,
  SparklesIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import Footer from '../../components/common/Footer';
import Header from '../../components/common/Header';
import ParticleBackground from '../../components/common/ParticleBackground';
import SocialLogin from '../../components/common/SocialLogin';
import { motion } from 'framer-motion';

// Import modern components
import PrimaryButton from '../../components/auth/buttons/PrimaryButton';
import SecondaryButton from '../../components/auth/buttons/SecondaryButton';
import GhostButton from '../../components/auth/buttons/GhostButton';
import EnhancedFormField from '../../components/auth/forms/EnhancedFormField';
import AuthCard from '../../components/common/AuthCard';
import EnhancedTypography from '../../components/common/EnhancedTypography';
import ProgressIndicator from '../../components/common/ProgressIndicator';
import { useConfirmDialog } from '../../components/common/ConfirmDialog';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [biometricSupported, setBiometricSupported] = useState(false);
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [lockTimer, setLockTimer] = useState(0);

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from || '/';

  // Enhanced confirm dialog for dangerous actions
  const { ConfirmDialog: LoginConfirmDialog, showConfirm } = useConfirmDialog();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm();

  const watchEmail = watch('email');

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

  // Account lock timer
  useEffect(() => {
    let timer;
    if (isLocked && lockTimer > 0) {
      timer = setInterval(() => {
        setLockTimer(prev => {
          if (prev <= 1) {
            setIsLocked(false);
            setLoginAttempts(0);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isLocked, lockTimer]);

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
    if (isLocked) {
      toast.error(`Account locked. Try again in ${lockTimer} seconds.`);
      return;
    }

    setIsLoading(true);

    try {
      const result = await login(data);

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

        // Reset login attempts on successful login
        setLoginAttempts(0);
        setIsLocked(false);
        setLockTimer(0);

        toast.success(`Welcome back, ${result.user.firstName}!`);

        setTimeout(() => {
          const redirectPath = getRoleBasedRedirect(result.user.role);
          navigate(redirectPath, { replace: true });
        }, 200);

      } else {
        // Increment login attempts
        const newAttempts = loginAttempts + 1;
        setLoginAttempts(newAttempts);

        if (newAttempts >= 5) {
          setIsLocked(true);
          setLockTimer(300); // 5 minutes lockout
          toast.error('Too many failed attempts. Account locked for 5 minutes.');
        } else {
          const remaining = 5 - newAttempts;
          toast.error(`Login failed. ${remaining} attempts remaining.`);
        }
      }
    } catch (error) {
      console.error('❌ Login error:', error);
      const newAttempts = loginAttempts + 1;
      setLoginAttempts(newAttempts);

      if (newAttempts >= 5) {
        setIsLocked(true);
        setLockTimer(300);
        toast.error('Too many failed attempts. Account locked for 5 minutes.');
      } else {
        const remaining = 5 - newAttempts;
        toast.error(error.message || `Login failed. ${remaining} attempts remaining.`);
      }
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
                <div className="w-12 h-12 theme-bg-tertiary/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                  <BuildingOfficeIcon className="h-7 w-7 theme-text-inverse" />
                </div>
                <span className="text-3xl font-bold theme-text-inverse">HomeMe Kenya</span>
              </motion.div>

              <motion.h1
                className="text-4xl font-bold theme-text-inverse mb-2"
                variants={itemVariants}
              >
                <EnhancedTypography variant="h2" weight="bold" color="inverse" gradient>
                  Welcome back
                </EnhancedTypography>
              </motion.h1>
              <motion.p
                className="text-lg theme-text-tertiary"
                variants={itemVariants}
              >
                <EnhancedTypography variant="bodyLarge" color="secondary">
                  Sign in to your account
                </EnhancedTypography>
              </motion.p>
            </motion.div>

            {/* FIXED: Enhanced Auth Card with proper brightness for light mode */}
            <AuthCard className="p-8 theme-bg-elevated/95 backdrop-blur-md theme-border border-opacity-50 shadow-2xl">
              {/* Security Warning */}
              {isLocked && (
                <motion.div
                  className="mb-6 p-4 bg-error-500/20 border border-error-400/30 rounded-xl backdrop-blur-sm"
                  variants={itemVariants}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-center">
                    <ExclamationCircleIcon className="h-5 w-5 theme-text-error mr-2" />
                    <div>
                      <p className="theme-text-error font-medium">Account Temporarily Locked</p>
                      <p className="theme-text-error text-sm">
                        Too many failed login attempts. Try again in {Math.floor(lockTimer / 60)}:{(lockTimer % 60).toString().padStart(2, '0')}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Social Login Section */}
              <motion.div variants={itemVariants}>
                <SocialLogin
                  onGoogleLogin={() => handleSocialLogin('Google')}
                  onFacebookLogin={() => handleSocialLogin('Facebook')}
                />

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t theme-border-secondary" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 theme-bg-elevated/50 backdrop-blur-sm theme-text-tertiary font-medium rounded-full">
                      or continue with
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Biometric Login */}
              {biometricSupported && !isLocked && (
                <motion.div variants={itemVariants} className="mb-6">
                  <PrimaryButton
                    onClick={handleBiometricLogin}
                    icon={<FingerPrintIcon className="h-5 w-5" />}
                    className="w-full"
                    variant="secondary"
                  >
                    Sign in with Biometrics
                  </PrimaryButton>
                </motion.div>
              )}

              {/* Enhanced Login Form */}
              <motion.form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6"
                variants={itemVariants}
              >
                {/* Email Field with Auto-suggestion */}
                <div className="relative">
                  <EnhancedFormField
                    label="Email Address"
                    type="email"
                    icon={DevicePhoneMobileIcon}
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^\S+@\S+$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    error={errors.email?.message}
                    placeholder="Enter your email"
                    required
                    disabled={isLocked}
                  />
                  
                  {/* Quick test email suggestions */}
                  {watchEmail && watchEmail.includes('@') && !isLocked && (
                    <motion.div
                      className="absolute top-full left-0 right-0 mt-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-2 z-10"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <div className="text-xs theme-text-tertiary mb-1">Quick fill:</div>
                      {['gmail.com', 'yahoo.com', 'hotmail.com'].map(domain => (
                        <button
                          key={domain}
                          type="button"
                          className="block w-full text-left text-sm theme-text-secondary hover:theme-text-primary py-1 px-2 rounded hover:bg-white/10 transition-colors"
                          onClick={() => {
                            const [localPart] = watchEmail.split('@');
                            document.querySelector('input[type="email"]').value = `${localPart}@${domain}`;
                          }}
                        >
                          {watchEmail.split('@')[0]}@{domain}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </div>

                {/* Password Field */}
                <EnhancedFormField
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
                  disabled={isLocked}
                >
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 theme-text-secondary hover:theme-text-primary transition-colors"
                    disabled={isLocked}
                  >
                    {showPassword ? (
                      <EyeSlashIcon className="h-5 w-5" />
                    ) : (
                      <EyeIcon className="h-5 w-5" />
                    )}
                  </button>
                </EnhancedFormField>

                {/* Login Attempts Warning */}
                {loginAttempts > 0 && !isLocked && (
                  <motion.div
                    className="flex items-center space-x-2 text-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <ExclamationCircleIcon className="h-4 w-4 theme-text-warning" />
                    <span className="theme-text-warning">
                      {5 - loginAttempts} attempts remaining
                    </span>
                  </motion.div>
                )}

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
                      disabled={isLocked}
                      className="theme-checkbox disabled:opacity-50"
                    />
                    <label htmlFor="remember-me" className="ml-2 block text-sm theme-text-primary font-medium disabled:opacity-50">
                      Remember me
                    </label>
                  </div>

                  <Link
                    to="/auth/forgot-password"
                    className="text-sm theme-text-secondary hover:theme-text-primary font-medium transition-colors disabled:opacity-50"
                  >
                    Forgot password?
                  </Link>
                </motion.div>

                {/* Submit Button */}
                <PrimaryButton
                  type="submit"
                  loading={isLoading}
                  fullWidth
                  icon={isLoading ? undefined : <SparklesIcon className="h-5 w-5" />}
                  disabled={isLocked}
                >
                  {isLoading ? 'Signing in...' : isLocked ? `Locked (${Math.floor(lockTimer / 60)}:${(lockTimer % 60).toString().padStart(2, '0')})` : 'Sign In'}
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
                    className="theme-text-primary hover:theme-text-inverse font-semibold transition-colors"
                  >
                    Create your account
                  </Link>
                </motion.div>
              </motion.form>

              {/* Demo Credentials Info */}
              <motion.div
                className="mt-6 p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl"
                variants={itemVariants}
              >
                <div className="flex items-center mb-2">
                  <ShieldCheckIcon className="h-4 w-4 theme-text-success mr-2" />
                  <p className="text-xs font-medium theme-text-primary">Test Credentials:</p>
                </div>
                <div className="text-xs theme-text-tertiary space-y-1">
                  <p><strong>Email:</strong> test@gmail.com</p>
                  <p><strong>Password:</strong> Use the temporary password provided</p>
                  <p className="theme-text-primary mt-2 flex items-center">
                    <ClockIcon className="h-3 w-3 mr-1" />
                    First-time login will prompt password change
                  </p>
                </div>
              </motion.div>
            </AuthCard>
          </div>
        </motion.div>

        {/* Right Section - Enhanced Feature Showcase */}
        <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-center lg:px-8">
          <motion.div
            className="max-w-md text-center theme-text-inverse"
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
              className="text-lg theme-text-secondary mb-10 leading-relaxed"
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
                    <h4 className="theme-text-inverse font-semibold group-hover:theme-text-primary transition-colors duration-300">
                      {feature.title}
                    </h4>
                    <p className="theme-text-secondary text-sm group-hover:theme-text-primary transition-colors duration-300">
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
                  <div className="text-3xl font-bold theme-text-inverse mb-1">{stat.value}</div>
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
        type="warning"
        title="Account Locked"
        message="Your account has been temporarily locked due to multiple failed login attempts. Please wait before trying again."
        confirmText="I Understand"
        persistent
      />
    </div>
  );
};

export default Login;
