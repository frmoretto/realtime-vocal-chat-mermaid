// Navigation configuration for next-intl middleware

export const locales = ['en'] as const;
export const localePrefix = 'as-needed';

// Define available routes
export const routes = {
  home: '/',
  seller: '/seller',
  buyer: '/buyer'
} as const;

// Define path patterns
export const pathPatterns = {
  home: '/',
  seller: '/seller',
  buyer: '/buyer'
} as const;

// Get locale-specific paths
export function getPath(path: string, locale: string) {
  return `/${locale}${path}`; // Always add prefix
}

// Helper to check if the current path is a role page
export function isRolePage(path: string) {
  return path.startsWith('/seller') || path.startsWith('/buyer');
}

// Helper to get the role from the path
export function getRoleFromPath(path: string) {
  if (path.startsWith('/seller')) return 'seller';
  if (path.startsWith('/buyer')) return 'buyer';
  return null;
}