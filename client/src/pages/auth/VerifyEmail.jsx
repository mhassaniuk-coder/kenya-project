import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircleIcon, XCircleIcon, ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import authService from "../../services/authService";

// Import modern components
import AuthCard from "../../components/common/AuthCard";
import EnhancedTypography from "../../components/common/EnhancedTypography";
import ProgressIndicator from "../../components/common/ProgressIndicator";
import { useConfirmDialog } from "../../components/common/ConfirmDialog";
import ParticleBackground from "../../components/common/ParticleBackground";
import PrimaryButton from "../../components/auth/buttons/PrimaryButton";
import SecondaryButton from "../../components/auth/buttons/SecondaryButton";

const VerifyEmail = () => {
  const [status, setStatus] = useState("verifying"); // verifying | success | error
  const [message, setMessage] = useState("");
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Enhanced confirm dialog for important actions
  const { ConfirmDialog: VerifyConfirmDialog } = useConfirmDialog();

  useEffect(() => {
    const verify = async () => {
      const token = searchParams.get("token");
      if (!token) {
        setStatus("error");
        setMessage("Invalid or missing token.");
        return;
      }

      try {
        const response = await authService.verifyEmail(token);
        setStatus("success");
        setMessage(response?.message || "Email verified successfully!");
        // Optional: redirect after a short delay
        setTimeout(() => navigate("/login"), 3000);
      } catch (error) {
        console.error("Verification error:", error);
        setStatus("error");
        setMessage(
          error.response?.data?.message ||
            "Verification failed. The token might have expired."
        );
      }
    };

    verify();
  }, [searchParams, navigate]);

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
            {status === "verifying" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-primary-500/20 mb-6"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <ExclamationTriangleIcon className="h-8 w-8 text-primary-300" />
                </motion.div>
                
                <EnhancedTypography variant="h4" weight="semibold" color="inverse">
                  Verifying your email...
                </EnhancedTypography>
                <EnhancedTypography variant="body" color="secondary">
                  Please wait while we confirm your account.
                </EnhancedTypography>
                
                {/* Enhanced Progress Indicator */}
                <ProgressIndicator
                  steps={[
                    { title: 'Token Validation', description: 'Checking verification token' },
                    { title: 'Email Confirmation', description: 'Confirming email address' },
                    { title: 'Account Activation', description: 'Activating your account' }
                  ]}
                  currentStep={0}
                  variant="minimal"
                  size="sm"
                  showProgress={false}
                  animated={true}
                  className="mt-6"
                />
              </motion.div>
            )}

            {status === "success" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
              >
                <motion.div
                  className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-success-500/20 mb-6"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                >
                  <CheckCircleIcon className="h-8 w-8 text-success-300" />
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <EnhancedTypography variant="h3" weight="bold" color="inverse" gradient>
                    Email Verified!
                  </EnhancedTypography>
                </motion.div>
                
                <motion.div
                  className="theme-text-secondary mb-6"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <EnhancedTypography variant="body" color="secondary">
                    {message}
                  </EnhancedTypography>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <EnhancedTypography variant="caption" color="muted" className="mb-6">
                    Redirecting you to login in a few seconds...
                  </EnhancedTypography>
                  
                  <PrimaryButton
                    onClick={() => navigate('/auth/login')}
                    fullWidth
                  >
                    Continue to Login
                  </PrimaryButton>
                </motion.div>
              </motion.div>
            )}

            {status === "error" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className="mx-auto flex items-center justify-center h-16 w-16 rounded-full theme-bg-error/20 mb-6 border theme-border-error/30"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                >
                  <XCircleIcon className="h-8 w-8 theme-text-error" />
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <EnhancedTypography variant="h3" weight="bold" color="inverse">
                    Verification Failed
                  </EnhancedTypography>
                </motion.div>
                
                <motion.div
                  className="theme-text-secondary mb-6"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <EnhancedTypography variant="body" color="secondary">
                    {message}
                  </EnhancedTypography>
                </motion.div>
                
                <motion.div
                  className="space-y-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <PrimaryButton
                    onClick={() => window.location.reload()}
                    fullWidth
                  >
                    Try Again
                  </PrimaryButton>
                  
                  <SecondaryButton
                    onClick={() => navigate('/auth/register')}
                    fullWidth
                  >
                    Register Again
                  </SecondaryButton>
                </motion.div>
              </motion.div>
            )}
          </AuthCard>
        </motion.div>
      </div>
      
      {/* Enhanced Confirm Dialog for verification actions */}
      <VerifyConfirmDialog
        type="info"
        title="Email Verification"
        message="This page handles email verification for your account security."
        confirmText="Understood"
        persistent={false}
      />
    </div>
  );
};

export default VerifyEmail;
