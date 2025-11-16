import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../context/AuthContext';
import {
  EyeIcon,
  EyeSlashIcon,
  BuildingOfficeIcon,
  EnvelopeIcon,
  UserIcon,
  PhoneIcon,
  LockClosedIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  ShieldCheckIcon,
  SparklesIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

// Import modern components
import PrimaryButton from '../../components/auth/buttons/PrimaryButton';
import SecondaryButton from '../../components/auth/buttons/SecondaryButton';
import GhostButton from '../../components/auth/buttons/GhostButton';
import EnhancedFormField from '../../components/auth/forms/EnhancedFormField';
import AuthCard from '../../components/common/AuthCard';
import EnhancedTypography from '../../components/common/EnhancedTypography';
import ProgressIndicator from '../../components/common/ProgressIndicator';
import { useConfirmDialog } from '../../components/common/ConfirmDialog';
import SocialLogin from '../../components/common/SocialLogin';
import ParticleBackground from '../../components/common/ParticleBackground';

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState('');
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [restrictedRoles] = useState(['admin', 'employee']);

  const { register: registerUser, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Enhanced confirm dialog for role restrictions
  const { ConfirmDialog: RoleConfirmDialog, showConfirm } = useConfirmDialog();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    trigger
  } = useForm();

  const watchEmail = watch('email');
  const watchPassword = watch('password');

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  // Check password strength
  const getPasswordStrength = () => {
    const password = watchPassword || '';
    if (!password) return { strength: 0, label: '', color: '', score: 0 };
    
    let strength = 0;
    let score = 0;
    
    // Length check
    if (password.length >= 6) {
      strength += 25;
      score += 1;
    }
    if (password.length >= 10) {
      strength += 25;
      score += 1;
    }
    
    // Character variety
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) {
      strength += 25;
      score += 1;
    }
    if (/\d/.test(password)) {
      strength += 15;
      score += 1;
    }
    if (/[^a-zA-Z\d]/.test(password)) {
      strength += 10;
      score += 1;
    }
    
    let label = '';
    let color = '';
    
    if (score === 0) {
      label = '';
      color = '';
    } else if (score === 1) {
      label = 'Weak';
      color = 'bg-red-500';
    } else if (score === 2) {
      label = 'Fair';
      color = 'bg-yellow-500';
    } else if (score === 3) {
      label = 'Good';
      color = 'bg-blue-500';
    } else {
      label = 'Strong';
      color = 'bg-green-500';
    }
    
    return { strength, label, color, score };
  };

  const passwordStrength = getPasswordStrength();

  const handleSocialLogin = (provider) => {
    toast.info(`${provider} login coming soon!`);
  };

  const onSubmit = async (data) => {
    setIsLoading(true);

    try {
      const result = await registerUser(data);

      if (result.success) {
        toast.success('Registration successful! Please verify your email.');
        navigate('/auth/verify-email');
      } else {
        toast.error(result.message || 'Registration failed. Please try again.');
      }
    } catch (error) {
      console.error('Registration error:', error);
      toast.error(error.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRoleSelection = (role) => {
    if (restrictedRoles.includes(role)) {
      setShowRoleModal(true);
    } else {
      setSelectedRole(role);
      setValue('role', role);
      setCurrentStep(2);
    }
  };

  const handleAdminRequest = () => {
    setShowRoleModal(false);
    toast.info('Please contact system administrator for admin access.');
  };

  const nextStep = async () => {
    if (currentStep === 1) {
      const isValid = await trigger(['email', 'phone', 'role']);
      if (isValid) {
        setCurrentStep(2);
      }
    }
  };

  const prevStep = () => {
    setCurrentStep(1);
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

  const stepVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4 }
    },
    exit: {
      opacity: 0,
      x: -50,
      transition: { duration: 0.4 }
    }
  };

  // Role options for registration
  const roleOptions = [
    {
      id: 'seeker',
      title: 'Property Seeker',
      description: 'Looking for rental properties',
      icon: '🏠',
      available: true
    },
    {
      id: 'landlord',
      title: 'Landlord',
      description: 'Own rental properties',
      icon: '🏢',
      available: true
    },
    {
      id: 'agent',
      title: 'Agent',
      description: 'Real estate agent',
      icon: '🤝',
      available: true
    },
    {
      id: 'tenant',
      title: 'Tenant',
      description: 'Current tenant',
      icon: '🔑',
      available: true
    },
    {
      id: 'admin',
      title: 'Administrator',
      description: 'System administrator',
      icon: '👑',
      available: false
    },
    {
      id: 'employee',
      title: 'Employee',
      description: 'Platform employee',
      icon: '💼',
      available: false
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Unified Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-secondary-600 to-primary-600" />
      <ParticleBackground particleCount={35} />

      <div className="relative z-10 flex min-h-screen">
        {/* Left Section - Form */}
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
                  Create Account
                </EnhancedTypography>
              </motion.h1>
              <motion.p
                className="text-lg theme-text-tertiary"
                variants={itemVariants}
              >
                <EnhancedTypography variant="bodyLarge" color="secondary">
                  Join our property management platform
                </EnhancedTypography>
              </motion.p>
            </motion.div>

            {/* Enhanced Progress Indicator */}
            <motion.div
              className="mb-8"
              variants={itemVariants}
            >
              <ProgressIndicator
                steps={[
                  { title: 'Choose Role', description: 'Select your account type' },
                  { title: 'Account Details', description: 'Enter your information' }
                ]}
                currentStep={currentStep - 1}
                variant="default"
                size="md"
                showProgress={true}
                animated={true}
              />
            </motion.div>

            {/* Auth Card */}
            <AuthCard className="p-8 theme-bg-elevated/95 backdrop-blur-md theme-border border-opacity-50 shadow-2xl">
              {/* Step 1: Basic Information */}
              {currentStep === 1 && (
                <motion.div
                  variants={stepVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="space-y-6"
                >
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold theme-text-primary mb-2">
                      Choose Your Role
                    </h2>
                    <p className="theme-text-secondary">
                      Select the role that best describes you
                    </p>
                  </div>

                  {/* Role Selection Grid */}
                  <div className="grid grid-cols-1 gap-3">
                    {roleOptions.map((role) => (
                      <motion.button
                        key={role.id}
                        type="button"
                        onClick={() => handleRoleSelection(role.id)}
                        disabled={!role.available}
                        className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                          selectedRole === role.id
                            ? 'border-primary-500 bg-primary-500/10'
                            : 'theme-border hover:theme-border-primary'
                        } ${
                          !role.available
                            ? 'opacity-60 cursor-not-allowed'
                            : 'cursor-pointer hover:theme-bg-tertiary/50'
                        }`}
                        whileHover={role.available ? { scale: 1.02 } : {}}
                        whileTap={role.available ? { scale: 0.98 } : {}}
                      >
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{role.icon}</span>
                          <div>
                            <h3 className="font-semibold theme-text-primary">
                              {role.title}
                            </h3>
                            <p className="text-sm theme-text-secondary">
                              {role.description}
                            </p>
                          </div>
                          {selectedRole === role.id && (
                            <CheckCircleIcon className="h-5 w-5 text-primary-500 ml-auto" />
                          )}
                        </div>
                      </motion.button>
                    ))}
                  </div>

                  <PrimaryButton
                    onClick={nextStep}
                    fullWidth
                    disabled={!selectedRole}
                    icon={<ArrowRightIcon className="h-5 w-5" />}
                  >
                    Continue
                  </PrimaryButton>
                </motion.div>
              )}

              {/* Step 2: Account Details */}
              {currentStep === 2 && (
                <motion.form
                  onSubmit={handleSubmit(onSubmit)}
                  variants={stepVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="space-y-6"
                >
                  {/* Selected Role Display */}
                  <div className="p-3 bg-primary-500/10 rounded-lg border border-primary-500/20">
                    <div className="flex items-center space-x-3">
                      <span className="text-xl">
                        {roleOptions.find(r => r.id === selectedRole)?.icon}
                      </span>
                      <div>
                        <p className="text-sm theme-text-secondary">Selected role:</p>
                        <p className="font-semibold theme-text-primary">
                          {roleOptions.find(r => r.id === selectedRole)?.title}
                        </p>
                      </div>
                      <GhostButton
                        type="button"
                        onClick={prevStep}
                        className="ml-auto text-sm"
                      >
                        Change
                      </GhostButton>
                    </div>
                  </div>

                  {/* Social Login Section */}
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
                        or continue with email
                      </span>
                    </div>
                  </div>

                  {/* Form Fields */}
                  <div className="space-y-4">
                    {/* First Name */}
                    <EnhancedFormField
                      label="First Name"
                      type="text"
                      icon={UserIcon}
                      {...register('firstName', {
                        required: 'First name is required',
                        minLength: {
                          value: 2,
                          message: 'First name must be at least 2 characters'
                        }
                      })}
                      error={errors.firstName?.message}
                      placeholder="Enter your first name"
                      required
                    />

                    {/* Last Name */}
                    <EnhancedFormField
                      label="Last Name"
                      type="text"
                      icon={UserIcon}
                      {...register('lastName', {
                        required: 'Last name is required',
                        minLength: {
                          value: 2,
                          message: 'Last name must be at least 2 characters'
                        }
                      })}
                      error={errors.lastName?.message}
                      placeholder="Enter your last name"
                      required
                    />

                    {/* Email */}
                    <EnhancedFormField
                      label="Email Address"
                      type="email"
                      icon={EnvelopeIcon}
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
                    />

                    {/* Phone */}
                    <EnhancedFormField
                      label="Phone Number"
                      type="tel"
                      icon={PhoneIcon}
                      {...register('phone', {
                        required: 'Phone number is required',
                        pattern: {
                          value: /^[\+]?[1-9][\d]{0,15}$/,
                          message: 'Invalid phone number'
                        }
                      })}
                      error={errors.phone?.message}
                      placeholder="Enter your phone number"
                      required
                    />

                    {/* Password */}
                    <EnhancedFormField
                      label="Password"
                      type={showPassword ? 'text' : 'password'}
                      icon={LockClosedIcon}
                      {...register('password', {
                        required: 'Password is required',
                        minLength: {
                          value: 6,
                          message: 'Password must be at least 6 characters'
                        }
                      })}
                      error={errors.password?.message}
                      placeholder="Create a strong password"
                      required
                    >
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 theme-text-secondary hover:theme-text-primary transition-colors"
                      >
                        {showPassword ? (
                          <EyeSlashIcon className="h-5 w-5" />
                        ) : (
                          <EyeIcon className="h-5 w-5" />
                        )}
                      </button>
                    </EnhancedFormField>

                    {/* Password Strength Indicator */}
                    {watchPassword && (
                      <motion.div
                        className="mt-2"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs theme-text-muted">Password strength:</span>
                          <span className={`text-xs font-medium ${
                            passwordStrength.label === 'Strong' ? 'text-green-400' :
                            passwordStrength.label === 'Good' ? 'text-blue-400' :
                            passwordStrength.label === 'Fair' ? 'text-yellow-400' :
                            'text-red-400'
                          }`}>
                            {passwordStrength.label}
                          </span>
                        </div>
                        <div className="h-2 theme-bg-secondary/20 rounded-full overflow-hidden backdrop-blur-sm">
                          <motion.div
                            className={`h-full ${passwordStrength.color} transition-all duration-300`}
                            initial={{ width: 0 }}
                            animate={{ width: `${passwordStrength.strength}%` }}
                          />
                        </div>
                      </motion.div>
                    )}

                    {/* Confirm Password */}
                    <EnhancedFormField
                      label="Confirm Password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      icon={CheckCircleIcon}
                      {...register('confirmPassword', {
                        required: 'Please confirm your password',
                        validate: value =>
                          value === watchPassword || 'Passwords do not match'
                      })}
                      error={errors.confirmPassword?.message}
                      placeholder="Confirm your password"
                      required
                    >
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 theme-text-secondary hover:theme-text-primary transition-colors"
                      >
                        {showConfirmPassword ? (
                          <EyeSlashIcon className="h-5 w-5" />
                        ) : (
                          <EyeIcon className="h-5 w-5" />
                        )}
                      </button>
                    </EnhancedFormField>

                    {/* Match Indicator */}
                    {watchPassword && (
                      <motion.div
                        className="mt-2 flex items-center text-xs"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        {watchPassword === watch('confirmPassword') ? (
                          <>
                            <CheckCircleIcon className="h-4 w-4 text-green-400 mr-1" />
                            <span className="text-green-400">Passwords match</span>
                          </>
                        ) : (
                          <span className="text-red-400">Passwords do not match</span>
                        )}
                      </motion.div>
                    )}
                  </div>

                  {/* Terms and Conditions */}
                  <div className="flex items-start">
                    <input
                      id="terms"
                      type="checkbox"
                      {...register('terms', {
                        required: 'You must accept the terms and conditions'
                      })}
                      className="theme-checkbox mt-1"
                    />
                    <label htmlFor="terms" className="ml-2 block text-sm theme-text-primary">
                      I agree to the{' '}
                      <Link to="/terms" className="text-primary-500 hover:underline">
                        Terms and Conditions
                      </Link>{' '}
                      and{' '}
                      <Link to="/privacy" className="text-primary-500 hover:underline">
                        Privacy Policy
                      </Link>
                    </label>
                  </div>
                  {errors.terms && (
                    <p className="text-sm text-red-400 flex items-center">
                      <ExclamationCircleIcon className="h-4 w-4 mr-1" />
                      {errors.terms.message}
                    </p>
                  )}

                  {/* Password Requirements */}
                  <div className="bg-primary-500/20 border border-primary-400/30 rounded-lg p-4 backdrop-blur-sm">
                    <div className="flex items-center mb-2">
                      <ShieldCheckIcon className="h-4 w-4 text-primary-300 mr-2" />
                      <p className="text-sm font-medium theme-text-primary">Password Requirements:</p>
                    </div>
                    <ul className="text-xs theme-text-secondary space-y-1">
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>At least 6 characters long</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>Use a mix of uppercase and lowercase letters (recommended)</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>Include numbers and special characters (recommended)</span>
                      </li>
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <PrimaryButton
                      type="submit"
                      loading={isLoading}
                      fullWidth
                      icon={isLoading ? undefined : <SparklesIcon className="h-5 w-5" />}
                    >
                      {isLoading ? 'Creating Account...' : 'Create Account'}
                    </PrimaryButton>

                    <SecondaryButton
                      type="button"
                      onClick={prevStep}
                      fullWidth
                    >
                      Back to Role Selection
                    </SecondaryButton>
                  </div>
                </motion.form>
              )}

              {/* Footer Links */}
              <motion.div
                className="text-center mt-6"
                variants={itemVariants}
              >
                <p className="text-sm theme-text-secondary">
                  Already have an account?{' '}
                  <Link
                    to="/auth/login"
                    className="theme-text-primary hover:theme-text-inverse font-semibold transition-colors"
                  >
                    Sign in
                  </Link>
                </p>
              </motion.div>
            </AuthCard>
          </div>
        </motion.div>

        {/* Right Section - Feature showcase */}
        <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-center lg:px-8">
          <motion.div
            className="max-w-md text-center theme-text-inverse"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.h3
              className="text-4xl font-bold mb-6 theme-text-inverse"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              Join Thousands of Property Professionals
            </motion.h3>
            <motion.p
              className="text-lg theme-text-secondary mb-10 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              Whether you're a landlord, agent, or seeker, our platform provides 
              the tools you need for successful property management.
            </motion.p>

            <motion.div
              className="space-y-5 text-left mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              {[
                {
                  title: "Easy Property Management",
                  description: "Manage all your properties from one dashboard"
                },
                {
                  title: "Secure Transactions", 
                  description: "Bank-grade security for all your data"
                },
                {
                  title: "24/7 Support",
                  description: "Get help when you need it most"
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-4 p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-all duration-300"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1.1 + index * 0.1 }}
                >
                  <CheckCircleIcon className="h-6 w-6 text-green-400 flex-shrink-0" />
                  <div>
                    <h4 className="theme-text-inverse font-semibold">{feature.title}</h4>
                    <p className="theme-text-secondary text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Enhanced Role Restriction Dialog */}
      <RoleConfirmDialog
        isOpen={showRoleModal}
        onClose={() => setShowRoleModal(false)}
        type="warning"
        title="Restricted Role"
        message="This role requires administrative approval. Please contact your system administrator to request access."
        confirmText="Contact Administrator"
        cancelText="Choose Different Role"
        onConfirm={handleAdminRequest}
      />
    </div>
  );
};

export default Register;