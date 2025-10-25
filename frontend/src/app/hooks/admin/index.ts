// Export all admin hooks
export { default as useAdminProducts } from './useAdminProducts';
export { default as useAdminOrders } from './useAdminOrders';
export { default as useAdminUsers } from './useAdminUsers';
export { default as useAdminDashboard } from './useAdminDashboard';

// Export types
export type { AdminProductsHook } from './useAdminProducts';
export type { AdminOrdersHook, Order, OrderItem } from './useAdminOrders';
export type { AdminUsersHook, User } from './useAdminUsers';
export type { AdminDashboardHook, AdminStats } from './useAdminDashboard';