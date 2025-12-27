'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import FoodCamera from '@/components/FoodCamera';
import MacroDisplay from '@/components/MacroDisplay';

interface DetectedFood {
  name: string;
  estimatedGrams: number;
  confidence: number;
}

interface FoodWithDetails extends DetectedFood {
  fdcId?: number;
  calories?: number;
  protein?: number;
  carbs?: number;
  fat?: number;
  searching?: boolean;
  error?: string;
}

export default function CameraPage() {
  const [detectedFoods, setDetectedFoods] = useState<FoodWithDetails[]>([]);
  const [searchingUSDA, setSearchingUSDA] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleFoodsDetected = async (foods: DetectedFood[]) => {
    setDetectedFoods(foods.map(f => ({ ...f, searching: true })));
    setSearchingUSDA(true);
    setError('');

    // Search USDA for each detected food
    const foodsWithDetails = await Promise.all(
      foods.map(async (food) => {
        try {
          const response = await fetch(`/api/foods/search?q=${encodeURIComponent(food.name)}&pageSize=1`);
          
          if (!response.ok) {
            return { ...food, searching: false, error: 'Not found in database' };
          }

          const data = await response.json();
          
          if (!data.foods || data.foods.length === 0) {
            return { ...food, searching: false, error: 'Not found in database' };
          }

          const usdaFood = data.foods[0];
          
          // Extract nutrients
          const getGrams = (nutrientId: number) => {
            const nutrient = usdaFood.foodNutrients?.find((n: any) => n.nutrientId === nutrientId);
            return nutrient?.value || 0;
          };

          const calories = getGrams(1008);
          const protein = getGrams(1003);
          const carbs = getGrams(1005);
          const fat = getGrams(1004);

          // Calculate for the estimated quantity
          const multiplier = food.estimatedGrams / 100;

          return {
            ...food,
            fdcId: usdaFood.fdcId,
            calories: Math.round(calories * multiplier),
            protein: Math.round(protein * multiplier * 10) / 10,
            carbs: Math.round(carbs * multiplier * 10) / 10,
            fat: Math.round(fat * multiplier * 10) / 10,
            searching: false,
          };
        } catch (err) {
          console.error(`Error searching for ${food.name}:`, err);
          return { ...food, searching: false, error: 'Search failed' };
        }
      })
    );

    setDetectedFoods(foodsWithDetails);
    setSearchingUSDA(false);
  };

  const handleRemoveFood = (index: number) => {
    setDetectedFoods(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpdateQuantity = (index: number, newGrams: number) => {
    setDetectedFoods(prev => {
      const updated = [...prev];
      const food = updated[index];
      
      if (food.fdcId && food.calories !== undefined) {
        const oldMultiplier = food.estimatedGrams / 100;
        const newMultiplier = newGrams / 100;
        
        const calories = Math.round((food.calories / oldMultiplier) * newMultiplier);
        const protein = Math.round(((food.protein || 0) / oldMultiplier) * newMultiplier * 10) / 10;
        const carbs = Math.round(((food.carbs || 0) / oldMultiplier) * newMultiplier * 10) / 10;
        const fat = Math.round(((food.fat || 0) / oldMultiplier) * newMultiplier * 10) / 10;
        
        updated[index] = {
          ...food,
          estimatedGrams: newGrams,
          calories,
          protein,
          carbs,
          fat,
        };
      } else {
        updated[index] = { ...food, estimatedGrams: newGrams };
      }
      
      return updated;
    });
  };

  const handleSaveAll = async () => {
    const validFoods = detectedFoods.filter(f => f.fdcId && !f.error);
    
    if (validFoods.length === 0) {
      setError('No valid foods to save');
      return;
    }

    setSaving(true);
    setError('');

    try {
      // Save each food log
      const results = await Promise.all(
        validFoods.map(async (food) => {
          try {
            const response = await fetch('/api/logs', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                fdcId: food.fdcId,
                quantity_g: food.estimatedGrams,
              }),
            });

            if (!response.ok) {
              throw new Error(`Failed to save ${food.name}`);
            }

            return { success: true, name: food.name };
          } catch (err: any) {
            return { success: false, name: food.name, error: err.message };
          }
        })
      );

      const failures = results.filter(r => !r.success);
      
      if (failures.length > 0) {
        setError(`Failed to save: ${failures.map(f => f.name).join(', ')}`);
      } else {
        // All saved successfully - redirect to home
        router.push('/');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to save food logs');
    } finally {
      setSaving(false);
    }
  };

  const getTotals = () => {
    return detectedFoods.reduce(
      (acc, food) => ({
        calories: acc.calories + (food.calories || 0),
        protein: acc.protein + (food.protein || 0),
        carbs: acc.carbs + (food.carbs || 0),
        fat: acc.fat + (food.fat || 0),
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
  };

  const totals = getTotals();
  const validFoodsCount = detectedFoods.filter(f => f.fdcId && !f.error).length;

  return (
    <div className="text-slate-50">
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">
            Camera Food Logger
          </h1>
          <p className="text-slate-400 mt-1">Take a photo and let AI identify your foods</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
            {error}
          </div>
        )}

        {/* Camera Component */}
        <div className="mb-8 glass-card rounded-xl p-6 border border-[#334155]">
          <h2 className="text-lg font-semibold text-white mb-4">
            Capture or Upload
          </h2>
          <FoodCamera onFoodsDetected={handleFoodsDetected} />
        </div>

        {/* Searching State */}
        {searchingUSDA && (
          <div className="mb-8 glass-card rounded-xl p-8 text-center border border-[#334155]">
            <div className="inline-block h-10 w-10 border-3 border-[#3B82F6] border-t-transparent rounded-full animate-spin mb-3"></div>
            <p className="text-lg font-medium text-white">Searching nutrition database...</p>
            <p className="text-sm text-slate-400 mt-1">Finding nutritional information for detected foods</p>
          </div>
        )}

        {/* Detected Foods */}
        {detectedFoods.length > 0 && !searchingUSDA && (
          <>
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-white">
                Detected Foods
                <span className="ml-3 px-3 py-1 text-xs bg-[#334155] text-green-400 rounded-full font-medium border border-[#475569]">
                  {validFoodsCount} ready
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {detectedFoods.map((food, index) => (
                <div
                  key={index}
                  className={`glass-card border rounded-xl p-5 transition-all ${
                    food.error
                      ? 'border-red-500/30 bg-red-500/10'
                      : food.searching
                      ? 'border-[#334155] animate-pulse'
                      : 'border-[#334155] hover:bg-[#1E293B]/80'
                  }`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-medium text-white flex items-center gap-2">
                        {food.name}
                        {food.confidence && (
                          <span className="text-xs px-2 py-0.5 bg-[#3B82F6]/20 text-[#3B82F6] rounded-full border border-[#3B82F6]/30">
                            {food.confidence}%
                          </span>
                        )}
                      </h3>
                      {food.error && (
                        <p className="text-xs text-red-400 mt-1">
                          {food.error}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => handleRemoveFood(index)}
                      className="p-1 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                    >
                      ✕
                    </button>
                  </div>

                  {!food.error && !food.searching && (
                    <>
                      <div className="mb-4">
                        <label className="block text-xs font-medium text-slate-400 mb-2">
                          Quantity (grams)
                        </label>
                        <input
                          type="number"
                          value={food.estimatedGrams}
                          onChange={(e) => handleUpdateQuantity(index, parseFloat(e.target.value) || 0)}
                          min="0"
                          step="1"
                          className="w-full px-4 py-2 bg-[#0F172A] border border-[#334155] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3B82F6] text-white text-sm"
                        />
                      </div>

                      {food.calories !== undefined && (
                        <MacroDisplay
                          macros={{
                            calories: food.calories,
                            protein: food.protein || 0,
                            carbs: food.carbs || 0,
                            fat: food.fat || 0,
                          }}
                          size="sm"
                        />
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>

            {/* Totals and Actions */}
            {validFoodsCount > 0 && (
              <div className="space-y-6">
                <div className="glass-card rounded-xl p-6 border border-[#334155]">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Total Nutrition
                  </h3>
                  <MacroDisplay macros={totals} size="lg" />
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={handleSaveAll}
                    disabled={saving}
                    className="flex-1 px-6 py-3 bg-[#22C55E] text-white font-medium rounded-xl hover:bg-green-600 disabled:bg-slate-700 disabled:cursor-not-allowed transition-colors shadow-lg shadow-green-500/20"
                  >
                    {saving ? (
                      <span className="flex items-center justify-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Saving {validFoodsCount} items...
                      </span>
                    ) : (
                      `Save All (${validFoodsCount} items)`
                    )}
                  </button>
                  <button
                    onClick={() => router.push('/')}
                    disabled={saving}
                    className="px-6 py-3 border border-[#334155] text-slate-300 font-medium rounded-xl hover:bg-[#1E293B] disabled:opacity-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
