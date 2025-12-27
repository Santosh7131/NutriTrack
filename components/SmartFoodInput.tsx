'use client';

import { useState } from 'react';
import { USDAFoodSearchResult } from '@/lib/types';

interface SmartFoodInputProps {
  onFoodSelected: (food: USDAFoodSearchResult, quantity: number) => void;
}

export default function SmartFoodInput({ onFoodSelected }: SmartFoodInputProps) {
  const [input, setInput] = useState('');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!input.trim()) {
      setError('Please enter a food description');
      return;
    }

    setProcessing(true);
    setError('');

    try {
      const response = await fetch('/api/smart-food', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ input: input.trim() }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to process input');
      }

      const data = await response.json();
      
      if (data.selectedFood && data.quantity) {
        onFoodSelected(data.selectedFood, data.quantity);
        setInput(''); // Clear input on success
      } else {
        throw new Error('No food match found');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to process food input');
      console.error(err);
    } finally {
      setProcessing(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !processing) {
      handleSubmit();
    }
  };

  return (
    <div className="space-y-4">
      <div className="p-4 bg-[#1E293B] border border-[#334155] rounded-xl">
        <p className="text-sm text-slate-300">
          <strong className="text-[#F97316]">Tip:</strong> Type naturally like "200g boiled rice" or "1 banana" 
          and AI will find the right food for you!
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder='e.g., "2 slices of sourdough bread with half an avocado"'
            disabled={processing}
            className="w-full px-4 py-3 bg-[#1E293B] border border-[#334155] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F97316] text-white placeholder-slate-500 disabled:opacity-50"
          />
        </div>
        <button
          onClick={handleSubmit}
          disabled={processing || !input.trim()}
          className="px-6 py-3 bg-[#F97316] text-white font-medium rounded-xl hover:bg-orange-600 disabled:bg-slate-700 disabled:cursor-not-allowed transition-colors shadow-lg shadow-orange-500/20"
        >
          {processing ? (
            <span className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Analyzing...
            </span>
          ) : (
            'Analyze with AI'
          )}
        </button>
      </div>

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm flex items-center gap-3">
          <span className="text-lg">⚠️</span>
          <span>{error}</span>
        </div>
      )}

      <div className="text-xs text-slate-500 flex items-center gap-2">
        <span>💡</span>
        <span>Examples: "150g grilled chicken" • "1 apple" • "2 slices whole wheat bread" • "300ml milk"</span>
      </div>
    </div>
  );
}
