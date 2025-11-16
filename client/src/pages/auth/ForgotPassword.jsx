import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../context/AuthContext';
import {
  BuildingOfficeIcon,
  EnvelopeIcon,
  ArrowLeftIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  ShieldCheckIcon,
  ClockIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

// Import modern components
import PrimaryButton from '../../components/auth/buttons/PrimaryButton';
import EnhancedFormField from '../../components/auth/forms/EnhancedFormField';
import AuthCard from '../../components/common/AuthCard';
import EnhancedTypography from '../../components/common/EnhancedTypography';
import ProgressIndicator from '../../components/common/ProgressIndicator';
import { useConfirmDialog } from '../../components/common/ConfirmDialog';
import ParticleBackground from '../../components/common/ParticleBackground';

const ForgotPassword = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isEmailSent, setIsEmailSent] = useState(false);
  
  const { forgotPassword } = useAuth();

  // Enhanced confirm dialog for password reset actions
  const { ConfirmDialog: PasswordConfirmDialog } = useConfirmDialog();

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues
  } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    
    try {
      const result = await forgotPassword(data.email);
      
      if (result.success) {
        setIsEmailSent(true);
      }
    } catch (error) {
      console.error('Forgot password error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isEmailSent) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        {/* Unified Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-secondary-600 to-primary-600" />
        <ParticleBackground particleCount={20} />
        
        <div className="relative z-10 flex items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
          <motion.div
            className="max-w-md w-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <AuthCard className="p-8 theme-bg-elevated/95 backdrop-blur-md theme-border border-opacity-50 shadow-2xl text-center">
              <motion.div
                className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-success-500/20 mb-6"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              >
                <CheckCircleIcon className="h-8 w-8 text-success-300" />
              </motion.div>
              
              <h2 className="text-3xl font-bold theme-text-on-dark mb-4">
                Check your email
              </h2>
              <p className="theme-text-secondary mb-8">
                We've sent a password reset link to{' '}
                <span className="font-medium theme-text-on-dark">{getValues('email')}</span>
              </p>
              
              <div className="space-y-4">
                <p className="text-sm theme-text-muted">
                  Didn't receive the email? Check your spam folder or{' '}
                  <button
                    onClick={() => {
                      setIsEmailSent(false);
                      setIsLoading(false);
                    }}
                    className="theme-text-primary hover:theme-text-secondary font-medium transition-colors"
                  >
                    try again
                  </button>
                </p>
                
                <Link
                  to="/auth/login"
                  className="flex items-center justify-center space-x-2 text-primary-300 hover:text-primary-200 font-medium transition-colors"
                >
                  <ArrowLeftIcon className="h-4 w-4" />
                  <span>Back to sign in</span>
                </Link>
              </div>
            </AuthCard>
          </motion.div>
        </div>
      </div>
    );
  }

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

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Unified Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-secondary-600 to-primary-600" />
      <ParticleBackground particleCount={25} />
      
      <div className="relative z-10 flex min-h-screen">
        {/* Left Section - Info */}
        <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-center lg:px-8">
          <motion.div
            className="max-w-md text-center theme-text-on-dark"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <EnhancedTypography variant="h3" weight="bold" color="inverse" gradient>
                Forgot Your Password?
              </EnhancedTypography>
            </motion.div>
            <motion.p
              className="text-lg theme-text-secondary mb-10 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <EnhancedTypography variant="bodyLarge" color="secondary">
                No worries! We'll help you reset your password and get back to managing your properties.
              </EnhancedTypography>
            </motion.p>
            
            <motion.div
              className="space-y-5 text-left"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <ProgressIndicator
                steps={[
                  { title: 'Email Entry', description: 'Enter your email address' },
                  { title: 'Reset Link', description: 'Check your inbox for reset link' },
                  { title: 'New Password', description: 'Create a new secure password' },
                  { title: 'Sign In', description: 'Sign in with your new password' }
                ]}
                currentStep={0}
                orientation="vertical"
                variant="minimal"
                size="sm"
                showProgress={false}
                animated={true}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Right Section - Form */}
        <motion.div
          className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="max-w-md w-full space-y-8">
            {/* Enhanced Auth Card */}
            <AuthCard className="p-8 theme-bg-elevated/95 backdrop-blur-md theme-border border-opacity-50 shadow-2xl">
              {/* Header */}
              <motion.div
                className="text-center mb-8"
                variants={itemVariants}
              >
                <Link to="/" className="flex items-center justify-center space-x-2 mb-6">
                  <BuildingOfficeIcon className="h-8 w-8 theme-text-on-dark" />
                  <span className="text-xl font-bold theme-text-on-dark">HomeMe Kenya</span>
                </Link>

                <h2 className="text-3xl font-bold theme-text-primary mb-2">
                  <EnhancedTypography variant="h3" weight="bold" color="primary" gradient>
                    Reset your password
                  </EnhancedTypography>
                </h2>
                <p className="theme-text-secondary">
                  <EnhancedTypography variant="body" color="secondary">
                    Enter your email address and we'll send you a link to reset your password
                  </EnhancedTypography>
                </p>
              </motion.div>

              {/* Form */}
              <motion.form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6"
                variants={itemVariants}
              >
                {/* Email Field */}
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
                  placeholder="Enter your email address"
                  required
                />

                {/* Submit Button */}
                <PrimaryButton
                  type="submit"
                  loading={isLoading}
                  fullWidth
                  icon={<EnvelopeIcon className="h-5 w-5" />}
                >
                  {isLoading ? 'Sending reset link...' : 'Send Reset Link'}
                </PrimaryButton>

                {/* Back to Login */}
                <div className="text-center">
                  <Link
                    to="/auth/login"
                    className="flex items-center justify-center space-x-2 theme-text-secondary hover:theme-text-on-dark font-medium transition-colors"
                  >
                    <ArrowLeftIcon className="h-4 w-4" />
                    <span>Back to sign in</span>
                  </Link>
                </div>
              </motion.form>
            </AuthCard>
          </div>
        </motion.div>
      </div>
      
      {/* Enhanced Confirm Dialog for password reset confirmation */}
      <PasswordConfirmDialog
        type="info"
        title="Password Reset"
        message="We've sent a password reset link to your email address. Please check your inbox and follow the instructions."
        confirmText="Understood"
        persistent={false}
      />
    </div>
  );
};

export default ForgotPassword;