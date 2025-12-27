import {
  USDASearchResponse,
  USDAFoodSearchResult,
  NormalizedFoodData,
} from './types';

const USDA_API_BASE = 'https://api.nal.usda.gov/fdc/v1';

if (!process.env.USDA_API_KEY) {
  console.warn('USDA_API_KEY environment variable is not set');
}

/**
 * Search for foods in USDA FoodData Central
 */
export async function searchFoods(
  query: string,
  pageSize: number = 25
): Promise<USDAFoodSearchResult[]> {
  if (!query.trim()) {
    return [];
  }

  try {
    const params = new URLSearchParams({
      query: query.trim(),
      pageSize: pageSize.toString(),
      dataType: 'Survey (FNDDS),Foundation,SR Legacy',
      api_key: process.env.USDA_API_KEY || '',
    });

    const response = await fetch(`${USDA_API_BASE}/foods/search?${params}`, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`USDA API error: ${response.status}`);
    }

    const data: USDASearchResponse = await response.json();
    return data.foods || [];
  } catch (error) {
    console.error('Error searching USDA foods:', error);
    throw new Error('Failed to search foods');
  }
}

/**
 * Get detailed food information by FDC ID
 */
export async function getFoodDetails(
  fdcId: number
): Promise<USDAFoodSearchResult | null> {
  try {
    const params = new URLSearchParams({
      api_key: process.env.USDA_API_KEY || '',
    });

    const response = await fetch(`${USDA_API_BASE}/food/${fdcId}?${params}`, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`USDA API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching USDA food details:', error);
    return null;
  }
}

/**
 * Normalize USDA food data to our internal format
 * Extracts macros per 100g from USDA nutrients
 */
export function normalizeUSDAFood(
  usdaFood: USDAFoodSearchResult
): NormalizedFoodData | null {
  // Handle both search results and full food details
  const nutrients = usdaFood.foodNutrients || usdaFood.labelNutrients || [];

  // USDA Nutrient IDs
  const ENERGY_KCAL = 1008; // Energy (kcal)
  const PROTEIN = 1003; // Protein
  const CARBS = 1005; // Carbohydrate, by difference
  const FAT = 1004; // Total lipid (fat)

  // Extract nutrient values - handle different response structures
  const getNutrientValue = (nutrientId: number): number => {
    // Try standard foodNutrients structure
    let nutrient = nutrients.find((n: any) => n.nutrientId === nutrientId || n.nutrient?.id === nutrientId);
    if (nutrient) {
      return nutrient.value || nutrient.amount || 0;
    }
    
    // Try alternate structure with nutrient object
    nutrient = nutrients.find((n: any) => n.nutrient?.number === nutrientId.toString());
    if (nutrient) {
      return nutrient.value || nutrient.amount || 0;
    }
    
    return 0;
  };

  const calories = getNutrientValue(ENERGY_KCAL);
  const protein = getNutrientValue(PROTEIN);
  const carbs = getNutrientValue(CARBS);
  const fat = getNutrientValue(FAT);

  // If calories are not available, calculate from macros
  // Protein: 4 kcal/g, Carbs: 4 kcal/g, Fat: 9 kcal/g
  let finalCalories = calories;
  if (calories === 0 && (protein > 0 || carbs > 0 || fat > 0)) {
    finalCalories = Math.round((protein * 4) + (carbs * 4) + (fat * 9));
    console.log('Calculated calories from macros:', finalCalories);
  }

  // Log for debugging
  if (finalCalories === 0 && protein === 0 && carbs === 0 && fat === 0) {
    console.warn('No nutrients found for food:', usdaFood.description);
    console.warn('Available nutrients:', nutrients);
    return null;
  }

  return {
    external_id: usdaFood.fdcId.toString(),
    name: usdaFood.description,
    calories_100g: finalCalories,
    protein_100g: protein,
    carbs_100g: carbs,
    fat_100g: fat,
  };
}
