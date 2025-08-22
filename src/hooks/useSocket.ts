import { useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuthStore } from '../store/authStore';
import { useTaskStore } from '../store/taskStore';
import type { Task, TaskUpdate } from '../types/task';

export const useSocket = () => {
  const socket = useRef<Socket | null>(null);
  const { user } = useAuthStore();
  const { addTask, updateTask, deleteTask, setTasks } = useTaskStore();

  useEffect(() => {
    if (user) {
      // Mock socket connection - in real app, connect to actual Socket.io server
      socket.current = {
        emit: (event: string, data: any) => {
          console.log('Socket emit:', event, data);
          // Simulate broadcasting to other users
          setTimeout(() => {
            handleSocketEvent(event, data);
          }, 100);
        },
        on: () => {},
        off: () => {},
        disconnect: () => {}
      } as any;

      // Simulate receiving real-time updates
      const interval = setInterval(() => {
        // Simulate random task updates from other users
        if (Math.random() > 0.95) {
          simulateRealTimeUpdate();
        }
      }, 2000);

      return () => {
        clearInterval(interval);
        if (socket.current) {
          socket.current.disconnect();
        }
      };
    }
  }, [user]);

  const handleSocketEvent = (event: string, data: any) => {
    switch (event) {
      case 'task:created':
        // Don't add if it's from current user to avoid duplicates
        if (data.createdBy !== user?.id) {
          // In real app, this would be handled by socket listeners
        }
        break;
      case 'task:updated':
        if (data.updatedBy !== user?.id) {
          updateTask(data.id, data.updates);
        }
        break;
      case 'task:deleted':
        if (data.deletedBy !== user?.id) {
          deleteTask(data.id);
        }
        break;
    }
  };

  const simulateRealTimeUpdate = () => {
    // Simulate another user updating a task
    const mockUpdate = {
      type: 'notification',
      message: `${['Alice Johnson', 'Bob Smith', 'Carol Davis'][Math.floor(Math.random() * 3)]} updated a task`,
      timestamp: new Date()
    };
    
    // Show notification (would be handled by notification system)
    console.log('Real-time update:', mockUpdate);
  };

  const emitTaskCreated = (task: Task) => {
    socket.current?.emit('task:created', { ...task, createdBy: user?.id });
  };

  const emitTaskUpdated = (taskUpdate: TaskUpdate) => {
    socket.current?.emit('task:updated', { ...taskUpdate, updatedBy: user?.id });
  };

  const emitTaskDeleted = (taskId: string) => {
    socket.current?.emit('task:deleted', { id: taskId, deletedBy: user?.id });
  };

  return {
    emitTaskCreated,
    emitTaskUpdated,
    emitTaskDeleted
  };
};