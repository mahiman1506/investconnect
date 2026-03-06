// Redirect utilities for role-based navigation
import { useRouter } from "next/navigation";

/**
 * Get dashboard path based on user role
 * @param {string} role - User role (admin, Investor, Entrepreneur, Banker, BusinessAdvisor)
 * @returns {string} - Dashboard path
 */
export const getDashboardPath = (role) => {
  const dashboardMap = {
    admin: "/admin",
    Investor: "/Investor",
    Entrepreneur: "/Entrepreneur",
    Banker: "/Banker",
    BusinessAdvisor: "/BusinessAdvisor",
  };
  return dashboardMap[role] || "/";
};

/**
 * Custom hook for role-based redirects
 * @returns {object} - Router methods and current status
 */
export const useRoleRedirect = () => {
  const router = useRouter();

  return {
    /**
     * Redirect to dashboard based on role
     * @param {string} role - User role
     * @param {number} delay - Delay in milliseconds (default: 0)
     */
    redirectToDashboard: (role, delay = 0) => {
      const path = getDashboardPath(role);
      if (delay > 0) {
        setTimeout(() => router.push(path), delay);
      } else {
        router.push(path);
      }
    },

    /**
     * Redirect to login
     */
    redirectToLogin: () => {
      router.push("/login");
    },

    /**
     * Redirect to signup
     */
    redirectToSignup: () => {
      router.push("/signup");
    },

    /**
     * Redirect to home
     */
    redirectToHome: () => {
      router.push("/");
    },

    /**
     * Generic redirect
     * @param {string} path - Path to redirect to
     * @param {number} delay - Delay in milliseconds (default: 0)
     */
    redirect: (path, delay = 0) => {
      if (delay > 0) {
        setTimeout(() => router.push(path), delay);
      } else {
        router.push(path);
      }
    },
  };
};

/**
 * Get role display name
 * @param {string} role - User role
 * @returns {string} - Display name
 */
export const getRoleDisplayName = (role) => {
  const roleNames = {
    admin: "Administrator",
    Investor: "Investor",
    Entrepreneur: "Entrepreneur",
    Banker: "Banker",
    BusinessAdvisor: "Business Advisor",
  };
  return roleNames[role] || role;
};

/**
 * Check if user is admin
 * @param {string} role - User role
 * @returns {boolean}
 */
export const isAdmin = (role) => role === "admin";

/**
 * Check if user is investor
 * @param {string} role - User role
 * @returns {boolean}
 */
export const isInvestor = (role) => role === "Investor";

/**
 * Check if user is entrepreneur
 * @param {string} role - User role
 * @returns {boolean}
 */
export const isEntrepreneur = (role) => role === "Entrepreneur";

/**
 * Check if user is banker
 * @param {string} role - User role
 * @returns {boolean}
 */
export const isBanker = (role) => role === "Banker";

/**
 * Check if user is business advisor
 * @param {string} role - User role
 * @returns {boolean}
 */
export const isBusinessAdvisor = (role) => role === "BusinessAdvisor";
