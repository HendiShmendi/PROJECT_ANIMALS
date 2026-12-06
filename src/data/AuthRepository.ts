import * as SecureStore from 'expo-secure-store';

const API_URL = 'http://192.168.0.119:5001/api';

type AuthResponse = {
  message: string;
  token: string;
  user: {
    id: number;
    name: string;
    email: string;
  };
};

async function parseResponse(response: Response) {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Произошла ошибка запроса');
  }

  return data;
}

export async function register(
  name: string,
  email: string,
  password: string,
): Promise<AuthResponse> {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password }),
  });

  const data: AuthResponse = await parseResponse(response);
  await SecureStore.setItemAsync('auth_token', data.token);

  return data;
}

export async function login(
  email: string,
  password: string,
): Promise<AuthResponse> {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const data: AuthResponse = await parseResponse(response);
  await SecureStore.setItemAsync('auth_token', data.token);

  return data;
}

export async function getAuthToken(): Promise<string | null> {
  return SecureStore.getItemAsync('auth_token');
}

export async function logout(): Promise<void> {
  await SecureStore.deleteItemAsync('auth_token');
}
