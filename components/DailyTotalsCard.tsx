import { DailyTotals } from '@/lib/types';
import MacroDisplay from './MacroDisplay';

interface DailyTotalsCardProps {
  totals: DailyTotals;
}

export default function DailyTotalsCard({ totals }: DailyTotalsCardProps) {
  return (
    <div className="glass-card rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-[#F8FAFC]">
          Nutrition Summary
        </h2>
        <div className="px-3 py-1 bg-[#334155] rounded-full border border-[#475569]">
          <p className="text-xs font-medium text-[#94A3B8]">
            {totals.log_count} {totals.log_count === 1 ? 'item' : 'items'}
          </p>
        </div>
      </div>
      <MacroDisplay
        macros={{
          calories: Number(totals.total_calories),
          protein: Number(totals.total_protein),
          carbs: Number(totals.total_carbs),
          fat: Number(totals.total_fat),
        }}
        size="lg"
      />
    </div>
  );
}
