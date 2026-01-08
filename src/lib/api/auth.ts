import { apiClient } from './client';
import type { User, SignupRequest, LoginRequest, AuthResponse } from '@/types';

export async function signup(data: SignupRequest): Promise<User> {
  return apiClient.post<User>('/auth/signup', data);
}

export async function login(data: LoginRequest): Promise<AuthResponse> {
  const response = await apiClient.post<AuthResponse>('/auth/login', data);
  apiClient.setAuthToken(response.access_token);
  return response;
}

export async function logout(): Promise<void> {
  apiClient.clearAuthToken();
}

export async function getCurrentUser(): Promise<User> {
  return apiClient.get<User>('/auth/me');
}

export function isAuthenticated(): boolean {
  return apiClient.hasAuthToken();
}

