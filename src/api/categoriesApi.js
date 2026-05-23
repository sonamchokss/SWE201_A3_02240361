import apiClient from './client';

/**
 * CRUD endpoints for the secondary entity: Category.
 * mockapi.io resource: /categories
 */
export const categoriesApi = {
  getAll:        ()          => apiClient.get('/categories'),
  create:        (data)      => apiClient.post('/categories', data),
  update:        (id, data)  => apiClient.put(`/categories/${id}`, data),
  remove:        (id)        => apiClient.delete(`/categories/${id}`),
};
