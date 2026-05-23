import { useEffect, useCallback, useState } from 'react';
import { expensesApi }  from '../api/expensesApi';
import { categoriesApi } from '../api/categoriesApi';
import useExpenseStore  from '../store/useExpenseStore';

/**
 * Custom hook: fetches expenses + categories in parallel and syncs to store.
 * Used on the ExpenseList screen; returns a refresh function for pull-to-refresh.
 */
const useFetchExpenses = () => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { setExpenses, setCategories, setLoading, setError, clearError } =
    useExpenseStore();

  const fetchData = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    clearError();
    try {
      // Parallel fetch: expenses + categories
      const [expRes, catRes] = await Promise.all([
        expensesApi.getAll(),
        categoriesApi.getAll(),
      ]);

      // Sort newest first
      const sorted = (expRes.data || []).sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );
      setExpenses(sorted);
      setCategories(catRes.data || []);
    } catch (err) {
      setError(err.message || 'Failed to load data. Please try again.');
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  // Pull-to-refresh: silent fetch + spinner
  const refresh = useCallback(() => {
    setIsRefreshing(true);
    fetchData(true);
  }, [fetchData]);

  // Auto-fetch on mount
  useEffect(() => { fetchData(); }, []);

  return { fetchData, refresh, isRefreshing };
};

export default useFetchExpenses;
