import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { Task, TaskStatus, TaskUpdate } from '../types/task';

interface TaskStore {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => Task;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  moveTask: (id: string, newStatus: TaskStatus) => void;
  setTasks: (tasks: Task[]) => void;
}

// Mock initial tasks
const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Design système de navigation',
    description: 'Créer les wireframes et le prototype pour la nouvelle navigation',
    status: 'todo',
    assignedTo: 'Alice Johnson',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10')
  },
  {
    id: '2',
    title: 'Intégrer API utilisateurs',
    description: 'Connecter le frontend avec les endpoints d\'authentification',
    status: 'in-progress',
    assignedTo: 'Bob Smith',
    createdAt: new Date('2024-01-09'),
    updatedAt: new Date('2024-01-11')
  },
  {
    id: '3',
    title: 'Tests unitaires',
    description: 'Écrire les tests pour les composants principaux',
    status: 'todo',
    assignedTo: 'Carol Davis',
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-08')
  },
  {
    id: '4',
    title: 'Optimisation performances',
    description: 'Analyser et améliorer les temps de chargement',
    status: 'done',
    assignedTo: 'Alice Johnson',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-12')
  }
];

export const useTaskStore = create<TaskStore>()(
  devtools(
    (set, get) => ({
      tasks: mockTasks,
      
      addTask: (taskData) => {
        const newTask: Task = {
          ...taskData,
          id: Date.now().toString(),
          createdAt: new Date(),
          updatedAt: new Date()
        };
        
        set((state) => ({
          tasks: [...state.tasks, newTask]
        }), false, 'addTask');
        
        return newTask;
      },
      
      updateTask: (id, updates) => {
        set((state) => ({
          tasks: state.tasks.map(task =>
            task.id === id
              ? { ...task, ...updates, updatedAt: new Date() }
              : task
          )
        }), false, 'updateTask');
      },
      
      deleteTask: (id) => {
        set((state) => ({
          tasks: state.tasks.filter(task => task.id !== id)
        }), false, 'deleteTask');
      },
      
      moveTask: (id, newStatus) => {
        set((state) => ({
          tasks: state.tasks.map(task =>
            task.id === id
              ? { ...task, status: newStatus, updatedAt: new Date() }
              : task
          )
        }), false, 'moveTask');
      },
      
      setTasks: (tasks) => {
        set({ tasks }, false, 'setTasks');
      }
    }),
    { name: 'task-store' }
  )
);