import { CalculatedMacros } from '@/lib/types';

interface MacroDisplayProps {
  macros: CalculatedMacros;
  size?: 'sm' | 'md' | 'lg';
}

export default function MacroDisplay({ macros, size = 'md' }: MacroDisplayProps) {
  const sizes = {
    sm: { value: 'text-base', label: 'text-xs', gap: 'gap-2' },
    md: { value: 'text-lg', label: 'text-sm', gap: 'gap-3' },
    lg: { value: 'text-2xl', label: 'text-sm', gap: 'gap-4' },
  }[size];

  return (
    <div className={`grid grid-cols-4 ${sizes.gap}`}>
      <div className="flex flex-col items-center p-3 bg-[#1E293B] rounded-xl border border-[#334155]">
        <span className={`font-bold text-[#F97316] ${sizes.value}`}>{macros.calories}</span>
        <span className={`${sizes.label} text-[#94A3B8] font-medium mt-1`}>Calories</span>
      </div>
      <div className="flex flex-col items-center p-3 bg-[#1E293B] rounded-xl border border-[#334155]">
        <span className={`font-bold text-[#3B82F6] ${sizes.value}`}>{macros.protein}g</span>
        <span className={`${sizes.label} text-[#94A3B8] font-medium mt-1`}>Protein</span>
      </div>
      <div className="flex flex-col items-center p-3 bg-[#1E293B] rounded-xl border border-[#334155]">
        <span className={`font-bold text-[#EAB308] ${sizes.value}`}>{macros.carbs}g</span>
        <span className={`${sizes.label} text-[#94A3B8] font-medium mt-1`}>Carbs</span>
      </div>
      <div className="flex flex-col items-center p-3 bg-[#1E293B] rounded-xl border border-[#334155]">
        <span className={`font-bold text-[#EC4899] ${sizes.value}`}>{macros.fat}g</span>
        <span className={`${sizes.label} text-[#94A3B8] font-medium mt-1`}>Fat</span>
      </div>
    </div>
  );
}
