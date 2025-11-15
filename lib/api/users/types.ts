// User entity types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt?: string;
  updatedAt?: string;
}

// Create user payload
export interface CreateUserPayload {
  name: string;
  email: string;
  password?: string;
  avatar?: string;
}

// Update user payload (all fields optional)
export interface UpdateUserPayload {
  name?: string;
  email?: string;
  avatar?: string;
}

// User query params (for filtering, pagination, etc)
export interface UserQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

