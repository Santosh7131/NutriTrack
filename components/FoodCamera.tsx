'use client';

import { useState, useRef } from 'react';
import { USDAFoodSearchResult } from '@/lib/types';

interface DetectedFood {
  name: string;
  estimatedGrams: number;
  confidence: number;
}

interface FoodCameraProps {
  onFoodsDetected: (foods: DetectedFood[]) => void;
}

export default function FoodCamera({ onFoodsDetected }: FoodCameraProps) {
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = async (file: File) => {
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file');
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError('Image size must be less than 10MB');
      return;
    }

    // Convert to base64 for preview and API
    const reader = new FileReader();
    reader.onload = async (e) => {
      const base64Image = e.target?.result as string;
      setImage(base64Image);
      setError('');
      
      // Analyze the image
      await analyzeImage(base64Image);
    };
    reader.readAsDataURL(file);
  };

  const analyzeImage = async (base64Image: string) => {
    setAnalyzing(true);
    setError('');

    try {
      const response = await fetch('/api/analyze-food', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image: base64Image }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to analyze image');
      }

      const data = await response.json();
      onFoodsDetected(data.foods);
    } catch (err: any) {
      let errorMessage = err.message || 'Failed to analyze image';
      
      // Provide helpful messages for common errors
      if (err.message?.includes('quota') || err.message?.includes('429')) {
        errorMessage = '⚠️ Gemini API quota exceeded. Please check your API key at aistudio.google.com/app/apikey';
      } else if (err.message?.includes('Invalid') || err.message?.includes('401')) {
        errorMessage = '⚠️ Invalid Gemini API key. Please check your configuration.';
      } else if (err.message?.includes('404') || err.message?.includes('not found')) {
        errorMessage = '⚠️ Model not available. Please check your Gemini API key has access to vision models.';
      }
      
      setError(errorMessage);
      console.error(err);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImageSelect(file);
    }
  };

  const handleReset = () => {
    setImage(null);
    setError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  return (
    <div className="space-y-6">
      {!image ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => cameraInputRef.current?.click()}
            className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-[#334155] rounded-xl hover:border-[#3B82F6] hover:bg-[#1E293B]/50 transition-all group"
          >
            <div className="w-12 h-12 mb-3 rounded-full bg-[#334155] flex items-center justify-center group-hover:bg-[#3B82F6] transition-colors">
              <span className="text-2xl">📸</span>
            </div>
            <span className="font-medium text-white">Take Photo</span>
            <span className="text-xs text-slate-400 mt-1">Use your camera</span>
          </button>

          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-[#334155] rounded-xl hover:border-[#3B82F6] hover:bg-[#1E293B]/50 transition-all group"
          >
            <div className="w-12 h-12 mb-3 rounded-full bg-[#334155] flex items-center justify-center group-hover:bg-[#3B82F6] transition-colors">
              <span className="text-2xl">🖼️</span>
            </div>
            <span className="font-medium text-white">Upload Image</span>
            <span className="text-xs text-slate-400 mt-1">Choose from gallery</span>
          </button>
        </div>
      ) : (
        <div className="relative rounded-xl overflow-hidden border border-[#334155] bg-[#0F172A]">
          <img
            src={image}
            alt="Food preview"
            className="w-full h-64 object-cover opacity-80"
          />
          
          {analyzing && (
            <div className="absolute inset-0 bg-[#0F172A]/80 flex flex-col items-center justify-center backdrop-blur-sm">
              <div className="w-12 h-12 border-4 border-[#3B82F6] border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-white font-medium">Analyzing food...</p>
              <p className="text-sm text-slate-400 mt-1">Identifying ingredients & portions</p>
            </div>
          )}

          {!analyzing && (
            <button
              onClick={handleReset}
              className="absolute top-4 right-4 p-2 bg-[#0F172A]/80 text-white rounded-full hover:bg-red-500/80 transition-colors backdrop-blur-md"
            >
              ✕
            </button>
          )}
        </div>
      )}

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileInput}
        accept="image/*"
        className="hidden"
      />
      <input
        type="file"
        ref={cameraInputRef}
        onChange={handleFileInput}
        accept="image/*"
        capture="environment"
        className="hidden"
      />

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm flex items-center gap-3">
          <span className="text-lg">⚠️</span>
          <span>{error}</span>
        </div>
      )}
      
      <div className="text-center">
        <p className="text-xs text-slate-500">
          Powered by Gemini Vision AI • Supports multiple foods per image
        </p>
      </div>
    </div>
  );
}
