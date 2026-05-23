import apiClient from './client';

/**
 * CRUD endpoints for the primary entity: Expense.
 * mockapi.io resource: /expenses
 */
export const expensesApi = {
  // GET /expenses  — list all
  getAll: (params = {}) => apiClient.get('/expenses', { params }),

  // GET /expenses/:id  — single record
  getById: (id) => apiClient.get(`/expenses/${id}`),

  // POST /expenses  — create
  create: (data) => apiClient.post('/expenses', data),

  // PUT /expenses/:id  — full update
  update: (id, data) => apiClient.put(`/expenses/${id}`, data),

  // DELETE /expenses/:id  — remove
  remove: (id) => apiClient.delete(`/expenses/${id}`),
};
