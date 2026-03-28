import { useState, useEffect, useCallback } from 'react';
import type { Task, Priority, FilterType } from '../types/task';
import { loadTasks, saveTasks } from '../lib/storage';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [isLoading, setIsLoading] = useState(true);

  // Load tasks from storage on mount
  useEffect(() => {
    loadTasks().then((stored) => {
      setTasks(stored);
      setIsLoading(false);
    });
  }, []);

  // Sync tasks to storage whenever they change (skip the initial empty load)
  useEffect(() => {
    if (!isLoading) {
      saveTasks(tasks);
    }
  }, [tasks, isLoading]);

  const addTask = useCallback((title: string, priority: Priority) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: trimmed,
      priority,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const clearCompleted = useCallback(() => {
    setTasks((prev) => prev.filter((t) => !t.completed));
  }, []);

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    filter,
    setFilter,
    isLoading,
    completedCount,
    totalCount,
    addTask,
    toggleTask,
    deleteTask,
    clearCompleted,
  };
}
