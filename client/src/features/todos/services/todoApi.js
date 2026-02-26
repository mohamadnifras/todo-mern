import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/todos',
});

export const getTodos = (page = 1, limit = 5) =>
    api.get(`/?page=${page}&limit=${limit}`);

export const createTodo = (todoData) =>
    api.post('/', todoData);

export const updateTodo = (id, todoData) =>
    api.put(`/${id}`, todoData);

export const deleteTodo = (id) =>
    api.delete(`/${id}`);

export const getTodoById = (id) =>
    api.get(`/${id}`);
