import type { Task, FilterType } from '../types/task';
import { TaskItem } from './TaskItem';
import { EmptyState } from './EmptyState';

interface TaskListProps {
  tasks: Task[];
  filter: FilterType;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  isLoading: boolean;
}

export function TaskList({ tasks, filter, onToggle, onDelete, isLoading }: TaskListProps) {
  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center" aria-live="polite" aria-label="Loading tasks">
        <div className="w-[28px] h-[28px] border-[2.5px] border-white/10 border-t-violet-600 rounded-full animate-[spin_700ms_linear_infinite]" />
      </div>
    );
  }

  if (tasks.length === 0) {
    return <EmptyState filter={filter} />;
  }

  return (
    <ul className="flex-1 flex flex-col gap-[5px] overflow-y-auto pr-[2px] custom-scrollbar" aria-label="Task list" aria-live="polite">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
