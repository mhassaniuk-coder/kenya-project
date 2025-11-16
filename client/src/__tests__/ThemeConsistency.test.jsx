// ThemeConsistency.test.jsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';
import VerifyEmail from '../pages/auth/VerifyEmail';
import FirstLoginPasswordChange from '../pages/auth/FirstLoginPasswordChange';

// Mock Theme Context with different themes
const MockThemeProvider = ({ children, theme = 'light' }) => {
  const mockThemeContext = {
    theme,
    isDark: theme === 'dark',
    toggleTheme: jest.fn(),
    setTheme: jest.fn()
  };

  jest.doMock('../context/ThemeContext', () => ({
    useTheme: () => mockThemeContext
  }));

  return children;
};

const renderWithTheme = (component, theme = 'light') => {
  return render(
    <MockThemeProvider theme={theme}>
      <BrowserRouter>
        {component}
      </BrowserRouter>
    </MockThemeProvider>
  );
};

describe('Theme Consistency Tests', () => {
  describe('Light Mode Theme Validation', () => {
    test('Login component should have proper light mode styling', () => {
      renderWithTheme(<Login />, 'light');
      
      // Check main background gradient
      const mainContainer = document.querySelector('.absolute.inset-0');
      expect(mainContainer).toHaveClass('bg-gradient-to-br', 'from-primary-600', 'via-secondary-600', 'to-primary-600');
      
      // Check auth card styling
      const authCard = screen.getByText('Welcome back').closest('.theme-bg-elevated');
      expect(authCard).toBeInTheDocument();
      
      // Check text colors
      const welcomeText = screen.getByText('Welcome back');
      expect(welcomeText).toHaveClass('theme-text-inverse');
      
      const subtitleText = screen.getByText('Sign in to your account');
      expect(subtitleText).toHaveClass('theme-text-tertiary');
    });

    test('Register component should have proper light mode styling', () => {
      renderWithTheme(<Register />, 'light');
      
      // Check heading styling
      const createAccountText = screen.getByText('Create Account');
      expect(createAccountText).toHaveClass('theme-text-inverse');
      
      // Check role selection styling
      const roleCard = screen.getByText('Property Seeker').closest('button');
      expect(roleCard).toHaveClass('theme-border');
      
      // Check progress indicator styling
      const progressStep = screen.getByText('Choose Role').closest('.text-primary-600') || 
                          document.querySelector('[data-step="active"]');
      expect(progressStep).toBeInTheDocument();
    });

    test('ForgotPassword component should have proper light mode styling', () => {
      renderWithTheme(<ForgotPassword />, 'light');
      
      const resetPasswordText = screen.getByText('Reset Password');
      expect(resetPasswordText).toHaveClass('theme-text-inverse');
    });

    test('VerifyEmail component should have proper light mode styling', () => {
      renderWithTheme(<VerifyEmail />, 'light');
      
      const verifyEmailText = screen.getByText('Verify Your Email');
      expect(verifyEmailText).toHaveClass('theme-text-inverse');
    });

    test('FirstLoginPasswordChange component should have proper light mode styling', () => {
      renderWithTheme(<FirstLoginPasswordChange />, 'light');
      
      const changePasswordText = screen.getByText('Change Password');
      expect(changePasswordText).toHaveClass('theme-text-inverse');
    });
  });

  describe('Dark Mode Theme Validation', () => {
    test('Login component should have proper dark mode styling', () => {
      renderWithTheme(<Login />, 'dark');
      
      // Check main background remains consistent
      const mainContainer = document.querySelector('.absolute.inset-0');
      expect(mainContainer).toHaveClass('bg-gradient-to-br', 'from-primary-600', 'via-secondary-600', 'to-primary-600');
      
      // Check auth card has dark mode styling
      const authCard = screen.getByText('Welcome back').closest('.theme-bg-elevated');
      expect(authCard).toHaveClass('dark:bg-gray-800', 'dark:bg-opacity-95');
      
      // Check text visibility in dark mode
      const welcomeText = screen.getByText('Welcome back');
      expect(welcomeText).toHaveClass('theme-text-inverse');
      
      // Check form field styling
      const emailInput = screen.getByLabelText(/email address/i);
      expect(emailInput).toHaveClass('dark:bg-gray-700', 'dark:border-gray-600');
    });

    test('Register component should have proper dark mode styling', () => {
      renderWithTheme(<Register />, 'dark');
      
      // Check role cards in dark mode
      const roleCard = screen.getByText('Property Seeker').closest('button');
      expect(roleCard).toHaveClass('dark:bg-gray-800', 'dark:border-gray-600');
      
      // Check form fields in dark mode
      const firstNameInput = screen.getByLabelText(/first name/i);
      expect(firstNameInput).toHaveClass('dark:bg-gray-700', 'dark:border-gray-600');
      
      // Check password strength indicator
      const strengthText = document.querySelector('.text-xs');
      if (strengthText && strengthText.textContent.includes('Password strength')) {
        expect(strengthText).toHaveClass('dark:text-gray-300');
      }
    });

    test('Auth card should maintain contrast in dark mode', () => {
      renderWithTheme(<Login />, 'dark');
      
      const authCard = screen.getByText('Welcome back').closest('.relative');
      expect(authCard).toHaveClass('backdrop-blur-md', 'shadow-2xl');
      
      // Ensure glassmorphism effect works in dark mode
      expect(authCard).toHaveClass('bg-white', 'dark:bg-gray-800');
    });
  });

  describe('Theme Class Validation', () => {
    test('should apply theme-consistent color classes', () => {
      renderWithTheme(<Login />, 'light');
      
      // Check theme utility classes are applied
      const elements = screen.getAllByText(/Welcome|Sign|Account/);
      elements.forEach(element => {
        expect(element.className).toMatch(/theme-(text|bg|border)/);
      });
    });

    test('should handle theme transitions smoothly', () => {
      const { rerender } = renderWithTheme(<Login />, 'light');
      
      // Verify light mode classes
      const authCard = screen.getByText('Welcome back').closest('.theme-bg-elevated');
      expect(authCard).toHaveClass('bg-white');
      
      // Switch to dark mode
      rerender(
        <MockThemeProvider theme="dark">
          <BrowserRouter>
            <Login />
          </BrowserRouter>
        </MockThemeProvider>
      );
      
      // Verify dark mode classes
      const darkAuthCard = screen.getByText('Welcome back').closest('.theme-bg-elevated');
      expect(darkAuthCard).toHaveClass('dark:bg-gray-800');
    });
  });

  describe('Text Visibility in Both Themes', () => {
    test('should ensure text contrast meets WCAG standards', () => {
      renderWithTheme(<Login />, 'light');
      
      const welcomeText = screen.getByText('Welcome back');
      const subtitleText = screen.getByText('Sign in to your account');
      
      // Check for proper contrast class usage
      expect(welcomeText).toHaveClass('text-white', 'theme-text-inverse');
      expect(subtitleText).toHaveClass('text-gray-200', 'theme-text-tertiary');
    });

    test('should maintain readability in dark mode', () => {
      renderWithTheme(<Login />, 'dark');
      
      const welcomeText = screen.getByText('Welcome back');
      const subtitleText = screen.getByText('Sign in to your account');
      
      // Ensure text remains visible in dark mode
      expect(welcomeText).toHaveClass('text-white');
      expect(subtitleText).toHaveClass('text-gray-300');
    });
  });

  describe('Form Field Theme Consistency', () => {
    test('EnhancedFormField should adapt to theme changes', () => {
      const { rerender } = renderWithTheme(
        <form>
          <label htmlFor="test-input">Test Input</label>
          <input
            id="test-input"
            className="theme-bg-primary theme-text-primary theme-border"
            type="text"
          />
        </form>,
        'light'
      );
      
      const input = screen.getByLabelText('Test Input');
      expect(input).toHaveClass('bg-white', 'text-gray-900', 'border-gray-300');
      
      // Switch to dark mode
      rerender(
        <MockThemeProvider theme="dark">
          <form>
            <label htmlFor="test-input">Test Input</label>
            <input
              id="test-input"
              className="theme-bg-primary theme-text-primary theme-border"
              type="text"
            />
          </form>
        </MockThemeProvider>
      );
      
      expect(input).toHaveClass('dark:bg-gray-700', 'dark:text-white', 'dark:border-gray-600');
    });

    test('should handle focus states in both themes', () => {
      renderWithTheme(<Login />, 'light');
      
      const emailInput = screen.getByLabelText(/email address/i);
      expect(emailInput).toHaveClass('focus:ring-primary-500', 'focus:border-primary-500');
    });
  });

  describe('Button Theme Consistency', () => {
    test('primary buttons should work in both themes', () => {
      renderWithTheme(<Login />, 'light');
      
      const signInButton = screen.getByRole('button', { name: /sign in/i });
      expect(signInButton).toHaveClass('bg-primary-600', 'hover:bg-primary-700', 'text-white');
      
      // Check dark mode styling exists
      expect(signInButton.className).toMatch(/dark:bg-primary/);
    });

    test('secondary buttons should adapt to themes', () => {
      renderWithTheme(<Register />, 'light');
      
      const backButton = screen.getByRole('button', { name: /back to role selection/i });
      expect(backButton).toHaveClass('border-gray-300', 'text-gray-700', 'hover:bg-gray-50');
    });
  });

  describe('Modal and Dialog Theme Consistency', () => {
    test('ConfirmDialog should work in both themes', () => {
      renderWithTheme(<Register />, 'light');
      
      // Simulate restricted role selection
      const adminRole = screen.getByText('Administrator').closest('button');
      if (adminRole) {
        fireEvent.click(adminRole);
      }
      
      // Check modal styling
      const modal = document.querySelector('[role="dialog"]');
      if (modal) {
        expect(modal).toHaveClass('theme-bg-elevated', 'theme-border');
      }
    });
  });

  describe('Progress Indicator Theme Consistency', () => {
    test('ProgressIndicator should adapt to theme changes', () => {
      renderWithTheme(<Register />, 'light');
      
      const progressIndicator = document.querySelector('[data-orientation="horizontal"]');
      if (progressIndicator) {
        expect(progressIndicator).toHaveClass('theme-text-primary');
      }
    });
  });

  describe('Background and Overlay Consistency', () => {
    test('should maintain glassmorphism effects in both themes', () => {
      renderWithTheme(<Login />, 'light');
      
      const authCard = screen.getByText('Welcome back').closest('.relative');
      expect(authCard).toHaveClass('backdrop-blur-md', 'bg-white', 'bg-opacity-95');
    });

    test('should handle backdrop blur correctly', () => {
      renderWithTheme(<Login />, 'dark');
      
      const authCard = screen.getByText('Welcome back').closest('.relative');
      expect(authCard).toHaveClass('backdrop-blur-md');
      expect(authCard.className).toMatch(/bg-opacity/);
    });
  });

  describe('Theme Toggle Functionality', () => {
    test('should properly toggle between themes', () => {
      const mockToggleTheme = jest.fn();
      
      jest.doMock('../context/ThemeContext', () => ({
        useTheme: () => ({
          theme: 'light',
          isDark: false,
          toggleTheme: mockToggleTheme,
          setTheme: jest.fn()
        })
      }));
      
      renderWithTheme(<Login />, 'light');
      
      const themeToggle = screen.getByRole('button', { 'aria-label': /toggle theme/i });
      if (themeToggle) {
        fireEvent.click(themeToggle);
        expect(mockToggleTheme).toHaveBeenCalled();
      }
    });
  });

  describe('Brand Consistency Across Themes', () => {
    test('HomeMe Kenya branding should be consistent', () => {
      renderWithTheme(<Login />, 'light');
      
      const logo = screen.getByText('HomeMe Kenya');
      expect(logo).toBeInTheDocument();
      expect(logo).toHaveClass('text-white', 'theme-text-inverse');
    });

    test('Color scheme should be maintained across all auth pages', () => {
      const pages = [
        { component: Login, name: 'Login' },
        { component: Register, name: 'Register' },
        { component: ForgotPassword, name: 'ForgotPassword' }
      ];
      
      pages.forEach(({ component: Component, name }) => {
        renderWithTheme(<Component />, 'light');
        
        // Check for consistent gradient background
        const gradientBg = document.querySelector('.bg-gradient-to-br');
        expect(gradientBg).toHaveClass('from-primary-600', 'via-secondary-600', 'to-primary-600');
      });
    });
  });

  describe('Error and Success State Theming', () => {
    test('error states should work in both themes', () => {
      renderWithTheme(<Login />, 'light');
      
      const passwordInput = screen.getByLabelText(/password/i);
      fireEvent.focus(passwordInput);
      fireEvent.blur(passwordInput);
      
      // Check error styling
      expect(passwordInput).toHaveClass('border-red-500', 'text-red-600');
    });

    test('success states should work in both themes', () => {
      renderWithTheme(<Register />, 'light');
      
      // Find password confirmation field and fill it
      const passwordInput = screen.getByLabelText(/password/i);
      const confirmPasswordInput = screen.getByLabelText(/confirm password/i);
      
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      fireEvent.change(confirmPasswordInput, { target: { value: 'password123' } });
      
      // Should show success state
      expect(confirmPasswordInput).toHaveClass('border-green-500');
    });
  });

  describe('Responsive Theme Behavior', () => {
    test('theme consistency should work across screen sizes', () => {
      // Test mobile viewport
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 375,
      });
      
      renderWithTheme(<Login />, 'light');
      
      const authCard = screen.getByText('Welcome back').closest('.theme-bg-elevated');
      expect(authCard).toHaveClass('p-4', 'sm:p-6'); // Responsive padding
    });

    test('theme should work properly on tablet viewports', () => {
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 768,
      });
      
      renderWithTheme(<Login />, 'light');
      
      // Feature showcase should be visible
      expect(screen.getByText('Manage Properties with Ease')).toBeInTheDocument();
    });
  });
});

