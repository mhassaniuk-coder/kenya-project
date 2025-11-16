import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { EyeIcon, EyeSlashIcon, LockClosedIcon, CheckCircleIcon, ShieldCheckIcon, SparklesIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../../context/AuthContext';
import authService from '../../services/authService';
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
import LoadingSpinner from '../../components/common/LoadingSpinner';



const FirstLoginChangePassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
// eslint-disable-next-line no-empty-pattern
  const { } = useAuth();
  
  const [formData, setFormData] = useState({
    newPassword: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);
  const [tempToken, setTempToken] = useState(null);
  const { completePasswordChange } = useAuth();

  // Enhanced confirm dialog for password change confirmation
  const { ConfirmDialog: PasswordConfirmDialog, showConfirm } = useConfirmDialog();

  useEffect(() => {
    // Get user and temp token from navigation state
    const state = location.state;
    if (!state || !state.tempToken || !state.user) {
      navigate('/login', { replace: true });
      return;
    }
    
    setUser(state.user);
    setTempToken(state.tempToken);
  }, [location, navigate]);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
    setError('');
  };

  const validatePassword = () => {
    if (formData.newPassword.length < 6) {
      setError('Password must be at least 6 characters long');
      return false;
    }
    
    if (formData.newPassword !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validatePassword()) return;
    
    setLoading(true);
    setError('');
    
    try {
      // Call the API to change password
      const response = await authService.firstLoginChangePassword({
        tempToken,
        newPassword: formData.newPassword
      });
      
      console.log('Password change response:', response);
      
      if (response.data?.success || response.success) {
        const responseData = response.data || response;
        const token = responseData.data?.token || responseData.token;
        const userData = responseData.data?.user || responseData.user;
        
        if (!token || !userData) {
          throw new Error('Invalid response from server');
        }
        
        // Use the new method to update auth state
        completePasswordChange(userData, token);
        
        // Navigate based on role
        const redirectPath = getRoleBasedRedirect(userData.role);
        console.log('🔄 Redirecting to:', redirectPath);
        navigate(redirectPath, { replace: true });
      } else {
        throw new Error(response.data?.message || 'Failed to change password');
      }
    } catch (err) {
      console.error('Password change error:', err);
      const errorMessage = err.response?.data?.message || err.message || err.error || 'Failed to change password';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const getRoleBasedRedirect = (role) => {
    const routes = {
      admin: '/admin/dashboard',
      agent: '/agent/dashboard',
      landlord: '/agent/dashboard',
      employee: '/employee/dashboard', 
      tenant: '/tenant/dashboard',
      seeker: '/seeker/properties'
    };
    return routes[role] || '/';
  };

  const getPasswordStrength = () => {
    const password = formData.newPassword;
    if (!password) return { strength: 0, label: '', color: '' };
    
    let strength = 0;
    if (password.length >= 6) strength += 25;
    if (password.length >= 10) strength += 25;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength += 25;
    if (/\d/.test(password)) strength += 15;
    if (/[^a-zA-Z\d]/.test(password)) strength += 10;
    
    let label = '';
    let color = '';
    
    if (strength < 30) {
      label = 'Weak';
      color = 'bg-red-500';
    } else if (strength < 60) {
      label = 'Fair';
      color = 'bg-yellow-500';
    } else if (strength < 80) {
      label = 'Good';
      color = 'bg-blue-500';
    } else {
      label = 'Strong';
      color = 'bg-green-500';
    }
    
    return { strength, label, color };
  };

  const passwordStrength = getPasswordStrength();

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

  if (!user || !tempToken) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-secondary-600 to-primary-600" />
        <ParticleBackground particleCount={15} />
        
        <div className="relative z-10 flex items-center justify-center min-h-screen">
          <LoadingSpinner size="large" text="Loading..." />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Unified Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-secondary-600 to-primary-600" />
      <ParticleBackground particleCount={25} />
      
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <motion.div
          className="max-w-md w-full"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <AuthCard className="p-8 theme-bg-elevated/95 backdrop-blur-md theme-border border-opacity-50 shadow-2xl">
            {/* Icon */}
            <motion.div
              className="flex justify-center mb-6"
              variants={itemVariants}
            >
              <motion.div
                className="p-4 bg-primary-500/20 rounded-full backdrop-blur-sm border border-primary-400/30"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <LockClosedIcon className="h-12 w-12 text-primary-300" />
              </motion.div>
            </motion.div>

            {/* Header */}
            <motion.div
              className="text-center mb-8"
              variants={itemVariants}
            >
              <h2 className="text-2xl font-bold theme-text-on-dark mb-2">
                <EnhancedTypography variant="h3" weight="bold" color="inverse" gradient>
                  Change Your Password
                </EnhancedTypography>
              </h2>
              <p className="theme-text-secondary">
                <EnhancedTypography variant="body" color="secondary">
                  Welcome, <span className="font-semibold theme-text-on-dark">{user.firstName}</span>!
                  Please create a new password for your account.
                </EnhancedTypography>
              </p>
            </motion.div>

            {/* Error Alert */}
            {error && (
              <motion.div
                className="mb-6 bg-red-500/20 border border-red-400/30 text-red-200 px-4 py-3 rounded-lg text-sm backdrop-blur-sm"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                variants={itemVariants}
              >
                {error}
              </motion.div>
            )}

            {/* Form */}
            <motion.form
              onSubmit={handleSubmit}
              className="space-y-6"
              variants={itemVariants}
            >
              {/* New Password */}
              <EnhancedFormField
                label="New Password"
                type={showPassword ? 'text' : 'password'}
                icon={LockClosedIcon}
                value={formData.newPassword}
                onChange={handleChange}
                error={error && !formData.newPassword ? error : undefined}
                placeholder="Enter new password"
                required
              >
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 theme-toggle-visible"
                >
                  {showPassword ? (
                    <EyeSlashIcon className="h-5 w-5" />
                  ) : (
                    <EyeIcon className="h-5 w-5" />
                  )}
                </button>
              </EnhancedFormField>
              
              {/* Password Strength Indicator */}
              {formData.newPassword && (
                <motion.div
                  className="mt-2"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs theme-text-muted">Password strength:</span>
                    <span className={`text-xs font-medium ${
                      passwordStrength.label === 'Strong' ? 'theme-text-success' :
                      passwordStrength.label === 'Good' ? 'theme-text-info' :
                      passwordStrength.label === 'Fair' ? 'theme-text-warning' :
                      'theme-text-critical'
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
                value={formData.confirmPassword}
                onChange={handleChange}
                error={error && !formData.confirmPassword ? error : undefined}
                placeholder="Confirm new password"
                required
              >
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 theme-toggle-visible"
                >
                  {showConfirmPassword ? (
                    <EyeSlashIcon className="h-5 w-5" />
                  ) : (
                    <EyeIcon className="h-5 w-5" />
                  )}
                </button>
              </EnhancedFormField>
              
              {/* Match Indicator */}
              {formData.confirmPassword && (
                <motion.div
                  className="mt-2 flex items-center text-xs"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {formData.newPassword === formData.confirmPassword ? (
                    <>
                      <CheckCircleIcon className="h-4 w-4 text-success-400 mr-1" />
                      <span className="text-success-300">Passwords match</span>
                    </>
                  ) : (
                    <span className="text-red-400">Passwords do not match</span>
                  )}
                </motion.div>
              )}

              {/* Enhanced Password Requirements with Progress Indicator */}
              <motion.div
                className="bg-primary-500/20 border border-primary-400/30 rounded-lg p-4 backdrop-blur-sm"
                variants={itemVariants}
              >
                <div className="flex items-center mb-2">
                  <ShieldCheckIcon className="h-4 w-4 text-primary-300 mr-2" />
                  <p className="text-sm font-medium theme-text-on-dark">
                    <EnhancedTypography variant="label" color="inverse">
                      Password Requirements:
                    </EnhancedTypography>
                  </p>
                </div>
                
                <ProgressIndicator
                  steps={[
                    { title: 'Length Check', description: 'At least 6 characters' },
                    { title: 'Case Mix', description: 'Upper & lowercase letters' },
                    { title: 'Complexity', description: 'Numbers & special chars' }
                  ]}
                  currentStep={formData.newPassword ?
                    (formData.newPassword.length >= 6 ? 1 : 0) +
                    (/[a-z]/.test(formData.newPassword) && /[A-Z]/.test(formData.newPassword) ? 1 : 0) +
                    (/\d/.test(formData.newPassword) && /[^a-zA-Z\d]/.test(formData.newPassword) ? 1 : 0)
                    : 0
                  }
                  variant="minimal"
                  size="sm"
                  showProgress={false}
                  animated={true}
                  orientation="vertical"
                  className="mt-3"
                />
              </motion.div>

              {/* Submit Button */}
              <PrimaryButton
                type="submit"
                loading={loading}
                fullWidth
                icon={<SparklesIcon className="h-5 w-5" />}
                disabled={!formData.newPassword || !formData.confirmPassword || formData.newPassword !== formData.confirmPassword}
              >
                {loading ? 'Changing Password...' : 'Change Password & Continue'}
              </PrimaryButton>
            </motion.form>

            {/* Footer Note */}
            <motion.div
              className="text-center text-sm theme-text-muted mt-6"
              variants={itemVariants}
            >
              <EnhancedTypography variant="caption" color="muted">
                Your password will be securely encrypted and stored.
              </EnhancedTypography>
            </motion.div>
          </AuthCard>
        </motion.div>
      </div>
      
      {/* Enhanced Confirm Dialog for password change confirmation */}
      <PasswordConfirmDialog
        type="success"
        title="Password Change Complete"
        message="Your password has been successfully updated. You'll be redirected to your dashboard shortly."
        confirmText="Continue"
        persistent={false}
      />
    </div>
  );
};

export default FirstLoginChangePassword;