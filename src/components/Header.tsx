interface HeaderProps {
  completedCount: number;
  totalCount: number;
}

export function Header({ completedCount, totalCount }: HeaderProps) {
  const progress = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return (
    <header className="px-4 pt-4 pb-3 border-b border-white/10">
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-[9px]">
          <div className="flex items-center justify-center w-[34px] h-[34px] bg-[rgba(124,58,237,0.15)] border border-[rgba(124,58,237,0.25)] rounded-md">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="3" width="8" height="8" rx="2" fill="url(#grad)" />
              <rect x="13" y="3" width="8" height="8" rx="2" fill="url(#grad)" opacity="0.6" />
              <rect x="3" y="13" width="8" height="8" rx="2" fill="url(#grad)" opacity="0.6" />
              <rect x="13" y="13" width="8" height="8" rx="2" fill="url(#grad)" opacity="0.3" />
              <defs>
                <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#a78bfa" />
                  <stop offset="100%" stopColor="#818cf8" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <h1 className="text-[17px] font-bold tracking-tight bg-clip-text text-transparent bg-linear-to-br from-[#c4b5fd] to-[#a5b4fc]">TaskBoard</h1>
        </div>
        <div className="flex flex-col items-end gap-px">
          <span className="text-sm font-bold text-[#f1f0fb] leading-none">
            {completedCount}
            <span className="text-white/30 font-normal mx-[2px]">/</span>
            {totalCount}
          </span>
          <span className="text-[10px] font-medium text-white/30 uppercase tracking-[0.6px]">done</span>
        </div>
      </div>

      {totalCount > 0 && (
        <div className="h-[3px] bg-white/10 rounded-full overflow-hidden" role="progressbar" aria-valuenow={progress} aria-valuemax={100}>
          <div className="h-full bg-linear-to-r from-violet-600 to-indigo-600 rounded-full transition-all duration-400 ease-out animate-progress-glow" style={{ width: `${progress}%` }} />
        </div>
      )}
    </header>
  );
}
