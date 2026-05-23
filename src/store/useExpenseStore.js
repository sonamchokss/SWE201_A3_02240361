import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Global expense & category state.
 * Only selectedFilter and categories are persisted (preferences + reference data).
 * The expense list is always fetched fresh from the API.
 */
const useExpenseStore = create(
  persist(
    (set, get) => ({
      // ── Data ──────────────────────────────────────────────────────────────
      expenses:       [],
      categories:     [],
      isLoading:      false,
      error:          null,

      // ── Persisted preferences ─────────────────────────────────────────────
      selectedFilter: 'all',   // 'all' | categoryId string
      searchQuery:    '',

      // ── Derived selectors ─────────────────────────────────────────────────
      getFilteredExpenses: () => {
        const { expenses, selectedFilter, searchQuery } = get();
        let list = [...expenses];
        if (selectedFilter !== 'all') {
          list = list.filter((e) => e.categoryId === selectedFilter);
        }
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          list = list.filter(
            (e) =>
              e.title.toLowerCase().includes(q) ||
              (e.description && e.description.toLowerCase().includes(q))
          );
        }
        return list;
      },

      getTotalAmount: () =>
        get().expenses.reduce((sum, e) => sum + parseFloat(e.amount || 0), 0),

      // ── Setters ───────────────────────────────────────────────────────────
      setExpenses:       (expenses)       => set({ expenses }),
      setCategories:     (categories)     => set({ categories }),
      setLoading:        (isLoading)      => set({ isLoading }),
      setError:          (error)          => set({ error }),
      clearError:        ()               => set({ error: null }),
      setSelectedFilter: (selectedFilter) => set({ selectedFilter }),
      setSearchQuery:    (searchQuery)    => set({ searchQuery }),

      // ── Optimistic mutations ──────────────────────────────────────────────
      addExpense: (expense) =>
        set((s) => ({ expenses: [expense, ...s.expenses] })),

      updateExpense: (id, updates) =>
        set((s) => ({
          expenses: s.expenses.map((e) =>
            e.id === id ? { ...e, ...updates } : e
          ),
        })),

      removeExpense: (id) =>
        set((s) => ({ expenses: s.expenses.filter((e) => e.id !== id) })),

      addCategory: (cat) =>
        set((s) => ({ categories: [...s.categories, cat] })),

      updateCategory: (id, updates) =>
        set((s) => ({
          categories: s.categories.map((c) =>
            c.id === id ? { ...c, ...updates } : c
          ),
        })),

      removeCategory: (id) =>
        set((s) => ({ categories: s.categories.filter((c) => c.id !== id) })),
    }),
    {
      name:    'expense-storage',
      storage: createJSONStorage(() => AsyncStorage),
      // Only persist user preferences and categories
      partialize: (state) => ({
        selectedFilter: state.selectedFilter,
        categories:     state.categories,
      }),
    }
  )
);

export default useExpenseStore;
