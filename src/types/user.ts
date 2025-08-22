export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  isOnline: boolean;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}