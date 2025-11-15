/**
 * Currency formatter helpers
 */

type CurrencyInput = string | number;

/**
 * Format number to currency
 * @param amount - Amount to format
 * @param currency - Currency code (default: 'IDR')
 * @param locale - Locale string (default: 'id-ID')
 * @param options - Intl.NumberFormatOptions
 * @returns Formatted currency string
 */
export const formatCurrency = (
  amount: CurrencyInput,
  currency: string = 'IDR',
  locale: string = 'id-ID',
  options?: Intl.NumberFormatOptions
): string => {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;

  if (isNaN(numAmount)) {
    return 'Invalid Amount';
  }

  const defaultOptions: Intl.NumberFormatOptions = {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    ...options,
  };

  return new Intl.NumberFormat(locale, defaultOptions).format(numAmount);
};

/**
 * Format currency with Rupiah symbol (Rp)
 */
export const formatRupiah = (
  amount: CurrencyInput,
  showDecimals: boolean = false
): string => {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : parseFloat(amount);

  if (isNaN(numAmount)) {
    return 'Rp 0';
  }

  const formatted = new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(numAmount);

  return `Rp ${formatted}`;
};

/**
 * Format currency with compact notation (e.g., Rp 1,2M, Rp 500K)
 */
export const formatCurrencyCompact = (
  amount: CurrencyInput,
  currency: string = 'IDR',
  locale: string = 'id-ID'
): string => {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;

  if (isNaN(numAmount)) {
    return 'Invalid Amount';
  }

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(numAmount);
};

/**
 * Format currency with thousand separators only (no currency symbol)
 */
export const formatNumberWithSeparator = (
  amount: CurrencyInput,
  locale: string = 'id-ID',
  decimals: number = 0
): string => {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;

  if (isNaN(numAmount)) {
    return '0';
  }

  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(numAmount);
};

/**
 * Parse currency string to number
 */
export const parseCurrency = (currencyString: string): number => {
  // Remove currency symbols, spaces, and non-numeric characters except decimal point
  const cleaned = currencyString
    .replace(/[^\d.,-]/g, '')
    .replace(/\./g, '') // Remove thousand separators
    .replace(',', '.'); // Replace comma with dot for decimal

  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? 0 : parsed;
};

