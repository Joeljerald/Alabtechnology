import { api } from './api.js';

export const taskService = {
  async getTasks(params, signal) {
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([, value]) => value !== '' && value !== undefined && value !== null)
    );
    const { data } = await api.get('/tasks', { params: cleanParams, signal });
    return data.data;
  },

  async getSummary(signal) {
    const { data } = await api.get('/tasks/summary', { signal });
    return data.data;
  },

  async createTask(payload) {
    const { data } = await api.post('/tasks', payload);
    return data.data.task;
  },

  async updateTask(id, payload) {
    const { data } = await api.patch(`/tasks/${id}`, payload);
    return data.data.task;
  },

  async deleteTask(id) {
    await api.delete(`/tasks/${id}`);
  },
};
