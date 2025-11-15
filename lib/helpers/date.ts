/**
 * Date formatter helpers
 */

type DateInput = string | number | Date;

/**
 * Format date to readable string
 * @param date - Date input (string, number, or Date object)
 * @param locale - Locale string (default: 'id-ID')
 * @param options - Intl.DateTimeFormatOptions
 * @returns Formatted date string
 */
export const formatDate = (
  date: DateInput,
  locale: string = 'id-ID',
  options?: Intl.DateTimeFormatOptions
): string => {
  const dateObj = new Date(date);
  if (isNaN(dateObj.getTime())) {
    return 'Invalid Date';
  }

  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...options,
  };

  return new Intl.DateTimeFormat(locale, defaultOptions).format(dateObj);
};

/**
 * Format date to short format (DD/MM/YYYY)
 */
export const formatDateShort = (date: DateInput, locale: string = 'id-ID'): string => {
  return formatDate(date, locale, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
};

/**
 * Format date with time
 */
export const formatDateTime = (
  date: DateInput,
  locale: string = 'id-ID',
  options?: Intl.DateTimeFormatOptions
): string => {
  return formatDate(date, locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    ...options,
  });
};

/**
 * Format date to relative time (e.g., "2 hours ago", "3 days ago")
 */
export const formatRelativeTime = (
  date: DateInput,
  locale: string = 'id-ID'
): string => {
  const dateObj = new Date(date);
  if (isNaN(dateObj.getTime())) {
    return 'Invalid Date';
  }

  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000);

  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });

  // Calculate time differences
  const intervals = [
    { unit: 'year' as const, seconds: 31536000 },
    { unit: 'month' as const, seconds: 2592000 },
    { unit: 'week' as const, seconds: 604800 },
    { unit: 'day' as const, seconds: 86400 },
    { unit: 'hour' as const, seconds: 3600 },
    { unit: 'minute' as const, seconds: 60 },
    { unit: 'second' as const, seconds: 1 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(Math.abs(diffInSeconds) / interval.seconds);
    if (count >= 1) {
      return rtf.format(-Math.sign(diffInSeconds) * count, interval.unit);
    }
  }

  return rtf.format(0, 'second');
};

/**
 * Format date to ISO string
 */
export const formatISO = (date: DateInput): string => {
  const dateObj = new Date(date);
  if (isNaN(dateObj.getTime())) {
    return '';
  }
  return dateObj.toISOString();
};

/**
 * Get time ago string (e.g., "2 jam yang lalu")
 */
export const getTimeAgo = (date: DateInput, locale: string = 'id-ID'): string => {
  const dateObj = new Date(date);
  if (isNaN(dateObj.getTime())) {
    return 'Invalid Date';
  }

  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return locale === 'id-ID' ? 'baru saja' : 'just now';
  }

  const intervals: Array<{ label: string; labelId: string; seconds: number }> = [
    { label: 'year', labelId: 'tahun', seconds: 31536000 },
    { label: 'month', labelId: 'bulan', seconds: 2592000 },
    { label: 'week', labelId: 'minggu', seconds: 604800 },
    { label: 'day', labelId: 'hari', seconds: 86400 },
    { label: 'hour', labelId: 'jam', seconds: 3600 },
    { label: 'minute', labelId: 'menit', seconds: 60 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(diffInSeconds / interval.seconds);
    if (count >= 1) {
      const label = locale === 'id-ID' ? interval.labelId : interval.label;
      const plural = count > 1 ? (locale === 'id-ID' ? '' : 's') : '';
      const ago = locale === 'id-ID' ? 'yang lalu' : 'ago';
      return `${count} ${label}${plural} ${ago}`;
    }
  }

  return locale === 'id-ID' ? 'baru saja' : 'just now';
};

/**
 * Check if date is today
 */
export const isToday = (date: DateInput): boolean => {
  const dateObj = new Date(date);
  if (isNaN(dateObj.getTime())) {
    return false;
  }
  const today = new Date();
  return (
    dateObj.getDate() === today.getDate() &&
    dateObj.getMonth() === today.getMonth() &&
    dateObj.getFullYear() === today.getFullYear()
  );
};

/**
 * Check if date is yesterday
 */
export const isYesterday = (date: DateInput): boolean => {
  const dateObj = new Date(date);
  if (isNaN(dateObj.getTime())) {
    return false;
  }
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return (
    dateObj.getDate() === yesterday.getDate() &&
    dateObj.getMonth() === yesterday.getMonth() &&
    dateObj.getFullYear() === yesterday.getFullYear()
  );
};

