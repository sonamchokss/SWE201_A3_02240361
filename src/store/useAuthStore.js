import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Global auth state — persisted to AsyncStorage via Zustand middleware.
 * On app start, Zustand rehydrates this before AppNavigator renders.
 */
const useAuthStore = create(
  persist(
    (set) => ({
      user:            null,
      token:           null,
      isAuthenticated: false,
      _hasHydrated:    false,

      // Called by onRehydrateStorage once AsyncStorage is read
      setHasHydrated: (val) => set({ _hasHydrated: val }),

      signIn: (userData, token) =>
        set({ user: userData, token, isAuthenticated: true }),

      signOut: () =>
        set({ user: null, token: null, isAuthenticated: false }),
    }),
    {
      name:    'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        // Mark hydration complete so App.js stops showing the splash loader
        state?.setHasHydrated(true);
      },
    }
  )
);

export default useAuthStore;
