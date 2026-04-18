import axios from 'axios';
import { User, UserCreate, UserUpdate, UserListResponse } from '../types/user';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const userApi = {
  getUsers: async (page = 1, size = 10, search = '') => {
    const params = new URLSearchParams({
      page: page.toString(),
      size: size.toString(),
    });
    if (search) params.append('search', search);
    
    const response = await api.get<UserListResponse>(`/user/?${params.toString()}`);
    return response.data;
  },

  getUser: async (id: number) => {
    const response = await api.get<User>(`/user/${id}`);
    return response.data;
  },

  createUser: async (user: UserCreate) => {
    const response = await api.post<User>('/user/', user);
    return response.data;
  },

  updateUser: async (id: number, user: UserUpdate) => {
    const response = await api.put<User>(`/user/${id}`, user);
    return response.data;
  },

  deleteUser: async (id: number) => {
    const response = await api.delete(`/user/${id}`);
    return response.data;
  },
};
