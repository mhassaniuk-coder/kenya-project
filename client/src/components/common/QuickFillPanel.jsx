import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircleIcon, EnvelopeIcon, DevicePhoneMobileIcon, UserGroupIcon, PhoneIcon } from '@heroicons/react/24/outline';

const QuickFillPanel = ({ 
  onQuickFill, 
  position = "right", 
  className = "",
  showEmailOnly = false,
  showPhoneOnly = false
}) => {
  const [activeTab, setActiveTab] = useState('email'); // 'email' or 'phone'

  const emailAccounts = [
    { 
      email: 'test@gmail.com', 
      label: 'Google Email',
      icon: '📧',
      password: 'test123'
    },
    { 
      email: 'test@yahoo.com', 
      label: 'Yahoo Email',
      icon: '📧',
      password: 'test123'
    },
    { 
      email: 'test@hotmail.com', 
      label: 'Hotmail Email',
      icon: '📧',
      password: 'test123'
    }
  ];

  const phoneAccounts = [
    { 
      phone: '+1234567890', 
      label: 'Phone Login 1',
      password: 'test123',
      email: 'test@gmail.com'
    },
    { 
      phone: '+1987654321', 
      label: 'Phone Login 2',
      password: 'test123',
      email: 'test@yahoo.com'
    },
    { 
      phone: '+1555123456', 
      label: 'Phone Login 3',
      password: 'test123',
      email: 'test@hotmail.com'
    }
  ];

  const getProviderInfo = (email) => {
    if (email && email.includes('gmail.com')) return { provider: 'Google', color: 'text-red-500', bg: 'bg-red-500/10' };
    if (email && email.includes('yahoo.com')) return { provider: 'Yahoo', color: 'text-purple-500', bg: 'bg-purple-500/10' };
    if (email && email.includes('hotmail.com')) return { provider: 'Hotmail', color: 'text-blue-500', bg: 'bg-blue-500/10' };
    return { provider: 'Other', color: 'text-gray-500', bg: 'bg-gray-500/10' };
  };

  const formatPhoneNumber = (phone) => {
    // Format phone number for display
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 11 && cleaned.startsWith('1')) {
      return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
    }
    return phone;
  };

  const handleQuickFillClick = (account) => {
    if (activeTab === 'email') {
      onQuickFill({
        email: account.email,
        password: account.password,
        label: account.label
      });
    } else {
      // For phone login, fill phone number and email
      onQuickFill({
        phone: account.phone,
        email: account.email,
        password: account.password,
        label: account.label
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: position === 'right' ? 20 : -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: position === 'right' ? 20 : -20 }}
      className={`bg-glass backdrop-blur-md border border-theme-border rounded-2xl p-4 theme-bg-elevated/95 shadow-xl ${className}`}
      style={{
        position: 'absolute',
        top: '50%',
        [position === 'right' ? 'left' : 'right']: '100%',
        transform: 'translateY(-50%)',
        marginLeft: position === 'right' ? '16px' : '-16px',
        zIndex: 50,
        width: '360px'
      }}
    >
      <div className="mb-4">
        <h3 className="font-semibold text-theme-text-primary mb-2 flex items-center gap-2">
          <CheckCircleIcon className="w-5 h-5 text-success" />
          Quick Fill Options
        </h3>
        
        {/* Tab Switcher */}
        <div className="flex bg-theme-bg-secondary rounded-lg p-1 mb-3">
          <button
            type="button"
            onClick={() => setActiveTab('email')}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
              activeTab === 'email' 
                ? 'bg-accent-primary text-white shadow-sm' 
                : 'text-theme-text-secondary hover:text-theme-text-primary'
            }`}
          >
            <EnvelopeIcon className="w-4 h-4" />
            Email
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('phone')}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
              activeTab === 'phone' 
                ? 'bg-accent-primary text-white shadow-sm' 
                : 'text-theme-text-secondary hover:text-theme-text-primary'
            }`}
          >
            <PhoneIcon className="w-4 h-4" />
            Phone
          </button>
        </div>
        
        <p className="text-sm text-theme-text-secondary">
          {activeTab === 'email' 
            ? 'Click any option below to auto-fill the form with email test data'
            : 'Click any option below to auto-fill the form with phone number test data'
          }
        </p>
      </div>

      <div className="space-y-2">
        {(activeTab === 'email' ? emailAccounts : phoneAccounts).map((account, index) => {
          const providerInfo = activeTab === 'email' ? getProviderInfo(account.email) : getProviderInfo(account.email);
          
          return (
            <motion.button
              key={activeTab === 'email' ? account.email : account.phone}
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleQuickFillClick(account)}
              className="w-full text-left p-3 rounded-xl border border-theme-border hover:border-accent-primary transition-all duration-200 theme-bg-elevated hover:theme-bg-tertiary group"
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-1">
                  {activeTab === 'email' ? (
                    <div className={`w-8 h-8 rounded-lg ${providerInfo.bg} flex items-center justify-center text-sm font-bold ${providerInfo.color}`}>
                      {account.email.split('@')[1].split('.')[0].charAt(0).toUpperCase()}
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center text-sm font-bold text-green-500">
                      📱
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-theme-text-primary group-hover:text-accent-primary transition-colors">
                    {account.label}
                  </div>
                  <div className="text-sm text-theme-text-secondary font-mono truncate">
                    {activeTab === 'email' ? account.email : formatPhoneNumber(account.phone)}
                  </div>
                  {activeTab === 'email' ? (
                    <div className="text-xs text-theme-text-muted mt-1 flex items-center gap-2">
                      <span className={`px-2 py-1 rounded-full text-xs ${providerInfo.bg} ${providerInfo.color}`}>
                        {providerInfo.provider}
                      </span>
                      <span>Password: {account.password}</span>
                    </div>
                  ) : (
                    <div className="text-xs text-theme-text-muted mt-1 flex items-center gap-2">
                      <span className="px-2 py-1 rounded-full text-xs bg-green-500/10 text-green-500">
                        Phone Login
                      </span>
                      <span>Password: {account.password}</span>
                      {account.email && (
                        <span className="text-theme-text-muted">({account.email})</span>
                      )}
                    </div>
                  )}
                </div>
                <div className="flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-accent-primary/20 group-hover:bg-accent-primary/40 transition-colors"></div>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-4 pt-3 border-t border-theme-border">
        <p className="text-xs text-theme-text-muted text-center">
          Demo accounts • Safe for testing
        </p>
      </div>
    </motion.div>
  );
};

export default QuickFillPanel;