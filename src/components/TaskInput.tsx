import { useState, useRef, type KeyboardEvent } from 'react';
import type { Priority } from '../types/task';

interface TaskInputProps {
  onAdd: (title: string, priority: Priority) => void;
}

const PRIORITIES: { value: Priority; label: string; activeClasses: string; textClass: string }[] = [
  { value: 'high', label: '🔴 High', activeClasses: 'bg-[rgba(239,68,68,0.15)] border-[rgba(239,68,68,0.4)] text-[#fca5a5]', textClass: '' },
  { value: 'medium', label: '🟡 Medium', activeClasses: 'bg-[rgba(245,158,11,0.15)] border-[rgba(245,158,11,0.4)] text-[#fcd34d]', textClass: '' },
  { value: 'low', label: '🟢 Low', activeClasses: 'bg-[rgba(16,185,129,0.15)] border-[rgba(16,185,129,0.4)] text-[#6ee7b7]', textClass: '' },
];

export function TaskInput({ onAdd }: TaskInputProps) {
  const [value, setValue] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e?: any) => {
    e?.preventDefault();
    if (!value.trim()) return;
    onAdd(value, priority);
    setValue('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <form className="flex flex-col gap-2 p-2.5 bg-white/5 border border-white/10 rounded-xl transition-colors duration-200 focus-within:border-[rgba(124,58,237,0.4)] focus-within:ring-3 focus-within:ring-[rgba(124,58,237,0.08)]" onSubmit={handleSubmit} aria-label="Add a new task">
      <div className="flex items-center gap-2">
        <input
          ref={inputRef}
          id="new-task-input"
          className="flex-1 bg-transparent border-none outline-none font-sans text-[13.5px] font-medium text-[#f1f0fb] caret-violet-600 placeholder:text-white/30 placeholder:font-normal"
          type="text"
          placeholder="Add a new task…"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          maxLength={140}
          autoFocus
          autoComplete="off"
        />
        <button
          type="submit"
          className="flex items-center justify-center w-[30px] h-[30px] bg-linear-to-br from-violet-600 to-indigo-600 text-white rounded-md shrink-0 transition-all duration-150 disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 hover:scale-105 active:scale-95"
          disabled={!value.trim()}
          aria-label="Add task"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div className="flex gap-[6px]" role="group" aria-label="Task priority">
        {PRIORITIES.map(({ value: p, label, activeClasses }) => (
          <button
            key={p}
            type="button"
            className={`flex-1 py-1 px-1.5 text-[11px] font-semibold rounded-md border text-white/50 transition-all duration-200 tracking-[0.2px] hover:text-[#f1f0fb] hover:border-white/20 hover:bg-white/10 ${priority === p ? activeClasses + '!' : 'border-white/10 bg-transparent'}`}
            onClick={() => setPriority(p)}
            aria-pressed={priority === p}
          >
            {label}
          </button>
        ))}
      </div>
    </form>
  );
}
