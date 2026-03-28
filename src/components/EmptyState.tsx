import type { FilterType } from '../types/task';

export function EmptyState({ filter }: { filter: FilterType }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-2.5 p-6 text-center" role="status" aria-label="No tasks">
      <div className="opacity-70 animate-slide-in" aria-hidden="true">
        <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
          <circle cx="26" cy="26" r="25" stroke="url(#eg)" strokeWidth="1.5" strokeDasharray="4 3" />
          <path
            d="M18 26l5 5 11-11"
            stroke="url(#eg2)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id="eg" x1="1" y1="1" x2="51" y2="51" gradientUnits="userSpaceOnUse">
              <stop stopColor="#7c3aed" stopOpacity="0.5" />
              <stop offset="1" stopColor="#4f46e5" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="eg2" x1="18" y1="20" x2="29" y2="31" gradientUnits="userSpaceOnUse">
              <stop stopColor="#a78bfa" />
              <stop offset="1" stopColor="#818cf8" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <p className="text-[15px] font-bold text-white/50">All clear!</p>
      <p className="text-[12.5px] font-normal text-white/30 leading-normal">{filter === 'completed' ? 'No completed tasks yet.' : 'Add your first task above to get started.'}</p>
    </div>
  );
}
