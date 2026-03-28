import browser from 'webextension-polyfill';
import type { Task } from '../types/task';

const STORAGE_KEY = 'taskboard_tasks';

export async function loadTasks(): Promise<Task[]> {
  try {
    const result = await browser.storage.local.get(STORAGE_KEY);
    const raw = result[STORAGE_KEY];
    if (Array.isArray(raw)) return raw as Task[];
    return [];
  } catch (err) {
    console.error('[TaskBoard] Failed to load tasks from storage:', err);
    return [];
  }
}

export async function saveTasks(tasks: Task[]): Promise<void> {
  try {
    await browser.storage.local.set({ [STORAGE_KEY]: tasks });
  } catch (err) {
    console.error('[TaskBoard] Failed to save tasks to storage:', err);
  }
}
