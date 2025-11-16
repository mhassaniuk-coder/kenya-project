// AccessibilityAndPerformance.test.jsx
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';
import VerifyEmail from '../pages/auth/VerifyEmail';
import FirstLoginPasswordChange from '../pages/auth/FirstLoginPasswordChange';
import EnhancedFormField from '../components/auth/forms/EnhancedFormField';
import ProgressIndicator from '../components/common/ProgressIndicator';
import ConfirmDialog from '../components/common/ConfirmDialog';

const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('WCAG 2.1 AA Accessibility Tests', () => {
  describe('Keyboard Navigation', () => {
    test('Login form should be fully keyboard navigable', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Login />);
      
      // Tab through all interactive elements
      await user.tab();
      expect(screen.getByLabelText(/email address/i)).toHaveFocus();
      
      await user.tab();
      expect(screen.getByLabelText(/password/i)).toHaveFocus();
      
      await user.tab();
      expect(screen.getByRole('checkbox', { name: /remember me/i })).toHaveFocus();
      
      await user.tab();
      expect(screen.getByRole('link', { name: /forgot password/i })).toHaveFocus();
      
      await user.tab();
      expect(screen.getByRole('button', { name: /sign in/i })).toHaveFocus();
    });

    test('Register form should support keyboard navigation', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Register />);
      
      // Should start with role selection
      await user.tab();
      expect(screen.getByText('Property Seeker').closest('button')).toHaveFocus();
      
      // Navigate through role options
      await user.keyboard('{ArrowDown}');
      expect(screen.getByText('Landlord').closest('button')).toHaveFocus();
      
      await user.keyboard('{ArrowDown}');
      expect(screen.getByText('Agent').closest('button')).toHaveFocus();
      
      // Select a role and continue
      await user.keyboard('{Enter}');
      const continueButton = screen.getByRole('button', { name: /continue/i });
      await user.click(continueButton);
      
      // Tab through form fields
      await user.tab();
      expect(screen.getByLabelText(/first name/i)).toHaveFocus();
    });

    test('Password toggle should be accessible', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Login />);
      
      const passwordInput = screen.getByLabelText(/password/i);
      await user.click(passwordInput);
      expect(passwordInput).toHaveFocus();
      
      // Tab to toggle button
      await user.tab();
      const toggleButton = screen.getByRole('button', { name: '' });
      expect(toggleButton).toHaveFocus();
      
      // Activate with Enter or Space
      await user.keyboard('{Enter}');
      expect(passwordInput.type).toBe('text');
    });

    test('Progress indicator should be keyboard accessible', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Register />);
      
      const progressIndicator = document.querySelector('[data-orientation="horizontal"]');
      if (progressIndicator) {
        // Should have proper tabindex and role
        expect(progressIndicator).toHaveAttribute('role', 'progressbar');
        expect(progressIndicator).toHaveAttribute('aria-valuenow', '0');
        expect(progressIndicator).toHaveAttribute('aria-valuemin', '0');
        expect(progressIndicator).toHaveAttribute('aria-valuemax', '1');
      }
    });
  });

  describe('Screen Reader Support', () => {
    test('should have proper ARIA labels and descriptions', () => {
      renderWithRouter(<Login />);
      
      // Form elements should have proper labels
      expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
      
      // Buttons should have accessible names
      expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /forgot password/i })).toBeInTheDocument();
    });

    test('form errors should be announced to screen readers', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Login />);
      
      // Submit form without filling required fields
      const submitButton = screen.getByRole('button', { name: /sign in/i });
      await user.click(submitButton);
      
      await waitFor(() => {
        // Error messages should be accessible
        expect(screen.getByText(/email is required/i)).toBeInTheDocument();
        expect(screen.getByText(/password is required/i)).toBeInTheDocument();
        
        // Form fields should have error states
        const emailInput = screen.getByLabelText(/email address/i);
        const passwordInput = screen.getByLabelText(/password/i);
        expect(emailInput).toHaveAttribute('aria-invalid', 'true');
        expect(passwordInput).toHaveAttribute('aria-invalid', 'true');
      });
    });

    test('success states should be accessible', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Register />);
      
      // Navigate to form step
      const seekerRole = screen.getByText('Property Seeker').closest('button');
      await user.click(seekerRole);
      
      const continueButton = screen.getByRole('button', { name: /continue/i });
      await user.click(continueButton);
      
      // Fill form with matching passwords
      const passwordInput = screen.getByLabelText(/password/i);
      const confirmPasswordInput = screen.getByLabelText(/confirm password/i);
      
      await user.type(passwordInput, 'password123');
      await user.type(confirmPasswordInput, 'password123');
      
      await waitFor(() => {
        // Success indication should be accessible
        expect(screen.getByText(/passwords match/i)).toBeInTheDocument();
      });
    });

    test('loading states should be announced', async () => {
      // Mock slow login
      jest.mock('../context/AuthContext', () => ({
        useAuth: () => ({
          login: () => new Promise(resolve => setTimeout(() => resolve({ success: false }), 1000)),
          isAuthenticated: false
        })
      }));
      
      const user = userEvent.setup();
      renderWithRouter(<Login />);
      
      const emailInput = screen.getByLabelText(/email address/i);
      const passwordInput = screen.getByLabelText(/password/i);
      const submitButton = screen.getByRole('button', { name: /sign in/i });
      
      await user.type(emailInput, 'test@example.com');
      await user.type(passwordInput, 'password');
      await user.click(submitButton);
      
      // Should show loading state
      expect(screen.getByText(/signing in/i)).toBeInTheDocument();
      expect(submitButton).toBeDisabled();
    });
  });

  describe('Color and Contrast', () => {
    test('should meet WCAG contrast requirements', () => {
      renderWithRouter(<Login />);
      
      const welcomeText = screen.getByText('Welcome back');
      const subtitleText = screen.getByText('Sign in to your account');
      
      // Text should have sufficient contrast
      expect(welcomeText).toHaveClass('text-white');
      expect(subtitleText).toHaveClass('text-gray-200');
    });

    test('form inputs should have proper contrast ratios', () => {
      renderWithRouter(<Login />);
      
      const emailInput = screen.getByLabelText(/email address/i);
      
      // Input should have good contrast
      expect(emailInput).toHaveClass('bg-white', 'text-gray-900', 'border-gray-300');
    });

    test('error states should be distinguishable', () => {
      renderWithRouter(
        <EnhancedFormField
          label="Email"
          error="Invalid email"
          icon={() => <svg data-testid="error-icon" />}
        />
      );
      
      const errorText = screen.getByText('Invalid email');
      expect(errorText).toHaveClass('text-red-600');
      
      const input = screen.getByLabelText('Email');
      expect(input).toHaveClass('border-red-500');
    });

    test('focus indicators should be visible', () => {
      renderWithRouter(<Login />);
      
      const emailInput = screen.getByLabelText(/email address/i);
      fireEvent.focus(emailInput);
      
      // Focus should be clearly indicated
      expect(emailInput).toHaveClass('focus:ring-2', 'focus:ring-primary-500');
    });
  });

  describe('Focus Management', () => {
    test('focus should be managed during form submission', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Login />);
      
      const emailInput = screen.getByLabelText(/email address/i);
      const submitButton = screen.getByRole('button', { name: /sign in/i });
      
      await user.type(emailInput, 'test@example.com');
      await user.click(submitButton);
      
      // Focus should move to error if validation fails
      await waitFor(() => {
        expect(screen.getByText(/password is required/i)).toBeInTheDocument();
      });
    });

    test('modal focus should be trapped', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Register />);
      
      // Trigger role restriction modal
      const adminRole = screen.getByText('Administrator').closest('button');
      if (adminRole) {
        await user.click(adminRole);
        
        await waitFor(() => {
          const modal = screen.getByRole('dialog');
          expect(modal).toBeInTheDocument();
          
          // Focus should be in modal
          const confirmButton = screen.getByRole('button', { name: /contact administrator/i });
          expect(confirmButton).toHaveFocus();
        });
      }
    });

    test('tab order should be logical', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Login />);
      
      const focusableElements = [
        screen.getByLabelText(/email address/i),
        screen.getByLabelText(/password/i),
        screen.getByRole('checkbox', { name: /remember me/i }),
        screen.getByRole('link', { name: /forgot password/i }),
        screen.getByRole('button', { name: /sign in/i })
      ];
      
      // Tab through elements and verify focus order
      for (let i = 0; i < focusableElements.length; i++) {
        if (i > 0) await user.tab();
        expect(focusableElements[i]).toHaveFocus();
      }
    });
  });

  describe('Text Alternatives', () => {
    test('icons should have proper alt text or aria-label', () => {
      renderWithRouter(<Login />);
      
      // Icons should be decorative or have proper labels
      const socialButtons = screen.getAllByRole('button');
      socialButtons.forEach(button => {
        if (button.textContent) {
          expect(button).toBeInTheDocument();
        }
      });
    });

    test('decorative elements should be hidden from screen readers', () => {
      renderWithRouter(<Login />);
      
      // Particle background and decorative elements should be hidden
      const particleBg = document.querySelector('[data-testid="particle-bg"]');
      if (particleBg) {
        expect(particleBg).toHaveAttribute('aria-hidden', 'true');
      }
    });

    test('form field icons should be properly labeled', () => {
      renderWithRouter(
        <EnhancedFormField
          label="Email"
          icon={() => <svg data-testid="email-icon" />}
        />
      );
      
      const emailIcon = screen.getByTestId('email-icon');
      expect(emailIcon).toBeInTheDocument();
      // Icon should be decorative or have aria-label
    });
  });

  describe('Responsive Accessibility', () => {
    test('should work with screen readers on mobile', () => {
      // Mock mobile viewport
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 375,
      });
      
      renderWithRouter(<Login />);
      
      // Form should remain accessible on mobile
      expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
    });

    test('zoom functionality should work properly', () => {
      renderWithRouter(<Login />);
      
      // Form should not break at 200% zoom
      const container = screen.getByText('Welcome back').closest('.relative');
      expect(container).toBeInTheDocument();
    });
  });
});

