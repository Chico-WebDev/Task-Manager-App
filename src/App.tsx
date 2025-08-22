import React, { useEffect } from 'react';
import { useAuthStore } from './store/authStore';
import { useThemeStore } from './store/themeStore';
import { AuthForm } from './components/auth/AuthForm';
import { Dashboard } from './components/dashboard/Dashboard';

function App() {
  const { isAuthenticated } = useAuthStore();
  const { isDark } = useThemeStore();

  useEffect(() => {
    // Apply theme to document on app load
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="transition-colors duration-300">
      {isAuthenticated ? <Dashboard /> : <AuthForm />}
    </div>
  );
}

export default App;