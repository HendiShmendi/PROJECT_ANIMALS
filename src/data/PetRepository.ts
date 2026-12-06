
import type { Pet } from '../models/Pet';
import { getAuthToken } from './AuthRepository';

const API_URL = 'http://192.168.0.119:5001/api';

export async function getPets(): Promise<Pet[]> {
  const token = await getAuthToken();

  if (!token) {
    throw new Error('Необходимо войти в аккаунт');
  }

  const response = await fetch(`${API_URL}/pets`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status === 401 || response.status === 403) {
    throw new Error('Сессия истекла. Войди в аккаунт снова.');
  }

  if (!response.ok) {
    throw new Error('Не удалось загрузить список питомцев');
  }

  return response.json();
}
