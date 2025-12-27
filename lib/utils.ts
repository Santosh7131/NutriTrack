import { CalculatedMacros } from './types';

/**
 * Calculate macros based on quantity in grams
 * All reference values are per 100g
 */
export function calculateMacros(
  calories_100g: number,
  protein_100g: number,
  carbs_100g: number,
  fat_100g: number,
  quantity_g: number
): CalculatedMacros {
  const multiplier = quantity_g / 100;

  return {
    calories: Math.round(calories_100g * multiplier),
    protein: Math.round(protein_100g * multiplier * 10) / 10,
    carbs: Math.round(carbs_100g * multiplier * 10) / 10,
    fat: Math.round(fat_100g * multiplier * 10) / 10,
  };
}

/**
 * Format macros for display
 */
export function formatMacros(macros: CalculatedMacros): string {
  return `${macros.calories} kcal | P: ${macros.protein}g | C: ${macros.carbs}g | F: ${macros.fat}g`;
}

/**
 * Get today's date in YYYY-MM-DD format
 */
export function getTodayDate(): string {
  return new Date().toISOString().split('T')[0];
}

/**
 * Format date for display
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString + 'T00:00:00'); // Add time to prevent timezone issues
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Validate quantity input
 */
export function validateQuantity(quantity: number): boolean {
  return quantity > 0 && quantity <= 10000 && !isNaN(quantity);
}
