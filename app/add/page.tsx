'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { USDAFoodSearchResult } from '@/lib/types';
import { calculateMacros } from '@/lib/utils';
import FoodSearch from '@/components/FoodSearch';
import SmartFoodInput from '@/components/SmartFoodInput';
import MacroDisplay from '@/components/MacroDisplay';
import Navigation from '@/components/Navigation';
import { normalizeUSDAFood } from '@/lib/usda';

export default function AddFoodPage() {
  const [selectedFood, setSelectedFood] = useState<USDAFoodSearchResult | null>(null);
  const [quantity, setQuantity] = useState('100');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleFoodSelect = (food: USDAFoodSearchResult) => {
    setSelectedFood(food);
    setError('');
  };

  const handleSmartSelect = (food: USDAFoodSearchResult, qty: number) => {
    setSelectedFood(food);
    setQuantity(qty.toString());
    setError('');
  };

  const handleSave = async () => {
    if (!selectedFood) {
      setError('Please select a food first');
      return;
    }

    const quantityNum = parseFloat(quantity);
    if (isNaN(quantityNum) || quantityNum <= 0) {
      setError('Please enter a valid quantity');
      return;
    }

    setSaving(true);
    setError('');

    try {
      const response = await fetch('/api/logs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fdcId: selectedFood.fdcId,
          quantity_g: quantityNum,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to save log');
      }

      // Success - redirect to home
      router.push('/');
    } catch (err: any) {
      setError(err.message || 'Failed to save food log');
      setSaving(false);
    }
  };

  const getPreviewMacros = () => {
    if (!selectedFood) return null;

    const normalized = normalizeUSDAFood(selectedFood);
    if (!normalized) return null;

    const quantityNum = parseFloat(quantity);
    if (isNaN(quantityNum)) return null;

    return calculateMacros(
      normalized.calories_100g,
      normalized.protein_100g,
      normalized.carbs_100g,
      normalized.fat_100g,
      quantityNum
    );
  };

  const previewMacros = getPreviewMacros();

  return (
    <div className="text-slate-50">
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">
            Log Food
          </h1>
          <p className="text-slate-400 mt-1">Choose how you want to track your meal.</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Smart AI Input */}
          <div className="glass-card rounded-xl p-6 border border-[#334155]">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[#F97316]">✨</span>
              <h2 className="text-lg font-semibold text-white">
                AI Smart Log
              </h2>
            </div>
            <SmartFoodInput onFoodSelected={handleSmartSelect} />
          </div>

          {/* Manual Search Section */}
          <div className="glass-card rounded-xl p-6 border border-[#334155]">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[#3B82F6]">🔍</span>
              <h2 className="text-lg font-semibold text-white">
                Database Search
              </h2>
            </div>
            <FoodSearch onSelect={handleFoodSelect} />
          </div>
        </div>

        {/* Selected Food & Quantity */}
        {selectedFood && (
          <div className="glass-card rounded-xl p-6 border border-[#334155] animate-fade-in max-w-2xl mx-auto">
            <h2 className="text-lg font-semibold text-white mb-6">
              Confirm Selection
            </h2>
            
            <div className="mb-6 p-4 bg-[#1E293B] rounded-xl border border-[#334155]">
              <p className="font-medium text-white text-base">{selectedFood.description}</p>
              {selectedFood.dataType && (
                <p className="text-xs text-slate-400 mt-1">
                  Source: {selectedFood.dataType}
                </p>
              )}
            </div>

            <div className="mb-6">
              <label htmlFor="quantity" className="block text-sm font-medium text-slate-300 mb-2">
                Quantity (grams)
              </label>
              <input
                id="quantity"
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                min="0"
                step="0.1"
                className="w-full px-4 py-3 bg-[#1E293B] border border-[#334155] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3B82F6] text-white placeholder-slate-500"
              />
            </div>

            {/* Macro Preview */}
            {previewMacros && (
              <div className="bg-[#1E293B]/50 rounded-xl p-4 mb-6 border border-[#334155]">
                <h3 className="text-sm font-medium text-slate-300 mb-4">
                  Nutrition Preview
                </h3>
                <MacroDisplay macros={previewMacros} />
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-4">
              <button
                onClick={handleSave}
                disabled={saving || !previewMacros}
                className="flex-1 px-6 py-3 bg-[#3B82F6] text-white font-medium rounded-xl hover:bg-blue-600 disabled:bg-slate-700 disabled:cursor-not-allowed transition-colors shadow-lg shadow-blue-500/20"
              >
                {saving ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Saving...
                  </span>
                ) : (
                  'Save Log'
                )}
              </button>
              <button
                onClick={() => {
                  setSelectedFood(null);
                  setQuantity('100');
                }}
                disabled={saving}
                className="px-6 py-3 border border-[#334155] text-slate-300 font-medium rounded-xl hover:bg-[#1E293B] disabled:opacity-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