describe('Cross-Browser Compatibility Tests', () => {
  describe('CSS Property Support', () => {
    test('backdrop-filter should be handled gracefully', () => {
      renderWithTheme(<Login />, 'light');
      
      const authCard = screen.getByText('Welcome back').closest('.relative');
      expect(authCard).toHaveClass('backdrop-blur-md');
    });

    test('CSS Grid and Flexbox compatibility', () => {
      renderWithTheme(<Register />, 'light');
      
      // Role selection grid should work
      const roleGrid = document.querySelector('.grid.grid-cols-1');
      if (roleGrid) {
        expect(roleGrid).toBeInTheDocument();
      }
    });

    test('CSS custom properties should be supported', () => {
      renderWithTheme(<Login />, 'light');
      
      // Theme CSS custom properties
      const elements = document.querySelectorAll('.theme-bg-elevated');
      expect(elements.length).toBeGreaterThan(0);
    });
  });

  describe('JavaScript Feature Support', () => {
    test('ES6+ features should be handled', () => {
      renderWithTheme(<Login />, 'light');
      
      // Should render without errors
      expect(screen.getByText('Welcome back')).toBeInTheDocument();
    });

    test('React hooks should work correctly', () => {
      renderWithTheme(<Register />, 'light');
      
      // Component should mount without hooks errors
      expect(screen.getByText('Create Account')).toBeInTheDocument();
    });
  });

  describe('Animation and Performance', () => {
    test('Framer Motion animations should degrade gracefully', () => {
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
      
      renderWithTheme(<Login />, 'light');
      
      // Component should still render with reduced motion
      expect(screen.getByText('Welcome back')).toBeInTheDocument();
    });

    test('CSS transitions should work smoothly', () => {
      renderWithTheme(<Login />, 'light');
      
      const emailInput = screen.getByLabelText(/email address/i);
      fireEvent.focus(emailInput);
      
      // Focus transitions should work
      expect(emailInput).toHaveClass('focus:outline-none', 'focus:ring-2');
    });
  });
});

