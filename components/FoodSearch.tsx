'use client';

import { useState } from 'react';
import { USDAFoodSearchResult } from '@/lib/types';

interface FoodSearchProps {
  onSelect: (food: USDAFoodSearchResult) => void;
}

export default function FoodSearch({ onSelect }: FoodSearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<USDAFoodSearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`/api/foods/search?q=${encodeURIComponent(query)}`);
      
      if (!response.ok) {
        throw new Error('Failed to search foods');
      }

      const data = await response.json();
      setResults(data.foods || []);

      if (data.foods.length === 0) {
        setError('No foods found. Try a different search term.');
      }
    } catch (err) {
      setError('Failed to search foods. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <div className="flex-1">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Search for food (e.g., chicken breast, banana)"
            className="w-full px-4 py-3 bg-[#1E293B] border border-[#334155] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3B82F6] text-white placeholder-slate-500"
          />
        </div>
        <button
          onClick={handleSearch}
          disabled={loading || !query.trim()}
          className="px-6 py-3 bg-[#3B82F6] text-white font-medium rounded-xl hover:bg-blue-600 disabled:bg-slate-700 disabled:cursor-not-allowed transition-colors shadow-lg shadow-blue-500/20"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Searching...
            </span>
          ) : (
            'Search'
          )}
        </button>
      </div>

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
          {error}
        </div>
      )}

      {results.length > 0 && (
        <div className="border border-[#334155] rounded-xl overflow-hidden divide-y divide-[#334155] bg-[#1E293B]/50 max-h-96 overflow-y-auto custom-scrollbar">
          {results.map((food) => (
            <button
              key={food.fdcId}
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Food selected:', food.description);
                onSelect(food);
              }}
              className="w-full text-left p-4 hover:bg-[#334155]/50 transition-colors cursor-pointer border-none group"
            >
              <div className="font-medium text-slate-200 text-sm group-hover:text-white">{food.description}</div>
              {food.dataType && (
                <div className="text-xs text-slate-500 mt-1.5 flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-[#0F172A] rounded-full border border-[#334155]">
                    {food.dataType}
                  </span>
                  {food.brandName && <span>• {food.brandName}</span>}
                </div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
