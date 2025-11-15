import { get, post, put, del } from '../index';
import type { PaginatedResponse } from '../types';
import type { User, CreateUserPayload, UpdateUserPayload, UserQueryParams } from './types';

const BASE_PATH = '/users';

/**
 * Get all users with optional pagination and filters
 */
export const getAllUsers = async (params?: UserQueryParams): Promise<PaginatedResponse<User>> => {
  return get<PaginatedResponse<User>>(BASE_PATH, {
    params,
  });
};

/**
 * Get user by ID
 */
export const getUserById = async (id: string): Promise<User> => {
  return get<User>(`${BASE_PATH}/${id}`);
};

/**
 * Create new user
 */
export const createUser = async (payload: CreateUserPayload): Promise<User> => {
  return post<User>(BASE_PATH, payload);
};

/**
 * Update user by ID
 */
export const updateUser = async (id: string, payload: UpdateUserPayload): Promise<User> => {
  return put<User>(`${BASE_PATH}/${id}`, payload);
};

/**
 * Delete user by ID
 */
export const deleteUser = async (id: string): Promise<void> => {
  return del<void>(`${BASE_PATH}/${id}`);
};

