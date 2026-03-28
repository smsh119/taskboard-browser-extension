export type Priority = 'high' | 'medium' | 'low';

export type FilterType = 'all' | 'active' | 'completed';

export interface Task {
  id: string;
  title: string;
  priority: Priority;
  completed: boolean;
  createdAt: number;
}
