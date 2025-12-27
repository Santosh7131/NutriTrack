'use client';

import { useEffect, useState } from 'react';
import { FoodLogWithFood, DailyTotals } from '@/lib/types';
import DailyTotalsCard from '@/components/DailyTotalsCard';
import FoodLogCard from '@/components/FoodLogCard';
import Navigation from '@/components/Navigation';
import { formatDate, getTodayDate } from '@/lib/utils';

export default function HistoryPage() {
  const [selectedDate, setSelectedDate] = useState(getTodayDate());
  const [logs, setLogs] = useState<FoodLogWithFood[]>([]);
  const [totals, setTotals] = useState<DailyTotals | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchData = async (date: string) => {
    try {
      setLoading(true);
      const [logsRes, totalsRes] = await Promise.all([
        fetch(`/api/logs?date=${date}`),
        fetch(`/api/totals?date=${date}`),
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
      setError('Failed to load data. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(selectedDate);
  }, [selectedDate]);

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

      // Refresh data for current date
      fetchData(selectedDate);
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
            Food Diary
          </h1>
          <p className="text-slate-400 mt-1">Review your past nutrition history and trends.</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Date Selection & Stats */}
          <div className="space-y-6">
            {/* Date Selector Card */}
            <div className="glass-card rounded-xl p-6 border border-[#334155]">
              <label htmlFor="date-select" className="block text-sm font-medium text-slate-300 mb-3">
                Select Date
              </label>
              <div className="flex gap-3">
                <input
                  id="date-select"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  max={getTodayDate()}
                  className="flex-1 px-4 py-3 bg-[#1E293B] border border-[#334155] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3B82F6] text-white color-scheme-dark"
                />
                <button
                  onClick={() => setSelectedDate(getTodayDate())}
                  className="px-5 py-3 bg-[#3B82F6] text-white text-sm font-medium rounded-xl hover:bg-blue-600 transition-colors"
                >
                  Today
                </button>
              </div>
            </div>

            {/* Daily Totals */}
            {totals && (
              <div className="animate-fade-in">
                <DailyTotalsCard totals={totals} />
              </div>
            )}
          </div>

          {/* Right Column: Logs List */}
          <div className="lg:col-span-2">
            <div className="glass-card rounded-xl p-6 border border-[#334155] min-h-[500px]">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">
                  {formatDate(selectedDate)}
                </h2>
                {logs.length > 0 && (
                  <span className="px-3 py-1 text-xs bg-[#334155] text-slate-300 rounded-full font-medium border border-[#475569]">
                    {logs.length} items
                  </span>
                )}
              </div>

              {loading ? (
                <div className="text-center py-12">
                  <div className="inline-block h-8 w-8 border-2 border-[#3B82F6] border-t-transparent rounded-full animate-spin"></div>
                  <p className="mt-3 text-slate-400 text-sm">Loading logs...</p>
                </div>
              ) : logs.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed border-[#334155] rounded-xl">
                  <p className="text-slate-400">No food logged for this date</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {logs.map((log) => (
                    <FoodLogCard
                      key={log.id}
                      log={log}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
