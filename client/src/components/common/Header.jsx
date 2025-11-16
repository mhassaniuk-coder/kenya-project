import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from './ThemeToggle';
import {
  HomeIcon,
  BuildingOfficeIcon,
  UserIcon,
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
  CogIcon,
  ArrowRightOnRectangleIcon
} from '@heroicons/react/24/outline';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsUserMenuOpen(false);
  };

  const getDashboardLink = () => {
    switch (user?.role) {
      case 'admin':
        return '/admin/dashboard';
      case 'agent':
      case 'landlord':
        return '/agent/dashboard';
      case 'tenant':
        return '/tenant/dashboard';
      default:
        return '/';
    }
  };

  const isActivePage = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="theme-header sticky top-0 z-40">
      <div className="container-base">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <BuildingOfficeIcon className="h-8 w-8 theme-text-primary transition-transform group-hover:scale-110" />
              <span className="text-xl font-bold theme-text-primary">
                HomeMe Kenya
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                isActivePage('/')
                  ? 'theme-text-primary theme-bg-primary'
                  : 'theme-text-secondary hover:theme-text-primary theme-bg-secondary hover:bg-opacity-50'
              }`}
            >
              <HomeIcon className="h-4 w-4" />
              <span>Home</span>
            </Link>
            
            <Link
              to="/properties"
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                isActivePage('/properties')
                  ? 'theme-text-primary theme-bg-primary'
                  : 'theme-text-secondary hover:theme-text-primary theme-bg-secondary hover:bg-opacity-50'
              }`}
            >
              <BuildingOfficeIcon className="h-4 w-4" />
              <span>Properties</span>
            </Link>
          </nav>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <ThemeToggle size="sm" />
            
            {isAuthenticated ? (
              <>
                {/* User Menu */}
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-2 p-2 theme-text-secondary hover:theme-text-primary theme-bg-secondary hover:bg-opacity-50 rounded-lg transition-colors"
                  >
                    <div className="h-8 w-8 theme-bg-primary theme-text-inverse rounded-full flex items-center justify-center">
                      {user?.firstName ? user.firstName.charAt(0).toUpperCase() : 'U'}
                    </div>
                    <span className="hidden md:block text-sm font-medium theme-text-primary">
                      {user?.firstName} {user?.lastName}
                    </span>
                    <ChevronDownIcon className="h-4 w-4" />
                  </button>

                  {/* User Dropdown */}
                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 theme-dropdown rounded-lg py-2 z-50">
                      <div className="px-4 py-2 border-b theme-border">
                        <p className="text-sm font-medium theme-text-primary">
                          {user?.firstName} {user?.lastName}
                        </p>
                        <p className="text-xs theme-text-tertiary capitalize">
                          {user?.role}
                        </p>
                      </div>
                      
                      <Link
                        to={getDashboardLink()}
                        className="theme-dropdown-item flex items-center space-x-2 px-4 py-2 text-sm"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <HomeIcon className="h-4 w-4" />
                        <span>Dashboard</span>
                      </Link>
                      
                      <Link
                        to="/profile"
                        className="theme-dropdown-item flex items-center space-x-2 px-4 py-2 text-sm"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <UserIcon className="h-4 w-4" />
                        <span>Profile</span>
                      </Link>
                      
                      <Link
                        to="/settings"
                        className="theme-dropdown-item flex items-center space-x-2 px-4 py-2 text-sm"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <CogIcon className="h-4 w-4" />
                        <span>Settings</span>
                      </Link>
                      
                      <div className="border-t theme-border mt-2 pt-2">
                        <button
                          onClick={handleLogout}
                          className="flex items-center space-x-2 px-4 py-2 text-sm theme-text-danger hover:theme-bg-secondary w-full text-left transition-colors"
                        >
                          <ArrowRightOnRectangleIcon className="h-4 w-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              /* Auth Buttons */
              <div className="flex items-center space-x-3">
                <Link
                  to="/auth/login"
                  className="px-4 py-2 text-sm font-medium theme-text-secondary hover:theme-text-primary transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/auth/register"
                  className="btn-primary btn-sm"
                >
                  Get Started
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 theme-text-secondary hover:theme-text-primary theme-bg-secondary hover:bg-opacity-50 rounded-lg transition-colors"
            >
              {isMenuOpen ? (
                <XMarkIcon className="h-5 w-5" />
              ) : (
                <Bars3Icon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t theme-border py-4">
            <nav className="flex flex-col space-y-2">
              <Link
                to="/"
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                  isActivePage('/')
                    ? 'theme-text-primary theme-bg-primary'
                    : 'theme-text-secondary hover:theme-text-primary theme-bg-secondary hover:bg-opacity-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                <HomeIcon className="h-4 w-4" />
                <span>Home</span>
              </Link>
              
              <Link
                to="/properties"
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                  isActivePage('/properties')
                    ? 'theme-text-primary theme-bg-primary'
                    : 'theme-text-secondary hover:theme-text-primary theme-bg-secondary hover:bg-opacity-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                <BuildingOfficeIcon className="h-4 w-4" />
                <span>Properties</span>
              </Link>

              {!isAuthenticated && (
                <div className="border-t theme-border pt-4 mt-4">
                  <Link
                    to="/auth/login"
                    className="block px-3 py-2 theme-text-secondary hover:theme-text-primary theme-bg-secondary hover:bg-opacity-50 rounded-lg transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/auth/register"
                    className="block px-3 py-2 theme-text-primary hover:theme-text-primary theme-bg-primary rounded-lg transition-colors mt-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;