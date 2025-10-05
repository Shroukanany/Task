/**
 * Authentication API Client
 * Handles all HTTP requests to the backend auth endpoints
 */
import axios from 'axios';

// API base URL - configurable via REACT_APP_API_URL env variable
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/auth';

export interface AuthResponse {
  access_token: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

/**
 * Registers a new user account
 * @param email - User email
 * @param password - User password (must meet requirements: 8+ chars, letter, number, special char)
 * @param name - User display name (min 3 chars)
 * @returns JWT token and user data
 * @throws Axios error with response.data.message on failure
 */
export const register = async (email: string, password: string, name: string): Promise<AuthResponse> => {
  const response = await axios.post(`${API_URL}/register`, { email, password, name });
  return response.data;
};

/**
 * Authenticates existing user
 * @param email - User email
 * @param password - User password
 * @returns JWT token and user data
 * @throws Axios error if credentials invalid
 */
export const login = async (email: string, password: string): Promise<AuthResponse> => {
  const response = await axios.post(`${API_URL}/login`, { email, password });
  return response.data;
};

/**
 * Fetches authenticated user profile
 * @param token - JWT access token
 * @returns User profile data
 * @throws 401 if token invalid/expired
 */
export const getProfile = async (token: string) => {
  const response = await axios.get(`${API_URL}/profile`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};
