/**
 * Formats a number as currency with Indian Rupee (₹) symbol and two decimal places
 * @param value - The numeric value to format
 * @param currency - The currency code (default: "INR")
 * @returns Formatted currency string (e.g., "₹1,234.56")
 */
import dayjs from "dayjs";
export function formatCurrency(
  value: number,
  currency: string = "INR",
): string {
  try {
    // Ensure value is a valid number
    const numValue = Number(value);
    if (isNaN(numValue)) {
      return fallbackFormat(0);
    }

    // Use Intl.NumberFormat for locale-specific formatting
    const formatter = new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency.toUpperCase(),
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

    return formatter.format(numValue);
  } catch (error) {
    // Fallback for browsers/environments that don't support Intl.NumberFormat
    console.warn("Currency formatting error, using fallback format:", error);
    return fallbackFormat(Number(value));
  }
}

/**
 * Fallback currency formatting function
 * Formats value as ₹ with exactly two decimal places
 * @param value - The numeric value to format
 * @returns Formatted string (e.g., "₹1234.56")
 */
function fallbackFormat(value: number): string {
  try {
    const numValue = Number(value);
    if (isNaN(numValue)) {
      return "₹0.00";
    }
    return `₹${numValue.toFixed(2)}`;
  } catch {
    return "₹0.00";
  }
}


export const formatSubscriptionDateTime = (value?: string): string => {
  if (!value) return "Not provided";
  const parsedDate = dayjs(value);
  return parsedDate.isValid() ? parsedDate.format("MM/DD/YYYY") : "Not provided";
};

export const formatStatusLabel = (value?: string): string => {
  if (!value) return "Unknown";
  return value.charAt(0).toUpperCase() + value.slice(1);
};