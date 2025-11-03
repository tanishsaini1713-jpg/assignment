import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface SignupData {
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  message: string;
  user: {
    id: string;
    email: string;
    created_at: string;
  };
  token: string;
}

export interface CreateGenerationData {
  prompt: string;
  style: string;
  imageUpload?: string;
}

export interface GenerationResponse {
  id: string;
  imageUrl: string;
  prompt: string;
  style: string;
  createdAt: string;
  status: string;
}

export interface GenerationsListResponse {
  generations: GenerationResponse[];
  count: number;
}

export interface ErrorResponse {
  message?: string;
  error?: string;
  details?: unknown;
}

export const authApi = {
  signup: async (data: SignupData): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/signup', data);
    return response.data;
  },

  login: async (data: LoginData): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/login', data);
    return response.data;
  },
};

export const generationsApi = {
  createGeneration: async (
    data: CreateGenerationData,
    signal?: AbortSignal
  ): Promise<GenerationResponse | { message: string }> => {
    const response = await api.post<GenerationResponse | { message: string }>('/generations', data, {
      signal,
    });
    return response.data;
  },

  getGenerations: async (limit = 5): Promise<GenerationResponse[]> => {
    const response = await api.get<GenerationsListResponse>(`/generations?limit=${limit}`);
    return response.data.generations;
  },
};

export default api;

