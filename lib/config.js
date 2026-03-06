// Global configuration for InvestConnect

export const APP_CONFIG = {
  APP_NAME: "InvestConnect",
  APP_VERSION: "1.0.0",
  SUPPORT_EMAIL: "support@investconnect.com",
  SUPPORT_PHONE: "+91-XXXXX-XXXXX",
};

export const USER_ROLES = {
  ADMIN: "admin",
  INVESTOR: "Investor",
  ENTREPRENEUR: "Entrepreneur",
  BANKER: "Banker",
  ADVISOR: "BusinessAdvisor",
};

export const ROLE_PATHS = {
  admin: "/admin",
  Investor: "/Investor",
  Entrepreneur: "/Entrepreneur",
  Banker: "/Banker",
  BusinessAdvisor: "/BusinessAdvisor",
};

export const PUBLIC_ROUTES = [
  "/",
  "/login",
  "/signup",
  "/forgotpassword",
  "/verify-email",
  "/maintenance",
];

export const INVESTMENT_STAGES = [
  "Seed",
  "Pre-Series A",
  "Series A",
  "Series B",
  "Series C",
  "Growth",
];

export const INDUSTRIES = [
  "Technology",
  "Healthcare",
  "Finance",
  "E-commerce",
  "Education",
  "Agriculture",
  "Energy",
  "Manufacturing",
  "Real Estate",
  "Other",
];

export const LOAN_TYPES = [
  "Business Loan",
  "Working Capital",
  "Equipment Finance",
  "Expansion Loan",
  "Term Loan",
];

export const ADVISOR_SERVICES = [
  "Business Strategy",
  "Financial Planning",
  "Legal Consultation",
  "Marketing Strategy",
  "Operations",
  "Human Resources",
];

export const STATUS_TYPES = {
  ACTIVE: "Active",
  INACTIVE: "Inactive",
  PENDING: "Pending",
  COMPLETED: "Completed",
  DRAFT: "Draft",
  IN_PROGRESS: "In Progress",
  APPROVED: "Approved",
  REJECTED: "Rejected",
};

export const PRIORITY_LEVELS = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
  CRITICAL: "Critical",
};

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/api/auth/login",
    SIGNUP: "/api/auth/signup",
    LOGOUT: "/api/auth/logout",
  },
  USERS: {
    GET_ALL: "/api/users",
    GET_ONE: (id) => `/api/users/${id}`,
    UPDATE: (id) => `/api/users/${id}`,
  },
  STARTUPS: {
    GET_ALL: "/api/startups",
    CREATE: "/api/startups",
  },
  INVESTMENTS: {
    GET_ALL: "/api/investments",
    CREATE: "/api/investments",
  },
  LOANS: {
    GET_ALL: "/api/loans",
    CREATE: "/api/loans",
  },
  MEETINGS: {
    GET_ALL: "/api/meetings",
    CREATE: "/api/meetings",
  },
};

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
};

export const VALIDATION_RULES = {
  PASSWORD_MIN_LENGTH: 8,
  PASSWORD_REGEX:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
  PHONE_REGEX: /^[0-9]{10}$/,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
};

export const MESSAGES = {
  SUCCESS: {
    LOGIN: "Login successful!",
    SIGNUP: "Account created successfully!",
    UPDATE: "Profile updated successfully!",
    DELETE: "Item deleted successfully!",
  },
  ERROR: {
    INVALID_EMAIL: "Invalid email address",
    INVALID_PASSWORD: "Password must be at least 8 characters",
    USER_NOT_FOUND: "User not found",
    UNAUTHORIZED: "Unauthorized access",
    SERVER_ERROR: "Something went wrong. Please try again.",
  },
};
