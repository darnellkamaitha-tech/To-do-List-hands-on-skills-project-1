'use client';

import { Task, UpdateTaskInput } from '@/types/task';
import TaskItem from './TaskItem';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CheckCircle2, Circle, ListTodo } from 'lucide-react';

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onUpdate: (id: string, input: UpdateTaskInput) => void;
  onDelete: (id: string) => void;
}

export default function TaskList({ tasks, onToggle, onUpdate, onDelete }: TaskListProps) {
  const activeTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);

  const EmptyState = ({ message }: { message: string }) => (
    <div className="text-center py-12 text-muted-foreground">
      <ListTodo className="h-12 w-12 mx-auto mb-3 opacity-50" />
      <p>{message}</p>
    </div>
  );

  return (
    <Tabs defaultValue="all" className="w-full">
      <TabsList className="grid w-full grid-cols-3 mb-6">
        <TabsTrigger value="all" className="gap-2">
          <ListTodo className="h-4 w-4" />
          All ({tasks.length})
        </TabsTrigger>
        <TabsTrigger value="active" className="gap-2">
          <Circle className="h-4 w-4" />
          Active ({activeTasks.length})
        </TabsTrigger>
        <TabsTrigger value="completed" className="gap-2">
          <CheckCircle2 className="h-4 w-4" />
          Completed ({completedTasks.length})
        </TabsTrigger>
      </TabsList>

      <TabsContent value="all" className="space-y-3">
        {tasks.length === 0 ? (
          <EmptyState message="No tasks yet. Create your first task above!" />
        ) : (
          tasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          ))
        )}
      </TabsContent>

      <TabsContent value="active" className="space-y-3">
        {activeTasks.length === 0 ? (
          <EmptyState message="No active tasks. Great job!" />
        ) : (
          activeTasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          ))
        )}
      </TabsContent>

      <TabsContent value="completed" className="space-y-3">
        {completedTasks.length === 0 ? (
          <EmptyState message="No completed tasks yet." />
        ) : (
          completedTasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          ))
        )}
      </TabsContent>
    </Tabs>
  );
}
