// Database types
export interface Food {
  id: number;
  external_id: string;
  name: string;
  calories_100g: number;
  protein_100g: number;
  carbs_100g: number;
  fat_100g: number;
}

export interface FoodLog {
  id: number;
  food_id: number;
  quantity_g: number;
  date: string; // YYYY-MM-DD format
  calculated_calories: number;
  calculated_protein: number;
  calculated_carbs: number;
  calculated_fat: number;
  created_at?: string;
}

// Combined type for display (log with food details)
export interface FoodLogWithFood extends FoodLog {
  food_name: string;
}

// USDA API types
export interface USDAFoodSearchResult {
  fdcId: number;
  description: string;
  dataType?: string;
  brandName?: string;
  brandOwner?: string;
  foodNutrients?: USDANutrient[];
  labelNutrients?: any; // For branded foods sometimes
}

export interface USDANutrient {
  nutrientId: number;
  nutrientName: string;
  nutrientNumber: string;
  unitName: string;
  value: number;
}

export interface USDASearchResponse {
  foods: USDAFoodSearchResult[];
  totalHits: number;
  currentPage: number;
  totalPages: number;
}

// Normalized food data from USDA
export interface NormalizedFoodData {
  external_id: string;
  name: string;
  calories_100g: number;
  protein_100g: number;
  carbs_100g: number;
  fat_100g: number;
}

// Daily totals
export interface DailyTotals {
  date: string;
  total_calories: number;
  total_protein: number;
  total_carbs: number;
  total_fat: number;
  log_count: number;
}

// Calculated macros for display
export interface CalculatedMacros {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}
