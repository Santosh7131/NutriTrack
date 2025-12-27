'use client';

export default function ReportsPage() {
  return (
    <div className="text-slate-50">
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">
            Reports & Analytics
          </h1>
          <p className="text-slate-400 mt-1">Visualize your progress and health metrics over time.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Stat Cards */}
          <div className="glass-card p-6 rounded-xl border border-[#334155] bg-[#1E293B]/50">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center mb-4">
              <span className="text-xl">⚖️</span>
            </div>
            <p className="text-sm text-slate-400">Current Weight</p>
            <h3 className="text-2xl font-bold text-white mt-1">72.4 kg</h3>
            <p className="text-xs text-red-400 mt-2">↘ -1.2 kg this month</p>
          </div>

          <div className="glass-card p-6 rounded-xl border border-[#334155] bg-[#1E293B]/50">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center mb-4">
              <span className="text-xl">🔥</span>
            </div>
            <p className="text-sm text-slate-400">Avg Daily Calories</p>
            <h3 className="text-2xl font-bold text-white mt-1">2,150</h3>
            <p className="text-xs text-green-400 mt-2">↗ On target</p>
          </div>

          <div className="glass-card p-6 rounded-xl border border-[#334155] bg-[#1E293B]/50">
            <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center mb-4">
              <span className="text-xl">💪</span>
            </div>
            <p className="text-sm text-slate-400">Avg Daily Protein</p>
            <h3 className="text-2xl font-bold text-white mt-1">145g</h3>
            <p className="text-xs text-slate-500 mt-2">─ Stable</p>
          </div>

          <div className="glass-card p-6 rounded-xl border border-[#334155] bg-[#1E293B]/50">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center mb-4">
              <span className="text-xl">📅</span>
            </div>
            <p className="text-sm text-slate-400">Tracking Streak</p>
            <h3 className="text-2xl font-bold text-white mt-1">14 Days</h3>
            <p className="text-xs text-green-400 mt-2">👍 Keep it up!</p>
          </div>
        </div>

        {/* Charts Placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 glass-card p-6 rounded-xl border border-[#334155] bg-[#1E293B]/50 min-h-[400px] flex flex-col">
            <h3 className="text-lg font-semibold text-white mb-6">Weight History</h3>
            <div className="flex-1 flex items-center justify-center border-2 border-dashed border-[#334155] rounded-xl">
              <p className="text-slate-500">Chart Visualization Coming Soon</p>
            </div>
          </div>

          <div className="glass-card p-6 rounded-xl border border-[#334155] bg-[#1E293B]/50 min-h-[400px] flex flex-col">
            <h3 className="text-lg font-semibold text-white mb-6">Macro Averages</h3>
            <div className="flex-1 flex items-center justify-center border-2 border-dashed border-[#334155] rounded-xl">
              <p className="text-slate-500">Donut Chart Coming Soon</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
