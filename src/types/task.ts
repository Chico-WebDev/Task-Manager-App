export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  assignedTo: string;
  createdAt: Date;
  updatedAt: Date;
}

export type TaskStatus = 'todo' | 'in-progress' | 'done';

export interface TaskUpdate {
  id: string;
  updates: Partial<Pick<Task, 'title' | 'description' | 'status' | 'assignedTo'>>;
}