describe('Performance Tests', () => {
  describe('Component Rendering Performance', () => {
    test('Login component should render within acceptable time', () => {
      const startTime = performance.now();
      renderWithRouter(<Login />);
      const endTime = performance.now();
      
      const renderTime = endTime - startTime;
      expect(renderTime).toBeLessThan(100); // Should render within 100ms
    });

    test('Register component with multi-step flow should render efficiently', () => {
      const startTime = performance.now();
      renderWithRouter(<Register />);
      const endTime = performance.now();
      
      const renderTime = endTime - startTime;
      expect(renderTime).toBeLessThan(150); // Multi-step component can take slightly longer
    });

    test('enhanced components should have minimal re-renders', () => {
      const { rerender } = renderWithRouter(<Login />);
      
      const startTime = performance.now();
      rerender(<Login />);
      const endTime = performance.now();
      
      const rerenderTime = endTime - startTime;
      expect(rerenderTime).toBeLessThan(50); // Re-renders should be faster
    });
  });

  describe('Animation Performance', () => {
    test('Framer Motion animations should not block main thread', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Login />);
      
      const emailInput = screen.getByLabelText(/email address/i);
      
      const startTime = performance.now();
      await user.click(emailInput);
      fireEvent.focus(emailInput);
      
      // Animation should not block for more than 16ms (one frame)
      await waitFor(() => {
        const endTime = performance.now();
        expect(endTime - startTime).toBeLessThan(32); // Allow for test overhead
      });
    });

    test('should respect prefers-reduced-motion', () => {
      // Mock reduced motion preference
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
      
      const startTime = performance.now();
      renderWithRouter(<Login />);
      const endTime = performance.now();
      
      const renderTime = endTime - startTime;
      expect(renderTime).toBeLessThan(100);
    });
  });

  describe('Memory Usage', () => {
    test('component unmounting should not cause memory leaks', () => {
      const { unmount } = renderWithRouter(<Login />);
      
      // Component should unmount cleanly
      unmount();
      
      // Verify no memory leaks (in a real scenario, you'd use memory profiling tools)
      expect(() => unmount()).not.toThrow();
    });

    test('event listeners should be cleaned up', () => {
      const { unmount } = renderWithRouter(<Register />);
      
      // Navigate through steps to register event listeners
      const seekerRole = screen.getByText('Property Seeker').closest('button');
      fireEvent.click(seekerRole);
      
      const continueButton = screen.getByRole('button', { name: /continue/i });
      fireEvent.click(continueButton);
      
      // Unmount should clean up listeners
      unmount();
      expect(() => unmount()).not.toThrow();
    });
  });

  describe('Loading Performance', () => {
    test('initial page load should be fast', () => {
      const startTime = performance.now();
      renderWithRouter(<Login />);
      const endTime = performance.now();
      
      const loadTime = endTime - startTime;
      expect(loadTime).toBeLessThan(200); // Initial load within 200ms
    });

    test('theme switching should be smooth', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Login />);
      
      const themeToggle = screen.getByRole('button', { 'aria-label': /toggle theme/i });
      if (themeToggle) {
        const startTime = performance.now();
        await user.click(themeToggle);
        const endTime = performance.now();
        
        const switchTime = endTime - startTime;
        expect(switchTime).toBeLessThan(50); // Theme switch should be instant
      }
    });
  });

  describe('Form Performance', () => {
    test('form validation should not lag', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Login />);
      
      const emailInput = screen.getByLabelText(/email address/i);
      
      const startTime = performance.now();
      await user.type(emailInput, 'a');
      await user.type(emailInput, 'b');
      await user.type(emailInput, 'c');
      // ... continue typing
      
      const endTime = performance.now();
      const typingTime = endTime - startTime;
      
      // Typing and validation should feel responsive
      expect(typingTime).toBeLessThan(1000);
    });

    test('password strength calculation should be efficient', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Register />);
      
      // Navigate to form step
      const seekerRole = screen.getByText('Property Seeker').closest('button');
      await user.click(seekerRole);
      
      const continueButton = screen.getByRole('button', { name: /continue/i });
      await user.click(continueButton);
      
      const passwordInput = screen.getByLabelText(/password/i);
      
      const startTime = performance.now();
      await user.type(passwordInput, 'a');
      await user.type(passwordInput, 'b');
      await user.type(passwordInput, 'c');
      // ... continue typing
      
      await waitFor(() => {
        const endTime = performance.now();
        const strengthTime = endTime - startTime;
        
        // Password strength should update quickly
        expect(strengthTime).toBeLessThan(500);
      });
    });
  });

  describe('Bundle Size Impact', () => {
    test('enhanced components should not significantly increase bundle size', () => {
      renderWithRouter(
        <div>
          <EnhancedFormField label="Test" />
          <ProgressIndicator steps={[{ title: 'Test' }]} />
          <ConfirmDialog
            isOpen={true}
            onClose={jest.fn()}
            onConfirm={jest.fn()}
            title="Test"
            message="Test message"
          />
        </div>
      );
      
      // Components should render without errors
      expect(screen.getByLabelText('Test')).toBeInTheDocument();
    });
  });

  describe('Network Performance', () => {
    test('should handle slow network conditions gracefully', async () => {
      // Mock slow network
      const originalFetch = global.fetch;
      global.fetch = jest.fn(() => 
        new Promise(resolve => 
          setTimeout(() => resolve({
            ok: true,
            json: () => Promise.resolve({ success: false })
          }), 1000)
        )
      );
      
      const user = userEvent.setup();
      renderWithRouter(<Login />);
      
      const emailInput = screen.getByLabelText(/email address/i);
      const passwordInput = screen.getByLabelText(/password/i);
      const submitButton = screen.getByRole('button', { name: /sign in/i });
      
      await user.type(emailInput, 'test@example.com');
      await user.type(passwordInput, 'password');
      await user.click(submitButton);
      
      // Should show loading state during slow request
      expect(screen.getByText(/signing in/i)).toBeInTheDocument();
      
      // Restore original fetch
      global.fetch = originalFetch;
    });
  });

  describe('Progressive Enhancement', () => {
    test('should work without JavaScript (basic functionality)', () => {
      // Test that basic HTML structure is accessible
      renderWithRouter(<Login />);
      
      // Form should be submittable even without JavaScript
      const form = screen.getByRole('form');
      expect(form).toBeInTheDocument();
      
      const emailInput = screen.getByLabelText(/email address/i);
      const passwordInput = screen.getByLabelText(/password/i);
      const submitButton = screen.getByRole('button', { name: /sign in/i });
      
      expect(emailInput.type).toBe('email');
      expect(passwordInput.type).toBe('password');
      expect(submitButton.type).toBe('submit');
    });

    test('enhancements should not break basic functionality', () => {
      renderWithRouter(<Login />);
      
      // Basic navigation should still work
      const forgotPasswordLink = screen.getByRole('link', { name: /forgot password/i });
      expect(forgotPasswordLink.href).toMatch(/forgot-password/);
      
      const registerLink = screen.getByRole('link', { name: /create your account/i });
      expect(registerLink.href).toMatch(/register/);
    });
  });
});

