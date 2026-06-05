import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Task, FilterType, Priority } from '../types';

interface TaskContextType {
  tasks: Task[];
  filter: FilterType;
  editingTask: Task | null;
  setFilter: (filter: FilterType) => void;
  addTask: (name: string, description: string, priority: Priority) => void;
  updateTask: (id: string, updatedFields: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  toggleComplete: (id: string) => void;
  setEditingTask: (task: Task | null) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider = ({ children }: { children: ReactNode }) => {
  // Initialize from localStorage directly to avoid state desync or blank-flash on load
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem('student-tasks');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error('Error parsing student-tasks from localStorage', e);
      return [];
    }
  });

  const [filter, setFilter] = useState<FilterType>('All');
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Sync tasks back to localStorage every time they change
  useEffect(() => {
    localStorage.setItem('student-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (name: string, description: string, priority: Priority) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      name: name.trim(),
      description: description.trim(),
      priority,
      status: 'Pending',
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const updateTask = (id: string, updatedFields: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedFields } : t))
    );
    // Clear editingTask if we were editing this specific task
    if (editingTask?.id === id) {
      setEditingTask(null);
    }
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (editingTask?.id === id) {
      setEditingTask(null);
    }
  };

  const toggleComplete = (id: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === 'Completed' ? 'Pending' : 'Completed' }
          : t
      )
    );
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        filter,
        editingTask,
        setFilter,
        addTask,
        updateTask,
        deleteTask,
        toggleComplete,
        setEditingTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};
