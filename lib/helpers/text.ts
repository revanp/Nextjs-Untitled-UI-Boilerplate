/**
 * Text formatter helpers
 */

/**
 * Capitalize first letter of string
 */
export const capitalize = (str: string): string => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Capitalize first letter of each word
 */
export const capitalizeWords = (str: string): string => {
  if (!str) return '';
  return str
    .split(' ')
    .map((word) => capitalize(word))
    .join(' ');
};

/**
 * Truncate string to specified length with ellipsis
 */
export const truncate = (str: string, length: number, suffix: string = '...'): string => {
  if (!str || str.length <= length) return str;
  return str.slice(0, length) + suffix;
};

/**
 * Remove HTML tags from string
 */
export const stripHtml = (html: string): string => {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, '');
};

/**
 * Convert string to slug (URL-friendly)
 */
export const slugify = (str: string): string => {
  if (!str) return '';
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
};

/**
 * Convert camelCase to kebab-case
 */
export const camelToKebab = (str: string): string => {
  if (!str) return '';
  return str.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, '$1-$2').toLowerCase();
};

/**
 * Convert kebab-case to camelCase
 */
export const kebabToCamel = (str: string): string => {
  if (!str) return '';
  return str.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
};

/**
 * Convert snake_case to camelCase
 */
export const snakeToCamel = (str: string): string => {
  if (!str) return '';
  return str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
};

/**
 * Mask sensitive information (e.g., email, phone)
 */
export const maskString = (
  str: string,
  visibleStart: number = 2,
  visibleEnd: number = 2,
  maskChar: string = '*'
): string => {
  if (!str || str.length <= visibleStart + visibleEnd) {
    return maskChar.repeat(str.length);
  }

  const start = str.slice(0, visibleStart);
  const end = str.slice(-visibleEnd);
  const masked = maskChar.repeat(str.length - visibleStart - visibleEnd);

  return start + masked + end;
};

/**
 * Mask email (e.g., "jo***@example.com")
 */
export const maskEmail = (email: string): string => {
  if (!email || !email.includes('@')) return email;

  const [localPart, domain] = email.split('@');
  const maskedLocal = maskString(localPart, 2, 0);
  return `${maskedLocal}@${domain}`;
};

/**
 * Mask phone number (e.g., "+62 *** *** 1234")
 */
export const maskPhone = (
  phone: string,
  countryCode: string = '+62',
  maskChar: string = '*'
): string => {
  if (!phone) return phone;

  const cleaned = phone.replace(/\D/g, '');
  const lastFour = cleaned.slice(-4);
  const masked = maskChar.repeat(Math.max(0, cleaned.length - 4));

  return `${countryCode} ${masked} ${lastFour}`.trim();
};

/**
 * Extract initials from name
 */
export const getInitials = (name: string, maxInitials: number = 2): string => {
  if (!name) return '';

  const words = name.trim().split(/\s+/);
  const initials = words
    .slice(0, maxInitials)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');

  return initials;
};

/**
 * Format phone number with country code
 */
export const formatPhoneNumber = (
  phone: string,
  countryCode: string = '+62',
  separator: string = ' '
): string => {
  if (!phone) return '';

  const cleaned = phone.replace(/\D/g, '');
  if (!cleaned) return phone;

  // Format: +62 812 3456 7890
  if (cleaned.length > 3) {
    const formatted = cleaned.match(/.{1,4}/g)?.join(separator) || cleaned;
    return `${countryCode} ${formatted}`;
  }

  return `${countryCode} ${cleaned}`;
};

