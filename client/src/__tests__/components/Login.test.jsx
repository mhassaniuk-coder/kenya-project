// Login.test.jsx
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import Login from '../pages/auth/Login';

// Mock components
jest.mock('../components/common/Footer', () => () => <div data-testid="footer">Footer</div>);
jest.mock('../components/common/Header', () => () => <div data-testid="header">Header</div>);
jest.mock('../components/common/ParticleBackground', () => () => <div data-testid="particle-bg">Particle BG</div>);
jest.mock('../components/common/SocialLogin', () => () => <div data-testid="social-login">Social Login</div>);

const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('Login Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Component Rendering', () => {
    test('should render login form elements', () => {
      renderWithRouter(<Login />);
      
      expect(screen.getByText('Welcome back')).toBeInTheDocument();
      expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
    });

    test('should display feature showcase on larger screens', () => {
      renderWithRouter(<Login />);
      
      expect(screen.getByText('Manage Properties with Ease')).toBeInTheDocument();
      expect(screen.getByText('Complete Property Suite')).toBeInTheDocument();
      expect(screen.getByText('10K+')).toBeInTheDocument();
    });

    test('should show demo credentials info', () => {
      renderWithRouter(<Login />);
      
      expect(screen.getByText(/test credentials/i)).toBeInTheDocument();
      expect(screen.getByText(/test@gmail.com/i)).toBeInTheDocument();
    });
  });

  describe('Form Validation', () => {
    test('should show validation errors for empty fields', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Login />);
      
      const submitButton = screen.getByRole('button', { name: /sign in/i });
      await user.click(submitButton);
      
      await waitFor(() => {
        expect(screen.getByText(/email is required/i)).toBeInTheDocument();
        expect(screen.getByText(/password is required/i)).toBeInTheDocument();
      });
    });

    test('should show validation error for invalid email format', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Login />);
      
      const emailInput = screen.getByLabelText(/email address/i);
      await user.type(emailInput, 'invalid-email');
      
      const submitButton = screen.getByRole('button', { name: /sign in/i });
      await user.click(submitButton);
      
      await waitFor(() => {
        expect(screen.getByText(/invalid email address/i)).toBeInTheDocument();
      });
    });

    test('should show email suggestions when typing email domain', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Login />);
      
      const emailInput = screen.getByLabelText(/email address/i);
      await user.type(emailInput, 'test@');
      
      await waitFor(() => {
        expect(screen.getByText('gmail.com')).toBeInTheDocument();
        expect(screen.getByText('yahoo.com')).toBeInTheDocument();
        expect(screen.getByText('hotmail.com')).toBeInTheDocument();
      });
    });
  });

  describe('Password Visibility Toggle', () => {
    test('should toggle password visibility', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Login />);
      
      const passwordInput = screen.getByLabelText(/password/i);
      const toggleButton = screen.getByRole('button', { 'aria-label': /show password/i });
      
      expect(passwordInput.type).toBe('password');
      
      await user.click(toggleButton);
      expect(passwordInput.type).toBe('text');
      
      await user.click(toggleButton);
      expect(passwordInput.type).toBe('password');
    });
  });

  describe('Account Lockout Protection', () => {
    test('should handle login attempts and account lockout', async () => {
      const mockLogin = jest.fn().mockResolvedValue({ success: false });
      jest.mock('../context/AuthContext', () => ({
        useAuth: () => ({
          login: mockLogin,
          isAuthenticated: false
        })
      }));
      
      const user = userEvent.setup();
      renderWithRouter(<Login />);
      
      const emailInput = screen.getByLabelText(/email address/i);
      const passwordInput = screen.getByLabelText(/password/i);
      const submitButton = screen.getByRole('button', { name: /sign in/i });
      
      // Simulate 5 failed login attempts
      for (let i = 0; i < 5; i++) {
        await user.type(emailInput, 'test@example.com');
        await user.type(passwordInput, 'wrongpassword');
        await user.click(submitButton);
      }
      
      await waitFor(() => {
        expect(screen.getByText(/account temporarily locked/i)).toBeInTheDocument();
      });
    });
  });

  describe('Social Login Integration', () => {
    test('should handle Google social login', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Login />);
      
      const googleButton = screen.getByRole('button', { name: /google/i });
      await user.click(googleButton);
      
      // Should trigger Google OAuth flow (mocked)
      expect(googleButton).toBeEnabled();
    });

    test('should handle Facebook social login', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Login />);
      
      const facebookButton = screen.getByRole('button', { name: /facebook/i });
      await user.click(facebookButton);
      
      // Should trigger Facebook OAuth flow (mocked)
      expect(facebookButton).toBeEnabled();
    });
  });

  describe('Navigation Links', () => {
    test('should link to register page', () => {
      renderWithRouter(<Login />);
      
      const registerLink = screen.getByRole('link', { name: /create your account/i });
      expect(registerLink).toHaveAttribute('href', '/auth/register');
    });

    test('should link to forgot password page', () => {
      renderWithRouter(<Login />);
      
      const forgotPasswordLink = screen.getByRole('link', { name: /forgot password/i });
      expect(forgotPasswordLink).toHaveAttribute('href', '/auth/forgot-password');
    });
  });

  describe('Loading States', () => {
    test('should show loading state during form submission', async () => {
      const mockLogin = jest.fn().mockImplementation(() => new Promise(resolve => 
        setTimeout(() => resolve({ success: false }), 1000)
      ));
      
      jest.mock('../context/AuthContext', () => ({
        useAuth: () => ({
          login: mockLogin,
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
      
      expect(screen.getByText(/signing in/i)).toBeInTheDocument();
      expect(submitButton).toBeDisabled();
    });
  });

  describe('Responsive Design', () => {
    test('should adjust layout for mobile screens', () => {
      // Mock window.innerWidth for mobile testing
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 375,
      });
      
      renderWithRouter(<Login />);
      
      // Mobile layout should hide feature showcase
      expect(screen.queryByText(/manage properties with ease/i)).not.toBeInTheDocument();
    });
  });

  describe('Theme Consistency', () => {
    test('should apply correct theme classes in light mode', () => {
      renderWithRouter(<Login />);
      
      const loginCard = screen.getByRole('main').closest('.relative');
      expect(loginCard).toHaveClass('theme-bg-elevated');
    });

    test('should adjust text colors for theme visibility', () => {
      renderWithRouter(<Login />);
      
      const welcomeText = screen.getByText('Welcome back');
      expect(welcomeText).toHaveClass('theme-text-inverse');
    });
  });

  describe('Accessibility', () => {
    test('should have proper ARIA labels for form elements', () => {
      renderWithRouter(<Login />);
      
      expect(screen.getByLabelText(/email address/i)).toHaveAttribute('aria-required', 'true');
      expect(screen.getByLabelText(/password/i)).toHaveAttribute('aria-required', 'true');
    });

    test('should be keyboard navigable', async () => {
      const user = userEvent.setup();
      renderWithRouter(<Login />);
      
      // Test tab navigation through form elements
      await user.tab();
      expect(screen.getByLabelText(/email address/i)).toHaveFocus();
      
      await user.tab();
      expect(screen.getByLabelText(/password/i)).toHaveFocus();
      
      await user.tab();
      expect(screen.getByRole('button', { name: /sign in/i })).toHaveFocus();
    });

    test('should support reduced motion preferences', () => {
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
      
      renderWithRouter(<Login />);
      
      // Component should still render correctly with reduced motion
      expect(screen.getByText('Welcome back')).toBeInTheDocument();
    });
  });

  describe('Error Handling', () => {
    test('should handle network errors gracefully', async () => {
      const mockLogin = jest.fn().mockRejectedValue(new Error('Network error'));
      
      jest.mock('../context/AuthContext', () => ({
        useAuth: () => ({
          login: mockLogin,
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
      
      await waitFor(() => {
        expect(screen.getByText(/login failed/i)).toBeInTheDocument();
      });
    });
  });
});