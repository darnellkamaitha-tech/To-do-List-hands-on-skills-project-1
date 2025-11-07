import { Task, CreateTaskInput, UpdateTaskInput } from '@/types/task';

class TaskService {
  private tasks: Task[] = [];
  private listeners: Set<() => void> = new Set();

  constructor() {
    // Load tasks from localStorage on initialization
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('tasks');
      if (stored) {
        this.tasks = JSON.parse(stored);
      }
    }
  }

  private persist() {
    if (typeof window !== 'undefined') {
      localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }
    this.notifyListeners();
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener());
  }

  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  getTasks(): Task[] {
    return [...this.tasks];
  }

  getTask(id: string): Task | undefined {
    return this.tasks.find(task => task.id === id);
  }

  createTask(input: CreateTaskInput): Task {
    const task: Task = {
      ...input,
      id: crypto.randomUUID(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    this.tasks.unshift(task);
    this.persist();
    return task;
  }

  updateTask(id: string, input: UpdateTaskInput): Task | null {
    const index = this.tasks.findIndex(task => task.id === id);
    if (index === -1) return null;

    this.tasks[index] = { ...this.tasks[index], ...input };
    this.persist();
    return this.tasks[index];
  }

  deleteTask(id: string): boolean {
    const index = this.tasks.findIndex(task => task.id === id);
    if (index === -1) return false;

    this.tasks.splice(index, 1);
    this.persist();
    return true;
  }

  toggleTask(id: string): Task | null {
    const task = this.tasks.find(task => task.id === id);
    if (!task) return null;

    task.completed = !task.completed;
    this.persist();
    return task;
  }
}

export const taskService = new TaskService();
