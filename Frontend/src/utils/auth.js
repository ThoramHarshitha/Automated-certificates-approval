/**
 * Authentication utility functions
 * Simple and clean helpers for auth operations
 */

/**
 * Get JWT token from localStorage
 * @returns {string|null} Token or null if not found
 */
export const getToken = () => {
  return localStorage.getItem('token');
};

/**
 * Get user role from localStorage
 * @returns {string|null} User role or null if not found
 */
export const getUserRole = () => {
  const user = localStorage.getItem('user');
  if (user) {
    try {
      const parsedUser = JSON.parse(user);
      return parsedUser.role || null;
    } catch (error) {
      return null;
    }
  }
  return null;
};

/**
 * Get user object from localStorage
 * @returns {object|null} User object or null if not found
 */
export const getUser = () => {
  const user = localStorage.getItem('user');
  if (user) {
    try {
      return JSON.parse(user);
    } catch (error) {
      return null;
    }
  }
  return null;
};

/**
 * Check if user is authenticated
 * @returns {boolean} True if token exists
 */
export const isAuthenticated = () => {
  return !!getToken();
};

/**
 * Logout user - clear localStorage and redirect to login
 */
export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  localStorage.removeItem('role');
  localStorage.removeItem('userRole');
  window.location.href = '/login';
};

