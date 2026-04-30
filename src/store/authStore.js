import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  loading: true, // Para saber si estamos verificando la sesión al cargar

  setUser: (user) => set({ 
    user, 
    isAuthenticated: !!user, 
    loading: false 
  }),

  logout: () => set({ 
    user: null, 
    isAuthenticated: false, 
    loading: false 
  }),
}));