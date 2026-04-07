import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { StorageKeysEnum } from '@/enums/storageKeys.enum.ts';

import { getStorageItem, removeStorageItem } from '@/lib/localStorage.ts';

interface AuthStore {
  auth: Record<string, unknown> | null;
  setAuth: (auth: Record<string, unknown>) => void;

  jwt: string | null;
  login: (jwt: string) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      auth: null,
      setAuth: (auth: Record<string, unknown>) => {
        set({ auth });
      },

      jwt: getStorageItem(StorageKeysEnum.jwt) ?? null,
      login: (jwt: string) => {
        set({ jwt });
      },
      clearAuth: () => {
        // Your logout logic goes here
        removeStorageItem(StorageKeysEnum.jwt);
        set({ jwt: null, auth: null });
      },
    }),
    {
      name: 'auth',
      version: 1,
    }
  )
);
