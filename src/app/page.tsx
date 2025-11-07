'use client';

import { useState, useEffect } from 'react';
import { taskService } from '@/services/taskService';
import { Task, CreateTaskInput, UpdateTaskInput } from '@/types/task';
import TaskForm from '@/components/TaskForm';
import TaskList from '@/components/TaskList';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckSquare } from 'lucide-react';

export default function Page() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    setTasks(taskService.getTasks());
    const unsubscribe = taskService.subscribe(() => {
      setTasks(taskService.getTasks());
    });
    return () => {
      unsubscribe();
    };
  }, []);

  const handleCreateTask = (input: CreateTaskInput) => {
    taskService.createTask(input);
  };

  const handleToggleTask = (id: string) => {
    taskService.toggleTask(id);
  };

  const handleUpdateTask = (id: string, input: UpdateTaskInput) => {
    taskService.updateTask(id, input);
  };

  const handleDeleteTask = (id: string) => {
    taskService.deleteTask(id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container max-w-4xl mx-auto py-8 px-4">
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <CheckSquare className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold tracking-tight">Task Manager</h1>
          </div>
          <p className="text-muted-foreground">
            Organize your tasks and boost your productivity
          </p>
        </div>

        <Card className="mb-6 shadow-lg">
          <CardHeader>
            <CardTitle>Create New Task</CardTitle>
            <CardDescription>
              Add a new task to your list with optional details
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TaskForm onSubmit={handleCreateTask} />
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Your Tasks</CardTitle>
            <CardDescription>
              Manage and track your tasks efficiently
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TaskList
              tasks={tasks}
              onToggle={handleToggleTask}
              onUpdate={handleUpdateTask}
              onDelete={handleDeleteTask}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}