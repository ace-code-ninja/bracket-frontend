import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type ColorMode = 'light' | 'dark';

interface BracketThemePreference {
  hasUserOverride: boolean;
  userTheme?: ColorMode;
  bracketThemeApplied?: boolean;
}

interface ThemePreferenceState {
  bracketThemePreferences: Record<string, BracketThemePreference>;
  setUserThemePreference: (bracketId: string, theme: ColorMode) => void;
  markBracketThemeApplied: (bracketId: string) => void;
  getUserPreference: (bracketId: string) => BracketThemePreference | undefined;
  hasUserOverride: (bracketId: string) => boolean;
  shouldApplyBracketTheme: (bracketId: string) => boolean;
  clearOldPreferences: (daysToKeep?: number) => void;
}

const STORAGE_KEY = 'bracket-theme-preferences';
const MAX_PREFERENCES = 50;

export const useThemePreferenceStore = create<ThemePreferenceState>()(
  persist(
    (set, get) => ({
      bracketThemePreferences: {},

      setUserThemePreference: (bracketId: string, theme: ColorMode) => {
        set((state) => ({
          bracketThemePreferences: {
            ...state.bracketThemePreferences,
            [bracketId]: {
              hasUserOverride: true,
              userTheme: theme,
              bracketThemeApplied: true,
            },
          },
        }));
      },

      markBracketThemeApplied: (bracketId: string) => {
        set((state) => {
          const existing = state.bracketThemePreferences[bracketId];
          if (existing?.hasUserOverride) {
            return state;
          }

          return {
            bracketThemePreferences: {
              ...state.bracketThemePreferences,
              [bracketId]: {
                hasUserOverride: false,
                bracketThemeApplied: true,
              },
            },
          };
        });
      },

      getUserPreference: (bracketId: string) => {
        return get().bracketThemePreferences[bracketId];
      },

      hasUserOverride: (bracketId: string) => {
        const preference = get().bracketThemePreferences[bracketId];
        return preference?.hasUserOverride ?? false;
      },

      shouldApplyBracketTheme: (bracketId: string) => {
        const preference = get().bracketThemePreferences[bracketId];
        return !preference?.bracketThemeApplied;
      },

      clearOldPreferences: (daysToKeep = 30) => {
        set((state) => {
          const preferences = state.bracketThemePreferences;
          const entries = Object.entries(preferences);

          if (entries.length <= MAX_PREFERENCES) {
            return state;
          }

          const sortedEntries = entries.slice(-MAX_PREFERENCES);
          const newPreferences = Object.fromEntries(sortedEntries);

          return {
            bracketThemePreferences: newPreferences,
          };
        });
      },
    }),
    {
      name: STORAGE_KEY,
      version: 1,
    }
  )
);
