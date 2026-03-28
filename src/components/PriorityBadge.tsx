import type { Priority } from '../types/task';

interface PriorityBadgeProps {
  priority: Priority;
  size?: 'sm' | 'md';
}

const config: Record<Priority, { label: string; className: string }> = {
  high: {
    label: 'High',
    className: 'bg-[rgba(239,68,68,0.15)] text-[#fca5a5] border-[rgba(239,68,68,0.25)]',
  },
  medium: {
    label: 'Med',
    className: 'bg-[rgba(245,158,11,0.15)] text-[#fcd34d] border-[rgba(245,158,11,0.25)]',
  },
  low: {
    label: 'Low',
    className: 'bg-[rgba(16,185,129,0.15)] text-[#6ee7b7] border-[rgba(16,185,129,0.25)]',
  },
};

export function PriorityBadge({ priority, size = 'sm' }: PriorityBadgeProps) {
  const { label, className } = config[priority];
  return (
    <span className={`inline-flex items-center rounded-full font-bold uppercase tracking-[0.4px] w-fit border ${className} ${size === 'md' ? 'text-[11.5px] px-[9px] py-[3px]' : 'text-[10px] px-[7px] py-[2px]'}`}>
      {label}
    </span>
  );
}
