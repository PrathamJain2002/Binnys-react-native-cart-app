import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';

interface AuthStore {
  token: string | null;
  isAuthenticated: boolean;
  setToken: (token: string) => Promise<void>;
  clearToken: () => Promise<void>;
  loadToken: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set) => ({
  token: null,
  isAuthenticated: false,
  
  setToken: async (token: string) => {
    try {
      await SecureStore.setItemAsync('authToken', token);
      set({ token, isAuthenticated: true });
    } catch (error) {
      console.error('Error saving token:', error);
    }
  },
  
  clearToken: async () => {
    try {
      await SecureStore.deleteItemAsync('authToken');
      set({ token: null, isAuthenticated: false });
    } catch (error) {
      console.error('Error clearing token:', error);
    }
  },
  
  loadToken: async () => {
    try {
      const token = await SecureStore.getItemAsync('authToken');
      if (token) {
        set({ token, isAuthenticated: true });
      }
    } catch (error) {
      console.error('Error loading token:', error);
    }
  },
}));
