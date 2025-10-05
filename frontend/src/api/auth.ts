
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/auth';

export interface AuthResponse {
  access_token: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}


export const register = async (email: string, password: string, name: string): Promise<AuthResponse> => {
  const response = await axios.post(`${API_URL}/register`, { email, password, name });
  return response.data;
};


export const login = async (email: string, password: string): Promise<AuthResponse> => {
  const response = await axios.post(`${API_URL}/login`, { email, password });
  return response.data;
};

export const getProfile = async (token: string) => {
  const response = await axios.get(`${API_URL}/profile`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};
