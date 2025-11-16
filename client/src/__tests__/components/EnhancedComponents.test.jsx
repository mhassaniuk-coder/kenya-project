// EnhancedComponents.test.jsx
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import EnhancedFormField from '../components/auth/forms/EnhancedFormField';
import ModernAuthCard from '../components/common/ModernAuthCard';
import AuthCard from '../components/common/AuthCard';
import SocialLogin from '../components/common/SocialLogin';
import EnhancedTypography from '../components/common/EnhancedTypography';
import ProgressIndicator from '../components/common/ProgressIndicator';
import ConfirmDialog from '../components/common/ConfirmDialog';

// Mock icons
jest.mock('@heroicons/react/24/outline', () => ({
  EyeIcon: () => <svg data-testid="eye-icon" />,
  ExclamationCircleIcon: () => <svg data-testid="error-icon" />,
  CheckCircleIcon: () => <svg data-testid="success-icon" />
}));

describe('Enhanced Components', () => {
  describe('EnhancedFormField', () => {
    test('should render with label and icon', () => {
      render(
        <EnhancedFormField
          label="Email"
          icon={() => <svg data-testid="email-icon" />}
        />
      );
      
      expect(screen.getByLabelText('Email')).toBeInTheDocument();
      expect(screen.getByTestId('email-icon')).toBeInTheDocument();
    });

    test('should show validation error state', () => {
      render(
        <EnhancedFormField
          label="Email"
          error="Invalid email"
          icon={() => <svg data-testid="email-icon" />}
        />
      );
      
      expect(screen.getByText('Invalid email')).toBeInTheDocument();
      expect(screen.getByTestId('error-icon')).toBeInTheDocument();
      expect(screen.getByLabelText('Email')).toHaveClass('theme-border-error');
    });

    test('should show success state', () => {
      render(
        <EnhancedFormField
          label="Email"
          success="Email is valid"
          icon={() => <svg data-testid="email-icon" />}
        />
      );
      
      expect(screen.getByText('Email is valid')).toBeInTheDocument();
      expect(screen.getByTestId('success-icon')).toBeInTheDocument();
      expect(screen.getByLabelText('Email')).toHaveClass('theme-border-success');
    });

    test('should handle password visibility toggle', async () => {
      const user = userEvent.setup();
      render(
        <EnhancedFormField
          label="Password"
          type="password"
          showPasswordToggle={true}
          icon={() => <svg data-testid="password-icon" />}
        />
      );
      
      const passwordInput = screen.getByLabelText('Password');
      expect(passwordInput.type).toBe('password');
      
      const toggleButton = screen.getByRole('button', { name: '' });
      await user.click(toggleButton);
      expect(passwordInput.type).toBe('text');
    });

    test('should show password strength indicator', () => {
      render(
        <EnhancedFormField
          label="Password"
          passwordStrength="weak"
          icon={() => <svg data-testid="password-icon" />}
        />
      );
      
      expect(screen.getByText('Weak password')).toBeInTheDocument();
      expect(screen.getByText('Password strength:')).toBeInTheDocument();
      
      const strengthBar = screen.getByRole('progressbar');
      expect(strengthBar).toHaveClass('w-1/3', 'bg-red-500');
    });

    test('should handle disabled state', () => {
      render(
        <EnhancedFormField
          label="Email"
          disabled={true}
          loading={true}
          icon={() => <svg data-testid="email-icon" />}
        />
      );
      
      expect(screen.getByLabelText('Email')).toBeDisabled();
      expect(screen.getByLabelText('Email')).toHaveClass('disabled:opacity-60');
    });

    test('should apply focus animations', async () => {
      const user = userEvent.setup();
      render(
        <EnhancedFormField
          label="Email"
          icon={() => <svg data-testid="email-icon" />}
        />
      );
      
      const input = screen.getByLabelText('Email');
      await user.click(input);
      
      // Focus glow effect should be visible
      expect(document.querySelector('.ring-2')).toBeInTheDocument();
    });

    test('should show helper text', () => {
      render(
        <EnhancedFormField
          label="Email"
          helperText="We'll never share your email"
          icon={() => <svg data-testid="email-icon" />}
        />
      );
      
      expect(screen.getByText("We'll never share your email")).toBeInTheDocument();
    });
  });

  describe('ModernAuthCard', () => {
    test('should render with glassmorphism effect', () => {
      render(
        <ModernAuthCard glassmorphism={true}>
          <div>Test Content</div>
        </ModernAuthCard>
      );
      
      expect(screen.getByText('Test Content')).toBeInTheDocument();
      expect(document.querySelector('.backdrop-blur-xl')).toBeInTheDocument();
    });

    test('should render with different background styles', () => {
      const { rerender } = render(
        <ModernAuthCard backgroundStyle="primary">
          <div>Primary</div>
        </ModernAuthCard>
      );
      
      expect(document.querySelector('.theme-bg-elevated')).toBeInTheDocument();
      
      rerender(
        <ModernAuthCard backgroundStyle="glass">
          <div>Glass</div>
        </ModernAuthCard>
      );
      
      expect(document.querySelector('.theme-bg-elevated\\/90')).toBeInTheDocument();
    });

    test('should render without animation', () => {
      render(
        <ModernAuthCard animate={false}>
          <div>No Animation</div>
        </ModernAuthCard>
      );
      
      expect(screen.getByText('No Animation')).toBeInTheDocument();
    });

    test('should apply theme classes correctly', () => {
      render(
        <ModernAuthCard className="custom-class">
          <div>Themed Content</div>
        </ModernAuthCard>
      );
      
      const card = screen.getByText('Themed Content').closest('.relative');
      expect(card).toHaveClass('custom-class');
    });
  });

  describe('AuthCard', () => {
    test('should render basic auth card', () => {
      render(
        <AuthCard>
          <div>Auth Content</div>
        </AuthCard>
      );
      
      expect(screen.getByText('Auth Content')).toBeInTheDocument();
    });

    test('should apply proper padding and styling', () => {
      render(
        <AuthCard className="p-8">
          <div>Styled Auth</div>
        </AuthCard>
      );
      
      const card = screen.getByText('Styled Auth').closest('.theme-bg-elevated');
      expect(card).toHaveClass('p-8');
    });
  });

  describe('SocialLogin', () => {
    test('should render Google login button', () => {
      const mockGoogleLogin = jest.fn();
      
      render(
        <SocialLogin
          onGoogleLogin={mockGoogleLogin}
          onFacebookLogin={jest.fn()}
        />
      );
      
      const googleButton = screen.getByRole('button', { name: /google/i });
      expect(googleButton).toBeInTheDocument();
    });

    test('should render Facebook login button', () => {
      const mockFacebookLogin = jest.fn();
      
      render(
        <SocialLogin
          onGoogleLogin={jest.fn()}
          onFacebookLogin={mockFacebookLogin}
        />
      );
      
      const facebookButton = screen.getByRole('button', { name: /facebook/i });
      expect(facebookButton).toBeInTheDocument();
    });

    test('should handle Google login click', async () => {
      const user = userEvent.setup();
      const mockGoogleLogin = jest.fn();
      
      render(
        <SocialLogin
          onGoogleLogin={mockGoogleLogin}
          onFacebookLogin={jest.fn()}
        />
      );
      
      const googleButton = screen.getByRole('button', { name: /google/i });
      await user.click(googleButton);
      
      expect(mockGoogleLogin).toHaveBeenCalled();
    });

    test('should handle Facebook login click', async () => {
      const user = userEvent.setup();
      const mockFacebookLogin = jest.fn();
      
      render(
        <SocialLogin
          onGoogleLogin={jest.fn()}
          onFacebookLogin={mockFacebookLogin}
        />
      );
      
      const facebookButton = screen.getByRole('button', { name: /facebook/i });
      await user.click(facebookButton);
      
      expect(mockFacebookLogin).toHaveBeenCalled();
    });

    test('should show disabled state when loading', () => {
      render(
        <SocialLogin
          onGoogleLogin={jest.fn()}
          onFacebookLogin={jest.fn()}
          loading={true}
        />
      );
      
      expect(screen.getByRole('button', { name: /google/i })).toBeDisabled();
      expect(screen.getByRole('button', { name: /facebook/i })).toBeDisabled();
    });
  });

  describe('EnhancedTypography', () => {
    test('should render with gradient effect', () => {
      render(
        <EnhancedTypography variant="h1" gradient>
          Gradient Text
        </EnhancedTypography>
      );
      
      const element = screen.getByText('Gradient Text');
      expect(element).toHaveClass('bg-gradient-to-r');
    });

    test('should render different variants', () => {
      render(
        <>
          <EnhancedTypography variant="h1">Heading 1</EnhancedTypography>
          <EnhancedTypography variant="h2">Heading 2</EnhancedTypography>
          <EnhancedTypography variant="bodyLarge">Body Large</EnhancedTypography>
          <EnhancedTypography variant="body">Body</EnhancedTypography>
          <EnhancedTypography variant="caption">Caption</EnhancedTypography>
        </>
      );
      
      expect(screen.getByText('Heading 1')).toHaveClass('text-4xl', 'font-bold');
      expect(screen.getByText('Heading 2')).toHaveClass('text-2xl', 'font-semibold');
      expect(screen.getByText('Body Large')).toHaveClass('text-lg');
      expect(screen.getByText('Body')).toHaveClass('text-base');
      expect(screen.getByText('Caption')).toHaveClass('text-sm');
    });

    test('should apply different font weights', () => {
      render(
        <>
          <EnhancedTypography weight="light">Light</EnhancedTypography>
          <EnhancedTypography weight="normal">Normal</EnhancedTypography>
          <EnhancedTypography weight="medium">Medium</EnhancedTypography>
          <EnhancedTypography weight="semibold">Semibold</EnhancedTypography>
          <EnhancedTypography weight="bold">Bold</EnhancedTypography>
        </>
      );
      
      expect(screen.getByText('Light')).toHaveClass('font-light');
      expect(screen.getByText('Normal')).toHaveClass('font-normal');
      expect(screen.getByText('Medium')).toHaveClass('font-medium');
      expect(screen.getByText('Semibold')).toHaveClass('font-semibold');
      expect(screen.getByText('Bold')).toHaveClass('font-bold');
    });

    test('should apply different colors', () => {
      render(
        <>
          <EnhancedTypography color="primary">Primary</EnhancedTypography>
          <EnhancedTypography color="secondary">Secondary</EnhancedTypography>
          <EnhancedTypography color="inverse">Inverse</EnhancedTypography>
          <EnhancedTypography color="success">Success</EnhancedTypography>
          <EnhancedTypography color="error">Error</EnhancedTypography>
        </>
      );
      
      expect(screen.getByText('Primary')).toHaveClass('theme-text-primary');
      expect(screen.getByText('Secondary')).toHaveClass('theme-text-secondary');
      expect(screen.getByText('Inverse')).toHaveClass('theme-text-inverse');
      expect(screen.getByText('Success')).toHaveClass('theme-text-success');
      expect(screen.getByText('Error')).toHaveClass('theme-text-error');
    });
  });

  describe('ProgressIndicator', () => {
    test('should render horizontal progress indicator', () => {
      render(
        <ProgressIndicator
          steps={[
            { title: 'Step 1', description: 'First step' },
            { title: 'Step 2', description: 'Second step' }
          ]}
          currentStep={0}
          orientation="horizontal"
        />
      );
      
      expect(screen.getByText('Step 1')).toBeInTheDocument();
      expect(screen.getByText('Step 2')).toBeInTheDocument();
      expect(screen.getByText('First step')).toBeInTheDocument();
    });

    test('should render vertical progress indicator', () => {
      render(
        <ProgressIndicator
          steps={[
            { title: 'Step 1', description: 'First step' },
            { title: 'Step 2', description: 'Second step' }
          ]}
          currentStep={1}
          orientation="vertical"
        />
      );
      
      expect(screen.getByText('Step 1')).toBeInTheDocument();
      expect(screen.getByText('Step 2')).toBeInTheDocument();
      expect(screen.getByText('First step')).toBeInTheDocument();
    });

    test('should show current step as active', () => {
      render(
        <ProgressIndicator
          steps={[
            { title: 'Step 1', description: 'First step' },
            { title: 'Step 2', description: 'Second step' },
            { title: 'Step 3', description: 'Third step' }
          ]}
          currentStep={1}
          showProgress={true}
        />
      );
      
      const step2 = screen.getByText('Step 2').closest('[data-step]');
      expect(step2).toHaveClass('text-primary-600', 'border-primary-600');
    });

    test('should render completed steps', () => {
      render(
        <ProgressIndicator
          steps={[
            { title: 'Step 1', description: 'First step' },
            { title: 'Step 2', description: 'Second step' }
          ]}
          currentStep={1}
          showProgress={true}
        />
      );
      
      const step1 = screen.getByText('Step 1').closest('[data-step]');
      expect(step1).toHaveClass('text-green-600', 'border-green-600');
    });

    test('should show different variants', () => {
      const { rerender } = render(
        <ProgressIndicator
          steps={[{ title: 'Step 1' }]}
          currentStep={0}
          variant="minimal"
        />
      );
      
      expect(screen.getByText('Step 1')).toBeInTheDocument();
    });
  });

  describe('ConfirmDialog', () => {
    test('should render dialog with default props', () => {
      const mockOnConfirm = jest.fn();
      const mockOnCancel = jest.fn();
      
      render(
        <ConfirmDialog
          isOpen={true}
          onClose={jest.fn()}
          onConfirm={mockOnConfirm}
          onCancel={mockOnCancel}
          title="Test Dialog"
          message="Test message"
        />
      );
      
      expect(screen.getByText('Test Dialog')).toBeInTheDocument();
      expect(screen.getByText('Test message')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /confirm/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument();
    });

    test('should handle confirm action', async () => {
      const user = userEvent.setup();
      const mockOnConfirm = jest.fn();
      
      render(
        <ConfirmDialog
          isOpen={true}
          onClose={jest.fn()}
          onConfirm={mockOnConfirm}
          title="Test Dialog"
          message="Test message"
        />
      );
      
      const confirmButton = screen.getByRole('button', { name: /confirm/i });
      await user.click(confirmButton);
      
      expect(mockOnConfirm).toHaveBeenCalled();
    });

    test('should handle cancel action', async () => {
      const user = userEvent.setup();
      const mockOnCancel = jest.fn();
      
      render(
        <ConfirmDialog
          isOpen={true}
          onClose={jest.fn()}
          onCancel={mockOnCancel}
          title="Test Dialog"
          message="Test message"
        />
      );
      
      const cancelButton = screen.getByRole('button', { name: /cancel/i });
      await user.click(cancelButton);
      
      expect(mockOnCancel).toHaveBeenCalled();
    });

    test('should show different dialog types', () => {
      render(
        <>
          <ConfirmDialog
            isOpen={true}
            onClose={jest.fn()}
            onConfirm={jest.fn()}
            title="Success Dialog"
            message="Success message"
            type="success"
          />
          <ConfirmDialog
            isOpen={true}
            onClose={jest.fn()}
            onConfirm={jest.fn()}
            title="Warning Dialog"
            message="Warning message"
            type="warning"
          />
          <ConfirmDialog
            isOpen={true}
            onClose={jest.fn()}
            onConfirm={jest.fn()}
            title="Error Dialog"
            message="Error message"
            type="error"
          />
        </>
      );
      
      expect(screen.getByText('Success Dialog')).toBeInTheDocument();
      expect(screen.getByText('Warning Dialog')).toBeInTheDocument();
      expect(screen.getByText('Error Dialog')).toBeInTheDocument();
    });

    test('should not render when closed', () => {
      render(
        <ConfirmDialog
          isOpen={false}
          onClose={jest.fn()}
          onConfirm={jest.fn()}
          title="Test Dialog"
          message="Test message"
        />
      );
      
      expect(screen.queryByText('Test Dialog')).not.toBeInTheDocument();
    });

    test('should handle persistent dialog', () => {
      render(
        <ConfirmDialog
          isOpen={true}
          onClose={jest.fn()}
          onConfirm={jest.fn()}
          title="Persistent Dialog"
          message="Persistent message"
          persistent={true}
        />
      );
      
      // Persistent dialog should not have close button
      expect(screen.queryByRole('button', { name: /close/i })).not.toBeInTheDocument();
    });
  });

  describe('Component Integration', () => {
    test('should integrate EnhancedFormField with error handling', () => {
      render(
        <form>
          <EnhancedFormField
            label="Email"
            error="Invalid email"
            icon={() => <svg data-testid="email-icon" />}
            required
          />
        </form>
      );
      
      expect(screen.getByLabelText('Email')).toBeRequired();
      expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true');
      expect(screen.getByText('Invalid email')).toBeInTheDocument();
    });

    test('should integrate ProgressIndicator with authentication flow', () => {
      render(
        <div>
          <ProgressIndicator
            steps={[
              { title: 'Login', description: 'Sign in' },
              { title: 'Verification', description: 'Email check' },
              { title: 'Complete', description: 'Finish setup' }
            ]}
            currentStep={1}
            orientation="horizontal"
          />
          <p>Email verification step</p>
        </div>
      );
      
      expect(screen.getByText('Verification')).toBeInTheDocument();
      expect(screen.getByText('Email check')).toBeInTheDocument();
      expect(screen.getByText('Email verification step')).toBeInTheDocument();
    });

    test('should handle responsive design in components', () => {
      // Mock mobile viewport
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 375,
      });
      
      render(
        <ModernAuthCard>
          <EnhancedTypography variant="h1">Responsive Test</EnhancedTypography>
        </ModernAuthCard>
      );
      
      expect(screen.getByText('Responsive Test')).toBeInTheDocument();
      expect(document.querySelector('.backdrop-blur-xl')).toBeInTheDocument();
    });
  });

  describe('Accessibility in Components', () => {
    test('should have proper ARIA attributes', () => {
      render(
        <EnhancedFormField
          label="Email Address"
          error="Invalid email"
          required
          icon={() => <svg data-testid="email-icon" />}
        />
      );
      
      const input = screen.getByLabelText('Email Address');
      expect(input).toHaveAttribute('aria-required', 'true');
      expect(input).toHaveAttribute('aria-invalid', 'true');
    });

    test('should support keyboard navigation', async () => {
      const user = userEvent.setup();
      
      render(
        <div>
          <EnhancedFormField
            label="Email"
            icon={() => <svg data-testid="email-icon" />}
          />
          <EnhancedFormField
            label="Password"
            showPasswordToggle={true}
            icon={() => <svg data-testid="password-icon" />}
          />
        </div>
      );
      
      // Tab through form fields
      await user.tab();
      expect(screen.getByLabelText('Email')).toHaveFocus();
      
      await user.tab();
      expect(screen.getByLabelText('Password')).toHaveFocus();
      
      // Toggle password visibility
      const toggleButton = screen.getByRole('button', { name: '' });
      await user.click(toggleButton);
      expect(screen.getByLabelText('Password')).toHaveFocus();
    });

    test('should handle reduced motion preferences', () => {
      // Mock prefers-reduced-motion
      Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: jest.fn().mockImplementation(query => ({
          matches: query === '(prefers-reduced-motion: reduce)',
          media: query,
          onchange: null,
          addListener: jest.fn(),
          removeListener: jest.fn(),
          addEventListener: jest.fn(),
          removeEventListener: jest.fn(),
          dispatchEvent: jest.fn(),
        })),
      });
      
      render(
        <ModernAuthCard>
          <EnhancedTypography variant="h1" gradient>
            Reduced Motion Test
          </EnhancedTypography>
        </ModernAuthCard>
      );
      
      expect(screen.getByText('Reduced Motion Test')).toBeInTheDocument();
      expect(document.querySelector('.backdrop-blur-xl')).toBeInTheDocument();
    });
  });
});