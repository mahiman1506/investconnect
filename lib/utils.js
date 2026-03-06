// Utility functions for InvestConnect

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (date) => {
  return new Intl.DateTimeFormat("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date));
};

export const formatDateTime = (date) => {
  return new Intl.DateTimeFormat("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
};

export const truncateString = (str, length) => {
  return str?.length > length ? str.substring(0, length) + "..." : str;
};

export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validatePhone = (phone) => {
  const regex = /^[0-9]{10}$/;
  return regex.test(phone);
};

export const generateId = () => {
  return Math.random().toString(36).substr(2, 9);
};

export const getInitials = (name) => {
  return name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
};

export const roleToLabel = (role) => {
  const labels = {
    admin: "Administrator",
    Investor: "Investor",
    Entrepreneur: "Entrepreneur",
    Banker: "Banker",
    BusinessAdvisor: "Business Advisor",
  };
  return labels[role] || role;
};

export const statusColors = {
  Active: "bg-green-500/20 text-green-300",
  Inactive: "bg-red-500/20 text-red-300",
  Pending: "bg-yellow-500/20 text-yellow-300",
  Completed: "bg-blue-500/20 text-blue-300",
  Draft: "bg-gray-500/20 text-gray-300",
  "In Progress": "bg-purple-500/20 text-purple-300",
};

export const priorityColors = {
  High: "bg-red-500/20 text-red-300",
  Medium: "bg-yellow-500/20 text-yellow-300",
  Low: "bg-green-500/20 text-green-300",
};

export const getRoleBasedDashboardPath = (role) => {
  const paths = {
    admin: "/admin",
    Investor: "/Investor",
    Entrepreneur: "/Entrepreneur",
    Banker: "/Banker",
    BusinessAdvisor: "/BusinessAdvisor",
  };
  return paths[role] || "/";
};

export const calculatePercentage = (current, total) => {
  if (total === 0) return 0;
  return Math.round((current / total) * 100);
};

export const sortByDate = (array, dateKey) => {
  return [...array].sort((a, b) => new Date(b[dateKey]) - new Date(a[dateKey]));
};

export const groupByRole = (users) => {
  return users.reduce((acc, user) => {
    if (!acc[user.role]) {
      acc[user.role] = [];
    }
    acc[user.role].push(user);
    return acc;
  }, {});
};
