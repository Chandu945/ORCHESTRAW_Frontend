import { create } from 'zustand';
import { storage } from '@/utils/storage';

interface AuthState {
  isAuthenticated: boolean;
  user: { name: string } | null;
  // We change login to async because storage is async
  login: (name: string, token: string) => Promise<void>;
  logout: () => Promise<void>;
  checkLoginStatus: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,

  login: async (name, token) => {
    await storage.setToken(token); // Save to SecureStore
    set({ isAuthenticated: true, user: { name } });
  },

  logout: async () => {
    await storage.removeToken(); // Delete from SecureStore
    set({ isAuthenticated: false, user: null });
  },

  // Call this when the app starts
  checkLoginStatus: async () => {
    const token = await storage.getToken();
    if (token) {
      // In a real app, you would validate this token with the backend here
      set({ isAuthenticated: true, user: { name: 'Returning User' } });
    }
  },
}));
