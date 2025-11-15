/**
 * Number formatter helpers
 */

type NumberInput = string | number;

/**
 * Format number with thousand separators
 */
export const formatNumber = (
  num: NumberInput,
  locale: string = 'id-ID',
  options?: Intl.NumberFormatOptions
): string => {
  const number = typeof num === 'string' ? parseFloat(num) : num;

  if (isNaN(number)) {
    return '0';
  }

  const defaultOptions: Intl.NumberFormatOptions = {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
    ...options,
  };

  return new Intl.NumberFormat(locale, defaultOptions).format(number);
};

/**
 * Format number with compact notation (e.g., 1.2K, 5M, 3.5B)
 */
export const formatNumberCompact = (
  num: NumberInput,
  locale: string = 'id-ID',
  decimals: number = 1
): string => {
  const number = typeof num === 'string' ? parseFloat(num) : num;

  if (isNaN(number)) {
    return '0';
  }

  return new Intl.NumberFormat(locale, {
    notation: 'compact',
    maximumFractionDigits: decimals,
  }).format(number);
};

/**
 * Format number as percentage
 */
export const formatPercentage = (
  num: NumberInput,
  decimals: number = 0,
  locale: string = 'id-ID'
): string => {
  const number = typeof num === 'string' ? parseFloat(num) : num;

  if (isNaN(number)) {
    return '0%';
  }

  return new Intl.NumberFormat(locale, {
    style: 'percent',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(number / 100);
};

/**
 * Format number with leading zeros
 */
export const formatWithLeadingZeros = (num: NumberInput, length: number): string => {
  const number = typeof num === 'string' ? parseInt(num, 10) : Math.floor(num);

  if (isNaN(number)) {
    return '0'.repeat(length);
  }

  return number.toString().padStart(length, '0');
};

/**
 * Format file size (bytes to KB, MB, GB, etc.)
 */
export const formatFileSize = (bytes: NumberInput, decimals: number = 2): string => {
  const size = typeof bytes === 'string' ? parseFloat(bytes) : bytes;

  if (isNaN(size) || size === 0) {
    return '0 Bytes';
  }

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB'];
  const i = Math.floor(Math.log(size) / Math.log(k));

  return `${parseFloat((size / Math.pow(k, i)).toFixed(decimals))} ${sizes[i]}`;
};

/**
 * Format duration in seconds to readable format (e.g., "1h 30m", "45s")
 */
export const formatDuration = (seconds: NumberInput): string => {
  const secs = typeof seconds === 'string' ? parseFloat(seconds) : seconds;

  if (isNaN(secs) || secs < 0) {
    return '0s';
  }

  const hours = Math.floor(secs / 3600);
  const minutes = Math.floor((secs % 3600) / 60);
  const secsRemaining = Math.floor(secs % 60);

  const parts: string[] = [];

  if (hours > 0) {
    parts.push(`${hours}h`);
  }
  if (minutes > 0) {
    parts.push(`${minutes}m`);
  }
  if (secsRemaining > 0 || parts.length === 0) {
    parts.push(`${secsRemaining}s`);
  }

  return parts.join(' ');
};

/**
 * Clamp number between min and max
 */
export const clamp = (num: NumberInput, min: number, max: number): number => {
  const number = typeof num === 'string' ? parseFloat(num) : num;

  if (isNaN(number)) {
    return min;
  }

  return Math.min(Math.max(number, min), max);
};

/**
 * Round number to specified decimal places
 */
export const roundTo = (num: NumberInput, decimals: number = 0): number => {
  const number = typeof num === 'string' ? parseFloat(num) : num;

  if (isNaN(number)) {
    return 0;
  }

  const factor = Math.pow(10, decimals);
  return Math.round(number * factor) / factor;
};

