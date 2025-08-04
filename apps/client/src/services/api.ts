import { User, CreateUserRequest, UpdateUserRequest } from '../types';

const API_BASE_URL = 'http://localhost:3001/api';

export class ApiService {
  static async createUser(data: CreateUserRequest): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create user');
    }

    return response.json();
  }

  static async updateUser(id: string, data: UpdateUserRequest): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/users/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to update user');
    }

    return response.json();
  }

  static async getUser(id: string): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/users/${id}`);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to get user');
    }

    return response.json();
  }

  static async getUserByUsername(username: string): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/users/username/${encodeURIComponent(username)}`);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to get user');
    }

    return response.json();
  }

  static async getLeaderboard(): Promise<User[]> {
    const response = await fetch(`${API_BASE_URL}/users/leaderboard/all`);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to get leaderboard');
    }

    return response.json();
  }
} 