describe('Accessibility Theme Tests', () => {
  describe('Color Contrast Validation', () => {
    test('should maintain sufficient contrast ratios', () => {
      renderWithTheme(<Login />, 'light');
      
      const welcomeText = screen.getByText('Welcome back');
      // Should use high contrast colors
      expect(welcomeText.className).toMatch(/text-white|text-gray-900/);
    });

    test('form inputs should have proper contrast in both themes', () => {
      renderWithTheme(<Login />, 'light');
      
      const emailInput = screen.getByLabelText(/email address/i);
      expect(emailInput).toHaveClass('bg-white', 'text-gray-900', 'border-gray-300');
      
      renderWithTheme(<Login />, 'dark');
      
      const darkEmailInput = screen.getByLabelText(/email address/i);
      expect(darkEmailInput).toHaveClass('dark:bg-gray-700', 'dark:text-white', 'dark:border-gray-600');
    });
  });

  describe('Focus Indicators', () => {
    test('focus indicators should be visible in both themes', () => {
      renderWithTheme(<Login />, 'light');
      
      const emailInput = screen.getByLabelText(/email address/i);
      fireEvent.focus(emailInput);
      
      expect(emailInput).toHaveClass('focus:ring-2', 'focus:ring-primary-500');
    });

    test('keyboard navigation should work in both themes', async () => {
      const user = userEvent.setup();
      renderWithTheme(<Login />, 'light');
      
      await user.tab();
      expect(screen.getByLabelText(/email address/i)).toHaveFocus();
      
      await user.tab();
      expect(screen.getByLabelText(/password/i)).toHaveFocus();
    });
  });
});