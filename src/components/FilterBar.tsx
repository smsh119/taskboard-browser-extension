import type { FilterType } from '../types/task';

interface FilterBarProps {
  filter: FilterType;
  onFilterChange: (f: FilterType) => void;
  completedCount: number;
  onClearCompleted: () => void;
}

const FILTERS: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Done' },
];

export function FilterBar({
  filter,
  onFilterChange,
  completedCount,
  onClearCompleted,
}: FilterBarProps) {
  return (
    <div className="flex items-center justify-between gap-2" role="toolbar" aria-label="Task filters">
      <div className="flex gap-[2px] bg-white/5 border border-white/10 rounded-full p-[3px]" role="group" aria-label="Filter tasks">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            className={`px-3 py-1 text-[11.5px] font-semibold rounded-full text-white/50 transition-all duration-200 tracking-[0.15px] hover:text-[#f1f0fb] ${filter === value ? 'bg-linear-to-br from-violet-600 to-indigo-600 text-white hover:text-white' : ''}`}
            onClick={() => onFilterChange(value)}
            aria-pressed={filter === value}
            id={`filter-${value}`}
          >
            {label}
          </button>
        ))}
      </div>

      {completedCount > 0 && (
        <button
          className="text-[11px] font-semibold text-white/30 px-2.5 py-1 rounded-full border border-white/10 transition-all duration-200 whitespace-nowrap hover:text-[#fca5a5] hover:border-[rgba(239,68,68,0.3)] hover:bg-[rgba(239,68,68,0.07)]"
          onClick={onClearCompleted}
          id="clear-completed-btn"
          aria-label={`Clear ${completedCount} completed task${completedCount !== 1 ? 's' : ''}`}
        >
          Clear done
        </button>
      )}
    </div>
  );
}
