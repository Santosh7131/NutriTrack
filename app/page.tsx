'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FoodLogWithFood, DailyTotals } from '@/lib/types';
import DailyTotalsCard from '@/components/DailyTotalsCard';
import FoodLogCard from '@/components/FoodLogCard';
import Navigation from '@/components/Navigation';
import { formatDate, getTodayDate } from '@/lib/utils';

export default function Home() {
  const [logs, setLogs] = useState<FoodLogWithFood[]>([]);
  const [totals, setTotals] = useState<DailyTotals | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  const fetchData = async () => {
    try {
      setLoading(true);
      const [logsRes, totalsRes] = await Promise.all([
        fetch('/api/logs'),
        fetch('/api/totals'),
      ]);

      if (!logsRes.ok || !totalsRes.ok) {
        throw new Error('Failed to fetch data');
      }

      const logsData = await logsRes.json();
      const totalsData = await totalsRes.json();

      setLogs(logsData.logs);
      setTotals(totalsData.totals);
      setError('');
    } catch (err) {
      setError('Failed to load data. Please refresh the page.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this log?')) {
      return;
    }

    try {
      const response = await fetch(`/api/logs/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete log');
      }

      // Refresh data
      fetchData();
    } catch (err) {
      alert('Failed to delete log. Please try again.');
      console.error(err);
    }
  };

  return (
    <div className="text-slate-50">
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">
            Today's Overview
          </h1>
          <p className="text-slate-400 mt-1">{formatDate(getTodayDate())}</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-16">
            <div className="inline-block h-10 w-10 border-3 border-[#3B82F6] border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-slate-400 text-sm">Loading...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Stats & Progress */}
            <div className="lg:col-span-2 space-y-6">
              {totals && (
                <div className="animate-fade-in">
                  <DailyTotalsCard totals={totals} />
                </div>
              )}
              
              {/* Placeholder for Weekly Trend (Future Implementation) */}
              <div className="glass-card rounded-xl p-6 border border-[#334155] bg-[#1E293B]/50">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-white">Weekly Trend</h3>
                    <span className="text-xs text-[#3B82F6] font-medium cursor-pointer">View Report</span>
                </div>
                <div className="h-48 flex items-center justify-center text-slate-500 text-sm">
                    Chart visualization coming soon
                </div>
              </div>
            </div>

            {/* Right Column: Recent Logs */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-white">Recent Logs</h2>
                <button 
                  onClick={() => router.push('/add')}
                  className="text-sm text-[#3B82F6] hover:text-[#60A5FA] font-medium"
                >
                  + Add Food
                </button>
              </div>
              
              <div className="space-y-3">
                {logs.length === 0 ? (
                  <div className="text-center py-12 glass-card rounded-xl border-dashed border-2 border-[#334155]">
                    <p className="text-slate-400 mb-3">No food logged today</p>
                    <button
                      onClick={() => router.push('/add')}
                      className="px-4 py-2 bg-[#3B82F6] text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
                    >
                      Log Your First Meal
                    </button>
                  </div>
                ) : (
                  logs.map((log) => (
                    <FoodLogCard
                      key={log.id}
                      log={log}
                      onDelete={handleDelete}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
