/**
 * Utility helper functions for Vitz.ai
 */

/**
 * Combines multiple CSS class names into a single string, filtering out falsy values.
 * Useful for dynamic class styling with Tailwind CSS.
 * 
 * @param {...string} classes - List of class names to combine
 * @returns {string} Combined class names string
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

/**
 * Formats a currency amount into a clean, human-readable string.
 * 
 * @param {number} amount - The amount to format
 * @param {string} currency - The currency code (default: 'USD')
 * @returns {string} Formatted currency string
 */
export function formatCurrency(amount, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount);
}
