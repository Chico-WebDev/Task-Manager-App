import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  DndContext, 
  DragEndEvent, 
  DragOverlay,
  DragStartEvent,
  closestCorners
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { useTaskStore } from '../../store/taskStore';
import { useSocket } from '../../hooks/useSocket';
import { KanbanColumn } from './KanbanColumn';
import { TaskCard } from './TaskCard';
import { TaskModal } from './TaskModal';
import type { Task, TaskStatus } from '../../types/task';

export const KanbanBoard: React.FC = () => {
  const { tasks, addTask, updateTask, deleteTask, moveTask } = useTaskStore();
  const { emitTaskCreated, emitTaskUpdated, emitTaskDeleted } = useSocket();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [newTaskStatus, setNewTaskStatus] = useState<TaskStatus>('todo');
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const columns = [
    { status: 'todo' as TaskStatus, title: 'À faire' },
    { status: 'in-progress' as TaskStatus, title: 'En cours' },
    { status: 'done' as TaskStatus, title: 'Terminé' }
  ];

  const tasksByStatus = useMemo(() => {
    return columns.reduce((acc, column) => {
      acc[column.status] = tasks.filter(task => task.status === column.status);
      return acc;
    }, {} as Record<TaskStatus, Task[]>);
  }, [tasks]);

  const handleAddTask = (status: TaskStatus) => {
    setNewTaskStatus(status);
    setEditingTask(null);
    setModalMode('create');
    setIsModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setModalMode('edit');
    setIsModalOpen(true);
  };

  const handleDeleteTask = (id: string) => {
    deleteTask(id);
    emitTaskDeleted(id);
  };

  const handleSaveTask = (taskData: Partial<Task>) => {
    if (modalMode === 'create') {
      const newTask = addTask({
        title: taskData.title!,
        description: taskData.description!,
        status: taskData.status || newTaskStatus,
        assignedTo: taskData.assignedTo!
      });
      emitTaskCreated(newTask);
    } else if (editingTask) {
      updateTask(editingTask.id, taskData);
      emitTaskUpdated({
        id: editingTask.id,
        updates: taskData
      });
    }
  };

  const handleDragStart = (event: DragStartEvent) => {
    const task = tasks.find(t => t.id === event.active.id);
    setActiveTask(task || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const taskId = active.id as string;
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    // Check if dropped on a different column
    if (over.id !== task.status) {
      const newStatus = over.id as TaskStatus;
      moveTask(taskId, newStatus);
      emitTaskUpdated({
        id: taskId,
        updates: { status: newStatus }
      });
    }

    // Handle reordering within the same column (could be implemented later)
  };

  return (
    <div className="h-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex space-x-6 h-full overflow-x-auto pb-4"
      >
        <DndContext
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          {columns.map(column => (
            <KanbanColumn
              key={column.status}
              status={column.status}
              title={column.title}
              tasks={tasksByStatus[column.status]}
              onAddTask={handleAddTask}
              onEditTask={handleEditTask}
              onDeleteTask={handleDeleteTask}
            />
          ))}

          <DragOverlay>
            {activeTask && (
              <div className="rotate-6 opacity-90">
                <TaskCard
                  task={activeTask}
                  onEdit={() => {}}
                  onDelete={() => {}}
                />
              </div>
            )}
          </DragOverlay>
        </DndContext>
      </motion.div>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        task={editingTask}
        mode={modalMode}
      />
    </div>
  );
};