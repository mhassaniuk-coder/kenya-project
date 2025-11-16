// Register.test.jsx
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import Register from '../pages/auth/Register';

// Mock components
jest.mock('../components/common/ParticleBackground', () => () => <div data-testid="particle-bg">Particle BG</div>);
jest.mock('../components/common/SocialLogin', () => () => <div data-testid="social-login">Social Login</div>);

const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('Register Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Multi-Step Registration Flow', () => {
    test('should start with role selection step', () => {
      renderWithRouter(<Register />);
      
      expect(screen.getByText('Choose Your Role')).toBeInTheDocument();
      expect(screen.getByText('Property Seeker')).toBeInTheDocument();
      expect(screen.getByText('Landlord')).toBeInTheDocument();
      expect(screen.getByText('Agent')).toBeInTheDocument();
    });

    test('should show progress indicator with correct steps', () => {
      renderWithRouter(<Register />);
      
      expect(screen.getByText('Choose Role')).toBeInTheDocument();
      expect(screen.getByText('Account Details')).toBeInTheDocument();
      expect(screen.getByText('Select your account type')).toBeInTheDocument();
    });

    test('should proceed to account details step after role selection', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Register />);
      
      // Select Property Seeker role
      const seekerRole = screen.getByText('Property Seeker').closest('button');
      await user.click(seekerRole);
      
      // Continue to next step
      const continueButton = screen.getByRole('button', { name: /continue/i });
      await user.click(continueButton);
      
      await waitFor(() => {
        expect(screen.getByText('Account Details')).toBeInTheDocument();
        expect(screen.getByLabelText(/first name/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/last name/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
      });
    });

    test('should allow going back to role selection', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Register />);
      
      // Go through role selection
      const seekerRole = screen.getByText('Property Seeker').closest('button');
      await user.click(seekerRole);
      
      const continueButton = screen.getByRole('button', { name: /continue/i });
      await user.click(continueButton);
      
      // Go back
      await waitFor(() => {
        const backButton = screen.getByRole('button', { name: /back to role selection/i });
        user.click(backButton);
      });
      
      await waitFor(() => {
        expect(screen.getByText('Choose Your Role')).toBeInTheDocument();
      });
    });
  });

  describe('Role Selection', () => {
    test('should allow selection of available roles', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Register />);
      
      const seekerRole = screen.getByText('Property Seeker').closest('button');
      await user.click(seekerRole);
      
      expect(seekerRole).toHaveClass('border-primary-500', 'bg-primary-500/10');
    });

    test('should show restricted roles as disabled', () => {
      renderWithRouter(<Register />);
      
      const adminRole = screen.getByText('Administrator').closest('button');
      expect(adminRole).toBeDisabled();
      expect(adminRole).toHaveClass('opacity-60', 'cursor-not-allowed');
    });

    test('should show role restriction modal for restricted roles', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Register />);
      
      const adminRole = screen.getByText('Administrator').closest('button');
      await user.click(adminRole);
      
      await waitFor(() => {
        expect(screen.getByText(/restricted role/i)).toBeInTheDocument();
        expect(screen.getByText(/administrative approval/i)).toBeInTheDocument();
      });
    });

    test('should display selected role in account details', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Register />);
      
      // Select role and continue
      const seekerRole = screen.getByText('Property Seeker').closest('button');
      await user.click(seekerRole);
      
      const continueButton = screen.getByRole('button', { name: /continue/i });
      await user.click(continueButton);
      
      await waitFor(() => {
        expect(screen.getByText('Property Seeker')).toBeInTheDocument();
        expect(screen.getByText('Selected role:')).toBeInTheDocument();
      });
    });
  });

  describe('Form Validation', () => {
    beforeEach(async () => {
      const user = userEvent.setup();
      renderWithRouter(<Register />);
      
      // Go to account details step
      const seekerRole = screen.getByText('Property Seeker').closest('button');
      await user.click(seekerRole);
      
      const continueButton = screen.getByRole('button', { name: /continue/i });
      await user.click(continueButton);
      
      // Wait for step transition
      await waitFor(() => {
        expect(screen.getByLabelText(/first name/i)).toBeInTheDocument();
      });
    });

    test('should validate required fields', async () => {
      const user = userEvent.setup();
      
      const submitButton = screen.getByRole('button', { name: /create account/i });
      await user.click(submitButton);
      
      await waitFor(() => {
        expect(screen.getByText(/first name is required/i)).toBeInTheDocument();
        expect(screen.getByText(/last name is required/i)).toBeInTheDocument();
        expect(screen.getByText(/email is required/i)).toBeInTheDocument();
        expect(screen.getByText(/phone number is required/i)).toBeInTheDocument();
        expect(screen.getByText(/password is required/i)).toBeInTheDocument();
      });
    });

    test('should validate email format', async () => {
      const user = userEvent.setup();
      
      const emailInput = screen.getByLabelText(/email address/i);
      await user.type(emailInput, 'invalid-email');
      
      const submitButton = screen.getByRole('button', { name: /create account/i });
      await user.click(submitButton);
      
      await waitFor(() => {
        expect(screen.getByText(/invalid email address/i)).toBeInTheDocument();
      });
    });

    test('should validate password strength', async () => {
      const user = userEvent.setup();
      
      const passwordInput = screen.getByLabelText(/password/i);
      await user.type(passwordInput, '123');
      
      await waitFor(() => {
        expect(screen.getByText('Weak')).toBeInTheDocument();
        expect(screen.getByText(/at least 6 characters/i)).toBeInTheDocument();
      });
      
      await user.clear(passwordInput);
      await user.type(passwordInput, 'StrongPass123!');
      
      await waitFor(() => {
        expect(screen.getByText('Strong')).toBeInTheDocument();
      });
    });

    test('should validate password confirmation', async () => {
      const user = userEvent.setup();
      
      const passwordInput = screen.getByLabelText(/password/i);
      const confirmPasswordInput = screen.getByLabelText(/confirm password/i);
      
      await user.type(passwordInput, 'password123');
      await user.type(confirmPasswordInput, 'differentpassword');
      
      await waitFor(() => {
        expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument();
      });
      
      await user.clear(confirmPasswordInput);
      await user.type(confirmPasswordInput, 'password123');
      
      await waitFor(() => {
        expect(screen.getByText(/passwords match/i)).toBeInTheDocument();
      });
    });
  });

  describe('Password Strength Indicator', () => {
    test('should show password strength based on input', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Register />);
      
      // Go to account details
      const seekerRole = screen.getByText('Property Seeker').closest('button');
      await user.click(seekerRole);
      
      const continueButton = screen.getByRole('button', { name: /continue/i });
      await user.click(continueButton);
      
      await waitFor(() => {
        const passwordInput = screen.getByLabelText(/password/i);
        user.type(passwordInput, 'Weak');
      });
      
      await waitFor(() => {
        expect(screen.getByText('Weak')).toBeInTheDocument();
        const strengthBar = screen.getByRole('progressbar');
        expect(strengthBar).toHaveStyle({ width: '33%' });
      });
    });
  });

  describe('Email Domain Suggestions', () => {
    test('should show email suggestions when typing domain', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Register />);
      
      // Go to account details
      const seekerRole = screen.getByText('Property Seeker').closest('button');
      await user.click(seekerRole);
      
      const continueButton = screen.getByRole('button', { name: /continue/i });
      await user.click(continueButton);
      
      await waitFor(() => {
        const emailInput = screen.getByLabelText(/email address/i);
        user.type(emailInput, 'test@');
      });
      
      await waitFor(() => {
        expect(screen.getByText('gmail.com')).toBeInTheDocument();
        expect(screen.getByText('yahoo.com')).toBeInTheDocument();
        expect(screen.getByText('hotmail.com')).toBeInTheDocument();
      });
    });
  });

  describe('Terms and Conditions', () => {
    test('should require terms acceptance', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Register />);
      
      // Go to account details
      const seekerRole = screen.getByText('Property Seeker').closest('button');
      await user.click(seekerRole);
      
      const continueButton = screen.getByRole('button', { name: /continue/i });
      await user.click(continueButton);
      
      await waitFor(() => {
        // Fill form without checking terms
        const firstNameInput = screen.getByLabelText(/first name/i);
        const lastNameInput = screen.getByLabelText(/last name/i);
        const emailInput = screen.getByLabelText(/email address/i);
        const phoneInput = screen.getByLabelText(/phone number/i);
        const passwordInput = screen.getByLabelText(/password/i);
        
        user.type(firstNameInput, 'John');
        user.type(lastNameInput, 'Doe');
        user.type(emailInput, 'john@example.com');
        user.type(phoneInput, '+1234567890');
        user.type(passwordInput, 'password123');
      });
      
      const submitButton = screen.getByRole('button', { name: /create account/i });
      await user.click(submitButton);
      
      await waitFor(() => {
        expect(screen.getByText(/must accept the terms and conditions/i)).toBeInTheDocument();
      });
    });
  });

  describe('Form Submission', () => {
    test('should handle successful registration', async () => {
      const mockRegister = jest.fn().mockResolvedValue({ 
        success: true 
      });
      
      jest.mock('../context/AuthContext', () => ({
        useAuth: () => ({
          register: mockRegister,
          isAuthenticated: false
        })
      }));
      
      const user = userEvent.setup();
      renderWithRouter(<Register />);
      
      // Complete registration flow
      const seekerRole = screen.getByText('Property Seeker').closest('button');
      await user.click(seekerRole);
      
      const continueButton = screen.getByRole('button', { name: /continue/i });
      await user.click(continueButton);
      
      await waitFor(() => {
        const firstNameInput = screen.getByLabelText(/first name/i);
        const lastNameInput = screen.getByLabelText(/last name/i);
        const emailInput = screen.getByLabelText(/email address/i);
        const phoneInput = screen.getByLabelText(/phone number/i);
        const passwordInput = screen.getByLabelText(/password/i);
        const confirmPasswordInput = screen.getByLabelText(/confirm password/i);
        const termsCheckbox = screen.getByLabelText(/terms and conditions/i);
        
        user.type(firstNameInput, 'John');
        user.type(lastNameInput, 'Doe');
        user.type(emailInput, 'john@example.com');
        user.type(phoneInput, '+1234567890');
        user.type(passwordInput, 'password123');
        user.type(confirmPasswordInput, 'password123');
        user.click(termsCheckbox);
      });
      
      const submitButton = screen.getByRole('button', { name: /create account/i });
      await user.click(submitButton);
      
      await waitFor(() => {
        expect(mockRegister).toHaveBeenCalled();
      });
    });
  });

  describe('Social Registration', () => {
    test('should show social login options', () => {
      renderWithRouter(<Register />);
      
      // Go to account details to see social login
      const seekerRole = screen.getByText('Property Seeker').closest('button');
      fireEvent.click(seekerRole);
      
      const continueButton = screen.getByRole('button', { name: /continue/i });
      fireEvent.click(continueButton);
      
      expect(screen.getByTestId('social-login')).toBeInTheDocument();
    });
  });

  describe('Responsive Design', () => {
    test('should adjust layout for mobile screens', () => {
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 375,
      });
      
      renderWithRouter(<Register />);
      
      // Feature showcase should be hidden on mobile
      expect(screen.queryByText(/join thousands/i)).not.toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    test('should have proper ARIA labels for progress indicator', () => {
      renderWithRouter(<Register />);
      
      const progressIndicator = screen.getByRole('progressbar');
      expect(progressIndicator).toHaveAttribute('aria-valuenow', '0');
      expect(progressIndicator).toHaveAttribute('aria-valuemin', '0');
      expect(progressIndicator).toHaveAttribute('aria-valuemax', '1');
    });

    test('should be keyboard navigable', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Register />);
      
      // Test tab navigation through role selection
      await user.tab();
      expect(screen.getByText('Property Seeker').closest('button')).toHaveFocus();
    });
  });

  describe('Theme Consistency', () => {
    test('should apply correct theme classes', () => {
      renderWithRouter(<Register />);
      
      const registerCard = screen.getByText('Create Account').closest('.theme-bg-elevated');
      expect(registerCard).toBeInTheDocument();
    });
  });

  describe('Error Handling', () => {
    test('should handle registration errors gracefully', async () => {
      const mockRegister = jest.fn().mockResolvedValue({ 
        success: false,
        message: 'Registration failed' 
      });
      
      jest.mock('../context/AuthContext', () => ({
        useAuth: () => ({
          register: mockRegister,
          isAuthenticated: false
        })
      }));
      
      const user = userEvent.setup();
      renderWithRouter(<Register />);
      
      // Complete form and submit
      const seekerRole = screen.getByText('Property Seeker').closest('button');
      await user.click(seekerRole);
      
      const continueButton = screen.getByRole('button', { name: /continue/i });
      await user.click(continueButton);
      
      await waitFor(() => {
        const firstNameInput = screen.getByLabelText(/first name/i);
        user.type(firstNameInput, 'John');
      });
      
      const submitButton = screen.getByRole('button', { name: /create account/i });
      await user.click(submitButton);
      
      await waitFor(() => {
        expect(screen.getByText(/registration failed/i)).toBeInTheDocument();
      });
    });
  });
});