import type { Task } from '../types/task';
import { PriorityBadge } from './PriorityBadge';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const isHigh = task.priority === 'high';
  const isMed = task.priority === 'medium';

  return (
    <li
      className={`group relative flex items-center gap-2.5 px-2.5 py-2.5 pl-1.5 bg-white/5 border border-white/10 rounded-lg overflow-hidden transition-all duration-200 animate-slide-in hover:bg-white/10 hover:border-white/20 ${task.completed ? 'opacity-65' : ''}`}
      data-priority={task.priority}
    >
      {/* Priority accent stripe */}
      <div
        className={`absolute left-0 top-0 bottom-0 w-[3px] rounded-l-[2px] ${isHigh ? 'bg-[#ef4444]' : isMed ? 'bg-[#f59e0b]' : 'bg-[#10b981]'}`}
        aria-hidden="true"
      />

      {/* Checkbox */}
      <button
        className={`flex items-center justify-center w-5 h-5 rounded-md border-2 shrink-0 transition-all duration-200 text-white ${task.completed ? 'bg-linear-to-br from-violet-600 to-indigo-600 border-transparent' : 'border-white/20 hover:border-violet-600 hover:bg-[rgba(124,58,237,0.15)]'}`}
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
        role="checkbox"
        aria-checked={task.completed}
        id={`task-check-${task.id}`}
      >
        {task.completed && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      {/* Title + badge */}
      <div className="flex-1 min-w-0 flex flex-col gap-1">
        <span className={`text-[13px] font-medium leading-[1.4] wrap-break-word transition-colors duration-200 ${task.completed ? 'line-through text-white/30' : 'text-[#f1f0fb]'}`}>{task.title}</span>
        <PriorityBadge priority={task.priority} />
      </div>

      {/* Delete button */}
      <button
        className="flex items-center justify-center w-[26px] h-[26px] rounded-md text-white/30 opacity-0 shrink-0 transition-all duration-150 group-hover:opacity-100 hover:text-[#fca5a5] hover:bg-[rgba(239,68,68,0.1)]"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete task: ${task.title}`}
        id={`task-delete-${task.id}`}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </li>
  );
}
