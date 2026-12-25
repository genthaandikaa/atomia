import { create } from 'zustand';

const TOKEN_STORAGE_KEY = 'chronodesk_token';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role?: string;
}

interface AuthStoreState {
  token: string | null;
  user: AuthUser | null;
  setSession: (token: string, user: AuthUser) => void;
  clearSession: () => void;
}

function readStoredToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export const useAuthStore = create<AuthStoreState>((set) => ({
  token: readStoredToken(),
  user: null,
  setSession: (token, user) => {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
    set({ token, user });
  },
  clearSession: () => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    set({ token: null, user: null });
  },
}));
