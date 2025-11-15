import apiClient from './client';
import { AxiosRequestConfig, AxiosResponse } from 'axios';
import type { ApiResponse, RequestConfig } from './types';

// Helper function untuk GET request
export const get = async <T = unknown>(
  url: string,
  config?: AxiosRequestConfig & RequestConfig
): Promise<T> => {
  const response: AxiosResponse<ApiResponse<T> | T> = await apiClient.get(url, config);
  // Check if response follows ApiResponse structure
  if (response.data && typeof response.data === 'object' && 'data' in response.data) {
    return (response.data as ApiResponse<T>).data;
  }
  return response.data as T;
};

// Helper function untuk POST request
export const post = async <T = unknown>(
  url: string,
  data?: unknown,
  config?: AxiosRequestConfig & RequestConfig
): Promise<T> => {
  const response: AxiosResponse<ApiResponse<T> | T> = await apiClient.post(url, data, config);
  // Check if response follows ApiResponse structure
  if (response.data && typeof response.data === 'object' && 'data' in response.data) {
    return (response.data as ApiResponse<T>).data;
  }
  return response.data as T;
};

// Helper function untuk PUT request
export const put = async <T = unknown>(
  url: string,
  data?: unknown,
  config?: AxiosRequestConfig & RequestConfig
): Promise<T> => {
  const response: AxiosResponse<ApiResponse<T> | T> = await apiClient.put(url, data, config);
  // Check if response follows ApiResponse structure
  if (response.data && typeof response.data === 'object' && 'data' in response.data) {
    return (response.data as ApiResponse<T>).data;
  }
  return response.data as T;
};

// Helper function untuk PATCH request
export const patch = async <T = unknown>(
  url: string,
  data?: unknown,
  config?: AxiosRequestConfig & RequestConfig
): Promise<T> => {
  const response: AxiosResponse<ApiResponse<T> | T> = await apiClient.patch(url, data, config);
  // Check if response follows ApiResponse structure
  if (response.data && typeof response.data === 'object' && 'data' in response.data) {
    return (response.data as ApiResponse<T>).data;
  }
  return response.data as T;
};

// Helper function untuk DELETE request
export const del = async <T = unknown>(
  url: string,
  config?: AxiosRequestConfig & RequestConfig
): Promise<T> => {
  const response: AxiosResponse<ApiResponse<T> | T> = await apiClient.delete(url, config);
  // Check if response follows ApiResponse structure
  if (response.data && typeof response.data === 'object' && 'data' in response.data) {
    return (response.data as ApiResponse<T>).data;
  }
  return response.data as T;
};

// Export default client juga, kalau butuh akses langsung
export { default as apiClient } from './client';
export * from './types';

// Export all API services
export * as usersApi from './users';

