export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: string;
  createdAt: string;
}

export type CreateTaskInput = Omit<Task, 'id' | 'createdAt' | 'completed'>;
export type UpdateTaskInput = Partial<Omit<Task, 'id' | 'createdAt'>>;
