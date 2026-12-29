import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface AuthState {
  token: string | null;
  login: (username: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      login: (username) => set({ token: `fake-token-${username}` }),
      logout: () => set({ token: null }),
    }),
    { name: 'auth', storage: createJSONStorage(() => sessionStorage) },
  ),
);