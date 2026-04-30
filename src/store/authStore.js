import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  isAuthenticated: false, // Por defecto, no está logueado
  login: () => set({ isAuthenticated: true }),
  logout: () => set({ isAuthenticated: false }),
}));