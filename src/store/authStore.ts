import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, AuthState } from '../types/user';

interface AuthStore extends AuthState {
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

// Mock users database
const mockUsers: Omit<User, 'isOnline'>[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', avatar: '👩‍💼' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', avatar: '👨‍💻' },
  { id: '3', name: 'Carol Davis', email: 'carol@example.com', avatar: '👩‍🎨' }
];

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      
      login: async (email: string, password: string) => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const user = mockUsers.find(u => u.email === email);
        if (user && password.length >= 3) {
          set({
            user: { ...user, isOnline: true },
            isAuthenticated: true
          });
          return true;
        }
        return false;
      },
      
      register: async (name: string, email: string, password: string) => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));
        
        if (name && email && password.length >= 3) {
          const newUser: User = {
            id: Date.now().toString(),
            name,
            email,
            avatar: '👤',
            isOnline: true
          };
          
          set({
            user: newUser,
            isAuthenticated: true
          });
          return true;
        }
        return false;
      },
      
      logout: () => {
        set({ user: null, isAuthenticated: false });
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated 
      }),
    }
  )
);