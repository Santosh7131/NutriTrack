import { FoodLogWithFood } from '@/lib/types';
import MacroDisplay from './MacroDisplay';

interface FoodLogCardProps {
  log: FoodLogWithFood;
  onDelete?: (id: number) => void;
  onEdit?: (id: number) => void;
}

export default function FoodLogCard({ log, onDelete, onEdit }: FoodLogCardProps) {
  return (
    <div className="glass-card rounded-xl p-4 hover:bg-[#1E293B]/80 transition-colors">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="font-medium text-base text-[#F8FAFC]">{log.food_name}</h3>
          <p className="text-sm text-[#94A3B8] mt-0.5">{log.quantity_g}g</p>
        </div>
        <div className="flex gap-2">
          {onEdit && (
            <button
              onClick={() => onEdit(log.id)}
              className="px-3 py-1.5 text-xs font-medium text-[#3B82F6] hover:bg-[#3B82F6]/10 rounded-lg transition-colors"
            >
              Edit
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(log.id)}
              className="px-3 py-1.5 text-xs font-medium text-[#EF4444] hover:bg-[#EF4444]/10 rounded-lg transition-colors"
            >
              Delete
            </button>
          )}
        </div>
      </div>
      <MacroDisplay
        macros={{
          calories: log.calculated_calories,
          protein: Number(log.calculated_protein),
          carbs: Number(log.calculated_carbs),
          fat: Number(log.calculated_fat),
        }}
        size="sm"
      />
    </div>
  );
}
