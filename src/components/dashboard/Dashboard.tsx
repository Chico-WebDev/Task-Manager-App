import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Header } from '../layout/Header';
import { KanbanBoard } from '../tasks/KanbanBoard';
import { useThemeStore } from '../../store/themeStore';

export const Dashboard: React.FC = () => {
  const { isDark } = useThemeStore();

  useEffect(() => {
    // Apply theme to document
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Tableau de bord
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Gérez vos tâches avec le système Kanban en temps réel
          </p>
        </motion.div>

        <div className="h-[calc(100vh-12rem)]">
          <KanbanBoard />
        </div>
      </main>

      {/* Real-time status indicator */}
      <div className="fixed bottom-4 right-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-green-500 text-white px-3 py-2 rounded-full text-sm font-medium flex items-center space-x-2 shadow-lg"
        >
          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
          <span>Connecté en temps réel</span>
        </motion.div>
      </div>
    </div>
  );
};