import React from 'react';
import { motion } from 'framer-motion';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { PlusIcon } from '@heroicons/react/24/outline';
import { TaskCard } from './TaskCard';
import { Button } from '../ui/Button';
import type { Task, TaskStatus } from '../../types/task';

interface KanbanColumnProps {
  status: TaskStatus;
  title: string;
  tasks: Task[];
  onAddTask: (status: TaskStatus) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
}

const columnColors = {
  'todo': 'bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700',
  'in-progress': 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800',
  'done': 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
};

const headerColors = {
  'todo': 'text-gray-700 dark:text-gray-300',
  'in-progress': 'text-blue-700 dark:text-blue-300', 
  'done': 'text-green-700 dark:text-green-300'
};

export const KanbanColumn: React.FC<KanbanColumnProps> = ({
  status,
  title,
  tasks,
  onAddTask,
  onEditTask,
  onDeleteTask
}) => {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <div className="flex-1 min-w-80">
      <div className={`
        rounded-lg border-2 transition-all duration-200
        ${columnColors[status]}
        ${isOver ? 'ring-2 ring-blue-400 ring-opacity-50 border-blue-400' : ''}
      `}>
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <h3 className={`font-semibold text-lg ${headerColors[status]}`}>
                {title}
              </h3>
              <span className="bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-2 py-1 rounded-full text-sm font-medium">
                {tasks.length}
              </span>
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => onAddTask(status)}
            className="w-full justify-center text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-blue-400"
          >
            <PlusIcon className="h-4 w-4 mr-2" />
            Ajouter une tâche
          </Button>
        </div>

        <div
          ref={setNodeRef}
          className="p-4 min-h-96 space-y-3"
        >
          <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
            {tasks.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center justify-center h-32 text-gray-400 dark:text-gray-600 text-sm"
              >
                Aucune tâche dans cette colonne
              </motion.div>
            ) : (
              tasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={onEditTask}
                  onDelete={onDeleteTask}
                />
              ))
            )}
          </SortableContext>
        </div>
      </div>
    </div>
  );
};