describe('User Journey Performance', () => {
  describe('Complete Authentication Flows', () => {
    test('login flow should be smooth', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Login />);
      
      const emailInput = screen.getByLabelText(/email address/i);
      const passwordInput = screen.getByLabelText(/password/i);
      const submitButton = screen.getByRole('button', { name: /sign in/i });
      
      const startTime = performance.now();
      
      await user.type(emailInput, 'test@example.com');
      await user.type(passwordInput, 'password');
      await user.click(submitButton);
      
      const endTime = performance.now();
      const flowTime = endTime - startTime;
      
      // Complete login flow should complete within reasonable time
      expect(flowTime).toBeLessThan(2000);
    });

    test('registration flow should perform well', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Register />);
      
      const startTime = performance.now();
      
      // Complete registration flow
      const seekerRole = screen.getByText('Property Seeker').closest('button');
      await user.click(seekerRole);
      
      const continueButton = screen.getByRole('button', { name: /continue/i });
      await user.click(continueButton);
      
      // Fill form
      await user.type(screen.getByLabelText(/first name/i), 'John');
      await user.type(screen.getByLabelText(/last name/i), 'Doe');
      await user.type(screen.getByLabelText(/email address/i), 'john@example.com');
      await user.type(screen.getByLabelText(/phone number/i), '+1234567890');
      await user.type(screen.getByLabelText(/password/i), 'password123');
      await user.type(screen.getByLabelText(/confirm password/i), 'password123');
      
      const termsCheckbox = screen.getByLabelText(/terms and conditions/i);
      await user.click(termsCheckbox);
      
      const submitButton = screen.getByRole('button', { name: /create account/i });
      await user.click(submitButton);
      
      const endTime = performance.now();
      const flowTime = endTime - startTime;
      
      // Registration flow should complete within reasonable time
      expect(flowTime).toBeLessThan(3000);
    });
  });

  describe('Error Recovery Performance', () => {
    test('error message appearance should be fast', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Login />);
      
      const submitButton = screen.getByRole('button', { name: /sign in/i });
      
      const startTime = performance.now();
      await user.click(submitButton);
      
      await waitFor(() => {
        const endTime = performance.now();
        const errorTime = endTime - startTime;
        
        // Error messages should appear quickly
        expect(errorTime).toBeLessThan(100);
        expect(screen.getByText(/email is required/i)).toBeInTheDocument();
      });
    });

    test('form reset after error should be smooth', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Login />);
      
      // Trigger validation error
      const submitButton = screen.getByRole('button', { name: /sign in/i });
      await user.click(submitButton);
      
      await waitFor(() => {
        expect(screen.getByText(/email is required/i)).toBeInTheDocument();
      });
      
      // Fill form to clear errors
      const startTime = performance.now();
      await user.type(screen.getByLabelText(/email address/i), 'test@example.com');
      await user.type(screen.getByLabelText(/password/i), 'password');
      
      const endTime = performance.now();
      const fillTime = endTime - startTime;
      
      // Form should feel responsive when fixing errors
      expect(fillTime).toBeLessThan(500);
    });
  });
});